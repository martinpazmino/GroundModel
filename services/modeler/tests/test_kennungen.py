"""Eine Kennung ist eine Bohrung: gleiche Bezeichnungen aus zwei Gutachten (docs/21 §5.4)."""
from __future__ import annotations

import copy
import json

import ifcopenshell
import pytest

from baugrundmodell import synthetisch as syn
from baugrundmodell.__main__ import main
from baugrundmodell.einheiten import eindeutige_codes, kennungen
from baugrundmodell.modell import bauen


def zwei_gutachten():
    """Dieselben Bezeichnungen in zwei Gutachten, das zweite 500 m weiter oestlich."""
    a = syn.dokument(syn.FAELLE["auskeilen"]())
    b = copy.deepcopy(a)
    a["document"]["file"], b["document"]["file"] = "a.pdf", "b.pdf"
    for bohrung in b["boreholes"]:
        bohrung["x"] += 500.0
    return a, b


def test_kennungen_sind_eindeutig_und_lassen_einzelne_wie_sie_sind():
    assert kennungen([(1, 1, "B 1"), (2, 2, "B 1"), (3, 2, "B 2")]) == {1: "B 1 (Dok. 1)", 2: "B 1 (Dok. 2)", 3: "B 2"}
    # zweimal im selben Dokument, und eine Bezeichnung, die schon wie eine Kennung aussieht
    neu = kennungen([(1, 1, "B 1"), (2, 1, "B 1"), (3, 2, "B 1 (Dok. 1)")])
    assert len(set(neu.values())) == 3 and neu[3] == "B 1 (Dok. 1)"


def test_kommandozeile_fuehrt_gleiche_bezeichnungen_getrennt(tmp_path, capsys):
    pfade = []
    for name, d in zip("ab", zwei_gutachten()):
        pfade.append(tmp_path / f"{name}.json")
        pfade[-1].write_text(json.dumps(d), encoding="utf-8")
    n = len(zwei_gutachten()[0]["boreholes"])
    assert main([str(tmp_path / "m.ifc"), *map(str, pfade)]) == 0
    namen = [b.Name for b in ifcopenshell.open(tmp_path / "m.ifc").by_type("IfcBorehole")]
    assert len(namen) == len(set(namen)) == 2 * n
    assert "mehrfach" in capsys.readouterr().out


def test_ohne_eindeutige_codes_sagt_das_modell_es_statt_zu_ueberschreiben():
    docs = list(zwei_gutachten())
    with pytest.raises(ValueError, match="zwei Bohrungen heißen"):
        bauen(docs)
    assert eindeutige_codes(docs)
    assert len({b.code for b in bauen(docs).bohrungen}) == 2 * len(docs[0]["boreholes"])

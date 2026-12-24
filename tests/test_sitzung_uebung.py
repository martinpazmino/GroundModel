"""Uebung fuer die Sitzung (scripts/sitzung_uebung.py, docs/32 §4)."""
import importlib.util
import json
from pathlib import Path

import pytest

from server.arbeitsplatz import Arbeitsplatz

REPO = Path(__file__).resolve().parents[1]
_spec = importlib.util.spec_from_file_location("sitzung_uebung", REPO / "scripts" / "sitzung_uebung.py")
su = importlib.util.module_from_spec(_spec)
_spec.loader.exec_module(su)


@pytest.fixture
def arbeit(tmp_path, monkeypatch):
    docs = json.loads((REPO / "data" / "beispiele" / "berlin_v67b.json").read_text(encoding="utf-8"))
    docs = docs if isinstance(docs, list) else [docs]
    sig = Arbeitsplatz(tmp_path).anlegen(docs)
    monkeypatch.setattr(su.pipeline, "ARBEIT", tmp_path / "app")     # Arbeitsplatz() setzt ihn um; das Skript laeuft allein
    return tmp_path, sig, docs


def codes(z):
    return [b["code"] for b in z["bohrungen"]]


def test_bohrung_fehlt_danach_und_der_abgleich_merkt_es(arbeit):
    ordner, sig, docs = arbeit
    alle = [b["code"] for b in docs[0]["boreholes"]]
    weg = su.entnehmen(ordner, alle[2].lower().replace(" ", ""))
    assert weg["code"] == alle[2] and json.loads((ordner / "entnommen.json").read_text(encoding="utf-8"))["bohrung"] == weg
    ap = Arbeitsplatz(ordner)
    z = ap.zustand(sig)
    assert sorted(codes(z)) == sorted(c for c in alle if c != alle[2]) and z["name"].endswith("(Übung)")
    ap.aendern(sig, [{"op": "bohrungen_im_gutachten", "dokument": 0, "wert": len(alle)}])
    assert ap.zustand(sig)["abgleich"][0]["stimmt"] is False


def test_ruehrt_nichts_an_wenn_etwas_verloren_ginge(arbeit, monkeypatch):
    ordner, sig, docs = arbeit
    ap = Arbeitsplatz(ordner)
    monkeypatch.setattr(su.pipeline, "ARBEIT", ordner / "app")
    b = ap.zustand(sig)["bohrungen"]
    vorher = (ordner / "projekte" / sig / "docs.json").read_bytes()
    with pytest.raises(ValueError, match="0-mal"):
        su.entnehmen(ordner, "gibt es nicht")
    ap.aendern(sig, [{"op": "bohrung", "id": b[0]["id"], "feld": "gok", "wert": 40.0}])
    with pytest.raises(ValueError, match="schon gearbeitet"):
        su.entnehmen(ordner, b[1]["code"])
    monkeypatch.setattr(su.pipeline, "ARBEIT", ordner)
    with pytest.raises(ValueError, match="Arbeitsordner der App"):
        su.entnehmen(ordner, b[1]["code"])
    assert (ordner / "projekte" / sig / "docs.json").read_bytes() == vorher

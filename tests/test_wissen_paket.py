"""Werkzeuge fuer LLMs ueber das Informationspaket (D108, docs/29 §7, #30): nur lesen, jede Zahl mit Id und Wertart."""
from __future__ import annotations

import asyncio
import json
import sys
import zipfile
from pathlib import Path

import pytest

REPO = Path(__file__).resolve().parents[1]
sys.path.insert(0, str(REPO))
sys.path.insert(0, str(REPO / "services" / "wissen"))
pytest.importorskip("fastapi")
from fastapi.testclient import TestClient  # noqa: E402

from server.api import app_erstellen  # noqa: E402
from ui import pipeline as pl  # noqa: E402
from wissen.paket import Paket, katalog_eintrag, planen_mit  # noqa: E402


@pytest.fixture(scope="module")
def paket_datei(tmp_path_factory) -> Path:
    arbeit = tmp_path_factory.mktemp("arbeit")
    alt, pl.ARBEIT = pl.ARBEIT, arbeit
    try:
        with TestClient(app_erstellen(arbeit)) as c:
            sig = c.post("/api/beispiel", json={"name": "berlin"}).json()["projekt"]
            c.post(f"/api/projekt/{sig}/aendern", json={"ops": [{"op": "alle_pruefen"}]})
            r = c.get(f"/api/projekt/{sig}/export/agsi")
            assert r.status_code == 200, r.text
    finally:
        pl.ARBEIT = alt
    pfad = arbeit / "berlin_agsi.zip"
    pfad.write_bytes(r.content)
    return pfad


def test_uebersicht_und_pruefung_der_teile(paket_datei):
    u = Paket(paket_datei).uebersicht()
    assert u["projekt"] == "berlin_v67b" and u["koordinatensystem"]["lage"] == "EPSG:25833"
    assert u["integritaet"] == {"ok": True, "abweichend": [], "fehlt": []}
    assert u["modelle"][0]["id"] == "M1" and u["modelle"][0]["bohrungen"] == 5
    assert all(len(q["sha256"]) == 64 for q in u["quellen"]) and "Ingenieur" in u["hinweis"]
    assert u["quelle"]["integritaet_ok"] is True


def test_jede_zahl_mit_id_und_wertart(paket_datei):
    p = Paket(paket_datei)
    b = p.bohrungen("422C-460")["bohrungen"][0]
    assert b["id"] == "B1" and b["schichten"][0]["oben_m"] == 0.0 and b["schichten"][0]["einheit"].startswith("E")
    assert b["protokoll"]["schichten"]["kind"] == "observed" and b["protokoll"]["lage_gok"]["herkunft"]["quellen"] == ["Q1"]
    e = p.einheiten("M1")["einheiten"][0]
    assert e["id"] == "E1" and e["protokoll"]["kind"] == "modelled"          # Geometrie der Einheit: modelliert
    w = p.wert("B1/S1")
    assert w["objekt"]["columnID"] == "B1/S1" and w["protokoll"]["kind"] == "observed"   # Schicht erbt von B1/Spalten
    assert p.wert("E1")["protokoll"]["kind"] == "modelled"
    with pytest.raises(KeyError):
        p.wert("X99")
    with pytest.raises(KeyError):
        p.bohrungen("gibt-es-nicht")


def test_luecken_bewertbarkeit_planer_und_katalog(paket_datei):
    p = Paket(paket_datei)
    l_ = p.luecken()
    assert any(o["was"] == "Bohrung S2a" for o in l_["offen"])                        # ohne Koordinaten, mit Grund
    assert any(b["id"] == "labor.feinkornanteil" and b["status"] == "blockiert" for b in l_["bewertungen"])
    assert p.bewertbarkeit()["zusammenfassung"]["moeglich"] >= 1
    ohne = planen_mit(["bohrung.schichten", "boden.beschreibung"])["eintraege"]["labor.feinkornanteil"]["status"]
    mit = planen_mit(["bohrung.schichten", "boden.beschreibung", "labor.korngroesse"])["eintraege"]["labor.feinkornanteil"]
    assert ohne == "blockiert" and mit["status"] == "moeglich"                      # 'was waere mit einer Siebanalyse'
    assert "17892-4" in katalog_eintrag("labor.feinkornanteil")["source"]["citation"]
    assert any(e["id"] == "daub.tbm_vorauswahl_boden" for e in katalog_eintrag()["eintraege"])


def test_veraendertes_paket_wird_gemeldet(paket_datei, tmp_path):
    kaputt = tmp_path / "kaputt.zip"
    with zipfile.ZipFile(paket_datei) as alt, zipfile.ZipFile(kaputt, "w") as neu:
        for n in alt.namelist():
            daten = alt.read(n)
            if n == "bericht.md":
                daten += b"\nnachtraeglich geaendert\n"
            neu.writestr(n, daten)
    u = Paket(kaputt).uebersicht()
    assert u["integritaet"]["ok"] is False and u["integritaet"]["abweichend"] == ["bericht.md"]


def test_mcp_server_nur_lesende_werkzeuge(paket_datei):
    pytest.importorskip("mcp")
    from wissen.mcp_server import server

    s = server(paket_datei)
    werkzeuge = asyncio.run(s.list_tools())
    assert {w.name for w in werkzeuge} == {"uebersicht", "einheiten", "bohrungen", "wert", "luecken", "bewertbarkeit",
                                           "planen", "katalog"}
    assert all(w.annotations.read_only_hint and not w.annotations.destructive_hint for w in werkzeuge)
    r = asyncio.run(s.call_tool("bohrungen", {"code": "422C-460"}))
    daten = json.loads(r.content[0].text)
    assert daten["bohrungen"][0]["id"] == "B1" and daten["quelle"]["ids"] == ["B1"]

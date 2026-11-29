"""Trasse in Abschnitten (docs/18 §7.1): Einstellung in der App, Pruefung der Eingabe, Modell neu gerechnet."""
from __future__ import annotations

import sys
from pathlib import Path

import pytest

REPO = Path(__file__).resolve().parents[1]
sys.path.insert(0, str(REPO))
pytest.importorskip("fastapi")
from fastapi.testclient import TestClient  # noqa: E402

from server.api import app_erstellen  # noqa: E402
from ui import pipeline as pl  # noqa: E402


@pytest.fixture()
def client(tmp_path, monkeypatch):
    monkeypatch.setattr(pl, "ARBEIT", tmp_path)
    with TestClient(app_erstellen(tmp_path)) as c:
        yield c


def test_abschnitte_entlang_der_trasse_ueber_die_app(client):
    sig = client.post("/api/beispiel", json={"name": "trasse"}).json()["projekt"]
    ohne = client.post(f"/api/projekt/{sig}/modell").json()
    assert not ohne["fehler"] and "abschnitte" not in ohne["bericht"]["parameter"]
    assert any("langgestreckte Trasse" in h for h in ohne["bericht"]["hinweise"])        # Hinweis auf die Option
    r = client.post(f"/api/projekt/{sig}/aendern", json={"ops": [{"op": "einstellungen", "abschnitt_m": 50}]})
    assert r.status_code == 400 and "200 bis 50 000" in r.json()["detail"]
    client.post(f"/api/projekt/{sig}/aendern", json={"ops": [{"op": "einstellungen", "abschnitt_m": 2000}]})
    mit = client.post(f"/api/projekt/{sig}/modell").json()
    p = mit["bericht"]["parameter"]
    assert not mit["fehler"] and p["abschnitt_m"] == 2000.0 and len(p["abschnitte"]) == 3
    assert mit["schluessel"] != ohne["schluessel"]                                       # neu gerechnet, nicht gecacht
    assert all(e["name"].startswith(("A1 ", "A2 ", "A3 ")) for e in mit["bericht"]["einheiten"])
    a = client.post(f"/api/projekt/{sig}/analyse", json={"laeufe": 10}).json()
    assert a["fehler"] == "" and a["kreuzprobe"]["bohrungen"] == 51                       # Ground Analysis laeuft mit
    client.post(f"/api/projekt/{sig}/aendern", json={"ops": [{"op": "einstellungen", "abschnitt_m": None}]})
    assert "abschnitte" not in client.post(f"/api/projekt/{sig}/modell").json()["bericht"]["parameter"]

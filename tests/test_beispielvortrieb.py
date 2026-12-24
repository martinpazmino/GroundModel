"""Beispielvortrieb der Ground Family (D115, docs/21 §5.5): das Hauptbeispiel, dasselbe in GroundTunnel und GroundML.

Es oeffnet sich als Projekt mit den geprueften Bohrungen aus document.geprueft (einmal, beim Anlegen), die Seite kennt
seine Signatur (der Familienschalter traegt es weiter), und das Paket fuer GroundTunnel nennt die Einheiten des
Beispiels und BK 7 als ungeprueft.
"""
from __future__ import annotations

import csv
import json
import sys
from pathlib import Path

import pytest

ROOT = Path(__file__).resolve().parents[1]
sys.path.insert(0, str(ROOT))
sys.path.insert(0, str(ROOT / "scripts"))

from fastapi.testclient import TestClient  # noqa: E402

from server.api import app_erstellen  # noqa: E402
from server.arbeitsplatz import BEISPIELE, HAUPTBEISPIEL  # noqa: E402
from ui import pipeline as pl  # noqa: E402

DATEI = ROOT / "data" / "beispiele" / "beispielvortrieb.json"


@pytest.fixture(scope="module")
def client(tmp_path_factory):
    arbeit = tmp_path_factory.mktemp("arbeit")
    alt, pl.ARBEIT = pl.ARBEIT, arbeit
    with TestClient(app_erstellen(arbeit)) as c:
        yield c
    pl.ARBEIT = alt


def test_hauptbeispiel_ist_das_erste_und_synthetisch():
    assert HAUPTBEISPIEL == "beispielvortrieb" and next(iter(BEISPIELE)) == HAUPTBEISPIEL
    d = json.loads(DATEI.read_text(encoding="utf-8"))
    assert d["document"]["parser_version"] == "synthetisch" and len(d["boreholes"]) == 17
    assert "BK 7" not in d["document"]["geprueft"] and len(d["document"]["geprueft"]) == 16
    assert all(b["crs_epsg"] == 25832 and b["coord_source"] == "synthetisch" for b in d["boreholes"])


def test_oeffnen_prueft_einmal_und_die_seite_kennt_es(client):
    info = client.get("/api/info").json()
    h = info["hauptbeispiel"]
    assert h["name"] == HAUPTBEISPIEL and h["sig"]
    r = client.post("/api/beispiel", json={"name": HAUPTBEISPIEL}).json()
    assert r == {"projekt": h["sig"], "schritt": "modell"}
    z = client.get(f"/api/projekt/{h['sig']}").json()
    assert z["name"] == "Beispielvortrieb" and z["pruefstand"]["bohrungen"] == [16, 17]
    # ein zweites Mal: dasselbe Projekt, nichts neu geprueft, der Schritt bleibt
    assert client.post("/api/beispiel", json={"name": HAUPTBEISPIEL}).json() == {"projekt": h["sig"]}


def test_paket_fuer_groundtunnel(tmp_path):
    import beispiel_paket
    u = beispiel_paket.schreiben(tmp_path)
    m = json.loads((tmp_path / "ground-package.json").read_text(encoding="utf-8"))
    herkunft = json.loads((tmp_path / "herkunft.json").read_text(encoding="utf-8"))
    with (tmp_path / "themen" / "bohrprofile.csv").open(encoding="utf-8") as f:
        einheiten = {z["homogenbereich"] for z in csv.DictReader(f)}
    assert (m["project"], m["created"]) == ("beispielvortrieb", "2026-12-09T12:00:00+00:00") and m["crs"] == "EPSG:25832"
    assert u["bohrungen"] == 17 and u["geprueft"] == 16 and u["hinweise"] == ["Entwurf: 4 von 57 Schichten nicht geprüft; Stand nicht eingecheckt."]
    assert [k for k, v in herkunft["bohrungen"].items() if not v["geprueft"]] == ["BK 7"]
    assert {"Geschiebemergel", "Sand", "Baenderton"} <= einheiten

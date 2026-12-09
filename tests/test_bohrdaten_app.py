"""Bohrungen der Laender in der Schritt-App: Abfrage nur auf Klick, Gegenprobe mit dem Gutachten, Uebernahme mit
Herkunft, Modell, kein Rueckexport, Zuruecksetzen. Die Dienste sind durch die Attrappe aus test_bohrdaten ersetzt."""
from __future__ import annotations

import sys
from pathlib import Path

import pytest

REPO = Path(__file__).resolve().parents[1]
sys.path[:0] = [str(REPO), str(REPO / "tests")]
pytest.importorskip("fastapi")
from fastapi.testclient import TestClient  # noqa: E402

from server.api import app_erstellen  # noqa: E402
from test_bohrdaten import attrappe, bd  # noqa: E402
from ui import pipeline as pl  # noqa: E402


@pytest.fixture()
def client(tmp_path, monkeypatch):
    monkeypatch.setattr(pl, "ARBEIT", tmp_path)
    monkeypatch.setattr(bd, "_holen", attrappe())
    with TestClient(app_erstellen(tmp_path)) as c:
        yield c


def schicht(oben, unten, klasse, text):
    return {"top_depth": oben, "bottom_depth": unten, "description_raw": text, "soil_class": klasse, "confidence": 0.9,
            "issues": [], "provenance": [{"page": 0, "method": "test"}]}


MARL = {"document": {"file": "marl_test.pdf", "sha256": "0" * 64, "parser_version": "test", "pages": 1},
        "boreholes": [{"code": f"B{i}", "x": 368100.0 + 30 * i, "y": 5724400.0, "crs_epsg": 25832, "gok_nhn": 60.0,
                       "end_depth": 6.0, "layers": [schicht(0, 2, "Sand", "Sand, schwach schluffig"),
                                                    schicht(2, 6, "Schluff", "Schluff, tonig")],
                       "groundwater": [], "issues": [], "provenance": [{"page": 0}]} for i in (1, 2)],
        "soundings": {}}


def test_berlin_gegenprobe_und_nur_kopfdaten(client):
    sig = client.post("/api/beispiel", json={"name": "berlin"}).json()["projekt"]
    assert client.get(f"/api/projekt/{sig}").json()["sgd"] is None                 # nichts ohne Klick
    z = client.post(f"/api/projekt/{sig}/sgd/abfrage", json={"radius": 250}).json()
    s = z["sgd"]
    assert [t["name"] for t in s["treffer"]] == ["999X-1", "422C-460"] and s["dienste"] == ["BE"]   # Berlin, nicht BB
    assert s["fehler"] == [] and s["portale"] == []
    t = s["treffer"][1]
    assert t["gutachten"] == "422C-460" and not t["uebernehmbar"] and s["gegenprobe"]["anzahl"] == 1
    r = client.post(f"/api/projekt/{sig}/sgd/uebernehmen", json={"auswahl": [{"dienst": "BE", "id": t["id"]}]})
    assert r.status_code == 400 and "nur Kopfdaten" in r.json()["detail"]
    z = client.delete(f"/api/projekt/{sig}/sgd").json()
    assert z["sgd"] is None


def test_nrw_uebernehmen_modellieren_kein_rueckexport_zuruecksetzen(client):
    sig = client.app.state.arbeitsplatz.anlegen([MARL])
    s = client.post(f"/api/projekt/{sig}/sgd/abfrage", json={"radius": 250}).json()["sgd"]
    assert [(t["name"], t["uebernehmbar"]) for t in s["treffer"]] == [("2", True), ("1", True)]   # nach Abstand zur Mitte
    r = client.post(f"/api/projekt/{sig}/sgd/uebernehmen", json={"auswahl": [{"dienst": "NW", "id": "DABO_1"}]}).json()
    assert r["meldungen"] == ["1 Bohrungen der Länder übernommen (NW-1)"]
    z = r["zustand"]
    b = next(x for x in z["bohrungen"] if x["code"] == "NW-1")
    assert b["hinweise"][0].startswith("aus Bohrpunkte boreholeML Full (Nordrhein-Westfalen), ID DABO_1")
    assert b["lage_aus"] == "SGD Nordrhein-Westfalen" and b["gok_quelle"] == "BoreholeML" and b["id"] == "1:0"
    assert next(n for n in z["viewer"]["bohrungen"] if n["code"] == "NW-1")["herkunft"] == "SGD"
    assert {t["name"]: t["uebernommen"] for t in z["sgd"]["treffer"]} == {"1": True, "2": False}
    nochmal = client.post(f"/api/projekt/{sig}/sgd/uebernehmen", json={"auswahl": [{"dienst": "NW", "id": "DABO_1"}]})
    assert nochmal.status_code == 400 and "schon im Projekt" in nochmal.json()["detail"]
    m = client.post(f"/api/projekt/{sig}/modell").json()
    assert not m["fehler"] and "NW-1" in {x["code"] for x in m["bericht"]["bohrungen"]}
    # die Bohrung des Landes geht nicht als Gutachten-Bohrung zurueck an den Dienst
    client.post(f"/api/projekt/{sig}/aendern", json={"ops": [{"op": "alle_pruefen"}]})
    text = client.get(f"/api/projekt/{sig}/export/boreholeml").content.decode("utf-8")
    assert "GroundTwin: 2 Bohrungen exportiert (B1, B2)" in text and "NW-1 (aus dem Bestand des Landes" in text
    # neu geladen (Server-Neustart) bleibt die Uebernahme; Zuruecksetzen nimmt sie heraus
    client.app.state.arbeitsplatz._projekte.clear()
    assert len(client.get(f"/api/projekt/{sig}").json()["bohrungen"]) == 3
    z = client.post(f"/api/projekt/{sig}/zuruecksetzen").json()
    assert len(z["bohrungen"]) == 2 and z["sgd"] is None


def test_ohne_koordinaten_keine_abfrage(client):
    sig = client.post("/api/beispiel", json={"name": "talheim"}).json()["projekt"]
    r = client.post(f"/api/projekt/{sig}/sgd/abfrage", json={})
    assert r.status_code == 400 and "Koordinaten" in r.json()["detail"]


def test_gegenprobe_und_uebernahme_mit_zonenkennung(client):
    """Gutachten mit Zonenkennung im Rechtswert (EPSG 4647, in NRW ueblich), der Dienst liefert ohne (25832): die
    Gegenprobe vergleicht im selben System, uebernommene Bohrungen kommen ins System des Gutachtens (docs/16 S17)."""
    import copy
    gutachten = copy.deepcopy(MARL)
    gutachten["document"]["sha256"] = "1" * 64
    for b in gutachten["boreholes"]:
        b["x"] += 32_000_000
        b["crs_epsg"] = 4647
    gutachten["boreholes"][0].update(code="1", x=32_368_100.5, y=5_724_420.5)            # DABO_1 auf 0,7 m
    sig = client.app.state.arbeitsplatz.anlegen([gutachten])
    s = client.post(f"/api/projekt/{sig}/sgd/abfrage", json={"radius": 250}).json()["sgd"]
    assert s["gegenprobe"]["anzahl"] == 1 and s["gegenprobe"]["lage_max"] == pytest.approx(0.71, abs=0.01)
    z = client.post(f"/api/projekt/{sig}/sgd/uebernehmen", json={"auswahl": [{"dienst": "NW", "id": "DABO_2"}]}).json()["zustand"]
    nw2 = next(b for b in z["viewer"]["bohrungen"] if b["code"] == "NW-2")
    assert nw2["x"] == pytest.approx(32_368_150.0) and z["viewer"]["epsg"] == 4647
    assert z["viewer"]["ursprung"][0] == 32_368_100.0                                   # kein Sprung um 32 000 km
    m = client.post(f"/api/projekt/{sig}/modell").json()
    assert not m["fehler"] and "NW-2" in {x["code"] for x in m["bericht"]["bohrungen"]}


def test_sgd_fehlerfaelle_und_abfrage_verwerfen(client, monkeypatch):
    """lage-laender: Fehlerfaelle (404, 400, 422, 502, Dienstfehler in Abfrage) und DELETE /sgd nach Uebernahme."""
    assert client.post("/api/projekt/000000000000/sgd/abfrage", json={}).status_code == 404
    assert client.delete("/api/projekt/000000000000/sgd").status_code == 404

    sig = client.app.state.arbeitsplatz.anlegen([MARL])
    assert client.post(f"/api/projekt/{sig}/sgd/uebernehmen", json={}).status_code == 422
    assert client.post(f"/api/projekt/{sig}/sgd/uebernehmen", json={"auswahl": []}).status_code == 400
    leer = client.post(f"/api/projekt/{sig}/sgd/uebernehmen", json={"auswahl": [{"dienst": "NW", "id": ""}]})
    assert leer.status_code == 400 and "keine Bohrung gewählt" in leer.json()["detail"]
    unbekannt = client.post(f"/api/projekt/{sig}/sgd/uebernehmen",
                            json={"auswahl": [{"dienst": "GIBTSNICHT", "id": "1"}]})
    assert unbekannt.status_code == 400 and "unbekannter Dienst" in unbekannt.json()["detail"]

    def kaputt(url, zeit):
        raise bd.DienstFehler("Zeitüberschreitung (Attrappe)")

    monkeypatch.setattr(bd, "_holen", kaputt)
    s_err = client.post(f"/api/projekt/{sig}/sgd/abfrage", json={"radius": 250}).json()["sgd"]
    assert s_err["treffer"] == [] and s_err["fehler"][0]["dienst"] == "NW"
    assert "Zeitüberschreitung" in s_err["fehler"][0]["fehler"]
    u_err = client.post(f"/api/projekt/{sig}/sgd/uebernehmen", json={"auswahl": [{"dienst": "NW", "id": "DABO_1"}]})
    assert u_err.status_code == 502 and "Dienst des Landes" in u_err.json()["detail"]

    # Nach Uebernahme verwirft DELETE /sgd nur die Abfrageliste; uebernommene Bohrung bleibt dauerhaft erhalten
    monkeypatch.setattr(bd, "_holen", attrappe())
    assert client.post(f"/api/projekt/{sig}/sgd/abfrage", json={"radius": 5}).json()["sgd"]["radius"] == 10.0
    client.post(f"/api/projekt/{sig}/sgd/abfrage", json={"radius": 250})
    client.post(f"/api/projekt/{sig}/sgd/uebernehmen", json={"auswahl": [{"dienst": "NW", "id": "DABO_1"}]})
    z = client.delete(f"/api/projekt/{sig}/sgd").json()
    assert z["sgd"] is None and "NW-1" in {b["code"] for b in z["bohrungen"]}
    client.app.state.arbeitsplatz._projekte.clear()
    z_neu = client.get(f"/api/projekt/{sig}").json()
    assert z_neu["sgd"] is None and "NW-1" in {b["code"] for b in z_neu["bohrungen"]}


@pytest.mark.xfail(
    strict=True,
    reason="server/arbeitsplatz.py:1206 ruft bohrdaten.holen vor self.laden(sig): unbekanntes Projekt fragt erst den Dienst und liefert bei DienstFehler 502 statt 404",
)
def test_sgd_uebernehmen_unbekanntes_projekt_vor_dienstanfrage(client, monkeypatch):
    aufrufe: list[str] = []

    def kaputt(url, zeit):
        aufrufe.append(url)
        raise bd.DienstFehler("nicht erreichbar (Attrappe)")

    monkeypatch.setattr(bd, "_holen", kaputt)
    r = client.post("/api/projekt/000000000000/sgd/uebernehmen", json={"auswahl": [{"dienst": "NW", "id": "DABO_1"}]})
    assert r.status_code == 404 and aufrufe == []

"""Ground Family: das Baugrundmodell als Paket fuer GroundTunnel (ground-package/0.1, geodaten.groundpackage).

Ueber die App: Uebergabe mit Token (ohne Anmeldung abrufbar, CORS fuer die Seite von GroundTunnel), Manifest nach dem
Schema der Familie, sha256 und Zeilen stimmen, Einheiten je Schicht aus dem Modell. Ohne App: als Wert geht nur, was
belegt ist (Lage, Hoehe, Einheiten der Sondierwerte), eine Schicht in zwei Einheiten wird an der Flaeche geteilt.
"""
from __future__ import annotations

import csv
import hashlib
import io
import json
import sys
import zipfile
from pathlib import Path
from types import SimpleNamespace
from urllib.parse import unquote

import pytest

ROOT = Path(__file__).resolve().parents[1]
sys.path.insert(0, str(ROOT))
sys.path.insert(0, str(ROOT / "services" / "geodaten"))
sys.path.insert(0, str(ROOT / "services" / "modeler"))

from fastapi.testclient import TestClient  # noqa: E402
from baugrundmodell.einheiten import HOEHE_RELATIV  # noqa: E402
from geodaten import groundpackage as gp  # noqa: E402

from server.api import app_erstellen  # noqa: E402
from ui import pipeline as pl  # noqa: E402

SCHEMA = ROOT / "services" / "geodaten" / "geodaten" / "ground-package-0.1.schema.json"
ANMELDUNG = ("nutzer", "geheim")


@pytest.fixture(scope="module")
def client(tmp_path_factory):
    arbeit = tmp_path_factory.mktemp("arbeit")
    alt, pl.ARBEIT = pl.ARBEIT, arbeit
    with TestClient(app_erstellen(arbeit, passwort="geheim")) as c:
        yield c
    pl.ARBEIT = alt


def _schema_pruefen(manifest: dict) -> None:
    jsonschema = pytest.importorskip("jsonschema")
    jsonschema.Draft202012Validator(json.loads(SCHEMA.read_text(encoding="utf-8"))).validate(manifest)


def _zeilen(inhalt: bytes) -> list[dict]:
    return list(csv.DictReader(io.StringIO(inhalt.decode("utf-8"))))


def test_uebergabe_an_groundtunnel(client):
    sig = client.post("/api/beispiel", json={"name": "demo"}, auth=ANMELDUNG).json()["projekt"]
    assert client.post(f"/api/projekt/{sig}/uebergabe").status_code == 401          # die Uebergabe braucht Anmeldung
    u = client.post(f"/api/projekt/{sig}/uebergabe", auth=ANMELDUNG).json()
    assert u["ziel"].startswith("http://localhost:8600/?pkg=") and unquote(u["ziel"].split("?pkg=")[1]) == u["pkg"]
    assert u["pkg"].endswith(f"/paket/{u['token']}/ground-package.json") and len(u["token"]) >= 30

    # Die Seite von GroundTunnel holt die Dateien ohne Anmeldung (anderer Ursprung: CORS), nur mit dem Token
    pfad = "/paket/" + u["token"]
    dateien = {}
    for d in u["dateien"]:
        r = client.get(f"{pfad}/{d}")
        assert r.status_code == 200 and r.headers["access-control-allow-origin"] == "*", d
        dateien[d] = r.content
    falsch = client.get(f"/paket/{'x' * 32}/ground-package.json")
    assert falsch.status_code == 404 and falsch.headers["access-control-allow-origin"] == "*"
    assert client.get(f"{pfad}/../projekte").status_code == 404

    manifest = json.loads(dateien[gp.MANIFEST])
    _schema_pruefen(manifest)
    assert manifest["from"] == "ground-model" and manifest["next"] == "ground-tunnel"
    assert manifest["dictionary"] == "ground-dict@0.11" and manifest["crs"] == "EPSG:25832"
    for f in manifest["files"]:
        assert hashlib.sha256(dateien[f["path"]]).hexdigest() == f["sha256"], f["path"]
        if f["type"] == "Thema":
            assert f["rows"] == len(_zeilen(dateien[f["path"]])) and f["thema"] in gp.SPALTEN
    assert dateien["modell/baugrundmodell.ifc"].startswith(b"ISO-10303-21")

    kopf = _zeilen(dateien["themen/bohrungen.csv"])
    profil = _zeilen(dateien["themen/bohrprofile.csv"])
    herkunft = json.loads(dateien["herkunft.json"])
    assert list(kopf[0]) == gp.SPALTEN["bohrungen"] and list(profil[0]) == gp.SPALTEN["bohrprofile"]
    bohrungen = [z for z in kopf if not z["aufschlussart"]]
    assert len(bohrungen) == herkunft["uebersicht"]["bohrungen"] == 12
    assert all(z["rechtswert"] and z["hochwert"] and z["gok_hoehe"] and not z["station"] for z in bohrungen)
    assert herkunft["ruecklink"].endswith(f"#/{sig}/modell") and herkunft["app"] == "ground-model"
    assert not any(h["geprueft"] for h in herkunft["bohrungen"].values())          # demo: nichts geprueft, aber dabei

    # Einheit je Schicht aus dem Modell; die Teile einer Bohrung schliessen ohne Luecke aneinander an
    modell = client.get(f"/api/projekt/{sig}", auth=ANMELDUNG).json()
    einheiten = {e["name"] for e in client.get(f"/api/projekt/{sig}/export/bericht", auth=ANMELDUNG).json()["einheiten"]}
    assert modell["signatur"] == sig and {z["homogenbereich"] for z in profil} <= einheiten | {""}
    b1 = [z for z in profil if z["bohrung_id"] == "B 1"]
    assert float(b1[0]["tiefe_von"]) == 0.0 and all(
        abs(float(a["tiefe_bis"]) - float(b["tiefe_von"])) < 1e-6 for a, b in zip(b1, b1[1:]))
    assert herkunft["bohrungen"]["B 1"]["schichten_geteilt"] >= 1                   # Sand in Sand 1 und Sand 2

    # Sondierungen: Werte je Tiefe in Einheiten des Woerterbuchs; was ohne gelesene Einheit ist, bleibt draussen
    werte = _zeilen(dateien["themen/sondierungen.csv"])
    assert werte and all(z["tiefe"] and (z["spitzenwiderstand"] or z["schlagzahl_n10"]) for z in werte)
    assert any("Einheit nicht gelesen" in h for h in herkunft["uebersicht"]["hinweise"])

    # Dasselbe Paket als ZIP zum Herunterladen (fuer GroundTunnel ohne Verbindung)
    z = zipfile.ZipFile(io.BytesIO(client.get(f"/api/projekt/{sig}/export/groundpackage", auth=ANMELDUNG).content))
    namen = z.namelist()
    assert any(n.endswith("/" + gp.MANIFEST) for n in namen) and len(namen) == len(u["dateien"])
    info = client.get("/api/info", auth=ANMELDUNG).json()
    assert info["groundtunnel"] == "http://localhost:8600" and info["groundml"] == "http://localhost:8700"


def _modell(epsg, bohrungen, flaechen, einheiten=("Sand", "Ton")):
    return SimpleNamespace(epsg=epsg, bohrungen=bohrungen, ausgeschlossen=[],
                           einheiten=[SimpleNamespace(name=n) for n in einheiten], flaechen=flaechen)


def _bohrung(code, x, y, gok, lage="PDF", hoehe="m NHN"):
    return SimpleNamespace(code=code, x=x, y=y, gok=gok, lage=lage, hoehe=hoehe, herkunft="Gutachten", dokument="a.pdf",
                           schichten=[{"von": 0.0, "bis": 4.0, "bodenart": "Sand", "beschreibung": "Sand, kiesig"},
                                      {"von": 4.0, "bis": 9.0, "bodenart": "Ton", "beschreibung": "Ton, steif"}])


def _bauen(m, **kw):
    args = {"projekt": "Tunnel Süd / Los 2", "geprueft": {}, "station_absolut": set(), "sondierungen": [], "ifc": b"ISO",
            "bericht": {}, "version": "t", "signatur": "abc"} | kw
    dateien, uebersicht = gp.bauen(m, **args)
    return dateien, uebersicht, json.loads(dateien[gp.MANIFEST])


def test_lage_und_hoehe_nur_wenn_belegt():
    # Laengsschnitt (Reihe): Station nur, wo sie im Schnitt gesetzt ist; schematisch und lokal ohne Lage
    flaechen = [[50.0, 50.0], [44.0, 44.0], [30.0, 30.0]]          # Sand 50-44, Ton 44-30 an beiden Bohrungen
    m = _modell(None, [_bohrung("B 1", 1250.0, 0.0, 50.0, lage="Reihe (Station im Schnitt gesetzt)"),
                       _bohrung("B 2", 1270.0, 0.0, 50.0, lage="schematisch", hoehe=HOEHE_RELATIV)], flaechen)
    dateien, u, manifest = _bauen(m, station_absolut={"B 1"})
    kopf = {z["bohrung_id"]: z for z in _zeilen(dateien["themen/bohrungen.csv"])}
    assert kopf["B 1"]["station"] == "1250.0" and not kopf["B 1"]["rechtswert"]
    assert not kopf["B 2"]["station"] and not kopf["B 2"]["gok_hoehe"] and kopf["B 1"]["gok_hoehe"] == "50.0"
    assert manifest["crs"] is None and manifest["chainage_axis"] == "laengsschnitt" and manifest["project"] == "tunnel-sued-los-2"
    assert u["lage"] == {"koordinaten": 0, "station": 1, "keine": 1} and u["ohne_gok"] == 1
    _schema_pruefen(manifest)

    # Lokale Koordinaten ohne EPSG: keine Koordinaten im Paket (sie passten zu keiner Trasse)
    m = _modell(None, [_bohrung("B 1", 10.0, 20.0, 50.0)], [[50.0], [44.0], [30.0]])
    dateien, u, manifest = _bauen(m)
    z = _zeilen(dateien["themen/bohrungen.csv"])[0]
    assert not z["rechtswert"] and not z["station"] and u["lage"]["keine"] == 1 and manifest["crs"] is None
    assert any("ohne Lage" in h for h in u["hinweise"])


def test_schicht_wird_an_der_flaeche_der_einheiten_geteilt():
    # GOK 50: Sand bis 46 (4 m), Ton darunter; die PDF-Schicht Sand 0-4 m reicht hier nur bis 3 m in die Einheit Sand
    m = _modell(25832, [_bohrung("B 1", 565000.0, 5933000.0, 50.0)], [[50.0], [47.0], [30.0]])
    dateien, _, manifest = _bauen(m, geprueft={"B 1": True})
    profil = _zeilen(dateien["themen/bohrprofile.csv"])
    teile = [(float(z["tiefe_von"]), float(z["tiefe_bis"]), z["homogenbereich"]) for z in profil]
    assert teile == [(0.0, 3.0, "Sand"), (3.0, 4.0, "Ton"), (4.0, 9.0, "Ton")]
    assert {z["schicht_bezeichnung"] for z in profil[:2]} == {"Sand, kiesig"}
    assert manifest["crs"] == "EPSG:25832"
    # unter der Basis des Modells: ohne Einheit, nicht weggelassen
    assert gp._teile(50.0, 0.0, 25.0, [("Ton", 50.0, 30.0)]) == [(0.0, 20.0, "Ton"), (20.0, 25.0, "")]


def test_sondierwerte_in_einheiten_des_woerterbuchs():
    m = _modell(25832, [_bohrung("B 1", 565000.0, 5933000.0, 50.0)], [[50.0], [44.0], [30.0]])
    sond = [{"code": "CPT 1", "art": "CPT", "werte": [[1.0, 2000.0, 20.0, 1.0], [2.0, 3500.0, None, 1.2]],
             "einheiten": {"q_c": "kPa", "f_s": "kN/m²", "R_f": "%"}, "x": 565010.0, "y": 5933000.0, "epsg": 25832,
             "gok": 50.2, "endtiefe": 2.0, "geprueft": True},
            {"code": "DPH 1", "art": "DPH", "werte": [[0.0, 0.1, "3"], [0.1, 0.2, ">50"]], "einheiten": {},
             "x": None, "y": None, "epsg": None, "gok": None, "endtiefe": 0.2, "geprueft": False},
            {"code": "CPT 2", "art": "CPT", "werte": [[1.0, 5.0, None, None]], "einheiten": {},
             "x": None, "y": None, "epsg": None, "gok": None, "endtiefe": 1.0, "geprueft": False}]
    dateien, u, _ = _bauen(m, sondierungen=sond)
    werte = _zeilen(dateien["themen/sondierungen.csv"])
    cpt = [z for z in werte if z["bohrung_id"] == "CPT 1"]
    assert [z["spitzenwiderstand"] for z in cpt] == ["2.0", "3.5"] and cpt[0]["mantelreibung"] == "0.02"
    assert cpt[0]["aufschlussart"] == "Drucksondierung" and cpt[1]["reibungsverhaeltnis"] == "1.2"
    dph = [z for z in werte if z["bohrung_id"] == "DPH 1"]
    assert [(z["tiefe"], z["schlagzahl_n10"]) for z in dph] == [("0.1", "3.0"), ("0.2", "50.0")]
    kopf = {z["bohrung_id"]: z for z in _zeilen(dateien["themen/bohrungen.csv"])}
    assert kopf["CPT 1"]["rechtswert"] == "565010.0" and not kopf["DPH 1"]["rechtswert"]
    herkunft = json.loads(dateien["herkunft.json"])
    assert herkunft["sondierungen"]["DPH 1"]["zensiert"] == 1 and "CPT 2" not in herkunft["sondierungen"]
    assert any("CPT 2" in h and "q_c (Einheit nicht gelesen)" in h for h in u["hinweise"])


def test_relative_gok_aus_der_echten_kette_ist_keine_hoehe():
    """Der Text der Hoehe kommt vom Modellierer, nicht aus einer Attrappe: ohne GOK im Gutachten setzt er 0 m, und das
    Paket darf diese 0 nicht als Ansatzhoehe weitergeben."""
    from baugrundmodell.einheiten import _vorbereiten
    b = {"code": "B 1", "x": 1.0, "y": 2.0, "gok_nhn": 0.0, "gok_source": "relativ", "crs_epsg": 25832,
         "layers": [{"top_depth": 0.0, "bottom_depth": 5.0, "soil_class": "Sand"}]}
    bohrung = _vorbereiten(b, "x.pdf")
    assert bohrung.hoehe_relativ
    m = _modell(25832, [bohrung], [[0.0], [-5.0], [-20.0]])
    dateien, u, _ = _bauen(m)
    z = _zeilen(dateien["themen/bohrungen.csv"])[0]
    assert z["gok_hoehe"] == "" and u["ohne_gok"] == 1 and any("relativer Ansatzhöhe" in h for h in u["hinweise"])

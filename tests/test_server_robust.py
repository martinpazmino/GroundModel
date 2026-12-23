"""Der Server haelt fremde und kaputte Eingaben aus und verschweigt nichts (D117): Auftraege enden immer, das Modell
bleibt bei vielen Projekten greifbar, gescheiterte Lesestufen sind sichtbar, Loeschen loescht auch die Ablage."""
from __future__ import annotations

import json
import sys
import threading
import time
from pathlib import Path

import pytest

REPO = Path(__file__).resolve().parents[1]
sys.path.insert(0, str(REPO))
pytest.importorskip("fastapi")
from fastapi.testclient import TestClient  # noqa: E402

from server import arbeitsplatz as apl  # noqa: E402
from server.api import app_erstellen  # noqa: E402
from ui import pipeline as pl  # noqa: E402

TALHEIM = REPO / "data" / "beispiele" / "talheim.json"


@pytest.fixture()
def client(tmp_path, monkeypatch):
    monkeypatch.setattr(pl, "ARBEIT", tmp_path)
    with TestClient(app_erstellen(tmp_path)) as c:
        yield c


def warten(client, a):
    for _ in range(600):
        a = client.get(f"/api/auftrag/{a['id'] if 'id' in a else a['auftrag']}").json()
        if a["fertig"]:
            return a
        time.sleep(0.05)
    raise AssertionError(f"Auftrag endet nicht: {a}")


def hochladen(client, obj):
    return warten(client, client.post("/api/gutachten", files={"dateien": ("x.json", json.dumps(obj).encode(), "application/json")}).json())


@pytest.mark.parametrize("aendern, meldung", [
    (lambda b: b.pop("code"), "ohne Bezeichnung"),
    (lambda b: b["layers"][0].update(bottom_depth="drei"), "bottom_depth ist keine Zahl"),
    (lambda b: b.update(layers={}), "keine Liste")])
def test_unvollstaendige_extraktion_gibt_eine_meldung(client, aendern, meldung):
    d = json.loads(TALHEIM.read_text(encoding="utf-8"))
    aendern(d["boreholes"][0])
    a = hochladen(client, d)
    assert a["projekt"] is None and meldung in a["fehler"][0]


def test_auftrag_endet_auch_wenn_das_anlegen_scheitert(client, monkeypatch):
    def kaputt(*_):
        raise RuntimeError("Platte voll")
    monkeypatch.setattr(apl.Arbeitsplatz, "anlegen", kaputt)
    a = hochladen(client, json.loads(TALHEIM.read_text(encoding="utf-8")))
    assert a["projekt"] is None and "Platte voll" in a["fehler"][0]


def test_verdraengtes_modell_bleibt_fuer_den_laufenden_aufruf(tmp_path, monkeypatch):
    """Andere Projekte verdraengen das Modell zwischen Rechnen und Lesen: frueher KeyError, auf der Seite 404."""
    ap = apl.Arbeitsplatz(tmp_path)
    sig = ap.anlegen([json.loads(TALHEIM.read_text(encoding="utf-8"))])
    halt = threading.Event()

    def verdraengen():
        while not halt.is_set():
            with ap._modelle_sperre:
                ap._modelle.clear()
    monkeypatch.setattr(apl.pl, "ifc_bytes", lambda *a, **k: b"ISO-10303-21;")
    t = threading.Thread(target=verdraengen, daemon=True)
    t.start()
    try:
        for art in ("bericht", "einheiten", "ifc"):
            assert ap.export(sig, art)[0]
        assert ap.grundwasser(sig)["fehler"] == "" and ap.ground_paket(sig)[0]
    finally:
        halt.set()
        t.join()


def test_defekter_stand_wird_nicht_ueberschrieben(client, tmp_path):
    sig = client.post("/api/beispiel", json={"name": "talheim"}).json()["projekt"]
    datei = tmp_path / "projekte" / sig / "projekt.json"
    datei.write_text('{"halb": ', encoding="utf-8")
    with TestClient(app_erstellen(tmp_path)) as neu:
        assert neu.post("/api/beispiel", json={"name": "talheim"}).json()["projekt"] == sig
        z = neu.get(f"/api/projekt/{sig}").json()
    assert "projekt.json.defekt" in z["lesefehler"][0]
    assert (datei.parent / "projekt.json.defekt").read_text(encoding="utf-8") == '{"halb": '


def test_gescheiterte_lesestufe_ist_sichtbar_und_wird_nicht_abgelegt(client, tmp_path, monkeypatch):
    pl.extraktor()
    import labor

    def kaputt(*_, **__):
        raise RuntimeError("Tabelle unlesbar")
    monkeypatch.setattr(labor, "lesen", kaputt)
    a = warten(client, client.post("/api/beispiel", json={"name": "pdf"}).json())
    z = client.get(f"/api/projekt/{a['projekt']}").json()
    assert len(z["lesefehler"]) == 1 and "Laborwerte nicht gelesen (RuntimeError: Tabelle unlesbar)" in z["lesefehler"][0]
    assert not list((tmp_path / "json").glob("*.json"))


def test_loeschen_entfernt_die_ablage_nur_ohne_andere_nutzer(client, tmp_path):
    sig = warten(client, client.post("/api/beispiel", json={"name": "pdf"}).json())["projekt"]
    client.get(f"/api/projekt/{sig}/seite/0/0")
    client.post(f"/api/projekt/{sig}/modell")
    docs = json.loads((tmp_path / "projekte" / sig / "docs.json").read_text(encoding="utf-8"))
    docs[0]["boreholes"] = docs[0]["boreholes"][:2]                 # zweites Projekt aus demselben PDF
    zweites = hochladen(client, docs)["projekt"]
    sha = docs[0]["document"]["sha256"][:16]

    def ablage():
        return sorted(f.relative_to(tmp_path).parts[0] for f in tmp_path.rglob("*") if f.is_file() and sha in str(f))
    vorher = ablage()
    assert {"pdf", "json", "web"} <= set(vorher)
    client.delete(f"/api/projekt/{sig}")
    assert ablage() == vorher and not list((tmp_path / "web" / "modelle").glob(f"{sig}_*"))
    client.delete(f"/api/projekt/{zweites}")
    assert ablage() == []


def test_geloeschter_alter_stand_kommt_nicht_wieder(client, tmp_path):
    sig = client.post("/api/beispiel", json={"name": "talheim"}).json()["projekt"]
    alt = tmp_path / "projekte" / f"{sig}.json"
    alt.write_text((tmp_path / "projekte" / sig / "projekt.json").read_text(encoding="utf-8"), encoding="utf-8")
    client.delete(f"/api/projekt/{sig}")
    assert not alt.exists()


def test_grenze_gilt_auch_ohne_angabe_der_groesse(tmp_path):
    def stuecke():
        yield b'--g\r\nContent-Disposition: form-data; name="dateien"; filename="a.json"\r\n\r\n'
        for _ in range(40):
            yield b" " * 100_000
        yield b"\r\n--g--\r\n"
    with TestClient(app_erstellen(tmp_path, max_mb=1)) as c:
        r = c.post("/api/gutachten", content=stuecke(), headers={"content-type": "multipart/form-data; boundary=g"})
        assert r.status_code == 413 and "zu groß" in r.json()["detail"]
        assert c.get("/gesund").status_code == 200


def test_schreiben_von_fremden_seiten(client):
    sig = client.post("/api/beispiel", json={"name": "talheim"}, headers={"sec-fetch-site": "same-origin"}).json()["projekt"]
    for woher in ("cross-site", "same-site"):
        assert client.delete(f"/api/projekt/{sig}", headers={"sec-fetch-site": woher}).status_code == 403
    assert client.get(f"/api/projekt/{sig}", headers={"sec-fetch-site": "cross-site"}).status_code == 200


def test_viewer_ifc_kennt_die_pruefhaken(client):
    sig = client.post("/api/beispiel", json={"name": "talheim"}).json()["projekt"]
    vorher = client.post(f"/api/projekt/{sig}/modell").json()["ifc"]
    client.post(f"/api/projekt/{sig}/aendern", json={"ops": [{"op": "alle_pruefen", "wert": True}]})
    assert client.post(f"/api/projekt/{sig}/modell").json()["ifc"] != vorher

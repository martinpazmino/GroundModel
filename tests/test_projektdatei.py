"""Projektdatei (D122): dasselbe Projekt auf einem anderen Rechner, nichts Fremdes am falschen Ort, nichts ueberschrieben."""
import hashlib
import io
import json
import zipfile

import pymupdf
import pytest
from fastapi.testclient import TestClient

from server import projektdatei as pd
from server.api import app_erstellen
from test_verlauf import PLAN, aendern, bid, eintraege, mit_plan, oeffnen


@pytest.fixture
def client(tmp_path):
    return TestClient(app_erstellen(tmp_path / "hier"))


@pytest.fixture
def dort(tmp_path, client):
    """Ein anderer Rechner: eigener Arbeitsordner. Die App merkt sich den Ordner je Prozess, darum erst beim Wechsel."""
    def wechseln():
        return TestClient(app_erstellen(tmp_path / "dort"))
    return wechseln


def sichern(client, sig, pdf=False):
    r = client.get(f"/api/projekt/{sig}/projektdatei", params={"pdf": pdf})
    assert r.status_code == 200, r.text
    assert int(r.headers["content-length"]) == len(r.content)
    return r


def laden(client, daten, status=200):
    r = client.post("/api/projektdatei", files={"datei": ("p.groundmodel.zip", daten, "application/zip")})
    assert r.status_code == status, r.text
    return r.json()


def vergleichbar(z):
    """Zustand ohne das, was nur dieser Rechner hat: das gerechnete IFC und die abgelegten PDFs."""
    z = json.loads(json.dumps(z))
    z["modell"].update(ifc=None, aktuell=None)
    for d in z["dokumente"]:
        d["pdf"] = None
    return z


@pytest.mark.parametrize("name", ["beispielvortrieb", "berlin", "talheim", "demo", "trasse"])
def test_dasselbe_projekt_auf_einem_anderen_rechner(client, dort, name):
    sig = oeffnen(client, name)
    if name == "berlin":
        mit_plan(client, sig)
        aendern(client, sig, {"op": "lage", "id": bid(client, sig, "S2a"), "x": 394810.0, "y": 5818420.0})
    if name == "talheim":
        aendern(client, sig, {"op": "lage_modus", "wert": "reihe"})
    aendern(client, sig, {"op": "alle_pruefen", "wert": True}, {"op": "einstellungen", "methode": "tps"})
    client.post(f"/api/projekt/{sig}/einchecken", json={"kommentar": "für den anderen Rechner"})
    m1 = client.post(f"/api/projekt/{sig}/modell").json()
    z1, verlauf1, datei = client.get(f"/api/projekt/{sig}").json(), eintraege(client, sig), sichern(client, sig)
    assert ".groundmodel.zip" in datei.headers["content-disposition"]
    andere = dort()
    r = laden(andere, datei.content)
    assert r["projekt"] == sig and r["hinweise"] == [] and r["schritt"] == z1["schritt"]
    m2 = andere.post(f"/api/projekt/{sig}/modell").json()
    z2 = andere.get(f"/api/projekt/{sig}").json()
    assert vergleichbar(z2) == vergleichbar(z1)
    assert m2["bericht"] == m1["bericht"] and m2["schluessel"] == m1["schluessel"]
    v = eintraege(andere, sig)
    assert v[1:] == verlauf1 and v[0]["text"].startswith("Projektdatei geöffnet (gesichert ")
    if name == "berlin":
        assert andere.get(z2["unterlage"]["url"]).content == client.get(z1["unterlage"]["url"]).content
        fehler = andere.post(f"/api/projekt/{sig}/unterlage/seite", json={"seite": 0, "art": "schnitt"})
        assert fehler.status_code == 400 and "neu laden" in fehler.json()["detail"]


def test_gelaende_gebaeude_und_bohrungen_der_laender_gehen_mit(client, dort, tmp_path):
    import numpy as np
    sig = oeffnen(client, "berlin")
    kachel = "\n".join(f"{x} {y} 34.5" for y in range(5818200, 5818620, 20) for x in range(394500, 395120, 20))
    r = client.post(f"/api/projekt/{sig}/dgm", files={"dateien": ("dgm.xyz", kachel.encode(), "text/plain")}, data={"epsg": "25833"})
    assert r.status_code == 200, r.text
    ordner = tmp_path / "hier" / "projekte" / sig
    fremd = {"document": {"file": "Bohrungen der Länder (SGD)", "sha256": "", "parser_version": "sgd", "pages": None}, "soundings": {},
             "boreholes": [{"code": "L1", "x": 394800.0, "y": 5818400.0, "crs_epsg": 25833, "gok_nhn": 34.0, "herkunft": "Berlin",
                            "layers": [{"top_depth": 0.0, "bottom_depth": 5.0, "soil_class": "Sand"}]}]}
    (ordner / "fremd.json").write_text(json.dumps(fremd), encoding="utf-8")
    client = TestClient(app_erstellen(tmp_path / "hier"))
    z1 = client.get(f"/api/projekt/{sig}").json()
    assert z1["gelaende"]["pruefung"] and any(b["code"] == "L1" for b in z1["bohrungen"])
    daten = sichern(client, sig).content
    andere = dort()
    laden(andere, daten)
    assert vergleichbar(andere.get(f"/api/projekt/{sig}").json()) == vergleichbar(z1)
    assert (np.load(tmp_path / "dort/projekte" / sig / "dgm.npy") == np.load(ordner / "dgm.npy")).all()


def test_pdfs_nur_auf_wunsch(client, dort, tmp_path):
    a = client.post("/api/beispiel", json={"name": "pdf"}).json()["auftrag"]
    while not (stand := client.get(f"/api/auftrag/{a}").json())["fertig"]:
        pass
    sig = stand["projekt"]
    mit_plan(client, sig)
    ohne, mit = sichern(client, sig).content, sichern(client, sig, pdf=True).content
    assert not [n for n in zipfile.ZipFile(io.BytesIO(ohne)).namelist() if n.endswith(".pdf")] and b"%PDF" not in ohne
    andere = dort()
    r = laden(andere, ohne)
    assert "synthetisch_bohrprofil.pdf" in r["hinweise"][0] and not andere.get(f"/api/projekt/{sig}").json()["dokumente"][0]["pdf"]
    andere.delete(f"/api/projekt/{sig}")
    assert laden(andere, mit)["hinweise"] == [] and andere.get(f"/api/projekt/{sig}").json()["dokumente"][0]["pdf"]
    assert andere.get(andere.get(f"/api/projekt/{sig}/seite/0/0").json()["url"]).status_code == 200
    assert andere.post(f"/api/projekt/{sig}/unterlage/seite", json={"seite": 0, "art": "schnitt"}).status_code == 200
    andere.delete(f"/api/projekt/{sig}")                     # und beim Loeschen geht alles wieder mit
    assert not [f for f in (tmp_path / "dort").rglob("*") if f.is_file()]


def test_kein_pfad_dieses_rechners_in_der_datei(client, tmp_path):
    sig = oeffnen(client, "berlin")
    mit_plan(client, sig)
    with zipfile.ZipFile(io.BytesIO(sichern(client, sig, pdf=True).content)) as z:
        for n in z.namelist():
            if n.endswith((".json", ".jsonl")):
                assert str(tmp_path) not in z.read(n).decode("utf-8"), n


def test_vorhandenes_projekt_bleibt(client):
    sig = oeffnen(client, "talheim")
    daten = sichern(client, sig).content
    aendern(client, sig, {"op": "alle_pruefen", "wert": True})
    vorher = client.get(f"/api/projekt/{sig}").json()
    fehler = laden(client, daten, status=400)["detail"]
    assert "gibt es hier schon" in fehler and "nicht überschrieben" in fehler
    assert client.get(f"/api/projekt/{sig}").json() == vorher


# ---------------------------------------------------------------- manipulierte Dateien
def packen(teile: dict[str, bytes], **kopf) -> bytes:
    """ZIP mit stimmiger Liste: wer eine Datei absichtlich aendert, passt auch die Liste an."""
    liste = {"projektdatei": pd.FORMAT, "app": "ground-model", "version": "3.0", "gesichert": "2026-12-24T10:00:00Z", "ohne_pdf": [],
             "dateien": [{"path": n, "bytes": len(d), "sha256": hashlib.sha256(d).hexdigest()} for n, d in teile.items()], **kopf}
    aus = io.BytesIO()
    with zipfile.ZipFile(aus, "w") as z:
        for n, d in teile.items():
            z.writestr(n, d)
        z.writestr(pd.LISTE, json.dumps(liste))
    return aus.getvalue()


@pytest.fixture
def teile(client):
    sig = oeffnen(client, "berlin")
    mit_plan(client, sig)
    with zipfile.ZipFile(io.BytesIO(sichern(client, sig, pdf=True).content)) as z:
        t = {n: z.read(n) for n in z.namelist() if n != pd.LISTE}
    client.delete(f"/api/projekt/{sig}")
    return t


def geaendert(teile, name, wie):
    obj = json.loads(teile[name])
    wie(obj)
    return {**teile, name: json.dumps(obj).encode()}


def _setzen(*weg, wert):
    def f(obj):
        for k in weg[:-1]:
            obj = obj[k]
        obj[weg[-1]] = wert
    return f


STAND, DOCS = "projekt/projekt.json", "projekt/docs.json"
BOESE = {
    "Kennung des Gutachtens": (lambda t: geaendert(t, DOCS, _setzen(0, "document", "sha256", wert="../../x")), "keine Prüfsumme"),
    "Unterlage zeigt hinaus": (lambda t: geaendert(t, STAND, _setzen("unterlage", "sha", wert="../../../x")), "Unterlage nicht lesbar"),
    "Seite ist ein Pfad": (lambda t: geaendert(t, STAND, _setzen("unterlage", "seite", wert="/../x")), "Unterlage nicht lesbar"),
    "Feld einer neueren Version": (lambda t: geaendert(t, STAND, _setzen("neues_feld", wert=1)), "neueren Version"),
    "Bohrungen kein Verzeichnis": (lambda t: geaendert(t, STAND, _setzen("bohrung", wert=[1])), "nicht lesbar"),
    "Skript als Link": (lambda t: geaendert(t, STAND, _setzen("gebaeude", wert={"quelle": {"dienste": [{"beleg": "javascript:alert(1)"}]}}))
                        | {"projekt/gebaeude.json": b"{}"}, "kein Weblink"),
    "Skript in der Abfrage": (lambda t: t | {"projekt/sgd.json": b'{"treffer": [{"profil": " javascript:alert(1)"}]}'}, "kein Weblink"),
    "DGM ohne Raster": (lambda t: geaendert(t, STAND, _setzen("dgm", wert={"datei": "../../x.npy"})), "fehlt: projekt/dgm.npy"),
    "DGM mit Objekten": (lambda t: geaendert(t, STAND, _setzen("dgm", wert={"zeilen": 1, "spalten": 1})) | {"projekt/dgm.npy": b"\x80\x04N."},
                         "nicht lesbar"),
    "fremder Name": (lambda t: t | {"../../boese.py": b"x"}, "gehört nicht in ein Projekt"),
    "Datei des Rechners": (lambda t: t | {"projekt/docs.json.defekt": b"x"}, "gehört nicht in ein Projekt"),
    "fremdes Gutachten": (lambda t: t | {f"gutachten/{'a' * 64}.pdf": b"%PDF-"}, "gehört nicht zu diesem Projekt"),
    "anderer Plan": (lambda t: t | {"plan/plan.pdf": b"%PDF-anderer"}, "gehört nicht zu dieser Unterlage"),
    "Bild ist keines": (lambda t: t | {"plan/bild.png": b"<script>"}, "kein Bild"),
    "ohne Stand": (lambda t: {n: d for n, d in t.items() if n != STAND}, f"fehlt: {STAND}"),
}


@pytest.mark.parametrize("fall", BOESE)
def test_manipulierte_datei_legt_nichts_ab(client, tmp_path, teile, fall):
    wie, meldung = BOESE[fall]
    vorher = sorted(f for f in tmp_path.rglob("*") if f.is_file())
    assert meldung in laden(client, packen(wie(teile)), status=400)["detail"]
    assert sorted(f for f in tmp_path.rglob("*") if f.is_file()) == vorher and client.get("/api/projekte").json() == []
    assert laden(client, packen(teile))["projekt"]              # die unveraenderte geht danach auf


def test_kennung_im_stand_bestimmt_keinen_dateinamen(client, tmp_path, teile):
    sig = laden(client, packen(geaendert(teile, STAND, _setzen("signatur", wert="../../../x"))))["projekt"]
    assert client.post(f"/api/projekt/{sig}/modell").json()["ifc"].startswith(f"/dateien/modelle/{sig}_")


def test_beschaedigt_zu_gross_oder_etwas_anderes(client, tmp_path, teile):
    daten = bytearray(packen(teile))
    daten[daten.index(teile[DOCS][:40]) + 100] ^= 1
    fehler = laden(client, bytes(daten), status=400)["detail"]
    assert "CRC" in fehler or "Prüfsumme" in fehler
    assert "ZIP nicht lesbar" in laden(client, b"etwas anderes", status=400)["detail"]
    assert "GroundTunnel" in laden(client, packen({}, projektdatei="groundtunnel-projekt/0.1"), status=400)["detail"]
    assert "kennt diese Version nicht" in laden(client, packen(teile, projektdatei="groundmodel-projekt/1.0"), status=400)["detail"]
    klein = TestClient(app_erstellen(tmp_path / "klein", max_mb=0.2))
    aus = io.BytesIO()
    with zipfile.ZipFile(aus, "w", zipfile.ZIP_DEFLATED) as z:
        z.writestr("projekt/verlauf.jsonl", b"\n" * 5_000_000)
        z.writestr(STAND, "{}")
        z.writestr(DOCS, "[]")
        z.writestr(pd.LISTE, json.dumps({"projektdatei": pd.FORMAT, "dateien": [
            {"path": "projekt/verlauf.jsonl", "bytes": 5_000_000, "sha256": ""}, {"path": STAND, "bytes": 2, "sha256": ""},
            {"path": DOCS, "bytes": 2, "sha256": ""}]}))
    assert len(aus.getvalue()) < 100_000 and "größer als 2 MB" in laden(klein, aus.getvalue(), status=400)["detail"]


def test_andere_version_wird_genannt(client, teile):
    assert "gesichert mit GroundModel 2.9" in laden(client, packen(teile, version="2.9"))["hinweise"][0]


def test_paket_fuer_groundtunnel_ist_keine_projektdatei(client):
    sig = oeffnen(client, "talheim")
    paket = client.get(f"/api/projekt/{sig}/export/groundpackage").content
    assert "Paket für GroundTunnel" in laden(client, paket, status=400)["detail"]

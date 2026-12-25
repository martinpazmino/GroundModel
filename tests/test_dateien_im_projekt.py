"""Was von aussen kommt, zeigt nur auf eigene Dateien, und beim Loeschen bleibt kein Text des Gutachtens zurueck (D121)."""
import json
import os

import pymupdf
import pytest
from fastapi.testclient import TestClient

from server.api import app_erstellen
from server.arbeitsplatz import extraktion_aus_json
from ui import pipeline as pl

SHA = "ab" * 32


@pytest.fixture
def client(tmp_path):
    return TestClient(app_erstellen(tmp_path))


def pdf(text="Seite", breite=300):
    d = pymupdf.open()
    d.new_page(width=breite, height=200).insert_text((20, 40), text)
    return d.tobytes()


def extraktion(sha):
    return {"document": {"file": "a.pdf", "sha256": sha, "pages": 1}, "boreholes": [
        {"code": "B1", "gok_nhn": 10.0, "layers": [{"top_depth": 0.0, "bottom_depth": 2.0, "description": "Sand"}]}]}


@pytest.mark.parametrize("sha", ["../unterlagen", "../../geheim", "/tmp", "ab" * 8, "AB" * 32, SHA + "/..", 7])
def test_kennung_einer_fremden_datei_zeigt_nirgendwohin(tmp_path, sha):
    """Die Kennung wird Teil eines Pfads: nur eine Pruefsumme ist eine."""
    client = TestClient(app_erstellen(tmp_path / "arbeit"))
    for ordner in ("arbeit/unterlagen", "arbeit/pdf", "geheim"):
        (tmp_path / ordner).mkdir(parents=True, exist_ok=True)
        (tmp_path / ordner / "fremd.pdf").write_bytes(pdf("fremd"))
    assert pl.pdf_pfad({"sha256": sha}) is None
    with pytest.raises(ValueError, match="keine Prüfsumme"):
        extraktion_aus_json(json.dumps(extraktion(sha)).encode())
    # ein Projekt von frueher traegt die Kennung schon: die Seite gibt es dann nicht
    ap = client.app.state.arbeitsplatz
    sig = ap.anlegen([extraktion(sha)])
    assert client.get(f"/api/projekt/{sig}/seite/0/0").status_code == 404


@pytest.mark.parametrize("sha", [SHA, "", None])
def test_pruefsumme_oder_keine_ist_gueltig(sha):
    assert extraktion_aus_json(json.dumps(extraktion(sha)).encode())[0]["document"]["sha256"] == sha


class Lesemodul:
    """Steht fuer den Extraktor: liest nichts und legt nur ab, was die Texterkennung je Seitenbild ablegt."""

    def __init__(self, orte):
        self.RULES, self.pymupdf, self.primitives, self.orte = {"ocr": 0, "ocr_supplement": 0}, pymupdf, None, orte

    def extract(self, pfad):
        ort = pl.Path(os.environ["GEO_OCR_CACHE"])
        ort.mkdir(parents=True, exist_ok=True)
        (ort / ("c" * 32 + "_300.json")).write_text('["Text des Gutachtens"]')
        self.orte.append(ort)
        return [], []

    def to_canonical(self, pfad, bohrungen, dph):
        sha = pl.hashlib.sha256(pfad.read_bytes()).hexdigest()
        return extraktion(sha)


@pytest.fixture
def ohne_stufen(monkeypatch):
    orte = []
    monkeypatch.delenv("GEO_OCR_CACHE", raising=False)
    monkeypatch.setattr(pl, "extraktor", lambda m=Lesemodul(orte): m)
    for stufe in ("kennwerte_lesen", "homogenbereiche_lesen", "labor_lesen", "sondierungen_lesen"):
        monkeypatch.setattr(pl, stufe, lambda *a, **k: [])
    for stufe in ("wassertabelle_einarbeiten", "koordinatentabelle_einarbeiten"):
        monkeypatch.setattr(pl, stufe, lambda *a, **k: None)
    return orte


def test_erkannter_text_geht_mit_dem_projekt(client, tmp_path, ohne_stufen):
    ap = client.app.state.arbeitsplatz
    a, b = (ap.anlegen([pl.pdf_extrahieren(f"{n}.pdf", pdf(n), True)]) for n in ("eins", "zwei"))
    alt = tmp_path / "ocr" / ("d" * 32 + "_200.json")                 # Ablage frueherer Staende: ohne Zuordnung
    alt.write_text("[]")
    fremd = tmp_path / "ocr" / "notiz.txt"
    fremd.write_text("nicht von der App")
    ort_a, ort_b = ohne_stufen
    assert ort_a != ort_b and ort_a.parent == ort_b.parent == tmp_path / "ocr" and "GEO_OCR_CACHE" not in os.environ
    ap.loeschen(a)
    assert not ort_a.exists() and list(ort_b.glob("*.json")) and not alt.exists() and fremd.exists()
    ap.loeschen(b)
    assert not ort_b.exists()


def test_eigener_ordner_der_texterkennung_bleibt(client, tmp_path, ohne_stufen, monkeypatch):
    """GEO_OCR_CACHE setzt der Nutzer (Regression, eigener Platz): die App legt dort ab und raeumt dort nicht auf."""
    monkeypatch.setenv("GEO_OCR_CACHE", str(tmp_path / "meiner"))
    ap = client.app.state.arbeitsplatz
    ap.loeschen(ap.anlegen([pl.pdf_extrahieren("eins.pdf", pdf("eins"), True)]))
    assert ohne_stufen == [tmp_path / "meiner"] and list((tmp_path / "meiner").glob("*.json"))

"""Ablauf v2 ohne Oberflaeche: PDF -> kanonisches JSON (Extraktion v4) -> Pruefung/Korrekturen -> Baugrundmodell (IFC).

Die Extraktion bleibt in services/extractor/prototyp_v4.py (Regressionsreferenz, docs/17); der
Modellierer in services/modeler (docs/18). Hier nur Verdrahtung, Korrekturen des Nutzers und
Fortschritt; jede Korrektur wird im JSON markiert (coord_source/gok_source), nie still uebernommen.
"""
from __future__ import annotations

import hashlib
import importlib.util
import json
import os
import re
import sys
import tempfile
from contextlib import contextmanager
from dataclasses import dataclass
from pathlib import Path
from typing import Callable

REPO = Path(__file__).resolve().parents[1]
EXTRAKTOR = REPO / "services" / "extractor" / "prototyp_v4.py"
BEISPIELE = REPO / "data" / "beispiele"
sys.path.insert(0, str(REPO / "services" / "modeler"))
sys.path.insert(0, str(REPO / "services" / "analyse"))

from baugrundmodell.einheiten import einheiten_aus_vorgabe  # noqa: E402
from baugrundmodell.modell import bauen, bericht, ifc_schreiben  # noqa: E402

# Arbeitsordner (Zwischenablage, Projekte); mit GEO_AGENT_ARBEIT an einen festen Ort legbar
ARBEIT = Path(os.environ.get("GEO_AGENT_ARBEIT") or Path(tempfile.gettempdir()) / "geo_agent")
_modul = None


def extraktor():
    """prototyp_v4 einmal laden (er haengt seinen Ordner selbst an sys.path)."""
    global _modul
    if _modul is None:
        spec = importlib.util.spec_from_file_location("prototyp_v4", EXTRAKTOR)
        _modul = importlib.util.module_from_spec(spec)
        sys.modules["prototyp_v4"] = _modul
        spec.loader.exec_module(_modul)
    return _modul


def ocr_verfuegbar() -> bool:
    return importlib.util.find_spec("rapidocr_onnxruntime") is not None


def _extraktor_stand() -> str:
    """Fingerabdruck des Extraktors: aendert er sich, wird neu extrahiert."""
    h = hashlib.sha256()
    for f in sorted(EXTRAKTOR.parent.glob("prototyp_v*.py")) + [EXTRAKTOR.parent / "kennwerte.py",
                                                                 EXTRAKTOR.parent / "homogenbereiche_text.py",
                                                                 EXTRAKTOR.parent / "labor.py",
                                                                 EXTRAKTOR.parent / "textebene.py",
                                                                 EXTRAKTOR.parent / "wassertabelle.py",
                                                                 EXTRAKTOR.parent / "koordinatentabelle.py",
                                                                 EXTRAKTOR.parent / "sondierungen.py",
                                                                 REPO / "geo_agent" / "soil.py"]:
        h.update(f.read_bytes())
    return h.hexdigest()[:12]


def _stufe_gescheitert(doc: dict | None, stufe: str, err: Exception) -> None:
    """Eine Stufe neben den Bohrungen ist gescheitert: im Protokoll und im Dokument (stufen_fehler). Sonst saehe ihr
    leeres Ergebnis aus wie "das Gutachten hat keine" (D117)."""
    print(f"{stufe} nicht gelesen: {type(err).__name__}: {err}", file=sys.stderr)
    if doc is not None:
        doc.setdefault("stufen_fehler", []).append({"stufe": stufe, "fehler": f"{type(err).__name__}: {err}"})


def kennwerte_lesen(pdf: Path, ocr: bool = True, doc: dict | None = None) -> list[dict]:
    """Bodenkennwerte aus dem Text des Gutachtens (services/extractor/kennwerte.py); ein Fehler dort haelt die
    Extraktion der Bohrungen nicht auf (leere Liste, im Protokoll)."""
    extraktor()                                       # legt den Ordner des Extraktors auf sys.path
    try:
        import kennwerte
        return kennwerte.lesen(pdf, ocr=ocr)
    except Exception as err:                          # noqa: BLE001 - die Bohrungen gehen vor
        _stufe_gescheitert(doc, "Kennwerte", err)
        return []


def wassertabelle_einarbeiten(doc: dict, pdf: Path, ocr: bool = True) -> None:
    """Wasserstands-Tabellen (services/extractor/wassertabelle.py) lesen und in die Staende der Bohrungen fuehren;
    die Zeilen stehen auch im Dokument ('wassertabelle'). Ein Fehler dort haelt die Extraktion nicht auf."""
    extraktor()
    try:
        import wassertabelle
        doc["wassertabelle"] = wassertabelle.lesen(pdf, ocr=ocr)
        wassertabelle.einarbeiten(doc, doc["wassertabelle"])
    except Exception as err:                          # noqa: BLE001 - die Bohrungen gehen vor
        doc.setdefault("wassertabelle", [])
        _stufe_gescheitert(doc, "Wasserstands-Tabelle", err)


def koordinatentabelle_einarbeiten(doc: dict, pdf: Path, ocr: bool = True) -> None:
    """Koordinatenlisten des Berichts (services/extractor/koordinatentabelle.py): Lage und GOK der Bohrungen und
    Sondierungen, wo sie fehlen; die Zeilen stehen auch im Dokument ('koordinatentabelle'). Ein Fehler dort haelt die
    Extraktion nicht auf."""
    extraktor()
    try:
        import koordinatentabelle
        doc["koordinatentabelle"] = koordinatentabelle.lesen(pdf, ocr=ocr)
        koordinatentabelle.einarbeiten(doc, doc["koordinatentabelle"])
    except Exception as err:                          # noqa: BLE001 - die Bohrungen gehen vor
        doc.setdefault("koordinatentabelle", [])
        _stufe_gescheitert(doc, "Koordinatenliste", err)


def labor_lesen(pdf: Path, ocr: bool = True, doc: dict | None = None) -> list[dict]:
    """Laborversuche aus den Anlagen (services/extractor/labor.py); ein Fehler dort haelt die Extraktion nicht auf."""
    extraktor()
    try:
        import labor
        return labor.lesen(pdf, ocr=ocr)
    except Exception as err:                          # noqa: BLE001 - die Bohrungen gehen vor
        _stufe_gescheitert(doc, "Laborwerte", err)
        return []


def sondierungen_lesen(pdf: Path, ocr: bool = True, doc: dict | None = None) -> list[dict]:
    """Sondierungen DPH/CPT (services/extractor/sondierungen.py, Issue #27); ein Fehler dort haelt die Extraktion
    nicht auf."""
    extraktor()
    try:
        import sondierungen
        return sondierungen.lesen(pdf, ocr=ocr)
    except Exception as err:                          # noqa: BLE001 - die Bohrungen gehen vor
        _stufe_gescheitert(doc, "Sondierungen", err)
        return []


def homogenbereiche_lesen(pdf: Path, ocr: bool = True, doc: dict | None = None) -> list[dict]:
    """Homogenbereiche, die der Gutachter festlegt (services/extractor/homogenbereiche_text.py); ein Fehler dort haelt
    die Extraktion nicht auf."""
    extraktor()
    try:
        import homogenbereiche_text
        return homogenbereiche_text.lesen(pdf, ocr=ocr)
    except Exception as err:                          # noqa: BLE001 - die Bohrungen gehen vor
        _stufe_gescheitert(doc, "Homogenbereiche", err)
        return []


PRUEFSUMME = re.compile(r"[0-9a-f]{64}")


def ist_pruefsumme(w) -> bool:
    """sha256, wie die App es schreibt. Es wird Teil von Pfaden der Ablage: etwas anderes darf dort nicht stehen (D121)."""
    return isinstance(w, str) and PRUEFSUMME.fullmatch(w) is not None


@contextmanager
def _ocr_ablage(sha: str):
    """Erkannter Text je Seitenbild, je PDF in seinem Ordner: er geht mit dem PDF, wenn das Projekt geloescht wird
    (D121). Hat der Nutzer GEO_OCR_CACHE gesetzt, gilt sein Ordner, und die App raeumt dort nicht auf."""
    if os.environ.get("GEO_OCR_CACHE"):
        yield
        return
    os.environ["GEO_OCR_CACHE"] = str(ARBEIT / "ocr" / sha[:16])
    try:
        yield
    finally:
        os.environ.pop("GEO_OCR_CACHE", None)


def pdf_name(name: str) -> str:
    """Dateiname eines Gutachtens in der Ablage: nur Buchstaben, Ziffern, Punkt und Strich."""
    return re.sub(r"[^\w.\-]+", "_", Path(name).name) or "dokument.pdf"


def pdf_extrahieren(name: str, daten: bytes, ocr: bool = True,
                    fortschritt: Callable[[int, int, str], None] | None = None) -> dict:
    """Ein PDF -> kanonisches JSON (auf der Platte zwischengespeichert). fortschritt(seite, seiten, klasse)."""
    sha = hashlib.sha256(daten).hexdigest()
    ablage = ARBEIT / "json" / f"{sha[:24]}_{int(bool(ocr))}_{_extraktor_stand()}.json"
    if ablage.exists():
        doc = json.loads(ablage.read_text(encoding="utf-8"))
        doc["document"]["file"] = Path(name).name
        return doc
    ziel = ARBEIT / "pdf" / sha[:16] / pdf_name(name)
    ziel.parent.mkdir(parents=True, exist_ok=True)
    if not ziel.exists():
        ziel.write_bytes(daten)
    mod = extraktor()
    original = mod.primitives
    seiten = mod.pymupdf.open(ziel).page_count
    zaehler = {"n": 0}

    def mit_fortschritt(page):                       # Fortschritt ohne Eingriff in den Extraktor
        ergebnis = original(page)
        if page.number + 1 > zaehler["n"]:
            zaehler["n"] = page.number + 1
            if fortschritt:
                fortschritt(zaehler["n"], seiten, ergebnis[-1])
        return ergebnis

    alt_ocr = mod.RULES["ocr"], mod.RULES["ocr_supplement"]
    mod.RULES["ocr"] = mod.RULES["ocr_supplement"] = bool(ocr)
    mod.primitives = mit_fortschritt
    try:
        with _ocr_ablage(sha):
            bohrungen, dph = mod.extract(ziel)
            doc = mod.to_canonical(ziel, bohrungen, dph)
            doc["kennwerte"] = kennwerte_lesen(ziel, bool(ocr), doc)        # eigene Stufe (Issue #18), prototyp_v4 unberuehrt
            doc["homogenbereiche_gutachten"] = homogenbereiche_lesen(ziel, bool(ocr), doc)   # Bereiche des Gutachters (Issue #21)
            doc["labor"] = labor_lesen(ziel, bool(ocr), doc)                # Laborblaetter der Anlagen (Issue #18)
            wassertabelle_einarbeiten(doc, ziel, bool(ocr))           # Wasserstands-Tabellen des Berichts (Issue #26)
            doc["sondierungen"] = sondierungen_lesen(ziel, bool(ocr), doc)  # DPH/CPT, eigene Stufe (Issue #27)
            koordinatentabelle_einarbeiten(doc, ziel, bool(ocr))      # Koordinatenlisten des Berichts (#16): Lage, GOK
    finally:
        mod.primitives = original
        mod.RULES["ocr"], mod.RULES["ocr_supplement"] = alt_ocr
    doc["document"]["file"] = Path(name).name
    if doc.get("stufen_fehler"):                      # nicht ablegen: beim naechsten Mal wird neu gelesen
        return doc
    ablage.parent.mkdir(parents=True, exist_ok=True)
    ablage.write_text(json.dumps(doc, ensure_ascii=False), encoding="utf-8")
    return doc


def pdf_pfad(dokument: dict) -> Path | None:
    """Abgelegtes Gutachten-PDF eines Dokuments (beim Extrahieren unter ARBEIT/pdf/<sha>/ gespeichert)."""
    sha = dokument.get("sha256")
    if not ist_pruefsumme(sha):                       # aus einer fremden Datei: "../unterlagen" waere ein Pfad
        return None
    ordner = ARBEIT / "pdf" / sha[:16]
    if not ordner.is_dir():
        return None
    return next(iter(sorted(ordner.glob("*.pdf"))), None)


def ist_extrahiert(daten: bytes, ocr: bool) -> bool:
    sha = hashlib.sha256(daten).hexdigest()
    return (ARBEIT / "json" / f"{sha[:24]}_{int(bool(ocr))}_{_extraktor_stand()}.json").exists()


# ---------------------------------------------------------------- Modell
@dataclass
class Ergebnis:
    ifc: bytes
    bericht: dict
    farben: dict[str, str]


def implizit_verfuegbar() -> bool:
    """GemPy installiert? Dann ist die Methode "implizit" beim Modellierer angemeldet (docs/27 G3)."""
    try:
        from baugrundanalyse import implizit
    except ImportError:
        return False
    return implizit.registrieren()


def modell_bauen(docs: list[dict], vorgabe: list[dict] | None = None, methode: str = "idw",
                 puffer: float | None = None, raster: float | None = None, basis: float | None = None,
                 ursprung: tuple[float, float] | None = None, gelaende=None, gelaende_info: dict | None = None,
                 orientierung: dict[str, dict] | None = None,
                 sondierungen_stuetzpunkte: bool = False,
                 zusatz_stuetzpunkte: list[dict] | None = None, abschnitt_m: float | None = None):
    """Nur die Geometrie (teuer bei Trassen); das IFC schreibt ifc_bytes. gelaende: DGM-Raster fuer die Oberkante.
    methode "implizit": GemPy (docs/27 G3), nur wenn installiert."""
    if methode == "implizit" and not implizit_verfuegbar():
        raise ValueError("Interpolation implizit braucht GemPy (pip install -r requirements-analyse.txt) – "
                         "unter Erweitert IDW oder Dünnplatten-Spline wählen")
    return bauen(docs, einheiten_aus_vorgabe(vorgabe) if vorgabe else None, methode, raster, puffer, basis, ursprung,
                 gelaende=gelaende, gelaende_info=gelaende_info, orientierung=orientierung,
                 sondierungen_stuetzpunkte=sondierungen_stuetzpunkte, zusatz_stuetzpunkte=zusatz_stuetzpunkte,
                 abschnitt_m=abschnitt_m)


def ifc_bytes(m, docs: list[dict], pruefstand: str | None = None, durchmesser: float | None = None,
              durchmesser_je: dict[str, float] | None = None, gebaeude: list[dict] | None = None,
              gebaeude_info: dict | None = None, homogenbereiche: dict | None = None,
              nur_homogenbereiche: str | None = None, bodenkennwerte: dict | None = None,
              sondierungen: list[dict] | None = None) -> bytes:
    ARBEIT.mkdir(parents=True, exist_ok=True)
    with tempfile.NamedTemporaryFile(suffix=".ifc", dir=ARBEIT, delete=False) as fh:
        pfad = Path(fh.name)
    try:
        ifc_schreiben(m, pfad, docs, pruefstand=pruefstand, durchmesser=durchmesser, durchmesser_je=durchmesser_je,
                      gebaeude=gebaeude, gebaeude_info=gebaeude_info, homogenbereiche=homogenbereiche,
                      nur_homogenbereiche=nur_homogenbereiche, bodenkennwerte=bodenkennwerte,
                      sondierungen=sondierungen)
        return pfad.read_bytes()
    finally:
        pfad.unlink(missing_ok=True)


def modell_rechnen(docs: list[dict], vorgabe: list[dict] | None = None, methode: str = "idw",
                   puffer: float | None = None, raster: float | None = None, basis: float | None = None,
                   ursprung: tuple[float, float] | None = None, pruefstand: str | None = None,
                   durchmesser: float | None = None, durchmesser_je: dict[str, float] | None = None) -> Ergebnis:
    m = modell_bauen(docs, vorgabe, methode, puffer, raster, basis, ursprung)
    b = bericht(m)
    return Ergebnis(ifc_bytes(m, docs, pruefstand, durchmesser, durchmesser_je), b,
                    {e["name"]: e["farbe"] for e in b["einheiten"]})


def ohne_pruefvermerke(docs: list[dict]) -> list[dict]:
    """Kopie ohne geprueft-Haken: Schluessel fuer die Geometrie (Haken setzen rechnet das Modell nicht neu)."""
    neu = json.loads(json.dumps(docs))
    for d in neu:
        for b in d["boreholes"]:
            b.pop("geprueft", None)
            for ly in b.get("layers") or []:
                ly.pop("geprueft", None)
    return neu


def unterlage_rendern(pdf: bytes, seite: int = 0, max_px: int = 6000) -> dict:
    """Plan-Seite (Lageplan oder Laengsschnitt) als PNG fuer den Viewer: laengste Seite hoechstens max_px,
    hoechstens 300 dpi. Rueckgabe: png (bytes), breite, hoehe (px), seiten, mm_pro_px."""
    import pymupdf
    doc = pymupdf.open(stream=pdf, filetype="pdf")
    seite = max(0, min(int(seite), doc.page_count - 1))
    page = doc[seite]
    r = page.rect                                   # pt (1/72 inch), Ansicht nach /Rotate
    skala = min(max_px / max(r.width, r.height), 300 / 72)
    pix = page.get_pixmap(matrix=pymupdf.Matrix(skala, skala), alpha=False)
    return {"png": pix.tobytes("png"), "breite": pix.width, "hoehe": pix.height, "seiten": doc.page_count,
            "mm_pro_px": 25.4 / 72 / skala}


def json_bytes(obj) -> bytes:
    return json.dumps(obj, ensure_ascii=False, indent=1).encode("utf-8")

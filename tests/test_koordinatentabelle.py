"""Koordinatenlisten des Berichts (#16): Lage und GOK aus der Tabelle, System nur aus dem Text und nur wenn es passt."""
from __future__ import annotations

import sys
from pathlib import Path

import pytest

REPO = Path(__file__).resolve().parents[1]
sys.path.insert(0, str(REPO / "services" / "extractor"))
pymupdf = pytest.importorskip("pymupdf")
import koordinatentabelle as kt  # noqa: E402


def _tabelle(seite, y: float, titel: str, kopf: list[str], zeilen: list[list[str]]) -> float:
    """Wie in vielen Berichten: jede Zelle eine eigene Textzeile, Spalten in festen x, Kopf zweizeilig."""
    xs = [70, 140, 220, 300, 370, 440]
    seite.insert_text((70, y), titel, fontsize=9)
    y += 22
    for x, k in zip(xs, kopf):
        seite.insert_text((x, y), k, fontsize=8)
    seite.insert_text((370, y + 9), "[m uGOK]", fontsize=7)                 # zweite Kopfzeile unter "Endteufe"
    y += 20
    for z in zeilen:
        for x, w in zip(xs, z):
            seite.insert_text((x, y), w, fontsize=8)
        y += 12
    return y + 20


@pytest.fixture(scope="module")
def pdf(tmp_path_factory) -> Path:
    d = pymupdf.open()
    s = d.new_page(width=595, height=842)
    s.insert_text((70, 60), "Die Ansatzpunkte wurden im System UTM Zone 32, Bezugssystem ETRS89 eingemessen.", fontsize=9)
    kopf = ["Bohrpunkt", "Rechtswert", "Hochwert", "Höhe [mNHN]", "Endteufe", "Sohle [mNHN]"]
    y = _tabelle(s, 100, "Tabelle 1: Koordinatenliste Bohrungen", kopf,
                 [["BK 1", "476 555,95", "5589 886,70", "211,43", "14,00", "197,43"],      # erste Zeile direkt unter dem Kopf
                  ["BK 2", "476 566,31", "5589 897,49", "211,91", "13,00", "198,91"],
                  ["KRB 6a", "476 592,01", "5589 918.35", "215,44", "4,00", "211,51"]])   # Punkt als Dezimalzeichen; Sohle falsch
    _tabelle(s, y, "Tabelle 2: Koordinatenliste Rammsondierungen", ["Sondierung"] + kopf[1:],
             [["DPH 1", "476 608,38", "5590 010,03", "214,80", "7,00", "207,80"]])
    s.insert_text((70, 760), "KB 1   Asphalt   0,30", fontsize=8)                  # keine Koordinatenzeile
    p = tmp_path_factory.mktemp("kt") / "koordinaten.pdf"
    d.save(p)
    return p


def test_zeilen_spalten_und_system(pdf):
    z = {r["code"]: r for r in kt.lesen(pdf, ocr=False)}
    assert set(z) == {"BK 1", "BK 2", "KRB 6a", "DPH 1"}
    assert (z["BK 1"]["x"], z["BK 1"]["y"], z["BK 1"]["hoehe"], z["BK 1"]["endtiefe"]) == (476555.95, 5589886.70, 211.43, 14.0)
    assert z["KRB 6a"]["y"] == 5589918.35 and z["DPH 1"]["hoehe"] == 214.80        # Tabelle 2 mit ihrem eigenen Kopf
    assert all(r["epsg"] == 25832 for r in z.values())                             # UTM 32 genannt, 6-stellig
    assert any("Sohle" in h for h in z["KRB 6a"]["hinweise"]) and not z["BK 1"]["hinweise"]


@pytest.mark.parametrize("text,rechts,erwartet", [
    ("UTM Zone 32U, ETRS89", 476555.95, 25832),
    ("ETRS89 / UTM 33N", 33394774.3, 5650),                     # 8-stellig mit Zonenkennung
    ("Gauß-Krüger-Koordinaten (3. Meridianstreifen)", 3476555.95, 31467),
    ("UTM Zone 32U, ETRS89", 3476555.95, None),                 # 7-stellig passt nicht zu UTM: offen, nie geraten
    ("", 476555.95, None),                                      # System nicht genannt, UTM-Zone offen
    ("", 3476555.95, 31467),                                    # nicht genannt: Gauss-Krueger wie v4 E8, mit Hinweis
])
def test_system_nur_wenn_die_zahlen_passen(text, rechts, erwartet):
    epsg, grund = kt.epsg_fuer(kt._system(text), rechts)
    assert epsg == erwartet
    assert bool(grund) == (erwartet is None or not text)                # abgeleitet oder offen: immer mit Hinweis


def test_einarbeiten_nur_wo_es_fehlt_und_abweichungen_melden(pdf):
    zeilen = kt.lesen(pdf, ocr=False)
    doc = {"boreholes": [
        {"code": "BK 1", "layers": [{"bottom_depth": 14.0}]},                                       # ohne Lage und GOK
        {"code": "BK 2", "x": 476600.0, "y": 5589897.49, "crs_epsg": 25832, "gok_nhn": 212.5,
         "gok_source": "PDF", "layers": [{"bottom_depth": 12.0}]},                                   # Profil hat Lage und GOK
        {"code": "KRB 6 a", "layers": [{"bottom_depth": 4.0}]}],                                     # Code anders geschrieben
        "sondierungen": [{"code": "DPH 1", "endtiefe": 6.8}]}
    zaehler = kt.einarbeiten(doc, zeilen)
    b1, b2, b3 = doc["boreholes"]
    assert (b1["x"], b1["y"], b1["crs_epsg"], b1["coord_source"], b1["gok_nhn"]) == (476555.95, 5589886.70, 25832, "Tabelle", 211.43)
    assert b2["x"] == 476600.0 and b2["gok_nhn"] == 212.5                                           # nie ueberschrieben
    assert any("Koordinatenliste" in i and "prüfen" in i for i in b2["issues"])
    assert any("GOK 211,91" in i.replace(".", ",") or "GOK 211.91" in i for i in b2["issues"])
    assert any("Endtiefe 13.00" in i for i in b2["issues"])
    assert b3["x"] == 476592.01 and any("Sohle" in i for i in b3["issues"])
    s = doc["sondierungen"][0]
    assert (s["x"], s["ansatzhoehe"], s["crs_epsg"], s["lage_quelle"]) == (476608.38, 214.80, 25832, "Tabelle S. 1")
    assert s["endtiefe"] == 6.8 and any("Endtiefe 7.00" in h for h in s["hinweise"])                 # Diagramm bleibt
    assert zaehler["lage"] == 2 and zaehler["sondierungen"] == 1 and zaehler["ohne_aufschluss"] == 0


def test_seite_ohne_koordinatenkopf_liefert_nichts(tmp_path):
    d = pymupdf.open()
    s = d.new_page()
    s.insert_text((70, 100), "BK 1    3476 555,95    5589 886,70", fontsize=8)            # Zahlen ohne Kopf: keine Tabelle
    p = tmp_path / "ohne.pdf"
    d.save(p)
    assert kt.lesen(p, ocr=False) == []

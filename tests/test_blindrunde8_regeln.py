"""Regeln aus der Blindrunde 8 (docs/16 E10, G9, G10, T16-T22, L16b): ohne Netz und ohne echte Gutachten.

Die Stressfaelle s46-s48 (stress_cases.py) und s16 (stress_sondierungen.py) werden im Test erzeugt und mit
denselben Werkzeugen bewertet wie die Regression. Jede Regel zeigt, dass sie greift: Regel aus -> Fall faellt.
"""
from __future__ import annotations

import json
import sys
from pathlib import Path

import pytest

pymupdf = pytest.importorskip("pymupdf")

ROOT = Path(__file__).resolve().parents[1]
for p in (ROOT / "services" / "extractor", ROOT / "benchmark"):
    sys.path.insert(0, str(p))

import prototyp_v4 as v4  # noqa: E402
import sondierungen  # noqa: E402
import stress_cases as sc  # noqa: E402
import stress_sondierungen as ss  # noqa: E402
from eval_real import norm, score  # noqa: E402

FAELLE = ["s46_unterkante_zeilenanfang", "s47_rasterlinie_quer", "s48_doppelcode"]


@pytest.fixture(scope="module")
def stress(tmp_path_factory) -> Path:
    ordner = tmp_path_factory.mktemp("stress_r8")
    sc.build(ordner)
    return ordner


@pytest.fixture(scope="module")
def stress_sond(tmp_path_factory) -> Path:
    ordner = tmp_path_factory.mktemp("stress_sond_r8")
    ss.build(ordner)
    return ordner


@pytest.fixture
def regeln():
    alt, alt_s = dict(v4.RULES), dict(sondierungen.REGELN)
    yield v4.RULES
    v4.RULES.clear()
    v4.RULES.update(alt)
    sondierungen.REGELN.clear()
    sondierungen.REGELN.update(alt_s)


def bewerten(ordner: Path, fall: str) -> dict:
    wahrheit = json.loads((ordner / f"{fall}.json").read_text(encoding="utf-8"))
    bhs, _ = v4.extract(ordner / f"{fall}.pdf")
    found = {norm(b.code): {"gok": b.gok, "bottoms": [ly.bottom for ly in b.layers],
                            "soils": [(ly.top, ly.bottom, ly.soil) for ly in b.layers], "gw": b.gw_depths} for b in bhs}
    return score(wahrheit, found)


def voll(bruch: str) -> bool:
    a, b = bruch.split("/")
    return a == b


@pytest.mark.parametrize("fall", FAELLE)
def test_fall_ganz_ohne_falsche(stress, fall):
    e = bewerten(stress, fall)
    assert e["falsche Bohrungen"] == 0 and e["falsche Grenzen"] == 0 and e["falsches GW"] == 0, e
    for k in ("Bohrungen", "Grenzen", "Grenzen exakt", "Bodenart", "GOK"):
        assert voll(e[k]), (k, e)


SCHUTZ = [
    ("kuerzel_erweitert", "s46_unterkante_zeilenanfang", "Bohrungen"),        # 'Bg 01/2020' (T16)
    ("unterkante_zeilenanfang", "s46_unterkante_zeilenanfang", "Bodenart"),   # '0,20  Holozaen, …' (T17)
    ("saeule_luecke", "s46_unterkante_zeilenanfang", "Grenzen"),              # 0,10 m ohne Raender (G9)
    ("gok_klammer", "s46_unterkante_zeilenanfang", "GOK"),                    # 'm u. GOK (111,58 m NHN)' (T19)
    ("stein_ist_korn", "s46_unterkante_zeilenanfang", "Bodenart"),            # 'Stein (Basalt)' (L16b)
    ("rasterlinie_quer", "s47_rasterlinie_quer", "falsche Grenzen"),          # Raster der Hoehenachse (G10)
    ("doppelcode", "s48_doppelcode", "Bohrungen"),                            # 'KB/KRB 48' (T20)
]


@pytest.mark.parametrize("regel,fall,merkmal", SCHUTZ)
def test_regel_aus_fall_faellt(stress, regeln, regel, fall, merkmal):
    regeln[regel] = False
    e = bewerten(stress, fall)
    if merkmal.startswith("falsch"):
        assert e[merkmal] > 0, (regel, e)
    else:
        assert not voll(e[merkmal]), (regel, e)


def test_rasterlinie_mit_label_bleibt_grenze(stress):
    """G10: 3,40 m faellt auf die Rasterlinie 42,00 m NN und hat ein Label: die Grenze bleibt."""
    bhs, _ = v4.extract(stress / "s47_rasterlinie_quer.pdf")
    assert [round(ly.bottom, 2) for ly in bhs[0].layers] == [0.3, 1.8, 3.4, 5.0, 6.5]


def test_rechtsbuendige_labels_eine_gruppe(tmp_path, regeln):
    """T18: '9,00' und '11,60' rechtsbuendig untereinander sind eine Labelspalte, nicht zwei."""
    d = pymupdf.open()
    s = d.new_page(width=595, height=842)
    werte = [0.5, 2.0, 4.5, 9.0, 11.6, 15.0, 19.0]
    for i, v in enumerate(werte):
        t = f"{v:.2f}".replace(".", ",")
        s.insert_text((180 - pymupdf.get_text_length(t, fontsize=8), 120 + 25 * i), t, fontsize=8)
    d.save(tmp_path / "t18.pdf")
    words = [(pymupdf.Rect(w[:4]), w[4], w[5], w[6]) for w in pymupdf.open(tmp_path / "t18.pdf")[0].get_text("words")]
    col = v4.Column(pymupdf.Rect(195, 110, 224, 300), [110.0, 300.0], 0.5)
    assert [[v for _, v in g] for g in v4.label_groups(words, col, [col])][0] == werte
    regeln["labels_rechtsbuendig"] = False
    assert max(len(g) for g in v4.label_groups(words, col, [col])) < len(werte)


def test_kodierte_textlage_geht_in_die_ocr():
    """E10: Zeichensalat ';<=>?@A718' in der Textlage -> Seitenklasse vektor_kodiert (OCR statt Text)."""
    d = pymupdf.open()
    s = d.new_page()
    for i in range(60):                                       # ein Blatt mit Zeichnung (>= 50 Pfade)
        s.draw_line((50, 50 + 5 * i), (300, 50 + 5 * i))
    for i, t in enumerate([";<=>?@A718", "BCD>C<ED@7FGDH", "=?N<IO27MD?K=P", "IK=RJ>S", "GDH@IJ@E27", "1234"]):
        s.insert_text((60, 80 + 20 * i), t, fontsize=8)
    page = d[0]
    words = [(pymupdf.Rect(w[:4]), w[4], w[5], w[6]) for w in page.get_text("words")]
    assert v4.page_class(page, words, page.get_drawings()) == "vektor_kodiert"
    s2 = pymupdf.open().new_page()
    for i in range(60):
        s2.draw_line((50, 50 + 5 * i), (300, 50 + 5 * i))
    s2.insert_text((60, 80), "Feinsand, schwach schluffig, mitteldicht", fontsize=8)
    w2 = [(pymupdf.Rect(w[:4]), w[4], w[5], w[6]) for w in s2.get_text("words")]
    assert v4.page_class(s2, w2, s2.get_drawings()) == "vektor"


def test_sondierung_tabelle_n_folgeblatt_und_hoehe(stress_sond, regeln):
    """T21: Kopf 'Tiefe [m] | N', Folgeblatt ohne Kopf, 'Hoehe: 152,5 m NHN' weit rechts im Kopf."""
    pdf = stress_sond / "s16_tabelle_n_folgeblatt.pdf"
    s = {x["code"]: x for x in sondierungen.lesen(pdf, ocr=False)}["DPL 16"]
    assert s["form"] == "tabelle" and len(s["werte"]) == 50 and s["endtiefe"] == 5.0 and s["ansatzhoehe"] == 152.5
    for regel, pruef in (("tabelle_kopf_n_allein", lambda r: "DPL 16" not in r),
                         ("tabelle_folgeblatt", lambda r: r["DPL 16"]["endtiefe"] < 5.0),
                         ("hoehe_im_kopf", lambda r: r["DPL 16"]["ansatzhoehe"] is None)):
        sondierungen.REGELN[regel] = False
        r = {x["code"]: x for x in sondierungen.lesen(pdf, ocr=False)}
        assert pruef(r), regel
        sondierungen.REGELN[regel] = True

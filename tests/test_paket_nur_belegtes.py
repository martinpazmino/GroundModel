"""Das Paket fuer GroundTunnel sagt nur, was belegt ist: acht Faelle, in denen es still etwas Falsches trug.

Jeder Test geht durch die echte Kette (Projekt, Aenderungen, Modell, Paket) mit erfundenen Bohrungen: zensierte
Schlagzahlen, Abstaende der Reihe ueber fehlende Bohrungen, geratene Abstaende, gleiche Bezeichnungen in zwei
Gutachten, Lage auf einem Plan ohne Koordinatensystem, Schlaege je 20 cm und ueberlappende Schichten.
"""
from __future__ import annotations

import csv
import io
import json
import sys
from pathlib import Path

import pytest

ROOT = Path(__file__).resolve().parents[1]
for teil in ("", "services/geodaten", "services/modeler", "services/analyse"):
    sys.path.insert(0, str(ROOT / teil))

from server.arbeitsplatz import Arbeitsplatz  # noqa: E402
from ui import pipeline as pl  # noqa: E402
from ui import projekt as pj  # noqa: E402
from ui import sondierung as sd  # noqa: E402

X, Y = 565000.0, 5933000.0


@pytest.fixture()
def platz(tmp_path, monkeypatch):
    monkeypatch.setattr(pl, "ARBEIT", tmp_path)
    return Arbeitsplatz(tmp_path)


def schicht(oben, unten, art):
    return {"top_depth": oben, "bottom_depth": unten, "soil_class": art, "description_raw": art, "confidence": 0.9,
            "provenance": [{"page": 0, "bbox": None, "method": "test"}]}


def bohrung(code, x=None, y=None, gok=50.0, epsg=None, schichten=None, **mehr):
    return {"code": code, "x": x, "y": y, "gok_nhn": gok, "crs_epsg": epsg, "end_depth": 10.0,
            "layers": schichten or [schicht(0, 4, "Sand"), schicht(4, 10, "Ton")], "groundwater": [],
            "provenance": [{"page": 0}], "issues": [], **mehr}


def dokument(bohrungen, datei="a.pdf", sondierungen=(), **mehr):
    return {"document": {"file": datei, "sha256": datei[0] * 64, "parser_version": "test", "pages": 1},
            "boreholes": bohrungen, "soundings": [], "sondierungen": list(sondierungen), **mehr}


def dph(code, werte, art="DPH", **mehr):
    return {"code": code, "art": art, "seite": 1, "form": "diagramm", "werte": werte, "endtiefe": werte[-1][1],
            "ansatzhoehe": 50.0, "konfidenz": 0.9, "hinweise": [], "beleg": {}, "quelle": "Text", **mehr}


def paket(platz, docs, ops=(), sig=None):
    """(Signatur, Tabellen und herkunft.json, Hinweise) des Pakets nach den Aenderungen."""
    sig = sig or platz.anlegen(docs)
    fehler = platz.aendern(sig, [*ops, {"op": "erzeugen"}]) if ops else platz.aendern(sig, [{"op": "erzeugen"}])
    assert not fehler or not isinstance(fehler, list) or all(isinstance(f, str) for f in fehler)
    erg = platz.modell(sig)
    assert not erg["fehler"], erg["fehler"]
    dateien, uebersicht = platz.ground_paket(sig)
    tab = {n: list(csv.DictReader(io.StringIO(dateien[f"themen/{n}.csv"].decode("utf-8"))))
           if f"themen/{n}.csv" in dateien else [] for n in ("bohrungen", "bohrprofile", "sondierungen")}
    tab["herkunft"] = json.loads(dateien["herkunft.json"])
    tab["manifest"] = json.loads(dateien["ground-package.json"])
    tab["ifc"] = dateien["modell/baugrundmodell.ifc"].decode("utf-8")
    return sig, tab, uebersicht["hinweise"]


def stationen(tab):
    return {z["bohrung_id"]: float(z["station"]) if z["station"] else None for z in tab["bohrungen"]}


# ---------------------------------------------------------------- 1 Zensierte Schlagzahlen
def test_zensierte_schlagzahl_geht_als_grenze_mit(platz):
    """'> 50' liegt in der Extraktion als {'wert', 'zensiert'}: der Schritt fehlte im Paket, die Kurve hatte dort,
    wo der Boden am festesten ist, eine Luecke."""
    werte = [[0.0, 0.1, 12], [0.1, 0.2, {"wert": 50, "zensiert": True}], [0.2, 0.3, {"wert": 50.0, "zensiert": True}]]
    _, tab, _ = paket(platz, [dokument([bohrung("B 1", X, Y, epsg=25832)], sondierungen=[dph("DPH 1", werte)])])
    assert [(z["tiefe"], z["schlagzahl_n10"]) for z in tab["sondierungen"]] == [("0.1", "12.0"), ("0.2", "50.0"), ("0.3", "50.0")]
    assert tab["herkunft"]["sondierungen"]["DPH 1"]["zensiert"] == 2              # GroundTunnel nennt sie daraus


# ---------------------------------------------------------------- 2 Abstaende ueber fehlende Bohrungen
ANKER = {"op": "station", "id": "0:0", "station": 1000}
ABSTAENDE = {"op": "reihe", "abstand": {"0:1": 30, "0:2": 40}}


def reihe(gok=(50.0, 50.0, 50.0)):
    return [dokument([bohrung(f"B {i + 1}", gok=g) for i, g in enumerate(gok)])]


def test_abstand_zaehlt_auch_ueber_eine_bohrung_ohne_gok(platz):
    _, tab, _ = paket(platz, reihe((50.0, None, 50.0)), [ANKER, ABSTAENDE])
    assert stationen(tab) == {"B 1": 1000.0, "B 3": 1070.0}


def test_abstand_bleibt_an_der_bohrung_von_der_er_gemessen_ist(platz):
    """Wird eine Bohrung entfernt, aendert das nicht, wo die anderen stehen: weder in der Mitte noch der Anker."""
    sig, tab, _ = paket(platz, reihe(), [ANKER, ABSTAENDE])
    assert stationen(tab) == {"B 1": 1000.0, "B 2": 1030.0, "B 3": 1070.0}
    _, tab, _ = paket(platz, None, [{"op": "entfernen", "id": "0:1"}], sig=sig)
    assert stationen(tab) == {"B 1": 1000.0, "B 3": 1070.0}
    docs, p = platz.laden(sig)
    assert [(z["code"], z["abstand"], z["station"]) for z in pj.reihe_liste(docs, p)] == [("B 1", None, 1000.0), ("B 3", 70.0, 1070.0)]
    _, tab, _ = paket(platz, None, [{"op": "wiederherstellen", "id": "0:1"}, {"op": "entfernen", "id": "0:0"}], sig=sig)
    assert stationen(tab) == {"B 2": 1030.0, "B 3": 1070.0}


def test_neuer_abstand_gilt_ab_der_bohrung_die_in_der_liste_davor_steht(platz):
    sig, _, _ = paket(platz, reihe(), [ANKER, ABSTAENDE, {"op": "entfernen", "id": "0:1"},
                                       {"op": "reihe", "abstand": {"0:2": 75}}])
    docs, p = platz.laden(sig)
    assert pj.reihe_liste(docs, p)[-1]["station"] == 1075.0
    pj.aendern(docs, p, {"op": "wiederherstellen", "id": "0:1"})
    assert {z["code"]: z["station"] for z in pj.reihe_liste(docs, p)} == {"B 1": 1000.0, "B 2": 1030.0, "B 3": 1075.0}


def test_abstand_nach_dem_umordnen_gilt_zum_neuen_vorgaenger():
    docs = reihe()
    p = pj.neues_projekt(docs, "t")
    for op in (ANKER, ABSTAENDE, {"op": "reihe", "reihenfolge": ["0:0", "0:2", "0:1"]}):
        pj.aendern(docs, p, op)
    assert [(z["code"], z["station"]) for z in pj.reihe_liste(docs, p)] == [("B 1", 1000.0), ("B 3", 1040.0), ("B 2", 1070.0)]
    # eine entfernte Bohrung behaelt beim Umordnen ihren Platz und kommt dort zurueck, nicht am Ende
    pj.aendern(docs, p, {"op": "entfernen", "id": "0:2"})
    pj.aendern(docs, p, {"op": "reihe", "reihenfolge": ["0:0", "0:1"]})
    pj.aendern(docs, p, {"op": "wiederherstellen", "id": "0:2"})
    assert [z["code"] for z in pj.reihe_liste(docs, p)] == ["B 1", "B 3", "B 2"]


def test_altes_projekt_ohne_bezug_des_abstands():
    """Projekte von frueher nennen den Bezug nicht: es gilt der Vorgaenger der Liste. Steht dazwischen eine entfernte
    Bohrung, ist offen, von wo gemessen wurde: die Station ist dann nicht belegt."""
    docs = reihe()
    p = pj.neues_projekt(docs, "t")
    p.reihe = {"standard": 20.0, "reihenfolge": ["0:0", "0:1", "0:2"], "abstand": {"0:1": 30.0, "0:2": 40.0},
               "station": {"0:0": 1000.0}}
    p = pj.laden(json.loads(json.dumps(pj.speichern(p))))
    assert [z["station"] for z in pj.reihe_liste(docs, p)] == [1000.0, 1030.0, 1070.0]
    assert pj.stationen_belegt(docs, p) == {"0:0", "0:1", "0:2"}
    pj.aendern(docs, p, {"op": "entfernen", "id": "0:1"})
    assert pj.stationen_belegt(docs, p) == {"0:0", "0:1"}         # B 2 selbst (entfernt) ist von B 1 aus gemessen


def test_kreis_der_bezuege_haengt_nicht():
    docs = reihe()
    p = pj.neues_projekt(docs, "t")
    p.reihe.update(abstand={"0:0": 5.0, "0:1": 5.0}, abstand_von={"0:0": "0:1", "0:1": "0:0"})
    assert len(pj.reihe_liste(docs, p)) == 3 and pj.stationen_belegt(docs, p) == set()


# ---------------------------------------------------------------- 3 Geratener Abstand dazwischen
def test_nach_einem_standardabstand_ist_keine_station_belegt(platz):
    """B 2 steht nur im Standardabstand: was von ihr aus gemessen ist, steht genauso wenig fest."""
    sig, tab, hinweise = paket(platz, reihe(), [ANKER, {"op": "reihe", "abstand": {"0:2": 30}}])
    assert stationen(tab) == {"B 1": 1000.0, "B 2": None, "B 3": None}
    assert any("2 Bohrungen ohne Lage" in h for h in hinweise)
    _, tab, _ = paket(platz, None, [{"op": "station", "id": "0:1", "station": 1025}], sig=sig)
    assert stationen(tab) == {"B 1": 1000.0, "B 2": 1025.0, "B 3": 1055.0}


# ---------------------------------------------------------------- 4 Gleiche Bezeichnung, zwei Bohrungen
FREMD = [schicht(0, 1, "Auffuellung"), schicht(1, 2, "Sand"), schicht(2, 8, "Kies"), schicht(8, 10, "Ton")]


def zwei_gutachten(code="B 1"):
    probe = {"von": 5.0, "bis": 5.5, "werte": {"wassergehalt": 12.0}, "hinweise": []}
    return [dokument([bohrung("B 1", X, Y, epsg=25832), bohrung("B 3", X + 100, Y, epsg=25832)], "a.pdf",
                     labor=[{**probe, "bohrungen": ["B 1"]}]),
            dokument([bohrung(code, X + 50, Y + 50, epsg=25832, schichten=[dict(s) for s in FREMD])], "b.pdf",
                     labor=[{**probe, "bohrungen": [code], "werte": {"wassergehalt": 30.0}}])]


def test_gleiche_bezeichnung_in_zwei_gutachten_bleibt_getrennt(platz):
    def zuordnung(tab, kennung):
        return [(z["bodenklasse"], z["homogenbereich"]) for z in tab["bohrprofile"] if z["bohrung_id"] == kennung]

    _, gegenprobe, _ = paket(platz, zwei_gutachten("B 9"))
    sig, tab, hinweise = paket(platz, zwei_gutachten())
    assert [z["bohrung_id"] for z in tab["bohrungen"]] == ["B 1", "B 3"]          # vorgegeben: nur das erste Vorkommen
    assert any("B 1 (doppelt (auch in a.pdf))" in h for h in hinweise)            # und das Paket sagt es
    _, tab, hinweise = paket(platz, None, [{"op": "wiederherstellen", "id": "1:0"},
                                           {"op": "bohrung_pruefen", "id": "1:0", "wert": True}], sig=sig)
    assert [z["bohrung_id"] for z in tab["bohrungen"]] == ["B 1 (Dok. 1)", "B 3", "B 1 (Dok. 2)"]
    for neu, alt in (("B 1 (Dok. 1)", "B 1"), ("B 3", "B 3"), ("B 1 (Dok. 2)", "B 9")):
        assert zuordnung(tab, neu) == zuordnung(gegenprobe, alt), neu             # Einheiten wie mit eigenen Namen
    geprueft = {k: v["geprueft"] for k, v in tab["herkunft"]["bohrungen"].items()}
    assert geprueft == {"B 1 (Dok. 1)": False, "B 3": False, "B 1 (Dok. 2)": True}
    assert any("B 1 (Dok. 2)" in h and "b.pdf" in h for h in hinweise)

    # im Viewer, im IFC und bei den Laborwerten sind es ebenso zwei
    docs, p = platz.laden(sig)
    z = platz.zustand(sig)
    assert [n["code"] for n in z["viewer"]["bohrungen"]] == ["B 1 (Dok. 1)", "B 3", "B 1 (Dok. 2)"]
    assert all(n["im_modell"] for n in z["viewer"]["bohrungen"])
    assert all(f"'{k}'" in tab["ifc"] for k in ("B 1 (Dok. 1)", "B 1 (Dok. 2)")) and "'Code_Gutachten'" in tab["ifc"]
    m, _ = platz._modell_paar(sig)
    proben = {b.code: [q["werte"]["wassergehalt"] for s in b.schichten for q in s.get("labor") or []] for b in m.bohrungen}
    assert proben == {"B 1 (Dok. 1)": [12.0], "B 3": [], "B 1 (Dok. 2)": [30.0]}
    pj.aendern(docs, p, {"op": "bohrung", "id": "1:0", "feld": "durchmesser", "wert": 2.0})
    assert pj.durchmesser_je_code(docs, p) == {"B 1 (Dok. 2)": 2.0}


def test_eindeutige_bezeichnung_aendert_die_eingabe_nicht():
    """Ohne Doppelung bleibt die Modell-Eingabe, wie sie war (sonst gaelte jeder eingecheckte Stand als geaendert)."""
    docs = zwei_gutachten("B 9")
    v = pj.modell_eingabe(docs, pj.neues_projekt(docs, "t"))
    assert [b["code"] for d in v.docs for b in d["boreholes"]] == ["B 1", "B 3", "B 9"]
    assert not any("code_pdf" in b for d in v.docs for b in d["boreholes"])


# ---------------------------------------------------------------- 5 Gleiche Bezeichnung, zwei Sondierungen
def test_gleiche_sondierung_in_zwei_gutachten_bleibt_getrennt(platz):
    lage = {"x": X + 10, "y": Y + 5, "crs_epsg": 25832}
    a = dph("DPH 1", [[0.0, 0.1, 3], [0.1, 0.2, 4]], **lage)
    b = dph("DPH 1", [[0.0, 0.1, 30], [0.1, 0.2, 40]], **{**lage, "x": X + 20})
    docs = [dokument([bohrung("B 1", X, Y, epsg=25832), bohrung("B 2", X + 50, Y, epsg=25832),
                      bohrung("B 3", X, Y + 50, epsg=25832)], "a.pdf", [a]), dokument([], "b.pdf", [b])]
    sig, tab, hinweise = paket(platz, docs)
    je = {}
    for z in tab["sondierungen"]:
        je.setdefault(z["bohrung_id"], []).append(float(z["schlagzahl_n10"]))
    assert je == {"DPH 1 (Dok. 1)": [3.0, 4.0], "DPH 1 (Dok. 2)": [30.0, 40.0]}
    assert any("DPH 1 (Dok. 2)" in h and "b.pdf" in h for h in hinweise)
    assert all(f"'{k}'" in tab["ifc"] for k in je)                                # Tabelle und IFC nennen sie gleich
    _, tab, _ = paket(platz, None, [{"op": "sondierung", "sondierung": "0:S0", "feld": "modell", "wert": False}], sig=sig)
    assert {z["bohrung_id"] for z in tab["sondierungen"]} == {"DPH 1"}            # eine entfernt: wieder eindeutig


# ---------------------------------------------------------------- 6 Lage auf einem Plan ohne Koordinatensystem
def mit_plan(platz, docs, epsg=None):
    sig = platz.anlegen(docs)
    docs, p = platz.laden(sig)
    p.unterlage = {"art": "plan", "sha": "c" * 64, "seite": 0, "datei": "plan.png", "mm_pro_px": 0.1}
    kal = {"massstab": {"n": 500}, "bezug": {"u": 0, "v": 0, "x": 0, "y": 0}, "gesperrt": True, "epsg": epsg}
    pj.aendern(docs, p, {"op": "kalibrierung", "wert": kal})
    return sig, docs, p, kal


def test_lage_vom_plan_ohne_system_erbt_nicht_das_der_bohrung(platz):
    """R 120 / H 45 auf einem Plan ohne EPSG ist kein Punkt in UTM 32, auch wenn die Bohrung vorher dort stand."""
    sig, docs, p, kal = mit_plan(platz, [dokument([bohrung(f"B {i}", X + 50 * i, Y, epsg=25832, coord_source="Tabelle")
                                                   for i in (1, 2)])])
    pj.aendern(docs, p, {"op": "punkt", "bohrung": "0:0", "x": 120.0, "y": 45.0})
    pj.aendern(docs, p, {"op": "lage", "id": "0:1", "x": 150.0, "y": 45.0})
    platz.sichern(sig)
    _, tab, hinweise = paket(platz, None, sig=sig)
    assert [(z["rechtswert"], z["hochwert"]) for z in tab["bohrungen"]] == [("", ""), ("", "")]
    assert tab["manifest"]["crs"] is None and any("2 Bohrungen ohne Lage" in h for h in hinweise)
    assert any("Plan ohne Koordinatensystem" in h for h in platz.zustand(sig)["hinweise"])

    # das System nachtragen genuegt: die Lagen von diesem Plan bekommen es, ohne neu gesetzt zu werden
    platz.aendern(sig, [{"op": "kalibrierung", "wert": {**kal, "epsg": 25832}}])
    _, tab, _ = paket(platz, None, sig=sig)
    assert [z["rechtswert"] for z in tab["bohrungen"]] == ["120.0", "150.0"] and tab["manifest"]["crs"] == "EPSG:25832"


def test_nur_dieselbe_kalibrierung_reicht_ihr_system_weiter(platz):
    _, docs, p, kal = mit_plan(platz, [dokument([bohrung("B 1", X, Y, epsg=25832)])])
    pj.aendern(docs, p, {"op": "punkt", "bohrung": "0:0", "x": 120.0, "y": 45.0})
    pj.aendern(docs, p, {"op": "kalibrierung", "wert": {**kal, "epsg": 25832, "massstab": {"n": 1000}}})
    assert p.bohrung["0:0"]["epsg"] is None                                       # neuer Massstab: andere Abbildung


def test_altes_projekt_mit_lage_vom_plan_ohne_system():
    p = pj.neues_projekt([dokument([bohrung("B 1", X, Y, epsg=25832)])], "t")
    p.bohrung = {"0:0": {"x": 120.0, "y": 45.0, "quelle": "Plan (kalibriert)"},
                 "0:1": {"x": X, "y": Y, "epsg": 25832, "quelle": "Plan (kalibriert)"},
                 "0:2": {"x": 1.0, "y": 2.0, "quelle": "manuell (Viewer)"}}
    p.sondierung = {"0:S0": {"x": 120.0, "y": 45.0, "quelle": "Plan (kalibriert)"}}
    p = pj.laden(json.loads(json.dumps(pj.speichern(p))))
    assert p.bohrung["0:0"]["epsg"] is None and p.bohrung["0:1"]["epsg"] == 25832 and "epsg" not in p.bohrung["0:2"]
    assert p.sondierung["0:S0"]["epsg"] is None


def test_sondierung_vom_plan_ohne_system_steht_nicht_im_modell(platz):
    docs = [dokument([bohrung("B 1", X, Y, epsg=25832)], sondierungen=[dph("DPH 1", [[0.0, 0.1, 3]])])]
    _, docs, p, _ = mit_plan(platz, docs)
    pj.aendern(docs, p, {"op": "punkt", "sondierung": "0:S0", "x": 120.0, "y": 45.0})
    drin, raus = sd.fuer_ifc(docs, p, 25832)
    assert not drin and raus[0]["grund"] == "Plan ohne Koordinatensystem"
    # beide Werte von Hand eingetragen: wieder im System des Projekts; ein halber Wert vom Plan bleibt nicht stehen
    pj.aendern(docs, p, {"op": "sondierung", "sondierung": "0:S0", "feld": "x", "wert": X + 5})
    assert sd.fuer_ifc(docs, p, 25832)[1][0]["grund"] == "ohne Lage"
    pj.aendern(docs, p, {"op": "sondierung", "sondierung": "0:S0", "feld": "y", "wert": Y + 5})
    assert [s["x"] for s in sd.fuer_ifc(docs, p, 25832)[0]] == [X + 5]


# ---------------------------------------------------------------- 7 Schlaege je 20 cm
SCHWER = [[0.0, 0.2, 12], [0.2, 0.4, 14], [0.4, 0.6, {"wert": 50, "zensiert": True}]]


def test_schlaege_je_20_cm_sind_kein_n10(platz):
    """DPSH und aeltere Tabellen zaehlen je 20 cm: der Wert ist etwa doppelt so gross wie N10. Er wird nicht
    umgerechnet (die Verteilung in der Stufe ist unbekannt), sondern bleibt draussen und wird genannt."""
    lage = {"x": X + 10, "y": Y + 5, "crs_epsg": 25832}
    docs = [dokument([bohrung("B 1", X, Y, epsg=25832), bohrung("B 2", X + 50, Y, epsg=25832),
                      bohrung("B 3", X, Y + 50, epsg=25832)], sondierungen=[
        dph("DPSH 1", SCHWER, "DPSH", **lage), dph("DPH 2", [[0.0, 0.1, 3], [0.1, 0.18, 4], [0.18, 0.26, 5]], **lage)])]
    sig, tab, hinweise = paket(platz, docs)
    assert {z["bohrung_id"] for z in tab["sondierungen"]} == {"DPH 2"} and len(tab["sondierungen"]) == 3
    assert any("DPSH 1" in h and "20 cm" in h for h in hinweise)
    docs, p = platz.laden(sig)
    je = {s["code"]: s["kurven"][0] for s in sd.fuer_ifc(docs, p, 25832)[0]}
    assert je["DPH 2"][0] == "N10" and je["DPSH 1"][0] == "Schlagzahl" and "20 cm" in je["DPSH 1"][3]
    assert je["DPSH 1"][2] == [12.0, 14.0, 50.0]                                 # die Werte selbst bleiben, wie gelesen
    z = {s["code"]: s for s in sd.zeilen(docs, p)}
    assert z["DPSH 1"]["n10_max"] is None and any("20 cm" in h for h in z["DPSH 1"]["hinweise"])
    assert sd.detail(docs, p, "0:S0")["einheiten"] == {"Schlagzahl": "Schläge je Stufe von 20 cm"}    # Achse der Kurve

    from baugrundanalyse.sondierung_einheiten import werte_je_einheit
    m, _ = platz._modell_paar(sig)
    werte, h = werte_je_einheit(m, sd.fuer_ifc(docs, p, 25832)[0])
    assert sorted(v for e in werte.values() for v in e["N10"]) == [3.0, 4.0, 5.0] and any("DPSH 1" in t for t in h)


def test_schlaege_je_20_cm_in_ags4_und_boreholeml(platz):
    from geodaten import ags4, boreholeml
    docs = [dokument([bohrung("B 1", X, Y, epsg=25832)], sondierungen=[
        dph("DPSH 1", SCHWER, "DPSH", x=X + 10, y=Y + 5, crs_epsg=25832)])]
    p = pj.neues_projekt(docs, "t")
    pj.aendern(docs, p, {"op": "alle_pruefen", "wert": True})
    pj.aendern(docs, p, {"op": "sondierung", "sondierung": "0:S0", "feld": "geprueft", "wert": True})
    drin, _ = sd.fuer_ifc(docs, p)
    v = pj.modell_eingabe(docs, p)
    text = ags4.exportieren(v.docs, projekt="t", sondierungen=drin)[0].decode("utf-8")
    zeilen = [z for z in csv.reader(io.StringIO(text)) if z]
    kopf = zeilen[next(i for i, z in enumerate(zeilen) if z == ["GROUP", "DPRB"]) + 1]
    dprb = [dict(zip(kopf, z)) for z in zeilen if z[0] == "DATA" and len(z) == len(kopf) and z[1:3] == ["DPSH 1", "1"]
            and z[kopf.index("DPRB_INC")] if "DPRB_INC" in kopf]
    assert [(z["DPRB_BLOW"], z["DPRB_INC"]) for z in dprb if z["DPRB_BLOW"] in ("12", "14", "50")] == [
        ("12", "200"), ("14", "200"), ("50", "200")]
    assert not any("N10" in z["DPRB_REM"] for z in dprb)
    xml = boreholeml.exportieren(v.docs, projekt="t", organisation="", sig="s" * 16, sondierungen=drin)[0]
    (s,) = boreholeml.importieren(xml, "t.xml")["sondierungen"]
    assert s["werte"] == [[0.0, 0.2, 12.0], [0.2, 0.4, 14.0], [0.4, 0.6, {"wert": 50.0, "zensiert": True}]]


# ---------------------------------------------------------------- 8 Nur eine Seite einer Schichtgrenze korrigiert
def test_halbe_korrektur_uebergibt_die_tiefe_nicht_doppelt(platz):
    """Sand 0-4 auf 0-5 verlaengert, Ton blieb bei 4: das Modell setzt die Oberkante des Tons auf 5, das Paket trug
    4-5 m zweimal. Beide sagen jetzt dasselbe, und der Hinweis steht dabei."""
    docs = [dokument([bohrung("B 1", X, Y, epsg=25832), bohrung("B 2", X + 50, Y, epsg=25832)])]
    _, tab, hinweise = paket(platz, docs, [{"op": "schicht", "id": "0:0", "k": 0, "feld": "unten", "wert": 5.0}])
    teile = [(float(z["tiefe_von"]), float(z["tiefe_bis"]), z["bodenklasse"]) for z in tab["bohrprofile"] if z["bohrung_id"] == "B 1"]
    assert teile == [(0.0, 5.0, "Sand"), (5.0, 10.0, "Ton")]
    assert any("berlapp" in h and "B 1" in h for h in hinweise)
    assert tab["herkunft"]["bohrungen"]["B 1"]["hinweise"] and "hinweise" not in tab["herkunft"]["bohrungen"]["B 2"]
    assert "'B 1 5.00-10.00 Ton'" in tab["ifc"] and "'B 1 4.00-10.00 Ton'" not in tab["ifc"]


def test_ganz_ueberdeckte_schicht_bleibt_im_ifc_genannt(platz):
    """Eine Schicht, die ganz in der daruber liegt, hat im Modell keine Maechtigkeit: nicht im Profil des Pakets, im
    IFC ohne Koerper, aber mit Beschreibung und Hinweis (nichts verschwindet still)."""
    ganz = [schicht(0, 6, "Sand"), schicht(2, 4, "Kies"), schicht(6, 10, "Ton")]
    docs = [dokument([bohrung("B 1", X, Y, epsg=25832, schichten=ganz), bohrung("B 2", X + 50, Y, epsg=25832)])]
    _, tab, hinweise = paket(platz, docs)
    assert [z["bodenklasse"] for z in tab["bohrprofile"] if z["bohrung_id"] == "B 1"] == ["Sand", "Ton"]
    assert "'B 1 2.00-4.00 Kies'" in tab["ifc"] and any("berlapp" in h for h in hinweise)


# ---------------------------------------------------------------- dazu: Sondierung in Koordinaten, Modell als Reihe
def test_sondierung_mit_koordinaten_steht_nicht_in_der_reihe(platz):
    """Im Laengsschnitt ist x die Station: eine Sondierung in Rechts-/Hochwert stuende Hunderte Kilometer daneben."""
    docs = [dokument([bohrung(f"B {i}") for i in (1, 2)], sondierungen=[
        dph("DPH 1", [[0.0, 0.1, 3]], x=X, y=Y, crs_epsg=25832)])]
    sig, tab, _ = paket(platz, docs, [ANKER])
    assert "Sondierung DPH" not in tab["ifc"]
    assert any("DPH 1" in h and "Reihe" in h for h in platz.modell(sig)["hinweise"])
    docs, p = platz.laden(sig)
    assert len(sd.fuer_ifc(docs, p)[0]) == 1                     # Fachdaten (BoreholeML, AGS4) tragen ihre Koordinaten

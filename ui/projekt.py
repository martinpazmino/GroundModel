"""Projektzustand der Baugrundmodell-App: Korrekturen des Nutzers, Lage (Koordinaten oder Reihe), Unterlage mit
Kalibrierung, Durchmesser der Bohrsaeulen, Pruefstand und Eincheckungen.

Ohne Oberflaeche testbar; die App (server/, apps/web) ruft nur aendern() und zustand() auf. Das kanonische JSON der
Extraktion bleibt unveraendert: alles, was der Nutzer aendert, liegt hier und wird beim Rechnen auf eine Kopie
angewendet und dort markiert (coord_source, gok_source, geprueft, korrigiert). Warnungen gelten Schichten, die nicht
klassifiziert werden konnten (Bodenart "unklassifiziert"), nicht einer niedrigen Konfidenz. Jede Beschreibung wird
nach Norm gedeutet (services/modeler/baugrundmodell/normen.py); ein Vorschlag wird nur auf Wunsch uebernommen.
Beschreibung: docs/20 (Lage, Pruefung) und docs/21 (Schritt-App, Normen, Kalibrierung).
"""
from __future__ import annotations

import copy
import math
import re
import sys
from dataclasses import asdict, dataclass, field
from datetime import date, datetime
from pathlib import Path

for _dienst in ("geodaten", "modeler"):
    _pfad = str(Path(__file__).resolve().parents[1] / "services" / _dienst)
    if _pfad not in sys.path:
        sys.path.insert(0, _pfad)

from baugrundmodell.ifc4x3 import FARBEN  # noqa: E402,F401  (Farben nach DIN 4023, fuer aeltere Aufrufer)
from baugrundmodell import homogenbereiche as hb  # noqa: E402
from baugrundmodell import bodenkennwerte as bk  # noqa: E402
from baugrundmodell import wasser  # noqa: E402
from baugrundmodell import einheiten as ei  # noqa: E402
from baugrundmodell.modell import standard_durchmesser  # noqa: E402
from baugrundmodell.normen import (UNKLASSIFIZIERT, bekannt, deuten, farbinfo, klassen_liste,  # noqa: E402
                                   vorschlag)

LAGE_KOORDINATEN = "koordinaten"          # Lageplan: Rechts-/Hochwert (aus dem PDF, eingetragen oder im Viewer gesetzt)
LAGE_REIHE = "reihe"                      # Laengsschnitt: Bohrungen in einer Reihe, Stationen je Bohrung
SCHRITTE = ("gutachten", "bohrungen", "lage", "einheiten", "modell")


@dataclass
class Einstellungen:
    methode: str = "idw"
    puffer: float | None = None             # None = automatisch (docs/18 §7)
    raster: float | None = None
    basis: float | None = None
    gok_relativ: bool = True                # fehlt die GOK bei allen: 0 m (relativ, markiert)
    gelaende_dgm: bool = True               # mit DGM: Oberkante aus dem DGM, an den Bohrungen auf die GOK (docs/21 §4.4)
    orientierung: dict | None = None        # implizit: je Einheit {"fallrichtung", "fallwinkel"} in Grad (docs/27 G4)
    abschnitt_m: float | None = None        # Trasse: Einheiten je Abschnitt dieser Laenge (docs/18 §7.1), None = aus


@dataclass
class Vorbereitung:
    docs: list[dict]                        # Eingabe fuer den Modellierer
    hinweise: list[str] = field(default_factory=list)
    nicht_im_modell: list[dict] = field(default_factory=list)
    lage: dict[str, tuple] = field(default_factory=dict)   # id -> (x, y, Quelle) der Bohrungen mit Lage
    mehrfach: list[str] = field(default_factory=list)      # Bezeichnungen, die zwei Bohrungen tragen, mit Kennungen

from ui import sondierung as sd  # noqa: E402
from ui import von_hand as vh  # noqa: E402


@dataclass
class Projekt:
    signatur: str
    name: str = ""
    lage_modus: str = LAGE_KOORDINATEN
    bohrung: dict[str, dict] = field(default_factory=dict)   # id -> {modell, geprueft, gok, x, y, epsg, quelle, durchmesser}
    schicht: dict[str, dict] = field(default_factory=dict)   # "id/k" -> {oben, unten, bodenart, geprueft}
    reihe: dict = field(default_factory=lambda: {"standard": 20.0, "reihenfolge": [], "abstand": {}, "abstand_von": {},
                                                 "station": {}})   # abstand_von: Bohrung, von der gemessen ist
    unterlage: dict | None = None
    dgm: dict | None = None                # Gelaendemodell aus Dateien (Kopf; Raster liegt im Projektordner)
    gebaeude: dict | None = None           # LoD2-Gebaeude der Laender (Kopf; Daten in gebaeude.json)
    punkte: list[dict] = field(default_factory=list)          # freie Punkte auf dem Plan: {id, x, y} (noch ohne Bohrung)
    punkt_zaehler: int = 0
    ursprung: tuple[float, float] | None = None
    erzeugt: bool = False
    auto: bool = True
    vorgabe: list[dict] | None = None
    eincheckungen: list[dict] = field(default_factory=list)
    viewer_nr: int = 0                      # zuletzt angewendetes Viewer-Ereignis (Ereignisse mit laufender Nummer)
    unterlage_zaehler: int = 0
    version: int = 0                        # steigt bei jeder Aenderung (die Oberflaeche erkennt veralteten Stand)
    einstellungen: dict = field(default_factory=lambda: asdict(Einstellungen()))
    durchmesser: float | None = None        # Bohrsaeulen in m; None = automatisch nach Modellgroesse
    ueberhoehung: int = 5
    schritt: str = "bohrungen"              # zuletzt offener Schritt der App
    geoldg: dict = field(default_factory=dict)  # Untersuchung fuer die Fristen nach GeolDG: {beginn, abschluss, behoerde}
    homogenbereiche: dict | None = None     # je ATV {Einheit: Homogenbereich} (VOB/C, docs/28)
    hb_modell: str | None = None            # ATV, nach der das IFC nur aus Homogenbereichen besteht (None = Einheiten)
    bodenkennwerte: dict | None = None      # {Einheit: 'Datei#Index'} Kennwert-Zeile des Gutachtens (Issue #18)
    sondierung: dict[str, dict] = field(default_factory=dict)  # id -> {geprueft, modell, x, y, gok, epsg, quelle} (#27)
    hand: dict = field(default_factory=lambda: {"bohrungen": [], "schichten": {}})   # von Hand ergaenzt (ui/von_hand.py)
    laut_gutachten: dict[str, int] = field(default_factory=dict)   # Dokumentindex -> Zahl der Bohrungen im Gutachten
    angelegt: str = ""
    geaendert: str = ""


# ---------------------------------------------------------------- Grundlagen
def natuerlich(code: str):
    return [int(t) if t.isdigit() else t.lower() for t in re.split(r"(\d+)", code)]


def de(v: float, stellen: int = 2) -> str:
    """Zahl wie in der Oberflaeche: 5.933.000,25."""
    return f"{float(v):,.{stellen}f}".replace(",", "§").replace(".", ",").replace("§", ".")


TIEFE_MAX = 5000.0                                      # m; tiefer reicht keine Baugrundbohrung


def zahl(v) -> float | None:
    try:
        f = float(v)
    except (TypeError, ValueError):
        return None
    return None if f != f else f                         # NaN -> None


def _eingabe(w, name: str, von: float, bis: float) -> float:
    """Eine Zahl des Nutzers in ihren Grenzen; sonst ValueError, damit nichts Unlesbares gespeichert wird."""
    f = zahl(w)
    if f is None or not von <= f <= bis:
        raise ValueError(f"{name}: Zahl zwischen {von:g} und {bis:g} erwartet, nicht {w!r}")
    return f


def _gleich(a, b, tol: float = 1e-6) -> bool:
    a, b = zahl(a), zahl(b)
    return (a is None and b is None) or (a is not None and b is not None and abs(a - b) <= tol)


def jetzt() -> str:
    return datetime.now().strftime("%Y-%m-%d %H:%M")


def bohrungen(docs: list[dict]) -> list[tuple[str, dict, dict]]:
    """(id, Dokument, Bohrung) in Dokumentreihenfolge; id = 'Dokumentindex:Bohrungsindex'."""
    return [(f"{di}:{bi}", d, b) for di, d in enumerate(docs) for bi, b in enumerate(d["boreholes"])]


def _bohrung(docs: list[dict], bid: str) -> dict:
    for i, _, b in bohrungen(docs):
        if i == bid:
            return b
    raise KeyError(f"Bohrung {bid} gibt es nicht")


def doppelte(docs: list[dict]) -> dict[str, str]:
    """id -> Dokument, in dem derselbe Code schon vorkam (das erste Vorkommen bleibt im Modell)."""
    gesehen: dict[str, str] = {}
    out = {}
    for bid, d, b in bohrungen(docs):
        if b["code"] in gesehen:
            out[bid] = gesehen[b["code"]]
        else:
            gesehen[b["code"]] = d["document"]["file"]
    return out


def kennungen(docs: list[dict], p: Projekt) -> dict[str, str]:
    """id -> Kennung der Bohrungen im Modell: die Bezeichnung des Gutachtens; tragen sie mehrere, mit dem Dokument
    ('B 1 (Dok. 2)'). Modell, IFC, Viewer und Paket fuehren die Bohrungen darunter."""
    doppelt = doppelte(docs)
    return ei.kennungen([(bid, int(bid.split(":")[0]) + 1, b["code"]) for bid, _, b in bohrungen(docs)
                         if wert(p, bid, b, "modell", doppelt)])


def bodenarten(docs: list[dict]) -> list[str]:
    """Auswahl fuer die Schichttabelle: Klassen der Normen-Datenbank und alle, die die Extraktion geliefert hat."""
    aus_docs = {ly.get("soil_class") for _, _, b in bohrungen(docs) for ly in b.get("layers") or [] if ly.get("soil_class")}
    norm = [k["klasse"] for k in klassen_liste()]
    return norm + sorted(aus_docs - set(norm))


def bodenart_farbe(klasse: str | None) -> str:
    """Farbe nach DIN 4023 (Normen-Datenbank); unbekannt/unklassifiziert hellgrau."""
    return farbinfo(klasse if bekannt(klasse) else None)["hex"]


def standort_von(docs: list[dict]) -> dict | None:
    """Punkt eines Standort-Projekts (ohne Gutachten angelegt, docs/23 §2.3): {x, y, epsg} oder None."""
    for d in docs:
        s = d["document"].get("standort")
        if s:
            return s
    return None


FREMD = ("SGD", "BoreholeML")             # Herkunft ohne Gutachten-PDF (wie baugrundmodell.modell.FREMD)


def reifegrad(docs: list[dict], p: Projekt) -> dict:
    """Reife des Projekts aus der Herkunft der Bohrungen im Modell: Gutachten, Vorerkundung oder gemischt."""
    doppelt = doppelte(docs)
    anzahl: dict[str, int] = {}
    for bid, _, b in bohrungen(docs):
        if wert(p, bid, b, "modell", doppelt):
            h = b.get("herkunft") or "Gutachten"
            anzahl[h] = anzahl.get(h, 0) + 1
    fremd = sum(n for h, n in anzahl.items() if h in FREMD)
    gutachten = sum(anzahl.values()) - fremd
    if gutachten and fremd:
        stufe = "gemischt"
    elif fremd or (not gutachten and standort_von(docs)):
        stufe = "Vorerkundung"
    else:
        stufe = "Gutachten"
    return {"stufe": stufe, "anzahl": anzahl}


def neues_projekt(docs: list[dict], signatur: str) -> Projekt:
    p = Projekt(signatur)
    hat_lage = standort_von(docs) is not None or any(
        b.get("x") is not None and b.get("y") is not None for _, _, b in bohrungen(docs))
    p.lage_modus = LAGE_KOORDINATEN if hat_lage else LAGE_REIHE
    p.reihe["reihenfolge"] = [bid for bid, _, b in sorted(bohrungen(docs), key=lambda t: natuerlich(t[2]["code"]))]
    erstes = docs[0]["document"]
    if erstes.get("standort"):                       # "Standort 368130 / 5724400 (EPSG:25832)": kein Pfad
        p.name = erstes["file"]
    else:
        p.name = Path(erstes["file"]).stem if len(docs) == 1 else f"{len(docs)} Dokumente"
    p.angelegt = p.geaendert = jetzt()
    return p


def einstellungen(p: Projekt) -> Einstellungen:
    felder = Einstellungen.__dataclass_fields__
    return Einstellungen(**{k: v for k, v in (p.einstellungen or {}).items() if k in felder})


# ---------------------------------------------------------------- wirksame Werte (Extraktion + Korrekturen)
def _basis_modell(bid: str, b: dict, doppelt: dict) -> bool:
    return bool(b.get("layers")) and bid not in doppelt


def wert(p: Projekt, bid: str, b: dict, schluessel: str, doppelt: dict | None = None):
    """Wirksamer Wert einer Bohrung: Korrektur, sonst Extraktion."""
    o = p.bohrung.get(bid, {})
    if schluessel in o:
        return o[schluessel]
    return {"modell": lambda: _basis_modell(bid, b, doppelt or {}), "geprueft": lambda: False,
            "gok": lambda: b.get("gok_nhn"), "x": lambda: b.get("x"), "y": lambda: b.get("y"),
            "epsg": lambda: b.get("crs_epsg"), "quelle": lambda: b.get("coord_source") or "",
            "durchmesser": lambda: None}[schluessel]()


def schicht_wert(p: Projekt, bid: str, k: int, ly: dict, schluessel: str):
    o = p.schicht.get(f"{bid}/{k}", {})
    if schluessel in o and not (schluessel in ("oben", "unten") and zahl(o[schluessel]) is None):   # leer: keine Korrektur
        return o[schluessel]
    return {"oben": ly["top_depth"], "unten": ly["bottom_depth"], "bodenart": ly.get("soil_class") or UNKLASSIFIZIERT,
            "geprueft": False}[schluessel]


def schicht_geprueft(p: Projekt, bid: str, b: dict, k: int, ly: dict) -> bool:
    return bool(schicht_wert(p, bid, k, ly, "geprueft")) or bool(wert(p, bid, b, "geprueft"))


def schicht_unklassifiziert(p: Projekt, bid: str, k: int, ly: dict) -> bool:
    return schicht_wert(p, bid, k, ly, "bodenart") in (None, "", UNKLASSIFIZIERT)


def pruefart(p: Projekt, bid: str, k: int) -> str | None:
    """Wie eine Schicht geprueft wurde: 'schicht' (einzeln), 'bohrung' (Knopf der Bohrung), 'alle' (ein Klick fuer alles);
    None = nicht festgehalten (Projekte aus frueheren Fassungen) - nie geraten."""
    o = p.schicht.get(f"{bid}/{k}", {})
    if not o.get("geprueft") and p.bohrung.get(bid, {}).get("geprueft"):    # nur die Bohrung markiert (Viewer)
        return "bohrung"
    return o.get("pruefart")


def schicht_offen(p: Projekt, bid: str, b: dict, k: int, ly: dict) -> bool:
    """Warnung: Schicht nicht klassifiziert und noch nicht geprueft (wer sie prueft, nimmt sie zur Kenntnis)."""
    return schicht_unklassifiziert(p, bid, k, ly) and not schicht_geprueft(p, bid, b, k, ly)


def wirksame_docs(docs: list[dict], p: Projekt) -> list[dict]:
    """Kopie der Extraktion mit allen Korrekturen, markiert. Lage und Modell-Auswahl macht modell_eingabe."""
    neu = copy.deepcopy(docs)
    for bid, d, b in bohrungen(neu):
        o = p.bohrung.get(bid, {})
        if "gok" in o:
            b["gok_nhn"], b["gok_source"] = zahl(o["gok"]), o.get("gok_quelle") or "manuell"
        if any(s in o for s in ("x", "y", "epsg")):
            b["x"], b["y"] = zahl(wert(p, bid, b, "x")), zahl(wert(p, bid, b, "y"))
            epsg = zahl(wert(p, bid, b, "epsg"))
            b["crs_epsg"] = int(epsg) if epsg else None
            b["coord_source"] = o.get("quelle") or "manuell"
        b["geprueft"] = bool(o.get("geprueft", False))
        tiefste_pdf = max((ly["bottom_depth"] for ly in b.get("layers") or []), default=None)
        for k, ly in enumerate(b.get("layers") or []):
            lo = p.schicht.get(f"{bid}/{k}", {})
            korrigiert = any(s in lo for s in ("oben", "unten", "bodenart"))
            if korrigiert:
                ly["konfidenz_extraktion"] = ly.get("confidence")
                ly["top_depth"], ly["bottom_depth"] = (float(schicht_wert(p, bid, k, ly, s)) for s in ("oben", "unten"))
                art = lo.get("bodenart", ly.get("soil_class"))
                ly["soil_class"] = None if art in (None, "", UNKLASSIFIZIERT) else art
                ly["confidence"] = 1.0                    # vom Menschen festgelegt
                ly["korrigiert"] = True
                ly["issues"] = list(ly.get("issues") or []) + ["manuell korrigiert"]
            ly["geprueft"] = bool(lo.get("geprueft", False)) or b["geprueft"]
        if b.get("layers"):                               # eine eigene Angabe der Endteufe bleibt, die abgeleitete folgt
            tiefste = max(ly["bottom_depth"] for ly in b["layers"])
            angabe = zahl(b.get("end_depth"))
            b["end_depth"] = tiefste if angabe is None or _gleich(angabe, tiefste_pdf, 0.01) else max(angabe, tiefste)
    return neu


# ---------------------------------------------------------------- Listen fuer die Oberflaeche
def _wasserstand_text(g: dict) -> str:
    """'3.62 m (Ruhewasser, 2020-04-14)'; ohne Art im Gutachten 'Art?' (Issue #26, nie geraten)."""
    a = wasser.art(g.get("kind"))
    zusatz = ", ".join(x for x in ("Art?" if a == "unbestimmt" else wasser.TEXT[a], g.get("observed_on") or "") if x)
    return f"{float(g['depth']):.2f} m ({zusatz})"


def _seite(x: dict) -> int | None:
    """Seite im PDF (ab 1); None, wenn die Quelle keine Seiten hat (BoreholeML, Datei)."""
    seite = (x.get("provenance") or [{}])[0].get("page")
    return None if seite is None else int(seite) + 1


def bohrungen_liste(docs: list[dict], p: Projekt) -> list[dict]:
    """Eine Zeile je Bohrung (wirksame Werte, Pruef- und Warnzaehler)."""
    doppelt = doppelte(docs)
    kennung = kennungen(docs, p)
    out = []
    for bid, d, b in bohrungen(docs):
        schichten = b.get("layers") or []
        konf = [ly.get("confidence") or 0.0 for ly in schichten]
        hinweise = list(b.get("issues") or [])
        if kennung.get(bid, b["code"]) != b["code"]:
            hinweise.insert(0, f"im Modell als {kennung[bid]}")
        if bid in doppelt:
            hinweise.insert(0, f"doppelt (auch in {doppelt[bid]})")
        modell = bool(wert(p, bid, b, "modell", doppelt))
        gok = zahl(wert(p, bid, b, "gok"))
        out.append({
            "id": bid, "code": b["code"], "dokument": d["document"]["file"],
            "seite": _seite(b),
            "modell": modell, "entfernt": not modell, "geprueft": bool(wert(p, bid, b, "geprueft")),
            "gok": gok, "gok_pdf": b.get("gok_nhn") is not None,
            "gok_quelle": gok_quelle(p, bid, b),
            "endteufe": max((zahl(schicht_wert(p, bid, k, ly, "unten")) or 0.0 for k, ly in enumerate(schichten)),
                            default=b.get("end_depth")),
            "x": zahl(wert(p, bid, b, "x")), "y": zahl(wert(p, bid, b, "y")), "epsg": zahl(wert(p, bid, b, "epsg")),
            "lage_aus": wert(p, bid, b, "quelle"),
            "schichten_n": len(schichten),
            "schichten_geprueft": sum(schicht_geprueft(p, bid, b, k, ly) for k, ly in enumerate(schichten)),
            "unklassifiziert": sum(schicht_unklassifiziert(p, bid, k, ly) for k, ly in enumerate(schichten)),
            "offen": sum(schicht_offen(p, bid, b, k, ly) for k, ly in enumerate(schichten)),
            "korrigiert": sum(any(s in p.schicht.get(f"{bid}/{k}", {}) for s in ("oben", "unten", "bodenart"))
                              for k, _ in enumerate(schichten)),
            "konfidenz_min": round(min(konf), 2) if konf else None,
            "grundwasser": ", ".join(_wasserstand_text(g) for g in b.get("groundwater") or []) or
                           (b.get("groundwater_status") or ""),
            "durchmesser": zahl(wert(p, bid, b, "durchmesser")),
            "doppelt_in": doppelt.get(bid), "von_hand": vh.angaben(b),
            "hinweise": hinweise})
    return out


def schichten_liste(docs: list[dict], p: Projekt, bid: str) -> list[dict]:
    """Schichten einer Bohrung mit Quelle (Seite, Rahmen im PDF) und Deutung nach Norm."""
    b = _bohrung(docs, bid)
    d = next(d for i, d, _ in bohrungen(docs) if i == bid)
    out = []
    for k, ly in enumerate(b.get("layers") or []):
        lo = p.schicht.get(f"{bid}/{k}", {})
        pv = (ly.get("provenance") or [{}])[0]
        art = schicht_wert(p, bid, k, ly, "bodenart")
        norm = deuten(ly.get("description_raw"), None if art == UNKLASSIFIZIERT else art)
        vs = vorschlag(ly) if art == UNKLASSIFIZIERT else None
        out.append({"k": k, "von": float(schicht_wert(p, bid, k, ly, "oben")), "bis": float(schicht_wert(p, bid, k, ly, "unten")),
                    "bodenart": art, "farbe": bodenart_farbe(art),
                    "geprueft": schicht_geprueft(p, bid, b, k, ly),
                    "korrigiert": any(s in lo for s in ("oben", "unten", "bodenart")),
                    "von_hand": bool(ly.get("von_hand")),
                    "unklassifiziert": art == UNKLASSIFIZIERT, "offen": schicht_offen(p, bid, b, k, ly),
                    "konfidenz": ly.get("confidence"), "beschreibung": ly.get("description_raw") or "",
                    "hinweise": list(ly.get("issues") or []),
                    "quelle": {"dokument": d["document"]["file"], "seite": _seite(ly),
                               "bbox": pv.get("bbox"), "methode": pv.get("method")},
                    "norm": {"benennung": norm.benennung, "din4023": norm.din4023, "iso14688": norm.iso14688,
                             "bodengruppe": norm.bodengruppe, "konsistenz": norm.konsistenz, "lagerung": norm.lagerung,
                             "kalk": norm.kalk, "feuchte": norm.feuchte, "bodenfarbe": norm.bodenfarbe,
                             "klasse": norm.klasse, "farbe": norm.farbe, "farbname": norm.farbname,
                             "sicher": norm.sicher, "hinweise": norm.hinweise},
                    "vorschlag": vs})
    return out


# ---------------------------------------------------------------- Aenderungen
def _bohrung_setzen(docs: list[dict], p: Projekt, bid: str, feld: str, w) -> bool:
    """Ein Feld einer Bohrung setzen; gleich dem PDF-Wert (oder None) -> Korrektur entfaellt."""
    b = _bohrung(docs, bid)
    o = p.bohrung.setdefault(bid, {})
    vorher = dict(o)
    if feld in ("modell", "geprueft"):
        ursprung = _basis_modell(bid, b, doppelte(docs)) if feld == "modell" else False
        if bool(w) == ursprung:
            o.pop(feld, None)
        else:
            o[feld] = bool(w)
    elif feld == "gok":
        o.pop("gok_quelle", None)                       # von Hand eingetragen: nicht mehr aus dem DGM
        if w is None or _gleich(w, b.get("gok_nhn")):
            o.pop("gok", None)
        else:
            o["gok"] = _eingabe(w, "GOK in m NHN", -500, 9000)
    elif feld in ("x", "y", "epsg"):
        neu = {s: zahl(o.get(s, b.get({"x": "x", "y": "y", "epsg": "crs_epsg"}[s]))) for s in ("x", "y", "epsg")}
        neu[feld] = None if w is None else _eingabe(w, "EPSG" if feld == "epsg" else feld, *(
            (1024, 999999) if feld == "epsg" else (-1e8, 1e8)))
        if all(_gleich(neu[s], b.get({"x": "x", "y": "y", "epsg": "crs_epsg"}[s])) for s in neu):
            for s in LAGE_FELDER:
                o.pop(s, None)
        else:
            o.update(neu, quelle="manuell (Tabelle)")
            o.pop("plan", None)
    elif feld == "durchmesser":
        d = zahl(w)
        if d is None or d <= 0:
            o.pop("durchmesser", None)
        else:
            o["durchmesser"] = round(d, 3)
    else:
        raise ValueError(f"unbekanntes Feld {feld}")
    if not o:
        p.bohrung.pop(bid, None)
    return o != vorher


def _schicht_setzen(docs: list[dict], p: Projekt, bid: str, k: int, feld: str, w) -> bool:
    b = _bohrung(docs, bid)
    ly = b["layers"][k]
    schl = f"{bid}/{k}"
    o = p.schicht.setdefault(schl, {})
    vorher = dict(o)
    war_korrigiert = any(s in o for s in ("oben", "unten", "bodenart"))
    if feld in ("oben", "unten"):
        ursprung = ly["top_depth"] if feld == "oben" else ly["bottom_depth"]
        if w is None or _gleich(w, ursprung):
            o.pop(feld, None)
        else:
            o[feld] = _eingabe(w, "Tiefe in m", 0, TIEFE_MAX)
    elif feld == "bodenart":
        art = w or UNKLASSIFIZIERT
        if art == (ly.get("soil_class") or UNKLASSIFIZIERT):
            o.pop("bodenart", None)
        else:
            o["bodenart"] = art
    elif feld == "geprueft":
        o["geprueft"] = bool(w)
        o.pop("pruefart", None)
        if w:
            o["pruefart"] = "schicht"
        if not w and wert(p, bid, b, "geprueft"):
            # Haken an einer Schicht weg, die Bohrung war als ganze geprueft: die anderen Schichten bleiben geprueft
            p.bohrung.setdefault(bid, {})["geprueft"] = False
            for j, _ in enumerate(b["layers"]):
                if j != k:
                    p.schicht.setdefault(f"{bid}/{j}", {}).setdefault("geprueft", True)
    else:
        raise ValueError(f"unbekanntes Feld {feld}")
    if feld != "geprueft" and not war_korrigiert and any(s in o for s in ("oben", "unten", "bodenart")):
        o["geprueft"] = True                              # wer korrigiert, hat die Schicht geprueft
        o["pruefart"] = "schicht"
    if not o:
        p.schicht.pop(schl, None)
    return o != vorher


def alle_schichten_pruefen(docs: list[dict], p: Projekt, bid: str, geprueft: bool = True, pruefart: str = "bohrung") -> int:
    """Schichten einer Bohrung als geprueft markieren (oder zuruecknehmen). Rueckgabe: wie viele offen bleiben.
    Wer alles auf einmal bestaetigt ('alle'), hat eine Schicht ohne Bodenart nicht beurteilt: sie bleibt offen. Eine
    schon geprueft markierte Schicht behaelt ihre Pruefart."""
    b = _bohrung(docs, bid)
    offen = 0
    for k, ly in enumerate(b.get("layers") or []):
        if geprueft and schicht_geprueft(p, bid, b, k, ly):
            continue
        if geprueft and pruefart == "alle" and schicht_unklassifiziert(p, bid, k, ly):
            offen += 1
            continue
        o = p.schicht.setdefault(f"{bid}/{k}", {})
        o["geprueft"] = geprueft
        o.pop("pruefart", None)
        if geprueft:
            o["pruefart"] = pruefart
    if not geprueft:
        p.bohrung.setdefault(bid, {})["geprueft"] = False
    return offen


def alle_pruefen(docs: list[dict], p: Projekt, geprueft: bool = True) -> tuple[int, int]:
    """Alle Schichten aller Bohrungen im Modell als geprueft markieren (oder zuruecknehmen).
    Rueckgabe: (Bohrungen vollstaendig, Schichten ohne Bodenart, die offen bleiben)."""
    doppelt = doppelte(docs)
    n = bleibt = 0
    for bid, _, b in bohrungen(docs):
        if not wert(p, bid, b, "modell", doppelt):
            continue
        offen = alle_schichten_pruefen(docs, p, bid, geprueft, "alle")
        bleibt += offen
        if not offen:
            _bohrung_setzen(docs, p, bid, "geprueft", geprueft)
            n += 1
    return n, bleibt


def _gok_aus_pdf(docs: list[dict] | None, bid: str) -> bool:
    if docs is None:
        return False
    try:
        return _bohrung(docs, bid).get("gok_nhn") is not None
    except KeyError:
        return False


def gok_quelle(p: Projekt, bid: str, b: dict) -> str:
    """Woher die wirksame GOK kommt: PDF, manuell, DGM oder '' (fehlt)."""
    o = p.bohrung.get(bid, {})
    if "gok" in o:
        return o.get("gok_quelle") or "manuell"
    return (b.get("gok_source") or "PDF") if b.get("gok_nhn") is not None else ""   # PDF oder BoreholeML (Import)


def gelaende_eingabe(docs: list[dict], p: Projekt) -> list[dict]:
    """Bohrungen im Modell mit Lage und GOK fuer den Vergleich mit dem DGM (nur Lage nach Koordinaten)."""
    if p.lage_modus != LAGE_KOORDINATEN:
        return []
    doppelt = doppelte(docs)
    out = []
    for bid, _, b in bohrungen(docs):
        if not wert(p, bid, b, "modell", doppelt):
            continue
        epsg = zahl(wert(p, bid, b, "epsg"))
        out.append({"id": bid, "code": b["code"], "x": zahl(wert(p, bid, b, "x")), "y": zahl(wert(p, bid, b, "y")),
                    "epsg": int(epsg) if epsg else None, "gok": zahl(wert(p, bid, b, "gok")),
                    "gok_quelle": gok_quelle(p, bid, b)})
    return out


def projekt_punkte(docs: list[dict], p: Projekt) -> tuple[list[tuple[float, float]], int]:
    """Lage der Bohrungen im haeufigsten EPSG, sonst der Bezugspunkt eines kalibrierten Lageplans (Dienste der Laender)."""
    if p.lage_modus != LAGE_KOORDINATEN:
        raise ValueError("Dienste der Länder nur mit Lage nach Koordinaten")
    mit = [b for b in gelaende_eingabe(docs, p) if b["x"] is not None and b["y"] is not None and b["epsg"]]
    s = standort_von(docs)
    if s:                                     # Standort-Projekt: der Punkt und die Bohrungen in seinem System
        epsg = int(s["epsg"])
        return [(float(s["x"]), float(s["y"]))] + [(b["x"], b["y"]) for b in mit if b["epsg"] == epsg], epsg
    if mit:
        epsg = max({b["epsg"] for b in mit}, key=lambda e: sum(b["epsg"] == e for b in mit))
        return [(b["x"], b["y"]) for b in mit if b["epsg"] == epsg], int(epsg)
    kal = (p.unterlage or {}).get("kalibrierung") or {}
    if kal.get("bezug") and kal.get("epsg"):
        return [(float(kal["bezug"]["x"]), float(kal["bezug"]["y"]))], int(kal["epsg"])
    raise ValueError("erst Lage setzen: Bohrungen mit Koordinaten (EPSG) oder einen kalibrierten Lageplan")


def projekt_mitte(docs: list[dict], p: Projekt) -> tuple[float, float, int]:
    """Mitte der Bohrungen mit Lage (haeufigstes EPSG), sonst der Bezugspunkt eines kalibrierten Lageplans."""
    punkte, epsg = projekt_punkte(docs, p)
    if standort_von(docs):                    # der gewaehlte Punkt bleibt die Mitte der Abfragen
        return punkte[0][0], punkte[0][1], epsg
    return sum(x for x, _ in punkte) / len(punkte), sum(y for _, y in punkte) / len(punkte), epsg


def gok_aus_dgm(docs: list[dict], p: Projekt, werte: dict | None) -> str:
    """Vorgeschlagene GOK aus dem DGM uebernehmen (nur Bohrungen ohne GOK; markiert als Quelle DGM)."""
    if not p.dgm:
        raise ValueError("kein DGM geladen")
    if not werte:
        raise ValueError("keine Bohrung ohne GOK im DGM")
    codes = {bid: b for bid, _, b in bohrungen(docs)}
    neu = []
    for bid, h in werte.items():
        b = codes.get(bid)
        if b is None or zahl(h) is None:
            raise ValueError(f"Bohrung {bid} gibt es nicht")
        if zahl(wert(p, bid, b, "gok")) is not None:
            raise ValueError(f"{b['code']}: hat schon eine GOK – nur fehlende werden übernommen")
        p.bohrung.setdefault(bid, {}).update(gok=round(float(h), 2), gok_quelle="DGM")
        neu.append(b["code"])
    return f"GOK aus dem DGM: {', '.join(neu)}"


# ---------------------------------------------------------------- Punkte auf dem Plan (setzen, zuordnen, loeschen)
LAGE_VOM_PLAN = ("Plan (kalibriert)", "manuell (Viewer)")
LAGE_FELDER = ("x", "y", "epsg", "quelle", "plan")       # plan: Unterlage, auf der die Lage gesetzt ist (plan_kennung)


def plan_kennung(p: Projekt) -> str:
    """Welche Unterlage gerade als Plan dient: Datei und Seite ('' ohne Plan)."""
    u = p.unterlage or {}
    return f"{str(u.get('sha') or u.get('datei') or '')[:16]}/{u.get('seite') or 0}" if u.get("art", "plan") == "plan" and u else ""


def _plan_kalibrierung(p: Projekt) -> dict:
    """Kalibrierung des Lageplans; {} ohne Plan, ohne Kalibrierung oder bei einem Laengsschnitt."""
    u = p.unterlage or {}
    return (u.get("kalibrierung") or {}) if u.get("art", "plan") == "plan" else {}


def _plan_gesperrt(p: Projekt) -> dict:
    """Punkte nur auf einem kalibrierten und gesperrten Lageplan (sonst sind ihre Koordinaten bedeutungslos)."""
    u = p.unterlage or {}
    kal = u.get("kalibrierung") or {}
    if u.get("art", "plan") != "plan" or not kal.get("bezug") or not kal.get("gesperrt"):
        raise ValueError("Punkte nur auf einem kalibrierten und gesperrten Lageplan (🔒)")
    return kal


def _punkt(p: Projekt, pid) -> dict:
    for pt in p.punkte:
        if pt["id"] == pid:
            return pt
    raise ValueError(f"Punkt {pid} gibt es nicht")


def _lage_vom_plan(p: Projekt, bid: str, x: float, y: float, kal: dict) -> bool:
    """Lage einer Bohrung aus dem Plan; True = eine gesetzte Lage wurde ersetzt. Das System ist das des Plans, auch
    wenn er keines hat (None): die Koordinate im PDF galt fuer die alte Lage, nicht fuer diese."""
    o = p.bohrung.setdefault(bid, {})
    ersetzt = o.get("quelle") in LAGE_VOM_PLAN
    o.update(x=round(float(x), 3), y=round(float(y), 3), quelle="Plan (kalibriert)", plan=plan_kennung(p),
             epsg=int(kal["epsg"]) if kal.get("epsg") else None)
    return ersetzt


def _lage_gezogen(p: Projekt, bid: str, x: float, y: float) -> None:
    """Im Viewer gezogen: auf einem kalibrierten Plan dessen System, sonst bleibt das der Bohrung (PDF, Tabelle)."""
    kal = _plan_kalibrierung(p)
    if kal:
        _lage_vom_plan(p, bid, x, y, kal)
    else:
        o = p.bohrung.setdefault(bid, {})
        o.update(x=float(x), y=float(y), quelle="manuell (Viewer)")
        o.pop("plan", None)


def _system_nachtragen(p: Projekt, vorher: dict, neu: dict | None) -> int:
    """Bekommt dieselbe Kalibrierung (Massstab, Bezug, Drehung) nur ihr Koordinatensystem dazu, gilt es auch fuer die
    Lagen, die auf diesem Plan schon gesetzt sind. Rueckgabe: Anzahl."""
    gleich = bool(vorher and neu) and all(vorher.get(k) == neu.get(k) for k in ("massstab", "bezug", "drehung"))
    if not gleich or vorher.get("epsg") or not neu.get("epsg"):
        return 0
    n = 0
    for o in [*p.bohrung.values(), *p.sondierung.values()]:
        if o.get("quelle") == "Plan (kalibriert)" and o.get("epsg") is None and o.get("plan") == plan_kennung(p):
            o["epsg"] = int(neu["epsg"])
            n += 1
    return n


def _kalibrierung_setzen(p: Projekt, wert_: dict | None) -> int:
    vorher = _plan_kalibrierung(p)
    p.unterlage["kalibrierung"] = kalibrierung_pruefen(wert_, p.unterlage.get("art", "plan"))
    return _system_nachtragen(p, vorher, _plan_kalibrierung(p))


def _lage_weg(p: Projekt, bid: str) -> tuple[float, float]:
    """Gesetzte Lage (Plan, Viewer, Tabelle) einer Bohrung entfernen; zurueck kommt sie als (x, y)."""
    o = p.bohrung.get(bid, {})
    if o.get("x") is None or o.get("y") is None:
        raise ValueError("keine gesetzte Lage")
    xy = (float(o["x"]), float(o["y"]))
    for s in LAGE_FELDER:
        o.pop(s, None)
    if not o:
        p.bohrung.pop(bid, None)
    return xy


def _neuer_punkt(p: Projekt, x: float, y: float) -> str:
    p.punkt_zaehler += 1
    pid = f"P{p.punkt_zaehler}"
    p.punkte.append({"id": pid, "x": round(float(x), 3), "y": round(float(y), 3)})
    return pid


def aendern(docs: list[dict], p: Projekt, op: dict) -> str:
    """Eine Aenderung aus der App anwenden. Rueckgabe: kurze Meldung; ValueError bei ungueltiger Eingabe."""
    art = op.get("op")
    codes = {bid: b["code"] for bid, _, b in bohrungen(docs)}
    bid = op.get("id")
    if bid is not None and bid not in codes:
        raise ValueError(f"Bohrung {bid} gibt es nicht")
    code = codes.get(bid, "")
    meldung = ""
    if art == "bohrung":
        _bohrung_setzen(docs, p, bid, op["feld"], op.get("wert"))
        vh.festschreiben(docs, p, bid)
        meldung = f"{code}: {op['feld']} übernommen"
    elif art == "bohrung_ergaenzen":                      # steht im Gutachten, wurde nicht gelesen (D120)
        meldung = vh.bohrung(docs, p, op)
    elif art == "schicht_ergaenzen":
        meldung = vh.schicht(docs, p, op)
    elif art == "schicht_entfernen":                      # nur eine von Hand ergaenzte
        meldung = vh.schicht_weg(docs, p, bid, int(op["k"]))
    elif art == "bohrungen_im_gutachten":
        meldung = vh.anzahl(docs, p, op)
    elif art in ("entfernen", "wiederherstellen"):
        _bohrung_setzen(docs, p, bid, "modell", art == "wiederherstellen")
        meldung = f"{code} {'aus dem Modell entfernt' if art == 'entfernen' else 'wieder im Modell'}"
    elif art == "schicht":
        _schicht_setzen(docs, p, bid, int(op["k"]), op["feld"], op.get("wert"))
        vh.festschreiben(docs, p, bid)
        meldung = f"{code}, Schicht {int(op['k']) + 1}: {op['feld']} übernommen"
    elif art == "vorschlag":                              # Deutung nach Norm fuer eine unklassifizierte Schicht
        ly = _bohrung(docs, bid)["layers"][int(op["k"])]
        if not schicht_unklassifiziert(p, bid, int(op["k"]), ly):
            raise ValueError("Schicht ist schon klassifiziert")
        vs = vorschlag(ly)
        if not vs:
            raise ValueError("kein Vorschlag nach Norm")
        _schicht_setzen(docs, p, bid, int(op["k"]), "bodenart", vs["klasse"])
        vh.festschreiben(docs, p, bid)
        meldung = f"{code}, Schicht {int(op['k']) + 1}: {vs['klasse']} übernommen ({vs['din4023']})"
    elif art == "bohrung_pruefen":
        alle_schichten_pruefen(docs, p, bid, bool(op.get("wert", True)))
        _bohrung_setzen(docs, p, bid, "geprueft", bool(op.get("wert", True)))
        meldung = f"{code}: {'alle Schichten geprüft' if op.get('wert', True) else 'Prüfung zurückgenommen'}"
    elif art == "alle_pruefen":
        n, bleibt = alle_pruefen(docs, p, bool(op.get("wert", True)))
        meldung = f"{n} Bohrungen {'gesammelt bestätigt' if op.get('wert', True) else 'Prüfung zurückgenommen'}"
        if bleibt:
            meldung += f"; {bleibt} Schicht(en) ohne Bodenart bleiben offen"
    elif art == "lage_modus":
        if op["wert"] not in (LAGE_KOORDINATEN, LAGE_REIHE):
            raise ValueError("Lage: koordinaten oder reihe")
        p.lage_modus = op["wert"]
    elif art == "reihe":
        reihe_aendern(docs, p, op)
        meldung = "Reihe übernommen"
    elif art == "lage":                                  # im Viewer auf den Plan gezogen (nur x/y)
        _lage_gezogen(p, bid, op["x"], op["y"])
        meldung = f"{code}: Lage R {de(op['x'])} · H {de(op['y'])}"
    elif art == "punkt":                                 # Klick in den gesperrten Plan: Bohrung setzen oder freier Punkt
        kal = _plan_gesperrt(p)
        x, y = zahl(op.get("x")), zahl(op.get("y"))
        if x is None or y is None:
            raise ValueError("Punkt ohne Koordinate")
        ziel = op.get("bohrung")
        if op.get("sondierung"):                         # Sondierung auf den Plan setzen (Issue #27)
            sid = op["sondierung"]
            ersetzt = sd.vom_plan(docs, p, sid, x, y, kal)
            meldung = f"{sd.finden(docs, sid)[1]['code']}: Lage R {de(x)} · H {de(y)}{' (ersetzt)' if ersetzt else ''}"
        elif ziel:
            if ziel not in codes:
                raise ValueError(f"Bohrung {ziel} gibt es nicht")
            ersetzt = _lage_vom_plan(p, ziel, x, y, kal)
            meldung = f"{codes[ziel]}: Lage R {de(x)} · H {de(y)}{' (ersetzt)' if ersetzt else ''}"
        else:
            pid = _neuer_punkt(p, x, y)
            meldung = f"Punkt {pid}: R {de(x)} · H {de(y)} – einer Bohrung zuordnen"
    elif art == "punkt_zuordnen":                        # freier Punkt -> Lage der Bohrung
        kal = _plan_gesperrt(p)
        pt = _punkt(p, op.get("punkt"))
        ziel = op.get("bohrung")
        if op.get("sondierung"):                         # freier Punkt -> Lage einer Sondierung
            sid = op["sondierung"]
            sd.finden(docs, sid)
            p.punkte.remove(pt)
            ersetzt = sd.vom_plan(docs, p, sid, pt["x"], pt["y"], kal)
            meldung = f"{pt['id']} → {sd.finden(docs, sid)[1]['code']}{' (Lage ersetzt)' if ersetzt else ''}"
        else:
            if ziel not in codes:
                raise ValueError(f"Bohrung {ziel} gibt es nicht")
            p.punkte.remove(pt)
            ersetzt = _lage_vom_plan(p, ziel, pt["x"], pt["y"], kal)
            meldung = f"{pt['id']} → {codes[ziel]}{' (Lage ersetzt)' if ersetzt else ''}"
    elif art == "punkt_loeschen":
        pt = _punkt(p, op.get("punkt"))
        p.punkte.remove(pt)
        meldung = f"Punkt {pt['id']} gelöscht"
    elif art == "lage_entfernen":                        # gesetzte Lage weg: Koordinaten aus dem PDF oder ohne Lage
        try:
            _lage_weg(p, bid)
        except ValueError:
            raise ValueError(f"{code}: keine gesetzte Lage") from None
        b = _bohrung(docs, bid)
        meldung = f"{code}: Lage entfernt – {'wieder Koordinaten aus dem PDF' if b.get('x') is not None else 'wieder ohne Lage'}"
    elif art == "lage_loesen":                           # Zuordnung loesen: die Lage bleibt als freier Punkt
        try:
            x, y = _lage_weg(p, bid)
        except ValueError:
            raise ValueError(f"{code}: keine gesetzte Lage") from None
        meldung = f"{code}: Zuordnung gelöst – Punkt {_neuer_punkt(p, x, y)}"
    elif art == "lage_umhaengen":                        # Lage einer Bohrung an eine andere geben
        kal = _plan_gesperrt(p)
        ziel = op.get("nach")
        if ziel not in codes or ziel == bid:
            raise ValueError("Ziel-Bohrung ungültig")
        try:
            x, y = _lage_weg(p, bid)
        except ValueError:
            raise ValueError(f"{code}: keine gesetzte Lage") from None
        ersetzt = _lage_vom_plan(p, ziel, x, y, kal)
        meldung = f"Lage von {code} → {codes[ziel]}{' (ersetzt)' if ersetzt else ''}"
    elif art == "station":
        p.reihe["station"][bid] = float(op["station"])
        _abstand_weg(p, bid)
        meldung = f"{code}: Station {de(op['station'])} m"
    elif art == "gok":                                   # Ansatzhoehe im Schnitt gezogen: nur ohne GOK aus dem PDF
        if _gok_aus_pdf(docs, bid):
            raise ValueError(f"{code}: GOK steht im PDF – Höhe nur in der Tabelle änderbar")
        o = p.bohrung.setdefault(bid, {})
        o["gok"] = float(op["gok"])
        o.pop("gok_quelle", None)
        meldung = f"{code}: GOK {de(op['gok'])} m NHN"
    elif art == "gok_aus_dgm":                          # Vorschlaege aus dem DGM (der Server rechnet sie aus)
        meldung = gok_aus_dgm(docs, p, op.get("werte"))
    elif art == "geprueft":
        _bohrung_setzen(docs, p, bid, "geprueft", bool(op["wert"]))
        meldung = f"{code}: {'als geprüft markiert' if op['wert'] else 'Prüfung zurückgenommen'}"
    elif art == "kalibrierung":
        if p.unterlage is None:
            raise ValueError("keine Unterlage")
        n = _kalibrierung_setzen(p, op.get("wert"))
        meldung = "Kalibrierung übernommen" if op.get("wert") else "Kalibrierung zurückgesetzt"
        if n:
            meldung += f" – {n} Lagen von diesem Plan jetzt in EPSG:{p.unterlage['kalibrierung']['epsg']}"
    elif art == "einstellungen":
        felder = Einstellungen.__dataclass_fields__
        neu = {k: v for k, v in op.items() if k in felder}
        if neu.get("methode", "idw") not in ("idw", "tps", "implizit"):
            raise ValueError("Interpolation: idw, tps oder implizit")
        if "orientierung" in neu:
            neu["orientierung"] = orientierung_pruefen(neu["orientierung"])
        if "abschnitt_m" in neu:
            a = zahl(neu["abschnitt_m"])
            if a is not None and not 200 <= a <= 50_000:
                raise ValueError("Abschnitte entlang der Trasse: 200 bis 50 000 m (leer = aus)")
            neu["abschnitt_m"] = None if a is None else round(a, 1)
        p.einstellungen = {**p.einstellungen, **neu}
    elif art == "durchmesser":
        d = zahl(op.get("wert"))
        p.durchmesser = None if d is None or d <= 0 else round(d, 3)
    elif art == "ueberhoehung":                          # Viewer: Hoehen mal Faktor (Auswahl 1x bis 20x)
        f = zahl(op.get("wert"))
        if f is None or f != int(f) or not 1 <= f <= 50:
            raise ValueError("Überhöhung: ganze Zahl von 1 bis 50")
        p.ueberhoehung = int(f)
    elif art == "vorgabe":
        w = op.get("wert")
        p.vorgabe = None if not w else [{"name": str(v["name"]).strip(),
                                         "bodenarten": [str(t).strip() for t in v.get("bodenarten") or [] if str(t).strip()]}
                                        for v in w if str(v.get("name") or "").strip()]
    elif art == "erzeugen":
        p.erzeugt = True
    elif art == "auto":
        p.auto = bool(op["wert"])
    elif art == "homogenbereiche":                       # Zuordnung Einheit -> Bereich fuer eine ATV (docs/28)
        code = str(op.get("atv") or "")
        hb.gewerk(code)
        alle = {**(p.homogenbereiche or {}), code: op.get("zuordnung") or {}}
        p.homogenbereiche = hb.pruefen(alle)
        if p.hb_modell and p.hb_modell not in (p.homogenbereiche or {}):
            p.hb_modell = None
        n = len((p.homogenbereiche or {}).get(code, {}))
        meldung = f"Homogenbereiche {code}: {n} Einheiten zugeordnet" if n else f"Homogenbereiche {code} entfernt"
    elif art == "hb_modell":                             # IFC aus Homogenbereichen (ATV) oder aus Einheiten (None)
        w = op.get("wert") or None
        if w is not None and w not in (p.homogenbereiche or {}):
            raise ValueError(f"für {w} sind keine Homogenbereiche zugeordnet")
        p.hb_modell = w
        meldung = f"IFC-Modell aus Homogenbereichen {w}" if w else "IFC-Modell aus Einheiten"
    elif art == "bodenkennwerte":                        # Einheit -> Kennwert-Zeile des Gutachtens (Issue #18)
        refs = {e["ref"] for e in bk.eintraege(docs)}
        p.bodenkennwerte = bk.pruefen(op.get("zuordnung"), refs)
        n = len(p.bodenkennwerte or {})
        meldung = f"Bodenkennwerte aus dem Gutachten: {n} Einheiten zugeordnet" if n else "Bodenkennwerte entfernt"
    elif art == "sondierung":                            # Sondierung: geprueft, im Projekt, Lage, GOK (Issue #27)
        meldung = sd.setzen(docs, p, str(op.get("sondierung") or ""), str(op.get("feld") or ""), op.get("wert"))
    elif art == "geoldg":                                # Beginn/Abschluss der Untersuchung (Fristen §§ 8-10 GeolDG)
        p.geoldg = geoldg_angaben({**p.geoldg, **{k: op[k] for k in ("beginn", "abschluss", "behoerde") if k in op}})
        meldung = "Angaben zur Untersuchung übernommen"
    elif art == "schritt":
        if op["wert"] not in SCHRITTE:
            raise ValueError("unbekannter Schritt")
        p.schritt = op["wert"]
        return ""                                         # kein neuer Stand
    else:
        raise ValueError(f"unbekannte Änderung {art}")
    p.version += 1
    p.geaendert = jetzt()
    return meldung


def geoldg_angaben(a: dict) -> dict:
    """Angaben der Untersuchung geprueft: ISO-Daten (leer = unbekannt), Abschluss nicht vor dem Beginn."""
    tage = {}
    for k in ("beginn", "abschluss"):
        text = str(a.get(k) or "").strip()
        try:
            tage[k] = date.fromisoformat(text) if text else None
        except ValueError:
            raise ValueError(f"Datum „{text}“: JJJJ-MM-TT erwartet") from None
    if tage["beginn"] and tage["abschluss"] and tage["abschluss"] < tage["beginn"]:
        raise ValueError("Abschluss der Untersuchung liegt vor ihrem Beginn")
    return {"beginn": tage["beginn"].isoformat() if tage["beginn"] else "",
            "abschluss": tage["abschluss"].isoformat() if tage["abschluss"] else "", "behoerde": bool(a.get("behoerde"))}


# ---------------------------------------------------------------- Reihe (Laengsschnitt)
def _reihenfolge(docs: list[dict], p: Projekt) -> list[str]:
    alle = [bid for bid, _, _ in bohrungen(docs)]
    bekannt_ = [bid for bid in p.reihe["reihenfolge"] if bid in alle]
    return bekannt_ + [bid for bid in alle if bid not in bekannt_]


def _vorgaenger(docs: list[dict], p: Projekt) -> dict[str, tuple[str | None, bool]]:
    """id -> (Bohrung, die in der Liste der Reihe davor steht, steht dazwischen eine entfernte?). Die Liste zeigt die
    Bohrungen im Modell, auch die ohne GOK."""
    doppelt = doppelte(docs)
    im_modell = {bid for bid, _, b in bohrungen(docs) if wert(p, bid, b, "modell", doppelt)}
    out, vorher, luecke = {}, None, False
    for bid in _reihenfolge(docs, p):
        out[bid] = (vorher, luecke)
        if bid in im_modell:
            vorher, luecke = bid, False
        else:
            luecke = True
    return out


def _reihe_rechnen(docs: list[dict], p: Projekt) -> dict[str, tuple[float, str, bool]]:
    """id -> (Station, Quelle, belegt) fuer die ganze Reihe, auch fuer Bohrungen, die nicht ins Modell gehen: sie sind
    der Bezug gemessener Abstaende.

    Im Schnitt gesetzt (absolut) > Abstand zu der Bohrung, von der er gemessen ist (``abstand_von``) > Standardabstand
    zum Vorgaenger der Liste. Belegt ist eine Station, die im Schnitt gesetzt oder von einer belegten aus gemessen ist;
    Anfang und Standardabstand sind angenommen, und alles, was daran haengt, auch. Ein Abstand aus einem aelteren
    Projekt nennt seinen Bezug nicht: er gilt zum Vorgaenger, belegt nur ohne entfernte Bohrung dazwischen."""
    station, abstand, von = p.reihe["station"], p.reihe["abstand"], p.reihe.get("abstand_von") or {}
    vor = _vorgaenger(docs, p)
    out: dict[str, tuple[float, str, bool]] = {}

    def rechne(bid: str, offen: frozenset) -> tuple[float, str, bool]:
        if bid in out:
            return out[bid]
        vorher, luecke = vor[bid]
        offen = offen | {bid}
        if bid in station:
            erg = (float(station[bid]), "Schnitt", True)
        elif bid in abstand and von.get(bid) in vor and von[bid] not in offen:
            s, _, belegt = rechne(von[bid], offen)
            erg = (s + float(abstand[bid]), "manuell", belegt)
        elif vorher is None or vorher in offen:
            erg = (0.0, "Start", False)
        elif bid in abstand:
            s, _, belegt = rechne(vorher, offen)
            erg = (s + float(abstand[bid]), "manuell", belegt and not luecke and bid not in von)
        else:
            erg = (rechne(vorher, offen)[0] + float(p.reihe["standard"]), "Standard", False)
        out[bid] = erg
        return erg

    for bid in vor:
        rechne(bid, frozenset())
    return out


def stationen(docs: list[dict], p: Projekt, ids: list[str] | None = None) -> dict[str, tuple[float, str]]:
    """(Station, Quelle) je Bohrung in der Folge der Reihe. ids waehlt nur aus: eine Bohrung, die fehlt (ohne GOK,
    entfernt), verschiebt die anderen nicht."""
    alle = _reihe_rechnen(docs, p)
    return {bid: alle[bid][:2] for bid in _reihenfolge(docs, p) if ids is None or bid in ids}


def stationen_belegt(docs: list[dict], p: Projekt) -> set[str]:
    """Bohrungen, deren Station im Schnitt gesetzt oder lueckenlos von einer dort gesetzten aus gemessen ist."""
    return {bid for bid, (_, _, belegt) in _reihe_rechnen(docs, p).items() if belegt}


def _abstand_weg(p: Projekt, bid: str) -> None:
    p.reihe["abstand"].pop(bid, None)
    (p.reihe.get("abstand_von") or {}).pop(bid, None)


def reihe_liste(docs: list[dict], p: Projekt, ids: list[str] | None = None) -> list[dict]:
    if ids is None:
        doppelt = doppelte(docs)
        ids = [bid for bid, _, b in bohrungen(docs) if wert(p, bid, b, "modell", doppelt)]
    st = stationen(docs, p, ids)
    codes = {bid: b["code"] for bid, _, b in bohrungen(docs)} | kennungen(docs, p)
    out, vorher = [], None
    for nr, (bid, (s, q)) in enumerate(st.items(), start=1):
        out.append({"id": bid, "nr": nr, "code": codes[bid], "abstand": None if vorher is None else round(s - vorher, 3),
                    "station": round(s, 3), "quelle": q,
                    "quelle_text": {"Schnitt": "im Schnitt gesetzt", "manuell": "Abstand manuell",
                                    "Standard": "Standardabstand", "Start": "Anfang"}[q]})
        vorher = s
    return out


def reihe_aendern(docs: list[dict], p: Projekt, op: dict) -> None:
    """op: standard (m), reihenfolge (ids), abstand {id: m|None}, station {id: m|None}."""
    if op.get("standard") is not None:
        s = zahl(op["standard"])
        if s is None or s <= 0:
            raise ValueError("Standardabstand muss positiv sein")
        p.reihe["standard"] = s
    if op.get("reihenfolge"):
        alt, vorher = _reihenfolge(docs, p), _vorgaenger(docs, p)
        neu = [bid for bid in dict.fromkeys(op["reihenfolge"]) if bid in alt]
        for k, bid in enumerate(alt):                    # nicht genannt (entfernt): bleibt hinter seinem Vorgaenger
            if bid not in neu:
                neu.insert(neu.index(alt[k - 1]) + 1 if k else 0, bid)
        p.reihe["reihenfolge"] = neu
        nachher = _vorgaenger(docs, p)
        for bid in p.reihe["abstand"]:                   # wer jetzt hinter einer anderen steht, misst von ihr aus
            if vorher.get(bid, (None,))[0] != nachher.get(bid, (None,))[0]:
                _bezug_setzen(p, bid, nachher.get(bid, (None,))[0])
    vor = _vorgaenger(docs, p) if op.get("abstand") else {}
    for bid, a in (op.get("abstand") or {}).items():
        p.reihe["station"].pop(bid, None)
        if zahl(a) is None:
            _abstand_weg(p, bid)
        else:
            p.reihe["abstand"][bid] = zahl(a)
            _bezug_setzen(p, bid, vor.get(bid, (None,))[0])
    for bid, s in (op.get("station") or {}).items():
        if zahl(s) is None:
            p.reihe["station"].pop(bid, None)
        else:
            p.reihe["station"][bid] = zahl(s)
            _abstand_weg(p, bid)


def _bezug_setzen(p: Projekt, bid: str, vorher: str | None) -> None:
    """Der Abstand von bid ist zu der Bohrung gemessen, die in der Liste davor steht (None: bid steht am Anfang)."""
    von = p.reihe.setdefault("abstand_von", {})
    if vorher is None:
        von.pop(bid, None)
    else:
        von[bid] = vorher


# ---------------------------------------------------------------- Kalibrierung der Unterlage
def _strecke_px(s: dict) -> float:
    return math.hypot(float(s["u2"]) - float(s["u1"]), float(s["v2"]) - float(s["v1"]))


MAX_FALLWINKEL = 80.0                     # wie implizit.MAX_EINGABE_GRAD: steiler bildet die Saeulenabtastung nicht ab


def orientierung_pruefen(o: dict | None) -> dict | None:
    """{Einheit: {"fallrichtung": 0..360, "fallwinkel": 0..80}} in Grad; ein Eintrag ohne Werte faellt weg."""
    if not o:
        return None
    if not isinstance(o, dict):
        raise ValueError("Orientierung: je Einheit Fallrichtung und Fallwinkel")
    out = {}
    for name, v in o.items():
        v = v or {}
        r, w = zahl(v.get("fallrichtung")), zahl(v.get("fallwinkel"))
        if r is None and w is None:
            continue
        if r is None or w is None:
            raise ValueError(f"Orientierung {name}: Fallrichtung und Fallwinkel angeben")
        if not 0 <= r <= 360:
            raise ValueError(f"Orientierung {name}: Fallrichtung 0–360°")
        if not 0 <= w <= MAX_FALLWINKEL:
            raise ValueError(f"Orientierung {name}: Fallwinkel 0–{MAX_FALLWINKEL:.0f}°")
        out[str(name)] = {"fallrichtung": round(r % 360.0, 1), "fallwinkel": round(w, 1)}
    return out or None


def kalibrierung_pruefen(k: dict | None, art: str) -> dict | None:
    """Neue Kalibrierung (docs/21 §4): Massstab aus einer gemessenen Strecke (zwei Punkte + wahre Laenge) oder aus
    der Angabe 1:n, Bezugspunkt im Bild mit Koordinate, Drehung (Plan) bzw. Hoehenmassstab (Schnitt), Sperre.

    {"massstab": {"u1", "v1", "u2", "v2", "meter"} | {"n": 500},
     "hoehe": {"u1", "v1", "u2", "v2", "meter"} | {"n": 100} | None   (nur Schnitt; None = wie die Laenge),
     "bezug": {"u", "v", "x", "y"}, "drehung": Grad (Plan, gegen den Uhrzeigersinn), "epsg", "gesperrt"}
    """
    if not k:
        return None
    if "punkte" in k and "massstab" not in k:                    # alte Kalibrierung (zwei Passpunkte)
        return kalibrierung_aus_punkten(k["punkte"], art, k.get("epsg"))
    aus: dict = {"gesperrt": bool(k.get("gesperrt"))}
    for name in ("massstab", "hoehe"):
        m = k.get(name)
        if not m:
            continue
        if "n" in m:
            n = zahl(m["n"])
            if not n or n <= 0:
                raise ValueError("Maßstab 1:n mit positivem n")
            aus[name] = {"n": n}
        else:
            werte = {s: zahl(m.get(s)) for s in ("u1", "v1", "u2", "v2", "meter")}
            if any(v is None for v in werte.values()) or werte["meter"] <= 0:
                raise ValueError("Strecke: zwei Bildpunkte und die wahre Länge in m")
            if _strecke_px(werte) < 10:
                raise ValueError("Strecke zu kurz: Punkte weiter auseinander setzen")
            aus[name] = werte
    if "massstab" not in aus:
        raise ValueError("Maßstab fehlt: Strecke messen oder 1:n eingeben")
    b = k.get("bezug") or {}
    bezug = {s: zahl(b.get(s)) for s in ("u", "v", "x", "y")}
    if any(v is None for v in bezug.values()):
        raise ValueError("Bezugspunkt: Bildpunkt und Koordinate eintragen")
    aus["bezug"] = bezug
    aus["drehung"] = float(zahl(k.get("drehung")) or 0.0) if art == "plan" else 0.0
    aus["epsg"] = int(k["epsg"]) if art == "plan" and zahl(k.get("epsg")) else None
    return aus


def meter_je_pixel(m: dict, mm_pro_px: float) -> float:
    """Massstab einer Kalibrierung in m je Bildpixel: aus der Strecke oder aus 1:n und dem Papiermass des Bilds."""
    if "n" in m:
        return float(m["n"]) * mm_pro_px / 1000.0
    return float(m["meter"]) / _strecke_px(m)


def bild_zu_welt(kal: dict, art: str, mm_pro_px: float, u: float, v: float) -> tuple[float, float]:
    """Bildpixel (u nach rechts, v nach unten) -> Welt: Plan (Rechtswert, Hochwert), Schnitt (Station, Hoehe NHN).
    Gleiche Formel wie apps/web/src/lage.ts (abbildung)."""
    s = meter_je_pixel(kal["massstab"], mm_pro_px)
    b = kal["bezug"]
    du, dv = u - b["u"], v - b["v"]
    if art == "plan":
        t = -math.radians(kal.get("drehung") or 0.0)            # Plan gegen Gitternord gedreht: Welt dreht zurueck
        a, c = du * s, -dv * s
        return b["x"] + a * math.cos(t) - c * math.sin(t), b["y"] + a * math.sin(t) + c * math.cos(t)
    sh = meter_je_pixel(kal["hoehe"], mm_pro_px) if kal.get("hoehe") else s
    return b["x"] + du * s, b["y"] - dv * sh


def kalibrierung_aus_punkten(punkte: list, art: str, epsg=None) -> dict:
    """Alte Kalibrierung (zwei Passpunkte u, v, x, y) in die neue Form: Strecke, Bezug = Punkt 1, Drehung."""
    p1, p2 = ({"u": q[0], "v": q[1], "x": q[2], "y": q[3]} if isinstance(q, (list, tuple)) else q for q in punkte[:2])
    if art == "plan":
        meter = math.hypot(p2["x"] - p1["x"], p2["y"] - p1["y"])
        bild = math.atan2(-(p2["v"] - p1["v"]), p2["u"] - p1["u"])
        welt = math.atan2(p2["y"] - p1["y"], p2["x"] - p1["x"])
        return {"massstab": {"u1": p1["u"], "v1": p1["v"], "u2": p2["u"], "v2": p2["v"], "meter": meter},
                "bezug": {"u": p1["u"], "v": p1["v"], "x": p1["x"], "y": p1["y"]},
                "drehung": round(math.degrees(bild - welt), 6), "epsg": epsg, "gesperrt": False}
    return {"massstab": {"u1": p1["u"], "v1": 0.0, "u2": p2["u"], "v2": 0.0, "meter": abs(p2["x"] - p1["x"])},
            "hoehe": {"u1": 0.0, "v1": p1["v"], "u2": 0.0, "v2": p2["v"], "meter": abs(p2["y"] - p1["y"])},
            "bezug": {"u": p1["u"], "v": p1["v"], "x": p1["x"], "y": p1["y"]}, "drehung": 0.0, "epsg": None,
            "gesperrt": False}


# ---------------------------------------------------------------- Eingabe fuer den Modellierer
def modell_eingabe(docs: list[dict], p: Projekt, e: Einstellungen | None = None) -> Vorbereitung:
    """Korrekturen anwenden, Auswahl, GOK-Regel und Lage nach Modus; alles Angenommene als Hinweis."""
    e = e or einstellungen(p)
    neu = wirksame_docs(docs, p)
    doppelt = doppelte(docs)
    hinweise: list[str] = []
    raus: list[dict] = []
    gewaehlt: list[tuple[str, dict]] = []
    for bid, d, b in bohrungen(neu):
        if not wert(p, bid, b, "modell", doppelt):
            raus.append({"id": bid, "code": b["code"], "dokument": d["document"]["file"],
                         "grund": f"doppelt (auch in {doppelt[bid]})" if bid in doppelt and "modell" not in p.bohrung.get(bid, {})
                         else ("keine Schichten" if not b.get("layers") else "entfernt")})
            b["_raus"] = True
        else:
            gewaehlt.append((bid, b))
    for d in neu:
        d["boreholes"] = [b for b in d["boreholes"] if not b.pop("_raus", False)]
    mehrfach = ei.eindeutige_codes(neu)                  # gleiche Bezeichnung in zwei Gutachten: wie kennungen()
    hinweise += mehrfach
    hinweise += vh.hinweis([b for _, b in gewaehlt])

    ohne_gok = [b for _, b in gewaehlt if b.get("gok_nhn") is None]
    if ohne_gok and e.gok_relativ and len(ohne_gok) == len(gewaehlt):
        for b in ohne_gok:
            b["gok_nhn"], b["gok_source"] = 0.0, "relativ"
        hinweise.append("Keine Ansatzhöhen (GOK) im PDF: Höhen relativ, Gelände = 0 m.")
    elif ohne_gok:
        hinweise.append(f"{len(ohne_gok)} Bohrungen ohne GOK bleiben draußen (GOK in der Tabelle eintragen"
                        f"{' oder im Schritt Lage aus dem DGM übernehmen' if p.dgm else ''}).")

    lage: dict[str, tuple] = {}
    if p.lage_modus == LAGE_REIHE:
        reihe_ids = [bid for bid, b in gewaehlt if b.get("gok_nhn") is not None]
        st = stationen(docs, p, reihe_ids)
        nur_standard = all(q in ("Start", "Standard") for _, q in st.values())
        for bid, b in gewaehlt:
            if bid not in st:
                continue
            s, q = st[bid]
            quelle = ("schematisch" if nur_standard or q == "Standard" else
                      "Reihe (Station im Schnitt gesetzt)" if q == "Schnitt" else "Reihe (Abstand manuell)")
            b["x"], b["y"], b["crs_epsg"], b["coord_source"] = s, 0.0, None, quelle
            lage[bid] = (s, 0.0, quelle)
        if nur_standard:
            hinweise.append(f"Bohrungen in einer Reihe mit Standardabstand {p.reihe['standard']:g} m – Abstände "
                            "nicht vermessen, nur zur Anschauung (Abstände eintragen oder im Schnitt setzen).")
        else:
            hinweise.append("Bohrungen in einer Reihe (Längsschnitt): Abstände gesetzt, Querlage unbekannt.")
    else:
        for bid, b in gewaehlt:
            if b.get("x") is not None and b.get("y") is not None:
                lage[bid] = (float(b["x"]), float(b["y"]), b.get("coord_source") or "PDF")
        lokal = sum(1 for bid, b in gewaehlt if bid in lage and b.get("coord_source") == "Plan (kalibriert)"
                    and not b.get("crs_epsg"))
        if lokal:
            hinweise.append(f"{lokal} Bohrungen auf einem Plan ohne Koordinatensystem gesetzt: Lage nur lokal (EPSG in "
                            "der Kalibrierung des Plans eintragen).")
        ohne = sum(1 for bid, b in gewaehlt if bid not in lage)
        if ohne:
            hinweise.append(f"{ohne} Bohrungen ohne Koordinaten bleiben draußen (eintragen, im Viewer auf den Plan "
                            "setzen oder Lage 'Reihe' wählen).")
    return Vorbereitung(neu, hinweise, raus, lage, mehrfach)


def ursprung(p: Projekt, vorb: Vorbereitung, standort: dict | None = None) -> tuple[float, float]:
    """Fester lokaler Nullpunkt des Projekts: verschiebt sich nur, wenn die Bohrungen weit davon entfernt liegen.
    Hat noch keine Bohrung eine Lage, gilt der Bezugspunkt eines kalibrierten Lageplans: sonst laege der Plan
    Millionen Meter vom Nullpunkt der Szene (Gleitkomma der Grafikkarte, docs/16 M31). Ein Standort-Projekt
    (docs/23 §2.3) nimmt seinen Punkt: die Bohrungen der Laender kommen um ihn herum dazu, ohne dass der Nullpunkt
    springt (sonst schaute die Kamera nach der Uebernahme Millionen Meter neben die Bohrungen)."""
    if not vorb.lage:
        kal = (p.unterlage or {}).get("kalibrierung") or {}
        bezug = kal.get("bezug") if (p.unterlage or {}).get("art", "plan") == "plan" else None
        bezug = bezug or standort
        if p.lage_modus == LAGE_KOORDINATEN and bezug:
            mitte = (float(bezug["x"]), float(bezug["y"]))
            if p.ursprung is None or math.hypot(mitte[0] - p.ursprung[0], mitte[1] - p.ursprung[1]) > 20000:
                p.ursprung = (round(mitte[0], -2), round(mitte[1], -2))
        return p.ursprung or (0.0, 0.0)
    xs = [v[0] for v in vorb.lage.values()]
    ys = [v[1] for v in vorb.lage.values()]
    mitte = (sum(xs) / len(xs), sum(ys) / len(ys))
    if p.ursprung is None or math.hypot(mitte[0] - p.ursprung[0], mitte[1] - p.ursprung[1]) > 20000:
        p.ursprung = (round(mitte[0], -2), round(mitte[1], -2))
    return p.ursprung


def durchmesser_auto(vorb: Vorbereitung) -> float:
    """Automatischer Saeulendurchmesser wie im Modellierer (Darstellung nach Modellgroesse)."""
    if not vorb.lage:
        return standard_durchmesser(20.0)
    xs = [v[0] for v in vorb.lage.values()]
    ys = [v[1] for v in vorb.lage.values()]
    return standard_durchmesser(max(max(xs) - min(xs), max(ys) - min(ys), 20.0))


def durchmesser_je_code(docs: list[dict], p: Projekt) -> dict[str, float]:
    kennung = kennungen(docs, p)
    return {kennung.get(bid, b["code"]): float(p.bohrung[bid]["durchmesser"]) for bid, _, b in bohrungen(docs)
            if p.bohrung.get(bid, {}).get("durchmesser")}


# ---------------------------------------------------------------- Viewer
def viewer_bohrungen(docs: list[dict], p: Projekt, vorb: Vorbereitung, bericht: dict | None) -> list[dict]:
    """Stecknadeln fuer den Viewer: alle Bohrungen im Modell, mit Lage oder (ohne) zum Platzieren."""
    doppelt = doppelte(docs)
    im_modell = {x["code"] for x in (bericht or {}).get("bohrungen", [])}
    raus = {a["code"]: a["grund"] for a in (bericht or {}).get("ausgeschlossen", [])}
    ohne_gok_raus = any("ohne GOK bleiben draußen" in h for h in vorb.hinweise)
    wirksam = {bid: b for bid, _, b in bohrungen(wirksame_docs(docs, p))}
    auto = p.durchmesser or durchmesser_auto(vorb)
    kennung = kennungen(docs, p)
    out = []
    for bid, _, b0 in bohrungen(docs):
        if not wert(p, bid, b0, "modell", doppelt):
            continue
        b = wirksam[bid]
        schichten = b.get("layers") or []
        konf = [ly.get("confidence") or 0.0 for ly in schichten]
        x, y, quelle = vorb.lage.get(bid, (None, None, ""))
        gok = b.get("gok_nhn")
        if bericht is None:                               # vor dem Erzeugen: was ins Modell kaeme
            drin = bid in vorb.lage and (gok is not None or not ohne_gok_raus)
            grund = "" if drin else ("ohne Lage" if bid not in vorb.lage else "ohne GOK")
        else:
            drin, grund = kennung[bid] in im_modell, raus.get(kennung[bid], "")
        offen = sum(not ly.get("soil_class") and not ly.get("geprueft") for ly in schichten)
        out.append({"id": bid, "code": kennung[bid], "x": x, "y": y, "quelle": quelle,
                    "gok": 0.0 if gok is None else float(gok), "gok_bekannt": gok is not None,
                    "gok_pdf": b0.get("gok_nhn") is not None, "gok_quelle": gok_quelle(p, bid, b0),
                    "herkunft": b0.get("herkunft") or "",
                    "ende": float(b.get("end_depth") or (schichten[-1]["bottom_depth"] if schichten else 0.0)),
                    "geprueft": bool(b.get("geprueft")),
                    "schichten_geprueft": sum(bool(ly.get("geprueft")) for ly in schichten), "schichten_n": len(schichten),
                    "konfidenz": round(min(konf), 2) if konf else None,
                    "unklassifiziert": sum(not ly.get("soil_class") for ly in schichten), "offen": offen,
                    "durchmesser": float(p.bohrung.get(bid, {}).get("durchmesser") or auto),
                    "im_modell": drin, "grund": grund,
                    # je Schicht: Tiefe oben/unten, Farbe, Bodenart, Konfidenz, geprueft
                    "schichten": [[float(ly["top_depth"]), float(ly["bottom_depth"]), bodenart_farbe(ly.get("soil_class")),
                                   ly.get("soil_class") or UNKLASSIFIZIERT, round(float(ly.get("confidence") or 0.0), 2),
                                   bool(ly.get("geprueft"))] for ly in schichten]})
    return out


def speichern(p: Projekt) -> dict:
    """Projektstand als JSON (Korrekturen, Lage, Pruefung, Eincheckungen) - die Extraktion bleibt eigene Datei."""
    return {"format": "geo_agent-projekt/2", **asdict(p)}


def laden(d: dict) -> Projekt:
    werte = {k: v for k, v in d.items() if k in Projekt.__dataclass_fields__}
    p = Projekt(**werte)
    if p.ursprung is not None:
        p.ursprung = (float(p.ursprung[0]), float(p.ursprung[1]))
    u = p.unterlage or {}
    if u.get("kalibrierung") and "punkte" in u["kalibrierung"]:           # Projekt aus App v2 (zwei Passpunkte)
        u["kalibrierung"] = kalibrierung_aus_punkten(u["kalibrierung"]["punkte"], u.get("art", "plan"),
                                                     u["kalibrierung"].get("epsg"))
    # Frueher bekam eine Lage von einem Plan ohne Koordinatensystem kein eigenes und erbte so das der Bohrung: sie ist
    # lokal. Hat der geladene Plan immer noch keines, stammt sie von ihm und bekommt es, sobald es nachgetragen wird
    kal = _plan_kalibrierung(p)
    for o in [*p.bohrung.values(), *p.sondierung.values()]:
        if o.get("quelle") == "Plan (kalibriert)" and "epsg" not in o:
            o["epsg"] = None
            if kal and not kal.get("epsg"):
                o["plan"] = plan_kennung(p)
    return p


def ereignis_anwenden(p: Projekt, ereignis: dict | None, docs: list[dict] | None = None) -> bool:
    """Ereignis aus dem Viewer mit laufender Nummer 'nr'; jedes nur einmal. True = Projekt geaendert.
    Mit docs werden die Regeln geprueft (GOK aus dem PDF ist im Schnitt nicht verschiebbar)."""
    if not ereignis or int(ereignis.get("nr", 0)) <= p.viewer_nr:
        return False
    if ereignis.get("projekt") not in (None, "", p.signatur):          # Ereignis eines anderen Projekts
        return False
    p.viewer_nr = int(ereignis["nr"])
    typ = ereignis.get("typ")
    if typ == "gok" and _gok_aus_pdf(docs, ereignis["id"]):
        return False
    if typ == "lage":
        _lage_gezogen(p, ereignis["id"], ereignis["x"], ereignis["y"])
    elif typ == "station":
        p.reihe["station"][ereignis["id"]] = float(ereignis["station"])
        _abstand_weg(p, ereignis["id"])
    elif typ == "gok":
        o = p.bohrung.setdefault(ereignis["id"], {})
        o["gok"] = float(ereignis["gok"])
        o.pop("gok_quelle", None)
    elif typ == "kalibrierung" and p.unterlage is not None:
        wert_ = ereignis.get("wert")
        if wert_ is None and "punkte" in ereignis:
            wert_ = {"punkte": ereignis["punkte"], "epsg": ereignis.get("epsg")}
        _kalibrierung_setzen(p, wert_)
    elif typ == "geprueft":
        p.bohrung.setdefault(ereignis["id"], {})["geprueft"] = bool(ereignis["wert"])
    else:
        return False
    p.version += 1
    return True


# ---------------------------------------------------------------- Pruefstand und Einchecken
def pruefstand(docs: list[dict], p: Projekt) -> dict:
    doppelt = doppelte(docs)
    b_ges = b_gep = s_ges = s_gep = unklass = offen = korrigiert = 0
    for bid, _, b in bohrungen(docs):
        if not wert(p, bid, b, "modell", doppelt):
            continue
        b_ges += 1
        b_gep += bool(wert(p, bid, b, "geprueft"))
        for k, ly in enumerate(b.get("layers") or []):
            s_ges += 1
            s_gep += schicht_geprueft(p, bid, b, k, ly)
            unklass += schicht_unklassifiziert(p, bid, k, ly)
            offen += schicht_offen(p, bid, b, k, ly)
            korrigiert += any(s in p.schicht.get(f"{bid}/{k}", {}) for s in ("oben", "unten", "bodenart"))
    manuell = sum(1 for o in p.bohrung.values() if "x" in o) + len(p.reihe["station"]) + len(p.reihe["abstand"])
    entfernt = sum(1 for o in p.bohrung.values() if o.get("modell") is False)
    return {"bohrungen": [b_gep, b_ges], "schichten": [s_gep, s_ges], "unklassifiziert": unklass,
            "unklassifiziert_offen": offen, "korrigiert": korrigiert, "manuelle_lage": manuell, "entfernt": entfernt,
            "sondierungen": sd.pruefstand(docs, p)}


def stand_text(eintrag: dict) -> str:
    b, s = eintrag["stand"]["bohrungen"], eintrag["stand"]["schichten"]
    return f"v{eintrag['nr']} · {eintrag['zeit']} · {b[0]}/{b[1]} Bohrungen, {s[0]}/{s[1]} Schichten geprüft"


def einchecken(docs: list[dict], p: Projekt, modell: str | None, kommentar: str = "") -> dict:
    """Pruefstand festhalten. modell: Fingerabdruck des Modells = Schluessel seiner Eingaben (nicht das IFC: dessen
    Kopf traegt eine Uhrzeit, nach einem Neustart haette dasselbe Modell einen anderen Hash)."""
    eintrag = {"nr": len(p.eincheckungen) + 1, "zeit": jetzt(),
               "stand": pruefstand(docs, p), "modell": modell[:12] if modell else None, "kommentar": kommentar}
    p.eincheckungen.append(eintrag)
    p.version += 1
    return eintrag


def entwurf(docs: list[dict], p: Projekt, modell: str | None) -> bool:
    """Entwurf, solange nicht alle Schichten geprueft sind oder der Stand nicht (oder nicht so) eingecheckt ist."""
    return bool(entwurf_gruende(docs, p, modell))


def entwurf_gruende(docs: list[dict], p: Projekt, modell: str | None) -> list[str]:
    """Warum das Modell noch ein Entwurf ist; leer = alles geprueft und genau so eingecheckt. Der Grund geht mit jedem
    Paket mit: wer nur das ZIP hat, sieht die Oberflaeche nicht."""
    g, n = pruefstand(docs, p)["schichten"]
    out = [f"{n - g} von {n} Schichten nicht geprüft"] if g < n else []
    out += [z["text"] for z in vh.abgleich(docs, p) if z["stimmt"] is False]
    if not p.eincheckungen:
        out.append("Stand nicht eingecheckt")
    elif seit_einchecken_geaendert(docs, p, modell):
        out.append("seit dem Einchecken geändert")
    return out


def seit_einchecken_geaendert(docs: list[dict], p: Projekt, modell: str | None) -> bool:
    if not p.eincheckungen:
        return False
    letzter = p.eincheckungen[-1]
    return letzter["stand"] != pruefstand(docs, p) or letzter["modell"] != (modell[:12] if modell else None)

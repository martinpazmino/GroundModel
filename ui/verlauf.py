"""Verlauf eines Projekts (D123): was sich geaendert hat, von welchem Wert auf welchen, wo und wann.

Kein Aufruf je Funktion: vor und nach jedem Speichern steht ein Abbild der wirksamen Werte (gelesen + Korrekturen), und
der Verlauf ist der Unterschied. So fehlt keine Aenderung, die jemand vergessen haette einzutragen. Die Eintraege nennen
keine Person: die App kennt keine Nutzer, und wer sie nutzt, soll daraus nicht ablesbar sein.
"""
from __future__ import annotations

import json

from ui import projekt as pj
from ui import sondierung as sd

# Felder des Projekts, die kein Eintrag nennt, und warum (tests/test_verlauf.py: jedes andere Feld steht im Abbild)
OHNE_EINTRAG = {
    "signatur": "Kennung", "version": "Zaehler", "viewer_nr": "Zaehler", "unterlage_zaehler": "Zaehler",
    "punkt_zaehler": "Zaehler", "angelegt": "Zeitpunkt", "geaendert": "Zeitpunkt", "schritt": "Ansicht",
    "ueberhoehung": "Ansicht", "auto": "Ansicht (nachfuehren)", "erzeugt": "Ansicht (schon gerechnet)",
    "ursprung": "folgt aus der Lage der Bohrungen",
}
EINSTELLUNGEN = {
    "methode": "Interpolation", "puffer": "Rand um die Bohrungen in m", "raster": "Raster in m", "basis": "Unterkante des Modells in m NHN",
    "gok_relativ": "Höhen relativ zur GOK", "gelaende_dgm": "Oberkante aus dem Geländemodell", "orientierung": "Einfallen",
    "abschnitt_m": "Abschnitte entlang der Trasse in m",
}
PRUEFART = {"schicht": "einzeln geprüft", "bohrung": "mit der Bohrung geprüft", "alle": "gesammelt bestätigt", None: "geprüft"}
OFFEN = "offen"


def _rund(v):
    z = None if isinstance(v, (bool, str)) else pj.zahl(v)
    return v if z is None else round(z, 3)


def _meter(v) -> str:
    return pj.de(v) if pj.zahl(v) is not None else "–"


# ---------------------------------------------------------------- Abbild
def abbild(docs: list[dict], p: pj.Projekt) -> dict:
    """Alle Werte, deren Aenderung in den Verlauf gehoert: je Bohrung und Schicht die wirksamen, dazu die des Projekts."""
    doppelt = pj.doppelte(docs)
    namen = {bid: b["code"] for bid, _, b in pj.bohrungen(docs)} | pj.kennungen(docs, p)
    je_bohrung = {}
    for bid, d, b in pj.bohrungen(docs):
        werte = {"Bezeichnung": b["code"], "Im Modell": bool(pj.wert(p, bid, b, "modell", doppelt)),
                 "Bohrung geprüft": bool(pj.wert(p, bid, b, "geprueft")),          # zaehlt im Pruefstand neben den Schichten
                 "GOK in m NHN": _rund(pj.wert(p, bid, b, "gok")), "Rechtswert": _rund(pj.wert(p, bid, b, "x")),
                 "Hochwert": _rund(pj.wert(p, bid, b, "y")), "EPSG": pj.wert(p, bid, b, "epsg"),
                 "Durchmesser der Säule in m": pj.wert(p, bid, b, "durchmesser")}
        if b.get("von_hand"):                                  # nur diese Angaben sind in der App aenderbar
            w = (b.get("groundwater") or [{}])[0]
            werte |= {"Endteufe in m": _rund(b.get("end_depth")), "Grundwasser in m unter GOK": _rund(w.get("depth"))}
        schichten = []
        for k, ly in enumerate(b.get("layers") or []):
            geprueft = pj.schicht_geprueft(p, bid, b, k, ly)
            schichten.append((bool(ly.get("von_hand")), _rund(pj.schicht_wert(p, bid, k, ly, "oben")),
                              _rund(pj.schicht_wert(p, bid, k, ly, "unten")), pj.schicht_wert(p, bid, k, ly, "bodenart") or pj.UNKLASSIFIZIERT,
                              PRUEFART.get(pj.pruefart(p, bid, k), "geprüft") if geprueft else OFFEN))
        je_bohrung[bid] = {"name": namen[bid], "herkunft": b.get("herkunft") or d["document"]["file"], "werte": werte,
                           "schichten": schichten}
    return {"bohrungen": je_bohrung, "projekt": _projekt(docs, p, namen)}


def _kalibrierung(k: dict | None) -> str | None:
    if not k:
        return None
    m, b = k.get("massstab") or {}, k.get("bezug") or {}
    teile = [f"1:{m['n']:g}" if m.get("n") else f"Strecke {_meter(m.get('meter'))} m",
             f"Bezug {_meter(b.get('x'))} / {_meter(b.get('y'))}"]
    if k.get("drehung"):
        teile.append(f"Drehung {k['drehung']:g}°")
    return ", ".join([*teile, f"EPSG:{k['epsg']}" if k.get("epsg") else "ohne System", "gesperrt" if k.get("gesperrt") else "offen"])


def _projekt(docs: list[dict], p: pj.Projekt, namen: dict[str, str]) -> dict[tuple[str, str], object]:
    """(Angabe, Ort) -> Wert fuer alles, was nicht an einer Bohrung haengt."""
    aus: dict[tuple[str, str], object] = {("Projektname", ""): p.name, ("Lage nach", ""): p.lage_modus}
    r, e, u = p.reihe or {}, pj.einstellungen(p), p.unterlage or {}
    aus["Standardabstand in m", ""] = _rund(r.get("standard"))
    aus["Reihenfolge", ""] = ", ".join(namen.get(b, b) for b in r.get("reihenfolge") or []) or None
    for feld, titel in (("station", "Station im Schnitt in m"), ("abstand", "Abstand in der Reihe in m")):
        aus |= {(titel, namen.get(b, b)): _rund(v) for b, v in (r.get(feld) or {}).items()}
    if u:
        ansicht = "Lageplan" if u.get("art", "plan") == "plan" else "Längsschnitt"
        aus["Unterlage", ""] = f"{u.get('name') or u.get('sha')}, Seite {int(u.get('seite') or 0) + 1}, {ansicht}"
        aus["Kalibrierung der Unterlage", ""] = _kalibrierung(u.get("kalibrierung"))
    if p.dgm:
        aus["Geländemodell", ""] = f"{p.dgm.get('name')}, geladen {p.dgm.get('geladen')}"
    if p.gebaeude:
        aus["Gebäude", ""] = f"{p.gebaeude.get('anzahl')} aus den Daten der Länder, geladen {p.gebaeude.get('geladen')}"
    aus |= {("Freier Punkt", x["id"]): f"{_meter(x['x'])} / {_meter(x['y'])}" for x in p.punkte}
    aus["Einheiten", ""] = "festgelegt" if p.vorgabe else "automatisch"
    aus |= {("Bodenarten der Einheit", v["name"]): ", ".join(v["bodenarten"]) for v in p.vorgabe or []}
    for feld, titel in EINSTELLUNGEN.items():
        w = getattr(e, feld)
        aus[titel, ""] = json.dumps(w, ensure_ascii=False, sort_keys=True) if isinstance(w, dict) else w
    aus["Durchmesser der Säulen in m", ""] = p.durchmesser
    aus |= {(t, ""): (p.geoldg or {}).get(k) or None for k, t in (("beginn", "Beginn der Untersuchung"),
                                                                 ("abschluss", "Abschluss der Untersuchung"),
                                                                 ("behoerde", "Auftraggeber ist eine Behörde"))}
    aus |= {(f"Homogenbereich nach {atv}", einheit): b for atv, je in (p.homogenbereiche or {}).items() for einheit, b in je.items()}
    aus["IFC aus Homogenbereichen", ""] = p.hb_modell
    aus |= {("Kennwerte des Gutachtens", einheit): ref for einheit, ref in (p.bodenkennwerte or {}).items()}
    for sid, _, s in sd.alle(docs):
        o, name = p.sondierung.get(sid, {}), f"Sondierung {s.get('code') or sid}"
        aus |= {("Prüfung", name): "geprüft" if o.get("geprueft") else OFFEN, ("Im Modell", name): o.get("modell") is not False,
                ("GOK in m NHN", name): _rund(o.get("gok", s.get("ansatzhoehe"))), ("Rechtswert", name): _rund(o.get("x")),
                ("Hochwert", name): _rund(o.get("y")), ("EPSG", name): o.get("epsg")}
    for di, n in p.laut_gutachten.items():
        i = int(di)
        aus["Bohrungen laut Gutachten", docs[i]["document"]["file"] if i < len(docs) else str(di)] = n
    if p.eincheckungen:
        aus["Eingecheckt", ""] = pj.stand_text(p.eincheckungen[-1])
    return aus


# ---------------------------------------------------------------- Unterschied
def _nummern(ks: list[int]) -> str:
    """1, 2, 3, 5 -> '1–3, 5'."""
    teile, start = [], None
    for i, k in enumerate(ks):
        start = k if start is None else start
        if i + 1 == len(ks) or ks[i + 1] != k + 1:
            teile.append(f"{start}" if start == k else f"{start}–{k}")
            start = None
    return ", ".join(teile)


def _schicht(s: tuple) -> str:
    return f"{_meter(s[1])}–{_meter(s[2])} m {s[3]}"


def vergleichen(alt: dict, neu: dict) -> list[dict]:
    """Eintraege {feld, orte, von, auf}; gleiche Aenderungen an mehreren Orten stehen in einem Eintrag."""
    funde: list[tuple[str, str, int | None, object, object]] = []       # (Angabe, Ort, Schicht, von, auf)
    gesamt = {b["name"]: len(b["schichten"]) for b in neu["bohrungen"].values()}
    a_b, n_b = alt["bohrungen"], neu["bohrungen"]
    for bid in [*a_b, *(b for b in n_b if b not in a_b)]:
        a, n = a_b.get(bid), n_b.get(bid)
        if a is None or n is None:
            funde.append(("Bohrung", (n or a)["name"], None, a and a["herkunft"], n and n["herkunft"]))
            continue
        ort = n["name"]
        funde += [(f, ort, None, a["werte"].get(f), n["werte"].get(f)) for f in {**a["werte"], **n["werte"]}
                  if a["werte"].get(f) != n["werte"].get(f)]
        if a["schichten"] == n["schichten"]:
            continue
        paare = _paare(a["schichten"], n["schichten"])
        for x, k, y in paare:
            if x is None or y is None:
                funde.append(("Schicht von Hand", ort, None, x and _schicht(x), y and _schicht(y)))
                if y is not None and y[4] != OFFEN:
                    funde.append(("Prüfung", ort, k, OFFEN, y[4]))
                continue
            funde += [(titel, ort, k, x[i], y[i]) for i, titel in ((1, "Tiefe von in m"), (2, "Tiefe bis in m"),
                                                                    (3, "Bodenart"), (4, "Prüfung")) if x[i] != y[i]]
    for feld, ort in {**alt["projekt"], **neu["projekt"]}:
        von, auf = alt["projekt"].get((feld, ort)), neu["projekt"].get((feld, ort))
        if von != auf:
            funde.append((feld, ort, None, von, auf))
    return _zusammenfassen(funde, gesamt)


def _paare(a: list[tuple], n: list[tuple]) -> list[tuple[tuple | None, int, tuple | None]]:
    """Schichten von vorher und nachher einander zuordnen: gelesene nach ihrer Folge (sie werden nie mehr oder weniger),
    von Hand ergaenzte ebenso, solange ihre Zahl gleich bleibt, sonst nach Grenzen und Bodenart."""
    def mit_nummer(liste, hand):
        return [(k, s) for k, s in enumerate(liste, start=1) if s[0] == hand]
    out = [(x, k, y) for (_, x), (k, y) in zip(mit_nummer(a, False), mit_nummer(n, False))]
    ha, hn = mit_nummer(a, True), mit_nummer(n, True)
    if len(ha) == len(hn):
        return out + [(x, k, y) for (_, x), (k, y) in zip(ha, hn)]
    rest = [x for _, x in ha]
    for k, y in hn:
        gleich = next((x for x in rest if x[1:4] == y[1:4]), None)
        if gleich is not None:
            rest.remove(gleich)
        out.append((gleich, k, y))
    return out + [(x, 0, None) for x in rest]


def _zusammenfassen(funde: list[tuple], gesamt: dict[str, int]) -> list[dict]:
    gruppen: dict[tuple, dict[str, list[int]]] = {}
    for feld, ort, k, von, auf in funde:
        orte = gruppen.setdefault((feld, repr(von), repr(auf), k is None), {"_": (von, auf), "orte": {}})["orte"]
        orte.setdefault(ort, [])
        if k is not None:
            orte[ort].append(k)
    aus = []
    for (feld, *_), g in gruppen.items():
        orte = []
        for ort, ks in g["orte"].items():
            if len(ks) > 1 and len(ks) == gesamt.get(ort):
                orte.append(f"{ort}, alle {len(ks)} Schichten")
            elif ks:
                orte.append(f"{ort}, Schicht {_nummern(sorted(ks))}")
            elif ort:
                orte.append(ort)
        aus.append({"feld": feld, "orte": orte, "von": g["_"][0], "auf": g["_"][1]})
    return aus


# ---------------------------------------------------------------- Ablage (eine Zeile je Eintrag, nur angehaengt)
def anhaengen(datei, eintraege: list[dict]) -> None:
    zeilen = "".join(json.dumps({"zeit": pj.jetzt(), **e}, ensure_ascii=False) + "\n" for e in eintraege)
    with open(datei, "ab+") as f:
        if f.tell():                                           # nach einem Abbruch mitten in der Zeile: neue Zeile
            f.seek(-1, 2)
            zeilen = zeilen if f.read(1) == b"\n" else "\n" + zeilen
        f.write(zeilen.encode("utf-8"))


def lesen(text: str) -> tuple[list[dict], int]:
    """(Eintraege in ihrer Folge, Zahl der Zeilen, die nicht lesbar sind)."""
    aus, unlesbar = [], 0
    for zeile in text.splitlines():
        if not zeile.strip():
            continue
        try:
            e = json.loads(zeile)
            ok = isinstance(e, dict) and isinstance(e.get("zeit"), str) and (
                isinstance(e.get("text"), str) or (isinstance(e.get("feld"), str) and isinstance(e.get("orte"), list)))
        except ValueError:
            ok = False
        if ok:
            aus.append(e)
        else:
            unlesbar += 1
    return aus, unlesbar

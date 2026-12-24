"""Was im Gutachten steht, aber nicht gelesen wurde (D120): Bohrungen und Schichten von Hand, mit der Seite, auf der sie
stehen, und der Abgleich mit der Zahl der Bohrungen im Gutachten.

Die Extraktion (docs.json) bleibt unveraendert. Eintraege von Hand liegen im Projekt (`Projekt.hand`) und werden beim
Laden und nach jeder Aenderung in die Dokumente eingesetzt: die Bohrung hinter die gelesenen desselben Dokuments, damit
alle Kennungen bleiben, die Schicht nach Tiefe zwischen die gelesenen. Von da an behandelt sie alles wie gelesene
(Pruefung, Modell, Exporte); nur die Herkunft sagt "von Hand".
"""
from __future__ import annotations

from baugrundmodell import wasser

from ui import projekt as pj

HERKUNFT = "Gutachten (von Hand)"
METHODE = "von Hand"
HINWEIS = "Von Hand ergänzt"
MAX_BOHRUNGEN = 2000                                    # mehr hat kein Gutachten; faengt Tippfehler ab
_TOLERANZ = 0.005                                       # m, halbe Rundung der Tiefen im Bohrprofil


# ---------------------------------------------------------------- Einsetzen
def einsetzen(docs: list[dict], p: pj.Projekt) -> list[dict]:
    """Eintraege von Hand in die Dokumente setzen (docs wird geaendert und zurueckgegeben; mehrfach aufrufbar)."""
    for d in docs:
        d["boreholes"] = [b for b in d["boreholes"] if not b.get("von_hand")]
        for b in d["boreholes"]:
            if any(ly.get("von_hand") for ly in b.get("layers") or []):
                b["layers"] = [ly for ly in b["layers"] if not ly.get("von_hand")]
    for bid, eintraege in p.hand["schichten"].items():
        di, bi = (int(t) for t in bid.split(":"))
        if di < len(docs) and bi < len(docs[di]["boreholes"]):
            b, gelesen = docs[di]["boreholes"][bi], docs[di]["boreholes"][bi].get("layers") or []
            b["layers"] = [ly for v in range(len(gelesen) + 1)
                           for ly in [e["schicht"] for e in eintraege if e["vor"] == v] + gelesen[v:v + 1]]
    for e in p.hand["bohrungen"]:
        if e["dokument"] < len(docs):
            docs[e["dokument"]]["boreholes"].append(e["bohrung"])
    return docs


def _dokument(docs: list[dict], di) -> dict:
    """Dokument, in dem der Eintrag steht: ein Gutachten, nicht der Standort und nicht die Bohrungen der Laender."""
    if not isinstance(di, int) or isinstance(di, bool) or not 0 <= di < len(docs):
        raise ValueError(f"Dokument {di} gibt es nicht")
    if not ist_gutachten(docs[di]):
        raise ValueError(f"{docs[di]['document']['file']} ist kein Gutachten: von Hand geht nur, was in einem steht")
    return docs[di]


def ist_gutachten(d: dict) -> bool:
    return not d["document"].get("standort") and d["document"].get("parser_version") != "sgd"


def _seite(d: dict, w) -> int | None:
    """Seite im PDF (ab 1). Ohne sie laesst sich ein Eintrag von Hand nicht nachpruefen."""
    n = d["document"].get("pages")
    f = pj.zahl(w)
    if f is None and not n:                              # Beispiel oder Datei ohne Seiten
        return None
    if f is None or f != int(f) or not 1 <= f <= (n or 100_000):
        raise ValueError(f"Seite: ganze Zahl von 1{f' bis {n}' if n else ''} erwartet (wo steht es im Gutachten?)")
    return int(f)


def _herkunft(seite: int | None) -> list[dict]:
    return [{"page": seite - 1 if seite else None, "method": METHODE, "bbox": None}]


def _schicht(e: dict, von: float, seite: int | None) -> dict:
    oben = von if pj.zahl(e.get("von")) is None else pj._eingabe(e["von"], "Tiefe von in m", 0, pj.TIEFE_MAX)
    unten = pj._eingabe(e.get("bis"), "Tiefe bis in m", 0, pj.TIEFE_MAX)
    if unten - oben < _TOLERANZ:
        raise ValueError(f"Schicht {pj.de(oben)}–{pj.de(unten)} m: „bis“ muss tiefer liegen als „von“")
    art = str(e.get("bodenart") or "").strip()
    return {"top_depth": oben, "bottom_depth": unten, "description_raw": str(e.get("beschreibung") or "").strip(),
            "soil_class": None if art in ("", pj.UNKLASSIFIZIERT) else art, "hatch_class": None, "confidence": 1.0,
            "label_confirmed": False, "issues": [], "provenance": _herkunft(seite), "von_hand": True}


# ---------------------------------------------------------------- Bohrung
def angaben(b: dict) -> dict | None:
    """Was das Formular zum Aendern ausser den Werten der Liste braucht; None bei einer gelesenen Bohrung."""
    if not b.get("von_hand"):
        return None
    w = (b["groundwater"] or [{}])[0]
    return {"endteufe": b["end_depth"], "grundwasser": w.get("depth"), "grundwasser_art": w.get("kind") or "unbestimmt"}


def _eintrag(p: pj.Projekt, docs: list[dict], bid: str) -> dict:
    """Eintrag einer Bohrung von Hand zu ihrer Kennung."""
    di, bi = (int(t) for t in bid.split(":"))
    b = docs[di]["boreholes"][bi]
    e = next((e for e in p.hand["bohrungen"] if e["bohrung"] is b), None)
    if e is None:
        raise ValueError(f"{b['code']} ist gelesen, nicht von Hand ergänzt")
    return e


def bohrung(docs: list[dict], p: pj.Projekt, op: dict) -> str:
    """Eine Bohrung ergaenzen oder (mit id) ihre Angaben ersetzen; ersetzt wird neu geprueft."""
    bid = op.get("id")
    alt = _eintrag(p, docs, bid) if bid is not None else None
    di = alt["dokument"] if alt else op.get("dokument", 0)
    d = _dokument(docs, di)
    seite = _seite(d, op.get("seite"))
    code = " ".join(str(op.get("code") or "").split())
    if not code or len(code) > 60:
        raise ValueError("Bezeichnung der Bohrung wie im Gutachten eintragen (höchstens 60 Zeichen)")
    for i, dok, b in pj.bohrungen(docs):
        if i != bid and b["code"] == code:
            raise ValueError(f"{code} gibt es schon ({dok['document']['file']}). Fehlt ihr eine Schicht, dort ergänzen; "
                             "ist es eine andere Bohrung, die Bezeichnung unterscheiden")
    schichten: list[dict] = []
    for e in op.get("schichten") or []:
        ly = _schicht(e, schichten[-1]["bottom_depth"] if schichten else 0.0, seite)
        if schichten and ly["top_depth"] < schichten[-1]["bottom_depth"] - _TOLERANZ:
            raise ValueError(f"Schicht {pj.de(ly['top_depth'])}–{pj.de(ly['bottom_depth'])} m überschneidet die vorige "
                             f"(bis {pj.de(schichten[-1]['bottom_depth'])} m)")
        schichten.append(ly)
    if not schichten:
        raise ValueError("mindestens eine Schicht eintragen")
    tiefste = schichten[-1]["bottom_depth"]
    ende = pj.zahl(op.get("endteufe"))
    if ende is not None and not tiefste - _TOLERANZ <= ende <= pj.TIEFE_MAX:
        raise ValueError(f"Endteufe {pj.de(ende)} m liegt über der letzten Schicht (bis {pj.de(tiefste)} m)")
    gok = None if pj.zahl(op.get("gok")) is None else pj._eingabe(op["gok"], "GOK in m NHN", -500, 9000)
    x, y, epsg = (pj.zahl(op.get(k)) for k in ("x", "y", "epsg"))
    if (x is None) != (y is None):
        raise ValueError("Rechts- und Hochwert gehören zusammen: beide eintragen oder keinen")
    if x is not None:
        x, y = pj._eingabe(x, "Rechtswert", -1e8, 1e8), pj._eingabe(y, "Hochwert", -1e8, 1e8)
        epsg = None if epsg is None else int(pj._eingabe(epsg, "EPSG", 1024, 999999))
    w = pj.zahl(op.get("grundwasser"))
    grundwasser = [] if w is None else [{"depth": pj._eingabe(w, "Grundwasser in m unter GOK", 0, pj.TIEFE_MAX),
                                         "kind": wasser.art(op.get("grundwasser_art")), "observed_on": None}]
    neu = {"code": code, "kind": "Bohrung", "gok_nhn": gok, "gok_source": "manuell" if gok is not None else None,
           "end_depth": ende if ende is not None else tiefste, "x": x, "y": y, "crs_epsg": epsg if x is not None else None,
           "coord_source": "manuell (Tabelle)" if x is not None else None, "layers": schichten, "groundwater": grundwasser,
           "groundwater_status": None, "checks": {}, "issues": [], "provenance": _herkunft(seite), "herkunft": HERKUNFT,
           "von_hand": True}
    if alt:
        alt["bohrung"] = neu
        for k in [k for k in p.schicht if k.startswith(f"{bid}/")]:
            p.schicht.pop(k)
        p.bohrung.get(bid, {}).pop("geprueft", None)
    else:
        p.hand["bohrungen"].append({"dokument": di, "bohrung": neu})
    einsetzen(docs, p)
    return f"{code} {'geändert' if alt else 'von Hand ergänzt'}: {len(schichten)} Schichten, noch zu prüfen"


# ---------------------------------------------------------------- Schicht
def _haken_je_schicht(docs: list[dict], p: pj.Projekt, bid: str, b: dict) -> None:
    """War die Bohrung als ganze geprueft, gilt das fuer ihre Schichten von jetzt, nicht fuer eine neue."""
    if not pj.wert(p, bid, b, "geprueft"):
        return
    for k, _ in enumerate(b.get("layers") or []):
        art = pj.pruefart(p, bid, k)
        o = p.schicht.setdefault(f"{bid}/{k}", {})
        o["geprueft"] = True
        if art:
            o["pruefart"] = art
    p.bohrung[bid].pop("geprueft", None)


def _ruecken(p: pj.Projekt, bid: str, ab: int, um: int) -> None:
    """Korrekturen und Pruefhaken der Schichten ab Stelle `ab` um eine Stelle verschieben (sie haengen an der Stelle)."""
    eigene = {int(k.rsplit("/", 1)[1]): k for k in p.schicht if k.startswith(f"{bid}/")}
    werte = {k: p.schicht.pop(schl) for k, schl in eigene.items()}
    for k, o in sorted(werte.items()):
        p.schicht[f"{bid}/{k + um if k >= ab else k}"] = o


def schicht(docs: list[dict], p: pj.Projekt, op: dict) -> str:
    """Eine Schicht ergaenzen, die das Gutachten zeigt und die nicht gelesen wurde. Sie darf keine andere
    ueberschneiden: erst deren Grenzen berichtigen, sonst stuende derselbe Meter zweimal da."""
    bid = op["id"]
    di, bi = (int(t) for t in bid.split(":"))
    d = _dokument(docs, di)
    b = d["boreholes"][bi]
    da = [(float(pj.schicht_wert(p, bid, k, ly, "oben")), float(pj.schicht_wert(p, bid, k, ly, "unten")))
          for k, ly in enumerate(b.get("layers") or [])]
    if pj.zahl(op.get("von")) is None:
        raise ValueError("Tiefe „von“ fehlt")
    neu = _schicht(op, 0.0, _seite(d, op.get("seite")))
    for k, (oben, unten) in enumerate(da):
        if min(unten, neu["bottom_depth"]) - max(oben, neu["top_depth"]) > _TOLERANZ:
            raise ValueError(f"{pj.de(neu['top_depth'])}–{pj.de(neu['bottom_depth'])} m überschneidet Schicht {k + 1} "
                             f"({pj.de(oben)}–{pj.de(unten)} m): erst deren Grenzen berichtigen")
    stelle = sum(oben < neu["top_depth"] for oben, _ in da)
    _haken_je_schicht(docs, p, bid, b)
    _ruecken(p, bid, stelle, 1)
    if b.get("von_hand"):
        b["layers"].insert(stelle, neu)
        b["end_depth"] = max(b["end_depth"], neu["bottom_depth"])
    else:
        vor = sum(not ly.get("von_hand") for ly in (b.get("layers") or [])[:stelle])
        liste = p.hand["schichten"].setdefault(bid, [])
        platz = sum(e["vor"] < vor for e in liste) + sum(bool(ly.get("von_hand")) for ly in _gleiche_luecke(b, stelle))
        liste.insert(platz, {"vor": vor, "schicht": neu})
    einsetzen(docs, p)
    return f"{b['code']}: Schicht {pj.de(neu['top_depth'])}–{pj.de(neu['bottom_depth'])} m von Hand ergänzt, noch zu prüfen"


def _gleiche_luecke(b: dict, stelle: int) -> list[dict]:
    """Eintraege von Hand unmittelbar vor der Stelle, bis zur letzten gelesenen Schicht."""
    out: list[dict] = []
    for ly in reversed((b.get("layers") or [])[:stelle]):
        if not ly.get("von_hand"):
            break
        out.append(ly)
    return out


def schicht_weg(docs: list[dict], p: pj.Projekt, bid: str, k: int) -> str:
    """Eine von Hand ergaenzte Schicht wieder entfernen; eine gelesene bleibt immer stehen."""
    b = pj._bohrung(docs, bid)
    ly = (b.get("layers") or [])[k] if 0 <= k < len(b.get("layers") or []) else None
    if ly is None or not ly.get("von_hand"):
        raise ValueError(f"{b['code']}, Schicht {k + 1} ist gelesen: sie lässt sich korrigieren, nicht entfernen")
    if b.get("von_hand"):
        if len(b["layers"]) == 1:
            raise ValueError(f"{b['code']} hätte keine Schicht mehr: die Bohrung aus dem Modell entfernen")
        b["layers"].pop(k)
    else:
        rest = [e for e in p.hand["schichten"][bid] if e["schicht"] is not ly]
        if rest:
            p.hand["schichten"][bid] = rest
        else:
            p.hand["schichten"].pop(bid)
    p.schicht.pop(f"{bid}/{k}", None)
    _ruecken(p, bid, k + 1, -1)
    einsetzen(docs, p)
    return f"{b['code']}: Schicht {pj.de(ly['top_depth'])}–{pj.de(ly['bottom_depth'])} m entfernt"


def festschreiben(docs: list[dict], p: pj.Projekt, bid: str) -> None:
    """Wer einen Eintrag von Hand berichtigt, aendert den Eintrag: es gibt keinen gelesenen Wert, von dem er abwiche."""
    b = pj._bohrung(docs, bid)
    for k, ly in enumerate(b.get("layers") or []):
        o = p.schicht.get(f"{bid}/{k}", {})
        if ly.get("von_hand"):
            for feld, ziel in (("oben", "top_depth"), ("unten", "bottom_depth"), ("bodenart", "soil_class")):
                if feld in o:
                    w = o.pop(feld)
                    ly[ziel] = (None if w == pj.UNKLASSIFIZIERT else w) if feld == "bodenart" else float(w)
    o = p.bohrung.get(bid, {})
    if b.get("von_hand"):
        if "gok" in o and not o.get("gok_quelle"):
            b["gok_nhn"] = pj.zahl(o.pop("gok"))
            b["gok_source"] = "manuell" if b["gok_nhn"] is not None else None
        if o.get("quelle") == "manuell (Tabelle)":
            b["x"], b["y"], epsg, b["coord_source"] = (o.pop(s, None) for s in ("x", "y", "epsg", "quelle"))
            b["crs_epsg"] = int(epsg) if epsg else None
    if not o:
        p.bohrung.pop(bid, None)


# ---------------------------------------------------------------- Abgleich mit dem Gutachten
def anzahl(docs: list[dict], p: pj.Projekt, op: dict) -> str:
    """Zahl der Bohrungen, die das Gutachten nennt (Anlagenverzeichnis, Lageplan); leer = nicht angegeben."""
    di = op.get("dokument", 0)
    _dokument(docs, di)
    f = pj.zahl(op.get("wert"))
    if op.get("wert") in (None, ""):
        p.laut_gutachten.pop(str(di), None)
        return "Zahl der Bohrungen im Gutachten entfernt"
    if f is None or f != int(f) or not 0 <= f <= MAX_BOHRUNGEN:
        raise ValueError(f"Bohrungen im Gutachten: ganze Zahl von 0 bis {MAX_BOHRUNGEN}")
    p.laut_gutachten[str(di)] = int(f)
    z = next(z for z in abgleich(docs, p) if z["dokument"] == di)
    return z["text"]


def hinweis(bohrungen: list[dict]) -> list[str]:
    """Ein Satz fuer Modell und Paket: der Empfaenger sieht nur dort, dass eine Schicht nicht gelesen wurde."""
    teile = []
    for b in bohrungen:
        if b.get("von_hand"):
            teile.append(f"{b['code']}{seite_text(b)}")
        else:
            teile += [f"{b['code']} {pj.de(ly['top_depth'])}–{pj.de(ly['bottom_depth'])} m{seite_text(ly)}"
                      for ly in b.get("layers") or [] if ly.get("von_hand")]
    mehr = f" und {len(teile) - 20} weitere" if len(teile) > 20 else ""
    return [f"{HINWEIS}, nicht aus dem PDF gelesen: {'; '.join(teile[:20])}{mehr}"] if teile else []


def seite_text(x: dict) -> str:
    seite = (x.get("provenance") or [{}])[0].get("page")
    return "" if seite is None else f", Gutachten S. {int(seite) + 1}"


def abgleich(docs: list[dict], p: pj.Projekt) -> list[dict]:
    """Je Gutachten: wie viele Bohrungen es nennt und wie viele im Projekt sind. Eine bewusst entfernte erklaert eine
    fehlende, wird aber genannt."""
    doppelt = pj.doppelte(docs)
    im_modell = {b["code"] for bid, _, b in pj.bohrungen(docs) if pj.wert(p, bid, b, "modell", doppelt)}
    out = []
    for di, d in enumerate(docs):
        if not ist_gutachten(d):
            continue
        eigene = [(bid, b) for bid, _, b in pj.bohrungen(docs) if bid.startswith(f"{di}:")]
        # dieselbe Bohrung in zwei Gutachten steht einmal im Modell: sie fehlt in keinem, solange die andere drin ist
        drin = [b for bid, b in eigene if pj.wert(p, bid, b, "modell", doppelt) or (bid in doppelt and b["code"] in im_modell)]
        leer = [b["code"] for _, b in eigene if not b.get("layers")]
        weg = [b["code"] for bid, b in eigene if p.bohrung.get(bid, {}).get("modell") is False
               or (bid in doppelt and b["code"] not in im_modell and b.get("layers"))]
        soll = p.laut_gutachten.get(str(di))
        fehlt = None if soll is None else soll - len(drin)
        hand = sum(bool(b.get("von_hand")) for b in drin)
        if soll is None:
            text = "Zahl der Bohrungen im Gutachten nicht angegeben: ob eine fehlt, ist nicht geprüft"
        elif fehlt < 0:
            text = f"{-fehlt} Bohrung(en) mehr im Projekt als im Gutachten ({len(drin)} statt {soll})"
        elif fehlt > len(weg):
            text = f"{fehlt - len(weg)} von {soll} Bohrungen des Gutachtens nicht im Projekt"
            text += f" (ohne Schichten gelesen: {', '.join(leer[:5])}{' …' if len(leer) > 5 else ''})" if leer else ""
        elif fehlt:
            text = f"{len(drin)} von {soll} Bohrungen des Gutachtens im Projekt, {fehlt} bewusst entfernt"
        else:
            text = f"alle {soll} Bohrungen des Gutachtens im Projekt"
        out.append({"dokument": di, "datei": d["document"]["file"], "laut_gutachten": soll, "im_projekt": len(drin),
                    "von_hand": hand, "entfernt": weg, "ohne_schichten": leer, "stimmt": None if soll is None else 0 <= fehlt <= len(weg), "text": text})
    return out

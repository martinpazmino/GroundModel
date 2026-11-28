"""Koordinatenlisten im Text des Gutachtens (#16, #22): eigene Stufe, prototyp_v4.py bleibt unberuehrt.

Viele Gutachten nennen die Lage der Aufschluesse nicht am Profil, sondern in einer Tabelle des Berichts
("Koordinatenliste Bohrungen | Rechtswert | Hochwert | Höhe | Endteufe"). Ohne sie bleibt das Modell eine schematische
Reihe. Allgemeine Regeln, nie je Buero:

- Tabelle: eine Kopfzeile mit Rechts-/Ostwert und Hoch-/Nordwert (wahlweise Höhe/Ansatzhöhe/GOK in m NHN, Endteufe,
  Sohle); Zeile = Aufschluss-Code, dahinter die Zahlen in den Spalten des naechsten Kopfes darueber. Tausender mit
  Leerzeichen ("3476 573,50"), Komma oder Punkt als Dezimalzeichen.
- Pruefung je Zeile: Höhe − Endteufe = Sohle (± 2 cm), wenn die Tabelle die Sohle nennt; sonst Hinweis.
- Koordinatensystem aus dem Text ("UTM Zone 32", "ETRS89", "Gauß-Krüger … 3. Streifen") und nur, wenn die Zahlen
  dazu passen (UTM: Rechtswert 6-stellig oder 8-stellig mit Zonenkennung; Gauß-Krüger: 7-stellig, erste Ziffer =
  Streifen). Nennt der Text keines, gilt wie in prototyp_v4 (E8) ein 7-stelliger Rechtswert von 2 bis 5 Mio. als
  Gauß-Krüger (mit Hinweis). Passt die Zahl nicht zum genannten System, bleibt es offen (lokale Lage, Hinweis).

``einarbeiten`` traegt die Zeilen in die Bohrungen und Sondierungen ein: Lage nur, wo sie fehlt (Quelle "Tabelle");
GOK nur, wo sie fehlt; Abweichungen zu Lage, GOK oder Endtiefe aus dem Profil werden gemeldet, nie ueberschrieben.
"""
from __future__ import annotations

import re
import sys
from pathlib import Path

import pymupdf

import textebene

RECHTS_RE = re.compile(r"^(Rechtswert|Rechts|Ostwert|Easting|RW|East|E)\b", re.I)
HOCH_RE = re.compile(r"^(Hochwert|Hoch|Nordwert|Northing|HW|North|N)\b", re.I)
HOEHE_RE = re.compile(r"^(Ansatzh[öo]he|Ansatzpunkt|H[öo]he|GOK|Gel[äa]nde(?:h[öo]he)?|OK\s*Gel)", re.I)
ENDE_RE = re.compile(r"^(Endteufe|Endtiefe|Bohrtiefe|Tiefe)\b", re.I)
SOHLE_RE = re.compile(r"^(Sohle|Endteufe\s*\[?m\s*NHN|Unterkante)", re.I)
CODE_RE = re.compile(r"^([A-Z][A-Za-z]{0,4}(?:[ -][A-Z]{1,2})?[ /-]?\d{1,3}[a-z]?(?:/\d{1,2})?)$")
ZAHL_RE = re.compile(r"^[+-]?\d{1,4}(?:[  ]\d{3})*(?:[.,]\d{1,3})?$")
SYSTEM_UTM_RE = re.compile(r"UTM[\s-]*(?:Zone|Streifen)?\s*(3[123])\s*[UN]?\b", re.I)
SYSTEM_GK_RE = re.compile(r"Gau[sß]{1,2}[\s-]*Kr[üu]ger[^.]{0,60}?(?:(\d)\.?\s*(?:Meridian)?[Ss]treifen|Zone\s*(\d)|GK\s*(\d))"
                          r"|\bGK\s*([2-5])\b|DHDN[^.]{0,40}?(?:Zone|Streifen)\s*(\d)", re.I)


def _zahl(t: str) -> float | None:
    t = t.strip().replace(" ", " ")
    if not ZAHL_RE.match(t):
        return None
    t = t.replace(" ", "")
    if "," in t:
        t = t.replace(".", "").replace(",", ".")
    return float(t)


def _system(text: str) -> tuple[str, int | None]:
    """('UTM', Zone) oder ('GK', Streifen) aus dem Text; ('', None) ohne Angabe."""
    flach = " ".join(text.split())
    if m := SYSTEM_UTM_RE.search(flach):
        return "UTM", int(m.group(1))
    if m := SYSTEM_GK_RE.search(flach):
        streifen = next((g for g in m.groups() if g), None)
        return "GK", int(streifen) if streifen else None
    return "", None


def epsg_fuer(system: tuple[str, int | None], rechts: float) -> tuple[int | None, str]:
    """EPSG aus dem genannten System, nur wenn der Rechtswert dazu passt; sonst (None, Grund)."""
    art, zone = system
    stellen = len(str(int(abs(rechts))))
    if not art:
        if stellen == 7 and str(int(rechts))[0] in "2345":      # wie prototyp_v4 E8: Gauss-Krueger, Zone = 1. Ziffer
            return 31464 + int(str(int(rechts))[0]), ("Gauß-Krüger aus dem Zahlenformat abgeleitet (System im Text "
                                                       "nicht genannt): prüfen")
        return None, "Koordinatensystem im Text nicht genannt: Lage als lokales System übernommen"
    if art == "UTM":
        if stellen == 6:
            return 25800 + zone, ""
        if stellen == 8 and str(int(rechts)).startswith(str(zone)):
            return {32: 4647, 33: 5650}.get(zone), "" if zone in (32, 33) else "Zonenkennung ohne EPSG"
        return None, (f"Rechtswert {rechts:.2f} ({stellen}-stellig) passt nicht zu UTM Zone {zone} (6-stellig oder "
                      f"8-stellig mit Zonenkennung): Lage als lokales System übernommen, System prüfen")
    if stellen == 7 and zone and str(int(rechts))[0] == str(zone):
        return 31464 + zone, ""
    return None, (f"Rechtswert {rechts:.2f} passt nicht zu Gauß-Krüger{f' Streifen {zone}' if zone else ''}: Lage als "
                  "lokales System übernommen, System prüfen")


def _zeilen(zellen: list[tuple[pymupdf.Rect, str]], toleranz: float = 3.0) -> list[list[tuple[pymupdf.Rect, str]]]:
    """Zellen (Textzeilen der Seite) zu Tabellenzeilen nach der Hoehe, links nach rechts."""
    reihen: list[list[tuple[pymupdf.Rect, str]]] = []
    for r, t in sorted(zellen, key=lambda z: ((z[0].y0 + z[0].y1) / 2, z[0].x0)):
        ym = (r.y0 + r.y1) / 2
        if reihen and abs(ym - (reihen[-1][0][0].y0 + reihen[-1][0][0].y1) / 2) <= toleranz:
            reihen[-1].append((r, t))
        else:
            reihen.append([(r, t)])
    return [sorted(z, key=lambda c: c[0].x0) for z in reihen]


def _koepfe(zellen: list[tuple[pymupdf.Rect, str]]) -> list[dict]:
    """Kopfzeilen: Spalten-Mitte je Groesse, Hoehe des Kopfs (y)."""
    koepfe = []
    for r, t in zellen:
        if not RECHTS_RE.match(t.strip()) or len(t) > 30:
            continue
        ym = (r.y0 + r.y1) / 2
        nah = [(rr, tt.strip()) for rr, tt in zellen if abs((rr.y0 + rr.y1) / 2 - ym) <= 18 and rr.x0 >= r.x0 - 400
               and _zahl(tt) is None and not CODE_RE.match(tt.strip())]          # die erste Datenzeile gehoert nicht dazu
        spalten = {"x": (r.x0 + r.x1) / 2}
        for rr, tt in nah:
            mitte = (rr.x0 + rr.x1) / 2
            if HOCH_RE.match(tt) and "y" not in spalten and mitte > spalten["x"]:
                spalten["y"] = mitte
            elif SOHLE_RE.match(tt) and "sohle" not in spalten:
                spalten["sohle"] = mitte
            elif HOEHE_RE.match(tt) and "hoehe" not in spalten:
                spalten["hoehe"] = mitte
            elif ENDE_RE.match(tt) and "ende" not in spalten:
                spalten["ende"] = mitte
        if "y" in spalten:
            koepfe.append({"y": max((rr.y1 for rr, tt in nah), default=r.y1), "spalten": spalten, "links": r.x0})
    return koepfe


def lesen(pdf, doc=None, ocr: bool = True) -> list[dict]:
    """Zeilen {code, x, y, hoehe?, endtiefe?, sohle?, page, epsg, hinweise, evidence} aus den Koordinatenlisten."""
    doc = doc or pymupdf.open(pdf)
    seiten = [textebene.lesen(s, ocr) for s in doc]
    system = _system(" ".join(s.text for s in seiten[:40]))
    out = []
    for nr, s in enumerate(seiten):
        if not (re.search(r"Rechtswert|Ostwert|Easting", s.text) and re.search(r"Hochwert|Nordwert|Northing", s.text)):
            continue
        koepfe = _koepfe(s.zeilen)
        if not koepfe:
            continue
        for reihe in _zeilen(s.zeilen):
            erste_r, erste_t = reihe[0]
            m = CODE_RE.match(erste_t.strip())
            if not m:
                continue
            ym = (erste_r.y0 + erste_r.y1) / 2
            kopf = max((k for k in koepfe if k["y"] < ym), key=lambda k: k["y"], default=None)
            if kopf is None:
                continue
            werte: dict[str, float] = {}
            for r, t in reihe[1:]:
                v = _zahl(t)
                if v is None:
                    continue
                mitte = (r.x0 + r.x1) / 2
                name = min(kopf["spalten"], key=lambda k: abs(kopf["spalten"][k] - mitte))
                if abs(kopf["spalten"][name] - mitte) <= 60 and name not in werte:
                    werte[name] = v
            if "x" not in werte or "y" not in werte:
                continue
            epsg, grund = epsg_fuer(system, werte["x"])
            hinweise = [grund] if grund else []
            if {"hoehe", "ende", "sohle"} <= set(werte) and abs(werte["hoehe"] - werte["ende"] - werte["sohle"]) > 0.02:
                hinweise.append(f"Höhe − Endteufe ≠ Sohle ({werte['hoehe']:.2f} − {werte['ende']:.2f} ≠ "
                                f"{werte['sohle']:.2f}): Spalten prüfen")
            zeile = {"code": re.sub(r"\s+", " ", m.group(1)), "x": werte["x"], "y": werte["y"], "page": nr,
                     "epsg": epsg, "quelle": s.quelle, "hinweise": hinweise,
                     "evidence": f"Koordinatenliste S. {nr + 1}: " + " | ".join(t for _, t in reihe)}
            if "hoehe" in werte:
                zeile["hoehe"] = werte["hoehe"]
            if "ende" in werte:
                zeile["endtiefe"] = werte["ende"]
            out.append(zeile)
    return out


def _code(c: str) -> str:
    return re.sub(r"[\s\-]+", "", c or "").upper()


def einarbeiten(doc: dict, zeilen: list[dict]) -> dict:
    """Die Tabellenzeilen in die Bohrungen (doc['boreholes']) und Sondierungen (doc['sondierungen']); Rueckgabe: Zaehler.
    Lage und GOK nur, wo sie fehlen; Abweichungen zum Profil als Hinweis."""
    je: dict[str, list[dict]] = {}
    for z in zeilen:
        je.setdefault(_code(z["code"]), []).append(z)
    zaehler = {"lage": 0, "gok": 0, "abweichung": 0, "sondierungen": 0, "ohne_aufschluss": 0}
    benutzt: set[str] = set()
    for b in doc.get("boreholes") or []:
        z = (je.get(_code(b.get("code"))) or [None])[0]
        if z is None:
            continue
        benutzt.add(_code(b["code"]))
        meld = b.setdefault("issues", [])
        seite = f"S. {z['page'] + 1}"
        if b.get("x") is None or b.get("y") is None:
            b["x"], b["y"], b["crs_epsg"], b["coord_source"] = z["x"], z["y"], z["epsg"], "Tabelle"
            meld.append(f"Lage aus der Koordinatenliste ({seite})" + (f": {z['hinweise'][0]}" if z["hinweise"] else ""))
            zaehler["lage"] += 1
        elif abs(float(b["x"]) - z["x"]) > 1.0 or abs(float(b["y"]) - z["y"]) > 1.0:
            meld.append(f"Koordinatenliste ({seite}) nennt {z['x']:.2f} / {z['y']:.2f}, das Profil "
                        f"{float(b['x']):.2f} / {float(b['y']):.2f}: prüfen")
            zaehler["abweichung"] += 1
        if z.get("hoehe") is not None:
            if b.get("gok_nhn") is None:
                b["gok_nhn"], b["gok_source"] = z["hoehe"], "PDF"
                meld.append(f"GOK {z['hoehe']:.2f} m NHN aus der Koordinatenliste ({seite})")
                zaehler["gok"] += 1
            elif b.get("gok_source") != "relativ" and abs(float(b["gok_nhn"]) - z["hoehe"]) > 0.05:
                meld.append(f"Koordinatenliste ({seite}) nennt GOK {z['hoehe']:.2f}, das Profil "
                            f"{float(b['gok_nhn']):.2f} m NHN: prüfen")
                zaehler["abweichung"] += 1
        ende = b.get("end_depth") or max((float(ly["bottom_depth"]) for ly in b.get("layers") or []), default=None)
        if z.get("endtiefe") is not None and ende is not None and abs(float(ende) - z["endtiefe"]) > 0.05:
            meld.append(f"Koordinatenliste ({seite}) nennt Endtiefe {z['endtiefe']:.2f} m, das Profil {float(ende):.2f} m")
            zaehler["abweichung"] += 1
        for h in z["hinweise"][1:]:
            meld.append(f"Koordinatenliste ({seite}): {h}")
    for s in doc.get("sondierungen") or []:
        z = (je.get(_code(s.get("code"))) or [None])[0]
        if z is None:
            continue
        benutzt.add(_code(s["code"]))
        hinw = s.setdefault("hinweise", [])
        if s.get("x") is None or s.get("y") is None:
            s["x"], s["y"], s["crs_epsg"], s["lage_quelle"] = z["x"], z["y"], z["epsg"], f"Tabelle S. {z['page'] + 1}"
            hinw.append(f"Lage aus der Koordinatenliste (S. {z['page'] + 1})" + (f": {z['hinweise'][0]}" if z["hinweise"] else ""))
            zaehler["sondierungen"] += 1
        if z.get("hoehe") is not None and s.get("ansatzhoehe") is None:
            s["ansatzhoehe"] = z["hoehe"]
            hinw.append(f"Ansatzhöhe {z['hoehe']:.2f} m NHN aus der Koordinatenliste (S. {z['page'] + 1})")
        if z.get("endtiefe") is not None and s.get("endtiefe") is not None and abs(float(s["endtiefe"]) - z["endtiefe"]) > 0.05:
            hinw.append(f"Koordinatenliste (S. {z['page'] + 1}) nennt Endtiefe {z['endtiefe']:.2f} m, das Diagramm "
                        f"{float(s['endtiefe']):.2f} m")
    zaehler["ohne_aufschluss"] = sum(1 for k in je if k not in benutzt)
    return zaehler


if __name__ == "__main__":                            # python koordinatentabelle.py <pdf>
    import json
    print(json.dumps(lesen(Path(sys.argv[1])), indent=1, ensure_ascii=False))

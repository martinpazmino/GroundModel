"""Paket der Ground Family fuer GroundTunnel (ground-package/0.1; Vertrag: GroundTunnel docs/04, Schema daneben).

Das Baugrundmodell geht als Paket an die naechste App: das IFC, der Pruefbericht und die Bohrungen, Schichten und
Sondierungen als Tabellen in den Groessen des Data Dictionary (Themen bohrungen, bohrprofile, sondierungen). Die
Spalten tragen die Kennungen der Groessen in deren Einheit, GroundTunnel uebernimmt sie ohne Zuordnung.

Als Wert geht nur mit, was belegt ist (eine falsche Lage ist schlimmer als eine fehlende):
- Lage: Rechts-/Hochwert nur mit EPSG; die Station nur, wenn sie im Laengsschnitt gesetzt oder von einer dort
  gesetzten Bohrung aus gemessen ist. Eine schematische Reihe, lokale Koordinaten ohne EPSG und ein Standardabstand
  bleiben leer: GroundTunnel holt die Lage dann aus seinem Lageplan oder Laengsschnitt (gleiche Kennung).
- Ansatzhoehe nur in Hoehen (m NHN, DGM, eingetragen); eine relative GOK bleibt leer.
- Einheit je Schicht aus dem Modell (Hoehe der Flaechen an der Bohrung, wie die Bodenschichten im IFC): eine Schicht,
  die an dieser Bohrung in zwei Einheiten liegt, wird an der Flaeche geteilt. Die Tiefen sind die des Modells: wo sich
  Schichten ueberlappen, gilt die Oberkante, die es gesetzt hat (mit Hinweis).
- Schlagzahlen nur je 10 cm (N10); je 20 oder 30 cm gezaehlte bleiben draussen und werden genannt, nicht umgerechnet.
  Eine zensierte Schlagzahl ('> 50') geht als Grenze mit; herkunft.json zaehlt sie, GroundTunnel nennt sie daraus.
- Jede Kennung steht fuer eine Bohrung oder Sondierung: die App vergibt eindeutige, wenn zwei Gutachten dieselbe nutzen.
- Ungepruefte Bohrungen und Sondierungen gehen mit; herkunft.json nennt je Kennung den Pruefstand, die Herkunft der
  Lage und der Hoehe, und GroundTunnel markiert sie.
"""
from __future__ import annotations

import csv
import hashlib
import io
import json
import math
import re
import unicodedata
import zipfile
from datetime import datetime, timezone

from baugrundmodell import schlagzahl
from baugrundmodell.einheiten import ist_relativ

PAKET = "ground-package/0.1"
WOERTERBUCH = "ground-dict@0.11"           # Groessen der Themen bohrungen, bohrprofile, sondierungen (GroundTunnel)
VON, NACH = "ground-model", "ground-tunnel"
MANIFEST = "ground-package.json"

SPALTEN = {
    "bohrungen": ["bohrung_id", "station", "rechtswert", "hochwert", "gok_hoehe", "endteufe", "aufschlussart"],
    "bohrprofile": ["bohrung_id", "tiefe_von", "tiefe_bis", "schicht_bezeichnung", "homogenbereich", "bodenklasse"],
    "sondierungen": ["bohrung_id", "aufschlussart", "tiefe", "spitzenwiderstand", "mantelreibung",
                     "reibungsverhaeltnis", "schlagzahl_n10"],
}
MPA = {"mpa", "mn/m²", "mn/m2", "mn/m^2"}
KPA = {"kpa", "kn/m²", "kn/m2", "kn/m^2"}


def projekt_kennung(name: str) -> str:
    """Kennung nach dem Schema (klein, Ziffern, . _ -): 'Tunnel Süd / Los 2' -> 'tunnel-sued-los-2'."""
    t = (name or "").lower().replace("ä", "ae").replace("ö", "oe").replace("ü", "ue").replace("ß", "ss")
    t = unicodedata.normalize("NFKD", t).encode("ascii", "ignore").decode("ascii")
    t = re.sub(r"[^a-z0-9._-]+", "-", t).strip("-._")
    return (t or "baugrundmodell")[:80].rstrip("-._") or "baugrundmodell"


def _r(v: float | None, n: int = 3) -> float | None:
    return None if v is None or not math.isfinite(float(v)) else round(float(v), n)


def _csv(spalten: list[str], zeilen: list[dict]) -> bytes:
    puffer = io.StringIO()
    w = csv.DictWriter(puffer, fieldnames=spalten, lineterminator="\n", extrasaction="ignore")
    w.writeheader()
    for z in zeilen:
        w.writerow({k: "" if z.get(k) is None else z[k] for k in spalten})
    return puffer.getvalue().encode("utf-8")


def _teile(gok: float, von: float, bis: float, einheiten: list[tuple[str, float, float]]) -> list[tuple[float, float, str]]:
    """Die Schicht von-bis (Tiefe) nach den Einheiten (Name, Oberkante, Unterkante als Hoehe) an dieser Bohrung; was in
    keiner Einheit liegt (z. B. unter der Basis des Modells), bleibt ohne Namen. Teile unter 1 cm entfallen."""
    oben, unten = gok - von, gok - bis
    stuecke = []
    for name, ok, uk in einheiten:
        if not (math.isfinite(ok) and math.isfinite(uk)):
            continue
        o, u = min(oben, ok), max(unten, uk)
        if o - u > 0.01:
            stuecke.append((gok - o, gok - u, name))
    stuecke.sort()
    out, t = [], von
    for a, b, name in stuecke:
        if a - t > 0.01:
            out.append((t, a, ""))
        out.append((max(a, t), b, name))
        t = max(t, b)
    if bis - t > 0.01:
        out.append((t, bis, ""))
    return out or [(von, bis, "")]


def _aufzaehlen(teile: list[str], n: int = 8) -> str:
    """Hoechstens n Eintraege, der Rest als Anzahl (vollstaendig stehen sie in herkunft.json bzw. im Pruefbericht)."""
    return ", ".join(teile[:n]) + (f" und {len(teile) - n} weitere" if len(teile) > n else "")


def _cpt_faktor(einheit: str | None, groesse: str) -> float | None:
    """Faktor auf die Einheit des Woerterbuchs (MPa bzw. %); None = Einheit nicht gelesen: kein Wert."""
    e = str(einheit or "").strip().lower().replace(" ", "")
    if groesse == "R_f":
        return 1.0 if e == "%" else None
    if e in MPA:
        return 1.0
    if e in KPA:
        return 0.001
    return None


def _sondierung_art(art: str) -> str:
    a = (art or "").upper()
    return "Drucksondierung" if a.startswith("CP") else "Rammsondierung" if a.startswith(("DP", "SRS")) else ""


def bauen(m, *, projekt: str, geprueft: dict[str, bool], station_absolut: set[str], sondierungen: list[dict],
          ifc: bytes, bericht: dict, version: str, signatur: str, ruecklink: str = "",
          jetzt: datetime | None = None, nicht_im_modell: list[dict] | None = None,
          hinweise_projekt: list[str] | None = None) -> tuple[dict[str, bytes], dict]:
    """Dateien des Pakets (Pfad -> Inhalt, mit ground-package.json) und eine Uebersicht fuer die Oberflaeche.

    m: Modell (baugrundmodell.modell); geprueft: Code -> alle Schichten geprueft; station_absolut: Codes, deren x im
    Modell eine Station des Laengsschnitts ist (Lage 'Reihe', im Schnitt gesetzt oder von dort gemessen);
    sondierungen: je Sondierung code, art, werte, einheiten, x, y, epsg, gok, endtiefe, geprueft;
    nicht_im_modell: was das Projekt vorher ausgelassen hat (code, grund; entfernt, doppelt); hinweise_projekt: was die
    App zu den Kennungen sagt. Codes sind eindeutig (sonst ValueError): eine Kennung ist eine Bohrung."""
    for art, codes in (("Bohrungen", [b.code for b in m.bohrungen]), ("Sondierungen", [str(s["code"]) for s in sondierungen])):
        if len(set(codes)) < len(codes):
            raise ValueError(f"{art} mit gleicher Kennung im Paket: {', '.join(sorted({c for c in codes if codes.count(c) > 1}))}")
    erstellt = (jetzt or datetime.now(timezone.utc)).astimezone(timezone.utc).replace(microsecond=0).isoformat()
    crs = int(m.epsg) if m.epsg else None
    kopf, profil, werte = [], [], []
    herkunft_b, herkunft_s, hinweise = {}, {}, list(hinweise_projekt or [])
    versetzt = []
    lage_n = {"koordinaten": 0, "station": 0, "keine": 0}
    ohne_gok = 0
    for bi, b in enumerate(m.bohrungen):
        lage = str(b.lage or "")
        reihe = lage.startswith("Reihe") or lage == "schematisch"
        ende = max((float(s["bis"]) for s in b.schichten), default=None)     # Tiefe; b.ende ist eine Hoehe
        z = {"bohrung_id": b.code, "endteufe": _r(ende, 2)}
        if reihe and b.code in station_absolut:
            z["station"], art_lage = _r(b.x), "station"
        elif crs and not reihe:
            z["rechtswert"], z["hochwert"], art_lage = _r(b.x), _r(b.y), "koordinaten"
        else:
            art_lage = "keine"
        lage_n[art_lage] += 1
        hoehe = str(b.hoehe or "")
        if not ist_relativ(hoehe):                      # gesetzte 0 m sind keine Hoehe im Hoehensystem des Tunnels
            z["gok_hoehe"] = _r(b.gok)
        else:
            ohne_gok += 1
        kopf.append(z)
        einheiten = [(e.name, float(m.flaechen[j][bi]), float(m.flaechen[j + 1][bi])) for j, e in enumerate(m.einheiten)]
        geteilt = 0
        for s in b.schichten:
            von, bis = float(s["von"]), float(s["bis"])
            if bis <= von:
                continue
            teile = _teile(float(b.gok), von, bis, einheiten)
            geteilt += len(teile) > 1
            for a, e, name in teile:
                profil.append({"bohrung_id": b.code, "tiefe_von": _r(a), "tiefe_bis": _r(e),
                               "schicht_bezeichnung": s.get("beschreibung") or s.get("bodenart") or "",
                               "homogenbereich": name, "bodenklasse": s.get("bodenart") or ""})
        herkunft_b[b.code] = {"geprueft": bool(geprueft.get(b.code)), "lage": lage, "lage_uebergeben": art_lage,
                              "hoehe": hoehe, "hoehe_uebergeben": not ist_relativ(hoehe),
                              "herkunft": b.herkunft, "dokument": b.dokument, "schichten_geteilt": geteilt}
        if any("von_gelesen" in s for s in b.schichten):
            versetzt.append(b.code)
            herkunft_b[b.code]["hinweise"] = list(b.hinweise)

    for s in sondierungen:
        code, art = str(s["code"]), _sondierung_art(s.get("art") or "")
        reihen, offen, zensiert = [], [], 0
        if art == "Rammsondierung" and not schlagzahl.ist_n10(s.get("werte") or []):
            offen = [f"Schlagzahl je {schlagzahl.stufe_cm(s['werte'])} cm, kein N10"]
        elif art == "Rammsondierung":
            for r in s.get("werte") or []:
                n, zen = schlagzahl.wert(r[2]) if len(r) >= 3 else (None, False)
                if n is not None:
                    reihen.append({"tiefe": _r(r[1]), "schlagzahl_n10": n})
                    zensiert += zen
        elif art == "Drucksondierung":
            spalte = {"q_c": (1, "spitzenwiderstand"), "f_s": (2, "mantelreibung"), "R_f": (3, "reibungsverhaeltnis")}
            fak = {g: _cpt_faktor((s.get("einheiten") or {}).get(g), g) for g in spalte}
            rohe = s.get("werte") or []
            offen = [f"{g} (Einheit nicht gelesen)" for g, (i, _) in spalte.items()
                     if fak[g] is None and any(len(r) > i and r[i] is not None for r in rohe)]
            for r in rohe:
                z = {"tiefe": _r(r[0])}
                for g, (i, ziel) in spalte.items():
                    if len(r) > i and r[i] is not None and fak[g] is not None:
                        z[ziel] = _r(float(r[i]) * fak[g], 4)
                if len(z) > 1:
                    reihen.append(z)
        if not reihen:
            hinweise.append(f"Sondierung {code}: keine Werte in Einheiten des Wörterbuchs" + (f" ({', '.join(offen)})" if offen else ""))
            continue
        for z in reihen:
            werte.append({"bohrung_id": code, "aufschlussart": art, **z})
        k = {"bohrung_id": code, "aufschlussart": art, "endteufe": _r(s.get("endtiefe"), 2),
             "gok_hoehe": _r(s.get("gok"))}
        if crs and s.get("x") is not None and s.get("y") is not None and s.get("epsg") and int(s["epsg"]) == crs:
            k["rechtswert"], k["hochwert"] = _r(s["x"]), _r(s["y"])
        kopf.append(k)
        herkunft_s[code] = {"geprueft": bool(s.get("geprueft")), "art": s.get("art") or "",
                            "lage_uebergeben": "koordinaten" if "rechtswert" in k else "keine",
                            "zensiert": zensiert, "nicht_uebertragen": offen}

    if lage_n["keine"]:
        hinweise.append(f"{lage_n['keine']} Bohrungen ohne Lage im Paket (schematische Reihe oder lokale Koordinaten "
                        "ohne EPSG): GroundTunnel nimmt Station und Versatz aus Lageplan oder Längsschnitt.")
    if ohne_gok:
        hinweise.append(f"{ohne_gok} Bohrungen mit relativer Ansatzhöhe: ohne Höhe übergeben, Schichten nur als Tiefe.")
    if versetzt:
        hinweise.append(f"Überlappende Schichten in {_aufzaehlen(versetzt)}: Oberkante wie im Modell auf die Unterkante "
                        "der Schicht darüber gesetzt (Grenze in den Schichten prüfen).")
    draussen = list(nicht_im_modell or []) + list(m.ausgeschlossen)
    if draussen:
        hinweise.append(f"{len(draussen)} Bohrungen nicht im Modell und nicht im Paket: "
                        + _aufzaehlen([f"{a['code']} ({a['grund']})" for a in draussen]) + ".")
    codes_s = {s["code"] for s in sondierungen}
    doppelt = sorted(codes_s & {b.code for b in m.bohrungen})
    if doppelt:
        hinweise.append(f"Sondierung und Bohrung mit derselben Kennung ({', '.join(doppelt)}): GroundTunnel führt sie "
                        "unter einer Kennung zusammen.")

    dateien: dict[str, bytes] = {
        "modell/baugrundmodell.ifc": ifc,
        "modell/pruefbericht.json": json.dumps(bericht, ensure_ascii=False, indent=1, default=str).encode("utf-8"),
        "themen/bohrungen.csv": _csv(SPALTEN["bohrungen"], kopf),
        "themen/bohrprofile.csv": _csv(SPALTEN["bohrprofile"], profil),
    }
    zeilen = {"themen/bohrungen.csv": len(kopf), "themen/bohrprofile.csv": len(profil)}
    if werte:
        dateien["themen/sondierungen.csv"] = _csv(SPALTEN["sondierungen"], werte)
        zeilen["themen/sondierungen.csv"] = len(werte)
    uebersicht = {"bohrungen": len(m.bohrungen), "geprueft": sum(1 for b in m.bohrungen if geprueft.get(b.code)),
                  "schichten": len(profil), "sondierungen": len(herkunft_s), "sondierwerte": len(werte),
                  "lage": lage_n, "ohne_gok": ohne_gok, "crs": f"EPSG:{crs}" if crs else None,
                  "station": lage_n["station"] > 0, "hinweise": hinweise}
    dateien["herkunft.json"] = json.dumps({
        "app": VON, "version": version, "projekt": projekt, "signatur": signatur, "ruecklink": ruecklink,
        "erstellt": erstellt, "uebersicht": uebersicht, "bohrungen": herkunft_b, "sondierungen": herkunft_s,
    }, ensure_ascii=False, indent=1).encode("utf-8")
    typen = {".ifc": "IFC4X3", ".csv": "Thema"}
    files = []
    for pfad, inhalt in dateien.items():
        f = {"path": pfad, "type": "Pruefbericht" if pfad.endswith("pruefbericht.json") else "Herkunft"
             if pfad == "herkunft.json" else typen[pfad[pfad.rfind("."):]],
             "sha256": hashlib.sha256(inhalt).hexdigest()}
        if pfad.startswith("themen/"):
            f["thema"] = pfad[len("themen/"):-len(".csv")]
            f["rows"] = zeilen[pfad]
        files.append(f)
    manifest = {"package": PAKET, "project": projekt_kennung(projekt), "from": VON, "next": NACH,
                "dictionary": WOERTERBUCH, "crs": f"EPSG:{crs}" if any("rechtswert" in k for k in kopf) else None,
                "created": erstellt, "files": files, "inherits": []}
    if lage_n["station"]:
        manifest["chainage_axis"] = "laengsschnitt"
    dateien[MANIFEST] = json.dumps(manifest, ensure_ascii=False, indent=1).encode("utf-8")
    return dateien, uebersicht


def zip_bytes(dateien: dict[str, bytes], ordner: str = "") -> bytes:
    """Das Paket als ZIP (ein Ordner, darin ground-package.json und die Dateien)."""
    puffer = io.BytesIO()
    with zipfile.ZipFile(puffer, "w", zipfile.ZIP_DEFLATED) as z:
        for pfad, inhalt in sorted(dateien.items()):
            z.writestr(f"{ordner}/{pfad}" if ordner else pfad, inhalt)
    return puffer.getvalue()

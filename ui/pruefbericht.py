"""Pruefbericht zum Baugrundmodell, lesbar und druckbar (HTML, A4): Grundlage, was wie geprueft wurde, was von Hand
geaendert ist, welche Annahmen gelten, wo das Modell unsicher ist, und eine leere Zeile fuer die Freigabe.

Er sagt nur, was im Projekt steht. Fehlt eine Angabe (wie geprueft wurde, der Urheber einer Hoehe), steht das da. Einen
Namen speichert die App nicht: unterschrieben wird auf dem Blatt."""
from __future__ import annotations

import math
from html import escape

from ui import projekt as pj
from ui import von_hand as vh

ART_TEXT = {"schicht": "einzeln geprüft", "bohrung": "je Bohrung geprüft", "alle": "gesammelt bestätigt",
            None: "geprüft, Art nicht festgehalten"}


def _m(v: float | None) -> str:
    return "–" if v is None else pj.de(v)


def _aenderungen(docs: list[dict], p: pj.Projekt, bid: str, b: dict, name: str) -> list[dict]:
    """Jede Korrektur mit dem Wert aus dem Gutachten und dem eingetragenen."""
    out = []
    o = p.bohrung.get(bid, {})
    if "gok" in o:
        out.append({"wo": name, "was": "GOK [m NHN]", "alt": _m(b.get("gok_nhn")), "neu": _m(pj.zahl(o["gok"])),
                    "quelle": o.get("gok_quelle") or "von Hand"})
    if any(s in o for s in ("x", "y", "epsg")):
        alt = f"{_m(b.get('x'))} / {_m(b.get('y'))}" if b.get("x") is not None else "–"
        out.append({"wo": name, "was": "Lage", "alt": alt, "neu": f"{_m(pj.zahl(o.get('x')))} / {_m(pj.zahl(o.get('y')))}",
                    "quelle": o.get("quelle") or "von Hand"})
    for k, ly in enumerate(b.get("layers") or []):
        lo = p.schicht.get(f"{bid}/{k}", {})
        seite = int((ly.get("provenance") or [{}])[0].get("page") or 0) + 1
        for feld, titel, alt in (("oben", "Oberkante [m]", ly["top_depth"]), ("unten", "Unterkante [m]", ly["bottom_depth"]),
                                 ("bodenart", "Bodenart", ly.get("soil_class") or pj.UNKLASSIFIZIERT)):
            if feld in lo:
                neu = pj.schicht_wert(p, bid, k, ly, feld)
                out.append({"wo": f"{name}, Schicht {k + 1}", "was": titel, "alt": alt if feld == "bodenart" else _m(alt),
                            "neu": neu if feld == "bodenart" else _m(neu), "quelle": f"von Hand, Gutachten S. {seite}"})
    return out


def _abstand(vorb: pj.Vorbereitung, namen: dict[str, str]) -> dict | None:
    """Die Bohrung, deren naechste Nachbarin am weitesten weg ist (nur bei einer Lage in der Ebene)."""
    orte = [(namen.get(i, i), x, y) for i, (x, y, _) in vorb.lage.items()]
    if len(orte) < 2:
        return None
    weit = max(((n, *min((math.hypot(x - u, y - v), m) for m, u, v in orte if m != n)) for n, x, y in orte),
               key=lambda e: e[1])
    return {"bohrung": weit[0], "nachbar": weit[2], "abstand_m": round(weit[1], 1)}


def daten(docs: list[dict], p: pj.Projekt, vorb: pj.Vorbereitung, bericht: dict, schluessel: str) -> dict:
    """Inhalt des Berichts ohne Darstellung (auch fuer die Tests)."""
    namen = pj.kennungen(docs, p)
    doppelt = pj.doppelte(docs)
    zaehler = {a: 0 for a in ART_TEXT}
    offen, ohne_art, geaendert, ergaenzt, dokumente = [], [], [], [], []
    drin = {b["code"] for b in bericht["bohrungen"]}           # gezaehlt wird, was wirklich im Modell steht
    abgleich = {z["dokument"]: z for z in vh.abgleich(docs, p)}
    for i, d in enumerate(docs):
        hand = sum(bool(b.get("von_hand")) for b in d["boreholes"])
        dokumente.append({"datei": d["document"]["file"], "seiten": d["document"].get("pages"),
                          "bohrungen": len(d["boreholes"]) - hand, "von_hand": hand, "abgleich": abgleich.get(i)})
    for bid, _, b in pj.bohrungen(docs):
        name = namen.get(bid, b["code"])
        if name not in drin or not pj.wert(p, bid, b, "modell", doppelt):
            continue
        geaendert += _aenderungen(docs, p, bid, b, name)
        if b.get("von_hand"):
            ergaenzt.append(f"{name} (ganze Bohrung, {len(b['layers'])} Schichten{vh.seite_text(b)})")
        for k, ly in enumerate(b.get("layers") or []):
            ort = f"{name} {_m(pj.zahl(pj.schicht_wert(p, bid, k, ly, 'oben')))}–{_m(pj.zahl(pj.schicht_wert(p, bid, k, ly, 'unten')))} m"
            if ly.get("von_hand") and not b.get("von_hand"):
                ergaenzt.append(f"{ort} (eine Schicht{vh.seite_text(ly)})")
            if pj.schicht_unklassifiziert(p, bid, k, ly):
                ohne_art.append(ort)
            if pj.schicht_geprueft(p, bid, b, k, ly):
                zaehler[pj.pruefart(p, bid, k)] += 1
            else:
                offen.append(ort)
    reihe = p.lage_modus == pj.LAGE_REIHE
    # je Bohrung an ihrem Ort: wie weit reicht das Modell unter ihre Endteufe?
    tiefer = {b["code"]: b["endteufe_nhn"] - min(e["uk_modell"] for e in b["einheiten"]) for b in bericht["bohrungen"] if b["einheiten"]}
    darunter = {c: round(t, 1) for c, t in sorted(tiefer.items(), key=lambda e: -e[1]) if t > 0.05}
    letzter = p.eincheckungen[-1] if p.eincheckungen else None
    return {
        "projekt": p.name, "zeit": pj.jetzt(), "modell": schluessel[:12], "epsg": bericht["epsg"],
        "modellierer": bericht["modellierer"], "entwurf": pj.entwurf_gruende(docs, p, schluessel),
        "eingecheckt": pj.stand_text(letzter) if letzter else None,
        "dokumente": dokumente, "im_modell": len(bericht["bohrungen"]),
        "nicht_im_modell": vorb.nicht_im_modell + bericht["ausgeschlossen"],
        "pruefung": zaehler, "offen": offen, "ohne_bodenart": ohne_art, "geaendert": geaendert, "ergaenzt": ergaenzt,
        "annahmen": [h for h in dict.fromkeys(vorb.hinweise + bericht["hinweise"]) if not h.startswith(vh.HINWEIS)],
        "unsicherheit": {"lage_aussage": bericht["pruefungen"]["lage_aussage"], "abstand": None if reihe else _abstand(vorb, namen),
                         "extrapoliert": darunter, "anteil": bericht["pruefungen"]["anteil_unter_endteufe"], "zensiert": bericht["pruefungen"]["zensurpunkte"]},
    }


def _liste(orte: list[str], hoechstens: int = 12) -> str:
    mehr = f" … und {len(orte) - hoechstens} weitere" if len(orte) > hoechstens else ""
    return escape("; ".join(orte[:hoechstens]) + mehr)


def html(d: dict) -> str:
    """Das Blatt: ohne Skript und ohne fremde Dateien, damit es sich ablegen und drucken laesst."""
    ges = sum(d["pruefung"].values()) + len(d["offen"])
    stand = f"Entwurf – nicht freigegeben: {'; '.join(d['entwurf'])}" if d["entwurf"] else "Eingecheckt, alle Schichten geprüft – Freigabe durch Unterschrift"
    pruef = f"<li>Gezählt sind die {ges} Schichten der {d['im_modell']} Bohrungen im Modell.</li>"
    pruef += "".join(f"<li><b>{n}</b> von {ges} Schichten {escape(ART_TEXT[a])}</li>" for a, n in d["pruefung"].items() if n)
    pruef += f"<li class='w'><b>{len(d['offen'])}</b> von {ges} Schichten nicht geprüft: {_liste(d['offen'])}</li>" if d["offen"] else ""
    if d["ohne_bodenart"]:
        pruef += f"<li class='w'><b>{len(d['ohne_bodenart'])}</b> Schichten ohne Bodenart: {_liste(d['ohne_bodenart'])}</li>"
    u, uns = d["unsicherheit"], []
    if u["lage_aussage"]:
        uns.append(f"<li class='w'>{escape(u['lage_aussage'])}.</li>")
    if u["abstand"]:
        a = u["abstand"]
        uns.append(f"<li>Weitester Abstand zur nächsten Bohrung: {_m(a['abstand_m'])} m ({escape(a['bohrung'])} – {escape(a['nachbar'])}). "
                   "Dazwischen ist das Modell interpoliert.</li>")
    if u["extrapoliert"]:
        uns.append(f"<li class='w'>Unter der Endteufe extrapoliert bei {len(u['extrapoliert'])} von {d['im_modell']} Bohrungen: "
                   f"{_liste([f'{c} ({pj.de(t, 1)} m)' for c, t in u['extrapoliert'].items()])}. "
                   f"Das sind {pj.de(100 * u['anteil'], 0)} % des Modellvolumens (Endteufe zwischen den Bohrungen interpoliert).</li>")
    uns.append(f"<li>{u['zensiert']} Schichtgrenzen liegen tiefer als die Bohrung reicht (nur als Mindesttiefe bekannt).</li>" if u["zensiert"] else "")
    if any(x["abgleich"] and x["abgleich"]["stimmt"] is None for x in d["dokumente"]):
        uns.append("<li class='w'>Bohrungen, die beim Lesen nicht erkannt wurden, stehen hier nicht. Die Zahl der Bohrungen im Gutachten ist nicht angegeben.</li>")
    aend = "".join(f"<tr><td>{escape(a['wo'])}</td><td>{escape(a['was'])}</td><td>{escape(str(a['alt']))}</td>"
                   f"<td><b>{escape(str(a['neu']))}</b></td><td>{escape(a['quelle'])}</td></tr>" for a in d["geaendert"])
    aend = f"<table><tr><th>Ort</th><th>Größe</th><th>Gutachten</th><th>Modell</th><th>Quelle</th></tr>{aend}</table>" if aend else "<p>Keine gelesenen Werte geändert.</p>"
    raus = "".join(f"<li>{escape(str(r['code']))}: {escape(str(r['grund']))}</li>" for r in d["nicht_im_modell"])
    # der Pruefstand zaehlt alle gewaehlten Bohrungen, dieser Bericht nur die im Modell: sonst widersprechen sich die Zahlen
    zusatz = " (zählt auch gewählte Bohrungen, die noch nicht im Modell stehen)" if d["eingecheckt"] and d["nicht_im_modell"] else ""
    dok = "".join(f"<li>{escape(x['datei'])}{f', {x['seiten']} Seiten' if x['seiten'] else ''}: {x['bohrungen']} Bohrungen gelesen{f", {x['von_hand']} von Hand ergänzt" if x['von_hand'] else ''}</li>"
                  + (f"<li{'' if x['abgleich']['stimmt'] else ' class=w'}>Abgleich: {escape(x['abgleich']['text'])}</li>" if x["abgleich"] else "") for x in d["dokumente"])
    ergaenzt = f"<p><b>Von Hand ergänzt ({len(d['ergaenzt'])}), nicht aus dem PDF gelesen:</b> {_liste(d['ergaenzt'], 40)}</p>" if d["ergaenzt"] else ""
    annahmen = "".join(f"<li>{escape(a)}</li>" for a in d["annahmen"]) or "<li>Keine gemeldet.</li>"
    return f"""<!doctype html><html lang="de"><head><meta charset="utf-8"><title>Prüfbericht {escape(d['projekt'] or '')}</title><style>
@page{{size:A4;margin:16mm}}body{{font:12.5px/1.42 system-ui,sans-serif;color:#1c2127;max-width:178mm;margin:16px auto;padding:0 8px}}
h1{{font-size:20px;margin:0 0 4px}}h2{{font-size:14px;margin:13px 0 4px;border-bottom:1px solid #8894a0;padding-bottom:2px;break-after:avoid}}
.stand{{display:inline-block;border:1.5px solid #1c2127;padding:3px 8px;font-weight:600;margin:4px 0 8px}}ul{{margin:4px 0;padding-left:18px}}
.w::marker{{content:"⚠ "}}table{{border-collapse:collapse;width:100%}}th,td{{border-bottom:1px solid #c8cfd6;padding:3px 6px;text-align:left;vertical-align:top}}
.zeile{{display:flex;gap:16px;margin-top:30px;break-inside:avoid}}.zeile div{{flex:1;border-top:1px solid #1c2127;padding-top:3px;font-size:12px}}</style></head><body>
<h1>Prüfbericht zum Baugrundmodell</h1><div>{escape(d['projekt'] or 'ohne Namen')} · erstellt {escape(d['zeit'])}</div>
<div class="stand">{escape(stand)}</div>
<h2>1 Grundlage</h2><ul>{dok}<li>{d['im_modell']} Bohrungen im Modell, {len(d['nicht_im_modell'])} nicht im Modell</li>{raus}
<li>Koordinatensystem: {f"EPSG:{d['epsg']}" if d['epsg'] else 'keines'}. Höhensystem: im Projekt nicht festgelegt.</li></ul>
<h2>2 Prüfung</h2><ul>{pruef}</ul><h2>3 Von Hand geändert ({len(d['geaendert'])}) und ergänzt ({len(d['ergaenzt'])})</h2>{ergaenzt}{aend}
<h2>4 Annahmen und Hinweise</h2><ul>{annahmen}</ul><h2>5 Unsicherheit</h2><ul>{''.join(uns)}</ul>
<h2>6 Stand</h2><ul><li>{escape(d['eingecheckt'] or 'nicht eingecheckt')}{zusatz}</li><li>Fingerabdruck der Eingaben {escape(d['modell'])}, Modellierer {escape(d['modellierer'])}</li></ul>
<h2>7 Freigabe</h2><p>Freigabe durch den Baugrundgutachter. Die App gibt nichts frei.</p>
<div class="zeile"><div>Name</div><div>Funktion</div><div>Datum</div><div>Unterschrift</div></div></body></html>"""

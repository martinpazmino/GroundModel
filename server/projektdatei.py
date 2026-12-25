"""Projektdatei: ein Projekt als eine Datei, zum Sichern und fuer einen anderen Rechner (docs/21 §1.3, D122).

Ein ZIP mit `ground-project.json` (Format, Version der App, jede Datei mit Groesse und sha256) und den Dateien des
Projekts, wie sie sind: gelesene Bohrungen, Korrekturen und Pruefung, Verlauf, Bohrungen der Laender, Gelaende, Gebaeude,
Bild des Plans. Die PDFs (Gutachten, Plan) nur auf Wunsch. Was sich rechnen laesst (Modell, Bilder der Seiten), fehlt.
Pfade dieses Rechners gehen nicht mit.

Geoeffnet wird nur, was es hier noch nicht gibt; vorher wird alles geprueft. Aus der Datei kommt nie ein Ort: wohin etwas
geschrieben wird, legt allein dieses Modul fest. Die Pruefsummen zeigen, dass eine Datei beschaedigt ist. Sie sind keine
Unterschrift: wer die Datei absichtlich aendert, kann auch die Liste aendern.
"""
from __future__ import annotations

import hashlib
import json
import re
import shutil
import zipfile
import zlib
from datetime import datetime, timezone
from pathlib import Path
from typing import BinaryIO

import numpy as np

from ui import pipeline as pl
from ui import projekt as pj
from ui import verlauf

from .arbeitsplatz import Arbeitsplatz, extraktion_aus_json, json_schreiben, signatur

LISTE = "ground-project.json"
FORMAT = "groundmodel-projekt/0.1"
DATEIEN = ("docs.json", "projekt.json", "fremd.json", "sgd.json", "gebaeude.json", "dgm.npy", "verlauf.jsonl")
ERLAUBT = re.compile("projekt/(" + "|".join(re.escape(d) for d in DATEIEN) + r")|plan/(bild\.png|plan\.pdf)|gutachten/[0-9a-f]{64}\.pdf")
SHA16 = re.compile(r"[0-9a-f]{16}")
PNG = b"\x89PNG\r\n\x1a\n"
BLOCK = 1024 * 1024


class ProjektdateiFehler(ValueError):
    """Die Datei laesst sich nicht sichern oder nicht oeffnen; der Text nennt jeden Grund."""

    def __init__(self, *befunde: str):
        super().__init__("; ".join(befunde))


# ---------------------------------------------------------------- Sichern
def _gutachten_pdf(docs: list[dict]) -> list[tuple[dict, Path]]:
    return [(d["document"], pfad) for d in docs if (pfad := pl.pdf_pfad(d["document"])) is not None]


def sichern(ap: Arbeitsplatz, sig: str, ziel: BinaryIO, mit_pdf: bool, version: str) -> tuple[dict, str]:
    """Schreibt die Projektdatei nach `ziel`; Rueckgabe: (Liste, Dateiname)."""
    with ap.sperre(sig):
        docs, p = ap.laden(sig)
        ordner, stand = ap.ordner(sig), pj.speichern(p)
        u = stand.get("unterlage") or {}
        bild, plan = (Path(u[k]) if u.get(k) else None for k in ("datei", "pdf"))
        for k in ("datei", "pdf"):                             # Orte auf diesem Rechner
            u.pop(k, None)
        quellen: list[tuple[str, bytes | Path]] = [("projekt/projekt.json", pl.json_bytes(stand))]
        quellen += [(f"projekt/{n}", ordner / n) for n in DATEIEN if n != "projekt.json" and (ordner / n).is_file()]
        if bild and bild.is_file():
            quellen.append(("plan/bild.png", bild))
        pdfs = {f"gutachten/{d['sha256']}.pdf": (d["file"], pfad) for d, pfad in _gutachten_pdf(docs)}
        if plan and plan.is_file():
            pdfs["plan/plan.pdf"] = (u.get("name") or "Plan", plan)
        if mit_pdf:
            quellen += [(name, pfad) for name, (_, pfad) in pdfs.items()]
        liste = {"projektdatei": FORMAT, "app": "ground-model", "version": version, "projekt": p.name, "signatur": sig,
                 "gesichert": datetime.now(timezone.utc).isoformat(timespec="seconds").replace("+00:00", "Z"),
                 "ohne_pdf": [] if mit_pdf else list(dict.fromkeys(n for n, _ in pdfs.values())), "dateien": []}
        with zipfile.ZipFile(ziel, "w", zipfile.ZIP_DEFLATED, allowZip64=True) as z:
            for name, inhalt in quellen:
                summe, n = hashlib.sha256(), 0
                with z.open(zipfile.ZipInfo(name), "w", force_zip64=True) as aus:
                    for block in [inhalt] if isinstance(inhalt, bytes) else _bloecke(inhalt):
                        aus.write(block)
                        summe.update(block)
                        n += len(block)
                liste["dateien"].append({"path": name, "bytes": n, "sha256": summe.hexdigest()})
            z.writestr(LISTE, pl.json_bytes(liste))
        return liste, f"{p.name or 'projekt'}_{datetime.now().date().isoformat()}.groundmodel.zip"


def _bloecke(pfad: Path):
    with open(pfad, "rb") as f:
        while block := f.read(BLOCK):
            yield block


# ---------------------------------------------------------------- Oeffnen
def _liste_lesen(z: zipfile.ZipFile) -> dict:
    infos = [i for i in z.infolist() if not i.is_dir()]
    namen = [i.filename for i in infos]
    if LISTE not in namen:
        raise ProjektdateiFehler("keine Projektdatei von GroundModel (ground-project.json fehlt)" + (
            "; das ist ein Paket für GroundTunnel" if any(n.endswith("ground-package.json") for n in namen) else ""))
    if z.getinfo(LISTE).file_size > 10 * BLOCK:
        raise ProjektdateiFehler("ground-project.json ist zu groß")
    try:
        liste = json.loads(z.read(LISTE).decode("utf-8"))
        eintraege = {str(e["path"]): (int(e["bytes"]), str(e["sha256"])) for e in liste["dateien"]}
        format_ = str(liste["projektdatei"])
        liste["ohne_pdf"] = [str(n) for n in liste.get("ohne_pdf") or []]
    except (ValueError, KeyError, TypeError, AttributeError) as e:
        raise ProjektdateiFehler(f"ground-project.json nicht lesbar: {e}") from e
    if format_.startswith("groundtunnel-"):
        raise ProjektdateiFehler("das ist eine Projektdatei von GroundTunnel: dort öffnen")
    if format_.rsplit(".", 1)[0] != FORMAT.rsplit(".", 1)[0]:
        raise ProjektdateiFehler(f"Format {format_} kennt diese Version nicht ({FORMAT}); gesichert mit GroundModel {liste.get('version', '?')}")
    befunde = [f"gehört nicht in ein Projekt: {n!r}" for n in namen if n != LISTE and not ERLAUBT.fullmatch(n)]
    if len(set(namen)) != len(namen):
        befunde.append("Dateien doppelt im ZIP")
    befunde += [f"fehlt: {n}" for n in sorted((set(eintraege) | {"projekt/docs.json", "projekt/projekt.json"}) - set(namen))]
    befunde += [f"nicht in der Liste: {n}" for n in sorted(set(namen) - set(eintraege) - {LISTE})]
    befunde += [f"Größe passt nicht: {i.filename}" for i in infos if i.filename in eintraege and i.file_size != eintraege[i.filename][0]]
    if befunde:
        raise ProjektdateiFehler(*befunde[:20])
    return liste | {"_eintraege": eintraege}


def _pruefsummen(z: zipfile.ZipFile, eintraege: dict[str, tuple[int, str]]) -> None:
    verschieden = []
    for name, (groesse, soll) in eintraege.items():
        summe, n = hashlib.sha256(), 0
        with z.open(name) as ein:
            while n <= groesse and (block := ein.read(BLOCK)):     # nie mehr, als das Verzeichnis nennt
                summe.update(block)
                n += len(block)
        if n != groesse or summe.hexdigest() != soll:
            verschieden.append(name)
    if verschieden:
        raise ProjektdateiFehler(*(f"verändert oder beschädigt (Prüfsumme): {n}" for n in verschieden[:20]))


def _json(z: zipfile.ZipFile, name: str, art: type) -> dict | list:
    try:
        obj = json.loads(z.read(name).decode("utf-8"))
    except (ValueError, RecursionError) as e:
        raise ProjektdateiFehler(f"{name} nicht lesbar: {type(e).__name__}") from e
    if not isinstance(obj, art):
        raise ProjektdateiFehler(f"{name}: anderer Aufbau als erwartet")
    return obj


def _nur_weblinks(obj, wo: str) -> None:
    """Adressen aus Abfragen bei den Diensten werden auf der Seite zu Links: nur http(s), nie javascript: oder data:."""
    if isinstance(obj, dict):
        for k, v in obj.items():
            if k in ("beleg", "profil", "url", "lizenz_url") and v and not (isinstance(v, str) and re.match(r"https?://", v)):
                raise ProjektdateiFehler(f"{wo}: {k} ist kein Weblink")
            _nur_weblinks(v, wo)
    elif isinstance(obj, list):
        for v in obj:
            _nur_weblinks(v, wo)


def _stand_pruefen(stand: dict, sig: str, namen: set[str]) -> dict:
    """Projektstand fuer diesen Rechner: Kennung und Orte neu, alles andere, wie es ist."""
    fremd = sorted(set(stand) - set(pj.Projekt.__dataclass_fields__) - {"format"})
    if fremd:                                                  # sonst ginge es beim naechsten Speichern still verloren
        raise ProjektdateiFehler(f"mit einer neueren Version gesichert: diese kennt {', '.join(fremd)} nicht")
    stand["signatur"] = sig                                    # steht im Namen des IFC
    u = stand.get("unterlage")
    if u:
        if not SHA16.fullmatch(str(u.get("sha"))) or isinstance(u.get("seite"), bool) or not isinstance(u.get("seite"), int) \
                or u["seite"] < 0 or u.get("art") not in ("plan", "schnitt"):
            raise ProjektdateiFehler("projekt.json: Unterlage nicht lesbar")
        if "plan/bild.png" not in namen:
            raise ProjektdateiFehler("fehlt: plan/bild.png")
        u["kalibrierung"] = pj.kalibrierung_pruefen(u.get("kalibrierung"), u["art"])
    for kopf, datei in (("dgm", "dgm.npy"), ("gebaeude", "gebaeude.json")):
        if stand.get(kopf) and f"projekt/{datei}" not in namen:
            raise ProjektdateiFehler(f"fehlt: projekt/{datei}")
        _nur_weblinks(stand.get(kopf), f"projekt.json ({kopf})")
    if stand.get("dgm"):
        stand["dgm"]["datei"] = "dgm.npy"
    return stand


def _schreiben(z: zipfile.ZipFile, name: str, ziel: Path) -> None:
    ziel.parent.mkdir(parents=True, exist_ok=True)
    tmp = ziel.with_name(ziel.name + ".tmp")
    with z.open(name) as ein, open(tmp, "wb") as aus:
        shutil.copyfileobj(ein, aus, BLOCK)
    tmp.replace(ziel)


def oeffnen(ap: Arbeitsplatz, quelle: BinaryIO, grenze_mb: float, version: str) -> dict:
    """Prueft die Projektdatei und legt das Projekt an; ein Projekt, das es hier schon gibt, bleibt unberuehrt."""
    try:
        with zipfile.ZipFile(quelle) as z:
            liste = _liste_lesen(z)
            umfang = sum(n for n, _ in liste["_eintraege"].values())
            if umfang > grenze_mb * BLOCK:
                raise ProjektdateiFehler(f"entpackt größer als {grenze_mb:g} MB")
            if umfang > shutil.disk_usage(ap.arbeit).free:
                raise ProjektdateiFehler(f"zu wenig Platz: das Projekt braucht {umfang // BLOCK + 1} MB")
            _pruefsummen(z, liste["_eintraege"])
            return _anlegen(ap, z, liste, version)
    except (zipfile.BadZipFile, zlib.error, NotImplementedError, RuntimeError, EOFError, OSError) as e:
        raise ProjektdateiFehler(f"ZIP nicht lesbar: {e}") from e


def _anlegen(ap: Arbeitsplatz, z: zipfile.ZipFile, liste: dict, version: str) -> dict:
    namen = set(liste["_eintraege"])
    docs = extraktion_aus_json(z.read("projekt/docs.json"))
    sig = signatur(docs)                                       # aus dem Inhalt, nie aus der Liste
    stand = _stand_pruefen(_json(z, "projekt/projekt.json", dict), sig, namen)
    for name in ("sgd.json", "gebaeude.json"):
        if f"projekt/{name}" in namen:
            _nur_weblinks(_json(z, f"projekt/{name}", dict), name)
    if "projekt/fremd.json" in namen:
        extraktion_aus_json(z.read("projekt/fremd.json"))
    if "plan/bild.png" in namen:
        with z.open("plan/bild.png") as f:
            if f.read(len(PNG)) != PNG:
                raise ProjektdateiFehler("plan/bild.png ist kein Bild")
    if "plan/plan.pdf" in namen and liste["_eintraege"]["plan/plan.pdf"][1][:16] != (stand.get("unterlage") or {}).get("sha"):
        raise ProjektdateiFehler("plan/plan.pdf gehört nicht zu dieser Unterlage")
    gutachten = {d["document"].get("sha256"): d["document"]["file"] for d in docs}
    for name in (n for n in namen if n.startswith("gutachten/")):
        if liste["_eintraege"][name][1] != name[10:74] or name[10:74] not in gutachten:
            raise ProjektdateiFehler(f"{name} gehört nicht zu diesem Projekt")

    with ap.sperre(sig):
        if vorhanden := ap.vorhanden(sig):
            raise ProjektdateiFehler(
                f"Das Projekt „{vorhanden['name']}“ gibt es hier schon (zuletzt geändert {vorhanden['geaendert'] or 'unbekannt'}); "
                f"die Datei ist von {_tag(liste.get('gesichert'))}. Es wird nicht überschrieben: soll der Stand der Datei gelten, das "
                "Projekt hier zuerst sichern und löschen")
        try:
            _ablegen(ap, z, sig, docs, stand, namen, gutachten)
            ap.laden(sig)
            if any(ap.ordner(sig).glob("projekt.json.defekt*")):
                raise ProjektdateiFehler("projekt.json nicht lesbar")
            zustand = ap.zustand(sig)                          # lesen, wie es die Seite tut, bevor es gilt
            ap.ereignis(sig, f"Projektdatei geöffnet (gesichert {_tag(liste.get('gesichert'))}, GroundModel {liste.get('version', '?')})")
        except Exception as e:                                 # noqa: BLE001 - Inhalt von aussen: nichts bleibt zurueck
            ap.loeschen(sig, {str(s)[:16] for s in gutachten if s} | ({stand["unterlage"]["sha"]} if stand.get("unterlage") else set()))
            if isinstance(e, ProjektdateiFehler):
                raise
            raise ProjektdateiFehler(f"Inhalt nicht lesbar: {type(e).__name__}: {e}") from e
    hinweise = []
    if liste.get("version") != version:
        hinweise.append(f"gesichert mit GroundModel {liste.get('version', '?')}, hier läuft {version}")
    ohne = [d["datei"] for d in zustand["dokumente"] if not d["pdf"] and d["datei"] in liste["ohne_pdf"]]
    if ohne:
        hinweise.append(f"ohne das PDF ({', '.join(ohne)}): die Seite neben der Bohrung fehlt, bis dasselbe PDF hier ausgewertet ist")
    return {"projekt": sig, "name": zustand["name"], "gesichert": str(liste.get("gesichert") or ""),
            "schritt": zustand["schritt"], "hinweise": hinweise}


def _ablegen(ap: Arbeitsplatz, z: zipfile.ZipFile, sig: str, docs: list[dict], stand: dict, namen: set[str], gutachten: dict) -> None:
    """projekt.json zuletzt: erst mit ihr erscheint das Projekt in der Liste. Was es hier schon gibt (dasselbe PDF, dasselbe
    Bild eines anderen Projekts), bleibt, wie es ist."""
    ordner, u = ap.ordner(sig), stand.get("unterlage")
    json_schreiben(ordner / "docs.json", docs)
    for d in ("fremd.json", "sgd.json", "gebaeude.json", "dgm.npy", "verlauf.jsonl"):
        if f"projekt/{d}" in namen:
            _schreiben(z, f"projekt/{d}", ordner / d)
    if stand.get("dgm"):
        kopf, raster = stand["dgm"], np.load(ordner / "dgm.npy", mmap_mode="r", allow_pickle=False)
        if raster.shape != (kopf.get("zeilen"), kopf.get("spalten")) or raster.dtype.kind != "f":
            raise ProjektdateiFehler("projekt/dgm.npy passt nicht zu seinen Angaben")
        del raster                                             # Windows: eine offene Datei laesst sich nicht loeschen
    if "projekt/verlauf.jsonl" in namen:
        verlauf.lesen((ordner / "verlauf.jsonl").read_text(encoding="utf-8"))
    for sha, datei in gutachten.items():
        ziel = ap.arbeit / "pdf" / str(sha)[:16]
        if f"gutachten/{sha}.pdf" in namen and not any(ziel.glob("*.pdf")):
            _schreiben(z, f"gutachten/{sha}.pdf", ziel / pl.pdf_name(datei))
    if u:
        bild, plan = ap.web / "unterlagen" / f"{u['sha']}_{u['seite']}.png", ap.arbeit / "unterlagen" / f"{u['sha']}.pdf"
        if not bild.exists():
            _schreiben(z, "plan/bild.png", bild)
        if "plan/plan.pdf" in namen and not plan.exists():
            _schreiben(z, "plan/plan.pdf", plan)
        u["datei"], u["pdf"] = str(bild), str(plan) if plan.exists() else None
    json_schreiben(ordner / "projekt.json", stand)


def _tag(zeit) -> str:
    return ".".join(reversed(zeit[:10].split("-"))) if isinstance(zeit, str) and re.match(r"\d{4}-\d\d-\d\d", zeit) else "unbekannt"

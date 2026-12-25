"""Arbeitsplatz der Baugrundmodell-App: Projekte auf der Platte, Extraktion als Hintergrundauftrag, Modell-Cache,
Unterlagen und Seitenbilder. Ohne Web-Rahmen testbar; server/api.py macht daraus die HTTP-Schnittstelle.

Ablage unter ARBEIT (ui/pipeline.py, mit GEO_AGENT_ARBEIT festlegbar):
  projekte/<signatur>/docs.json      Extraktion (kanonisches JSON je Dokument, unveraendert)
  projekte/<signatur>/projekt.json   Projektstand (Korrekturen, Lage, Pruefung) - ui/projekt.py
  web/modelle/<schluessel>.ifc       Modell fuer den Viewer (Name = Schluessel der Eingaben)
  web/unterlagen/<sha>_<seite>.png   Lageplan/Laengsschnitt als Bild
  web/seiten/<sha>_<seite>.png       Seiten des Gutachtens (Quelle einer Schicht zeigen)
  projekte/<signatur>/dgm.npy        Gelaendemodell aus den Dateien des Nutzers (Kopf in projekt.json, docs/23)
  projekte/<signatur>/sgd.json       letzte Abfrage der Bohrungen der Laender (Treffer, Gegenprobe, Quellen)
  projekte/<signatur>/fremd.json     uebernommene Bohrungen der Laender: weiteres Dokument hinter docs.json (die
                                     Signatur bleibt die der Gutachten; die Kennungen "Dokument:Bohrung" bleiben fest)
  projekte/<signatur>/gebaeude.json  LoD2-Gebaeude der Laender um das Projekt (Kopf in projekt.json, docs/23 P4)
  projekte/<signatur>/verlauf.jsonl  was sich geaendert hat, je Eintrag eine Zeile, nur angehaengt (ui/verlauf.py, D123)
  ocr/<sha>/                         erkannter Text je Seitenbild eines PDFs (geht mit dem Gutachten, D121)
"""
from __future__ import annotations

import copy
import hashlib
import json
import re
import secrets
import shutil
import sys
import threading
import time
import traceback
import uuid
from collections import Counter, OrderedDict
from dataclasses import dataclass, field
from pathlib import Path

import numpy as np

from ui import pipeline as pl
from ui import plausibilitaet as pb
from ui import projekt as pj
from ui import pruefbericht
from ui import sondierung as sd
from ui import verlauf
from ui import von_hand as vh

_GEODATEN = str(Path(__file__).resolve().parents[1] / "services" / "geodaten")
if _GEODATEN not in sys.path:
    sys.path.insert(0, _GEODATEN)
from geodaten import agsi, ags4, bohrdaten, boreholeml, dgm_dienst, gelaende, geoldg, quasigeoid, tiles3d, utm  # noqa: E402
from geodaten import groundpackage  # noqa: E402
from geodaten import gebaeude as lod2  # noqa: E402

_ANALYSE = str(Path(__file__).resolve().parents[1] / "services" / "analyse")
if _ANALYSE not in sys.path:
    sys.path.insert(0, _ANALYSE)
import baugrundanalyse as ga  # noqa: E402

_WISSEN = str(Path(__file__).resolve().parents[1] / "services" / "wissen")
if _WISSEN not in sys.path:
    sys.path.insert(0, _WISSEN)
import wissen  # noqa: E402

def bereitschaft_lesbar(plan: dict) -> dict:
    """Plan des Wissenskatalogs fuer App und Bericht: Namen statt ids, je fehlender Groesse was sie liefert."""
    g, k = wissen.groessen(), wissen.katalog()
    name = lambda x: {"id": x, "name": g.get(x, {}).get("name", x)}            # noqa: E731
    eintraege = []
    for eid, st in sorted(plan["eintraege"].items(), key=lambda kv: (["moeglich", "hinweisend", "blockiert"]
                                                                      .index(kv[1]["status"]), kv[0])):
        e = k[eid]
        eintraege.append({"id": eid, "titel": e.get("title", eid), "art": e["kind"], "autoritaet": e["authority"],
                          "quelle": e["source"]["citation"], "quelle_gelesen": bool(e["source"].get("verified")),
                          "status": st["status"], "abdeckung": st.get("abdeckung"),
                          "fehlt": [name(x) for x in st.get("fehlt", [])],
                          "angenommen": [name(x) for x in st.get("angenommen", [])],
                          "ohne": [name(x) for x in st.get("ohne", [])],
                          "vorbehalte": list(e.get("preconditions") or [])})
    fehlend = [{**name(x), **v} for x, v in sorted(plan["fehlende_grundgroessen"].items(),
                                                    key=lambda kv: (-len(kv[1]["benoetigt_fuer"]), kv[0]))]
    zaehl = {s: sum(e["status"] == s for e in eintraege) for s in ("moeglich", "hinweisend", "blockiert")}
    return {"verfuegbar": [name(x) for x in plan["verfuegbar"]], "eintraege": eintraege, "fehlend": fehlend,
            "ungenutzt": [name(x) for x in plan["ungenutzt"]], "zusammenfassung": zaehl}


BEISPIELE = {
    "beispielvortrieb": ("Beispielvortrieb – Ground Family, synthetisch: 17 Bohrungen entlang eines Vortriebs, weiter "
                         "in GroundTunnel und GroundML", "beispielvortrieb.json"),
    "berlin": ("Berlin V-67b-VE – echte Daten, georeferenziert (7 Bohrungen)", "berlin_v67b.json"),
    "talheim": ("Talheim – echte Daten ohne Koordinaten (Reihe)", "talheim.json"),
    "demo": ("Demo – synthetisch, 12 Bohrungen mit Linse", "demo_synthetisch.json"),
    "trasse": ("Trasse – synthetisch, 6 km, 51 Bohrungen", "trasse_synthetisch.json"),
    "pdf": ("Synthetisches Bohrprofil-PDF (ganzer Ablauf mit Extraktion)", "synthetisch_bohrprofil.pdf"),
}
# Hauptbeispiel der Ground Family (docs/21 §5.5): dasselbe Projekt in GroundModel, GroundTunnel und GroundML;
# ?beispiel=<name> oeffnet es in jeder der drei Apps, der Familienschalter traegt es weiter
HAUPTBEISPIEL = "beispielvortrieb"
# Standort ohne Gutachten (docs/21 §4.7): je ein Ort, an dem die Dienste der Laender zeigen, was sie liefern (gegen
# die echten Dienste geprueft, 250 m Umkreis): NRW mit Schichtdaten, Baden-Wuerttemberg oft ohne Petrographie, Berlin
# nur Kopfdaten (Gelaende und Gebaeude ja, ein Schichtenmodell nein)
STANDORT_BEISPIELE = {
    "standort_dortmund": ("Standort Dortmund (NRW) – Vorerkundung aus 24 Bohrungen mit Schichtdaten",
                          393507.0, 5708058.0, 25832, "Beispiel Dortmund"),
    "standort_karlsruhe": ("Standort Karlsruhe (Baden-Württemberg) – Schichtdaten oft ohne Petrographie",
                           456391.0, 5428394.0, 25832, "Beispiel Karlsruhe"),
    "standort_berlin": ("Standort Berlin-Friedrichshain – nur Kopfdaten: Gelände und Gebäude, kein Schichtenmodell",
                        394800.0, 5818400.0, 25833, "Beispiel Berlin"),
}
MODELLE_IM_SPEICHER = 6
IFC_STAND = 3               # steigt, wenn dasselbe Modell ein anderes IFC ergibt: der Viewer nimmt sonst das abgelegte
SHA16 = re.compile(r'"(?:sha256|sha)": "([0-9a-f]{16})')     # Dateien der Ablage heissen nach den ersten 16 Zeichen
OCR_ALT = re.compile(r"[0-9a-f]{32}_\d+\.json")            # erkannter Text je Seitenbild, bis D121 ohne Ordner je PDF
DGM_IM_SPEICHER = 2


def extraktion_aus_json(daten: bytes) -> list[dict]:
    """Kanonisches JSON der Extraktion (ein Dokument oder eine Liste) - geprueft, nicht veraendert."""
    try:
        obj = json.loads(daten.decode("utf-8"))
    except (UnicodeDecodeError, ValueError) as err:
        raise ValueError("weder PDF noch JSON der Extraktion") from err
    docs = obj if isinstance(obj, list) else [obj]
    if not docs or not all(isinstance(d, dict) and isinstance(d.get("boreholes"), list)
                           and isinstance(d.get("document"), dict) and isinstance(d["document"].get("file"), str)
                           for d in docs):
        raise ValueError("JSON ist keine Extraktion (document, boreholes)")
    for d in docs:
        if d["document"].get("sha256") not in (None, "") and not pl.ist_pruefsumme(d["document"]["sha256"]):
            raise ValueError(f"JSON: document.sha256 von {d['document']['file']} ist keine Prüfsumme (64 Zeichen 0–9, a–f); "
                             "ohne das PDF leer lassen")
        for nr, b in enumerate(d["boreholes"], start=1):
            _bohrung_pruefen(nr, b)
    return docs


def _bohrung_pruefen(nr: int, b) -> None:
    """Was jede Bohrung haben muss, damit die App mit ihr rechnen kann; sonst ValueError mit der Stelle."""
    if not isinstance(b, dict) or not isinstance(b.get("code"), str) or not b["code"].strip():
        raise ValueError(f"JSON: Bohrung {nr} ohne Bezeichnung (code)")
    schichten = b.get("layers")
    if schichten is not None and not isinstance(schichten, list):
        raise ValueError(f"JSON: {b['code']}: layers ist keine Liste")
    for k, ly in enumerate(schichten or [], start=1):
        for feld in ("top_depth", "bottom_depth"):
            w = ly.get(feld) if isinstance(ly, dict) else None
            if isinstance(w, bool) or not isinstance(w, (int, float)) or not np.isfinite(w):
                raise ValueError(f"JSON: {b['code']}, Schicht {k}: {feld} ist keine Zahl")


def _ist_xml(daten: bytes) -> bool:
    return daten.lstrip(b"\xef\xbb\xbf \t\r\n")[:1] == b"<"


def signatur(docs: list[dict]) -> str:
    return hashlib.sha256(json.dumps(docs, sort_keys=True).encode()).hexdigest()[:12]


def _mit_bericht(xml: bytes, bericht: dict) -> bytes:
    """Bericht des BoreholeML-Exports als Kommentar hinter die XML-Deklaration (wer die Datei oeffnet, sieht ihn)."""
    zeilen = [f"GroundTwin: {len(bericht['exportiert'])} Bohrungen exportiert ({', '.join(bericht['exportiert'])})."]
    if bericht.get("sondierungen"):
        zeilen.append(f"{len(bericht['sondierungen'])} Sondierungen exportiert ({', '.join(bericht['sondierungen'])}).")
    if bericht["ausgelassen"]:
        zeilen.append("Ausgelassen: " + "; ".join(f"{a['code']} ({a['grund']})" for a in bericht["ausgelassen"]) + ".")
    zeilen += bericht["hinweise"]
    kommentar = "\n".join("  " + z.replace("--", "- -") for z in zeilen)
    kopf, _, rest = xml.partition(b"?>")
    return kopf + b"?>\n<!--\n" + kommentar.encode("utf-8") + b"\n-->" + rest


def json_schreiben(pfad: Path, obj) -> None:
    pfad.parent.mkdir(parents=True, exist_ok=True)
    tmp = pfad.with_suffix(".tmp")
    tmp.write_text(json.dumps(obj, ensure_ascii=False), encoding="utf-8")
    tmp.replace(pfad)                                     # nie halb geschriebene Dateien


@dataclass
class Auftrag:
    """Extraktion eines oder mehrerer PDFs im Hintergrund (Fortschritt je Seite)."""
    id: str
    dateien: list[str]
    stand: dict = field(default_factory=lambda: {"datei": "", "nr": 0, "dateien": 0, "seite": 0, "seiten": 0, "klasse": ""})
    fertig: bool = False
    fehler: list[str] = field(default_factory=list)
    projekt: str | None = None

    def als_dict(self) -> dict:
        return {"id": self.id, "dateien": self.dateien, "stand": self.stand, "fertig": self.fertig,
                "fehler": self.fehler, "projekt": self.projekt}


@dataclass
class Modellstand:
    schluessel: str
    modell: object | None
    bericht: dict | None
    vorb: pj.Vorbereitung
    fehler: str = ""


class Arbeitsplatz:
    def __init__(self, arbeit: Path | None = None):
        self.arbeit = Path(arbeit) if arbeit else pl.ARBEIT
        pl.ARBEIT = self.arbeit                           # Extraktion und Ablage im selben Ordner
        self.web = self.arbeit / "web"
        for unter in ("modelle", "unterlagen", "seiten"):
            (self.web / unter).mkdir(parents=True, exist_ok=True)
        self._projekte: dict[str, tuple[list[dict], pj.Projekt]] = {}
        self._abbilder: dict[str, dict] = {}              # wirksame Werte beim letzten Speichern, fuer den Verlauf
        self._sperren: dict[str, threading.RLock] = {}
        self._sperre = threading.Lock()
        self._extraktion = threading.Lock()               # der Extraktor ist nicht fuer parallele Laeufe gebaut
        self._auftraege: dict[str, Auftrag] = {}
        # Modelle aller Projekte: nur ueber _modell_holen/_modell_merken, die Sperre je Projekt schuetzt sie nicht (D117)
        self._modelle: OrderedDict[str, tuple[object, dict]] = OrderedDict()
        self._modelle_sperre = threading.Lock()
        self._loeschen_offen: set[str] = set()            # sha16 geloeschter Projekte, noch nicht aufgeraeumt
        self._analysen: OrderedDict[str, dict] = OrderedDict()   # Ground Analysis je Modell (docs/27 G2)
        self._dgm: OrderedDict[tuple, gelaende.Raster] = OrderedDict()
        self._dgm_sperre = threading.Lock()              # Cache wird von mehreren Projekten (Threads) benutzt
        # Uebergaben an GroundTunnel: Token -> (Ablauf, Dateien des Pakets); nur im Speicher, wenige, kurz gueltig
        self._uebergaben: OrderedDict[str, tuple[float, dict[str, bytes]]] = OrderedDict()

    # ------------------------------------------------------------ Projekte
    def ordner(self, sig: str) -> Path:
        if not sig.isalnum():
            raise KeyError(sig)
        return self.arbeit / "projekte" / sig

    def sperre(self, sig: str) -> threading.RLock:
        with self._sperre:
            return self._sperren.setdefault(sig, threading.RLock())

    def anlegen(self, docs: list[dict]) -> str:
        """Projekt zu diesen Dokumenten oeffnen; gibt es schon einen gespeicherten Stand, gilt er weiter."""
        sig = signatur(docs)
        ordner = self.ordner(sig)
        if not (ordner / "docs.json").exists():
            json_schreiben(ordner / "docs.json", docs)
        if sig not in self._projekte:
            p = None
            alt = self.arbeit / "projekte" / f"{sig}.json"           # Stand aus der Streamlit-App v2 (gleiche Signatur)
            for datei in (ordner / "projekt.json", alt):
                if p is None and datei.exists():
                    p = self._stand_lesen(datei)
            if p is not None and not p.name:
                p.name = pj.neues_projekt(docs, sig).name
            docs = copy.deepcopy(self._mit_fremd(sig, docs))
            neu, p = p is None, p or pj.neues_projekt(docs, sig)
            self._projekte[sig] = (vh.einsetzen(docs, p), p)
            self._abbilder.setdefault(sig, verlauf.abbild(docs, p))
            if neu:
                self.ereignis(sig, "Projekt angelegt")
            self.sichern(sig)
        return sig

    def vorhanden(self, sig: str) -> dict | None:
        """Name und letzte Aenderung, wenn es das Projekt hier schon gibt (auch als Stand der App v2)."""
        ordner = self.ordner(sig)
        if not any(f.exists() for f in (ordner / "docs.json", ordner / "projekt.json", ordner.with_name(f"{sig}.json"))):
            return None
        return next(({"name": x["name"], "geaendert": x["geaendert"]} for x in self.liste() if x["signatur"] == sig),
                    {"name": sig, "geaendert": ""})

    def laden(self, sig: str) -> tuple[list[dict], pj.Projekt]:
        if sig not in self._projekte:
            ordner = self.ordner(sig)
            if not (ordner / "docs.json").exists():
                raise KeyError(sig)
            docs = self._mit_fremd(sig, json.loads((ordner / "docs.json").read_text(encoding="utf-8")))
            p = self._stand_lesen(ordner / "projekt.json") if (ordner / "projekt.json").exists() else None
            p = p or pj.neues_projekt(docs, sig)
            self._projekte[sig] = (vh.einsetzen(docs, p), p)
            self._abbilder.setdefault(sig, verlauf.abbild(docs, p))
        return self._projekte[sig]

    @staticmethod
    def _stand_lesen(datei: Path) -> pj.Projekt | None:
        """Gespeicherter Projektstand. Ist er nicht lesbar, wird neu begonnen, aber nie ueber ihn geschrieben: er liegt
        dann als <name>.defekt daneben, und das Projekt sagt es (D117)."""
        try:
            return pj.laden(json.loads(datei.read_text(encoding="utf-8")))
        except (ValueError, TypeError, KeyError, AttributeError):
            ziel, n = datei.with_name(datei.name + ".defekt"), 1
            while ziel.exists():                          # ein frueherer defekter Stand bleibt auch
                n += 1
                ziel = datei.with_name(f"{datei.name}.defekt{n}")
            datei.replace(ziel)
            return None

    def _lesefehler(self, sig: str, docs: list[dict]) -> list[str]:
        """Was beim Lesen nicht gelang und ohne Meldung wie "nicht vorhanden" aussaehe."""
        out = [f"{d['document']['file']}: {f['stufe']} nicht gelesen ({f['fehler']}) – fehlende Angaben heißen hier nicht, "
               "dass das Gutachten keine hat" for d in docs for f in d.get("stufen_fehler") or []]
        if any(self.ordner(sig).glob("projekt.json.defekt*")):
            out.append("Der gespeicherte Stand dieses Projekts war nicht lesbar; die Korrekturen beginnen neu. "
                       "Die alte Datei liegt im Projektordner als projekt.json.defekt")
        return out

    def _mit_fremd(self, sig: str, docs: list[dict]) -> list[dict]:
        """Gutachten + uebernommene Bohrungen der Laender (immer als letztes Dokument)."""
        datei = self.ordner(sig) / "fremd.json"
        return docs + [json.loads(datei.read_text(encoding="utf-8"))] if datei.exists() else docs

    def sichern(self, sig: str) -> None:
        """Stand ablegen und in den Verlauf schreiben, was sich seit dem letzten Mal geaendert hat (D123)."""
        docs, p = self._projekte[sig]
        json_schreiben(self.ordner(sig) / "projekt.json", pj.speichern(p))
        alt, neu = self._abbilder.get(sig), verlauf.abbild(docs, p)
        self._abbilder[sig] = neu
        if alt is not None and (eintraege := verlauf.vergleichen(alt, neu)):
            self._in_verlauf(sig, eintraege)

    def ereignis(self, sig: str, text: str) -> None:
        self._in_verlauf(sig, [{"text": text}])

    def _in_verlauf(self, sig: str, eintraege: list[dict]) -> None:
        datei = self.ordner(sig) / "verlauf.jsonl"
        if not datei.exists() and eintraege[0].get("text") != "Projekt angelegt":     # Projekt aus einer frueheren Version
            eintraege = [{"text": "Hier beginnt der Verlauf; Änderungen davor stehen nicht darin"}, *eintraege]
        datei.parent.mkdir(parents=True, exist_ok=True)
        verlauf.anhaengen(datei, eintraege)

    def verlauf(self, sig: str) -> dict:
        """Aenderungen des Projekts, die neueste zuerst."""
        with self.sperre(sig):
            self.laden(sig)
            datei = self.ordner(sig) / "verlauf.jsonl"
            eintraege, unlesbar = verlauf.lesen(datei.read_text(encoding="utf-8", errors="replace")) if datei.exists() else ([], 0)
            return {"eintraege": eintraege[::-1], "unlesbar": unlesbar}

    def zuruecksetzen(self, sig: str) -> None:
        """Alle Korrekturen, Lagen, Pruefhaken und Eincheckungen verwerfen."""
        with self.sperre(sig):
            self.laden(sig)
            for datei in ("fremd.json", "sgd.json", "dgm.npy", "gebaeude.json"):   # Uebernommenes und Abfragen gehoeren dazu
                (self.ordner(sig) / datei).unlink(missing_ok=True)
            docs = json.loads((self.ordner(sig) / "docs.json").read_text(encoding="utf-8"))
            name = self._projekte[sig][1].name
            p = pj.neues_projekt(docs, sig)
            p.name = name or p.name                          # der Name ist keine Korrektur
            if pj.standort_von(docs):                         # Standort: weiter mit den Diensten im Schritt Lage
                p.schritt = "lage"
            self._projekte[sig] = (docs, p)
            self.ereignis(sig, "Alle Korrekturen verworfen; was dadurch anders ist:")
            self.sichern(sig)

    def loeschen(self, sig: str, dateien: set[str] = frozenset()) -> None:
        """dateien: weitere Dateien der Ablage (erste 16 Zeichen der Pruefsumme), die mitgehen, wenn sie niemand nennt."""
        with self.sperre(sig):
            text = "".join(f.read_text(encoding="utf-8", errors="replace")
                           for f in (self.ordner(sig) / "docs.json", self.ordner(sig) / "projekt.json") if f.exists())
            self._projekte.pop(sig, None)
            self._abbilder.pop(sig, None)
            shutil.rmtree(self.ordner(sig), ignore_errors=True)
            (self.arbeit / "projekte" / f"{sig}.json").unlink(missing_ok=True)   # alter Stand: kaeme sonst wieder
            for f in (self.web / "modelle").glob(f"{sig}_*.ifc"):
                f.unlink(missing_ok=True)
        self._loeschen_offen |= set(SHA16.findall(text)) | dateien
        self._ablage_aufraeumen()

    def _ablage_aufraeumen(self) -> None:
        """Dateien geloeschter Projekte entfernen (Gutachten, Extraktion, erkannter Text, Seitenbilder, Unterlagen), wenn
        kein anderes Projekt sie nennt. Laeuft gerade eine Extraktion, holt sie das am Ende nach: sie koennte dasselbe PDF
        lesen. Erkannter Text frueherer Staende liegt ohne Zuordnung direkt in ocr/: er kann von diesem Gutachten sein und
        wird nicht mehr gelesen, also geht er mit (D121)."""
        if not self._loeschen_offen or any(not a.fertig for a in self._auftraege.values()):
            return
        rest = "".join(f.read_text(encoding="utf-8", errors="replace")
                       for f in (self.arbeit / "projekte").rglob("*.json*") if f.is_file())
        for sha in list(self._loeschen_offen):
            if sha not in rest:
                for unter in ("pdf", "ocr"):
                    shutil.rmtree(self.arbeit / unter / sha, ignore_errors=True)
                for ordner, muster in ((self.arbeit / "json", f"{sha}*.json"), (self.arbeit / "unterlagen", f"{sha}.pdf"),
                                       (self.web / "seiten", f"{sha}_*.png"), (self.web / "unterlagen", f"{sha}_*.png")):
                    for f in ordner.glob(muster):
                        f.unlink(missing_ok=True)
            self._loeschen_offen.discard(sha)
        for f in (self.arbeit / "ocr").glob("*.json"):
            if OCR_ALT.fullmatch(f.name):
                f.unlink(missing_ok=True)

    # ------------------------------------------------------------ Standort (ohne Gutachten, docs/23 §2.3, P5)
    @staticmethod
    def _in_deutschland(x: float, y: float, epsg: int) -> None:
        """ETRS89/UTM 32 oder 33 und im Rechteck um Deutschland (5,5-15,5 Grad Ost, 47,2-55,1 Grad Nord); die Bereiche
        der UTM-Werte allein gelten in jeder Zone (ein Punkt in Paris hatte in Zone 31 passende Zahlen)."""
        xn, yn, normal = bohrdaten.utm_normal(float(x), float(y), int(epsg))     # ValueError ausser ETRS89/UTM
        laenge, breite = (float(v) for v in utm.zu_geo(xn, yn, utm.zone(normal)))
        if utm.zone(normal) not in (32, 33) or not (5.5 <= laenge <= 15.5 and 47.2 <= breite <= 55.1):
            raise ValueError(f"Rechtswert {x:.0f} / Hochwert {y:.0f} liegen nicht in Deutschland (EPSG:{epsg})")

    def standort_punkt(self, laenge: float, breite: float, epsg: int | None = None) -> dict:
        """Klick in die Karte (Laenge/Breite, WGS84 ~ ETRS89 auf rund 1 m) -> ETRS89/UTM fuer den Standort: Zone nach der
        Laenge (32 westlich von 12 Grad, sonst 33) oder wie gewaehlt; dazu, was die Dienste der Laender dort liefern."""
        zone = utm.zone(epsg) if epsg else utm.zone_fuer(laenge)
        x, y = (float(v) for v in utm.von_geo(laenge, breite, zone))
        ziel = int(epsg) if epsg else 25800 + zone
        x += utm.versatz(25800 + zone, ziel) or 0.0                              # 4647/5650: mit Zonenkennung
        self._in_deutschland(x, y, ziel)
        return {"x": round(x, 1), "y": round(y, 1), "epsg": ziel, "laenge": round(float(laenge), 6),
                "breite": round(float(breite), 6), "dienste": bohrdaten.am_ort(x, y, ziel)}

    def standort_anlegen(self, x: float, y: float, epsg: int, name: str = "") -> tuple[str, bool]:
        """Projekt an einem Punkt (ETRS89/UTM): Bohrungen, DGM und Gebaeude kommen von den Diensten der Laender.
        Gibt es den Standort schon, wird er nur geoeffnet (Name und Schritt bleiben). Rueckgabe (Signatur, vorhanden)."""
        self._in_deutschland(x, y, epsg)
        punkt = {"x": round(float(x), 2), "y": round(float(y), 2), "epsg": int(epsg)}
        kennung = hashlib.sha256(json.dumps(punkt, sort_keys=True).encode()).hexdigest()
        docs = [{"document": {"file": f"Standort {punkt['x']:.0f} / {punkt['y']:.0f} (EPSG:{epsg})", "sha256": kennung,
                              "parser_version": "standort", "pages": None, "standort": punkt},
                 "boreholes": [], "soundings": {}}]
        vorhanden = (self.ordner(signatur(docs)) / "projekt.json").exists()
        sig = self.anlegen(docs)
        if vorhanden:
            return sig, True
        with self.sperre(sig):
            _, p = self.laden(sig)
            if name.strip():
                p.name = name.strip()[:120]
            p.lage_modus = pj.LAGE_KOORDINATEN
            p.schritt = "lage"
            self.sichern(sig)
        return sig, False

    def _standort_uebernehmen(self, von: str, nach: str) -> None:
        """Gutachten zu einem Standort: Bohrungen der Laender (mit Pruefstand), Abfrage, DGM und Gebaeude uebernehmen.

        Die Fremdbohrungen bleiben ein eigenes Dokument hinter dem Gutachten; ihre Kennungen wandern von "n_von:k"
        nach "n_nach:k". Die Gegenprobe rechnet gegen die Bohrungen des Gutachtens neu (ohne Netz).
        """
        with self.sperre(von):
            _, pv = self.laden(von)
            n_von = len(self._gutachten(von))
        quelle, ziel = self.ordner(von), self.ordner(nach)
        with self.sperre(nach):
            for datei in ("fremd.json", "sgd.json", "dgm.npy", "gebaeude.json"):
                if (quelle / datei).exists() and not (ziel / datei).exists():
                    shutil.copy2(quelle / datei, ziel / datei)
            self._projekte.pop(nach, None)                   # neu laden: fremd.json gehoert jetzt dazu
            docs, p = self.laden(nach)
            n_nach = len(self._gutachten(nach))
            p.dgm = p.dgm or copy.deepcopy(pv.dgm)          # tief: _ins_system aendert Listen darin (Ausdehnung)
            p.gebaeude = p.gebaeude or copy.deepcopy(pv.gebaeude)
            alt, neu = f"{n_von}:", f"{n_nach}:"
            for quelle_d, ziel_d in ((pv.bohrung, p.bohrung), (pv.schicht, p.schicht)):
                for k, o in quelle_d.items():
                    if k.startswith(alt):
                        ziel_d.setdefault(neu + k[len(alt):], dict(o))
            epsgs = Counter(int(b["crs_epsg"]) for d in docs[:n_nach] for b in d["boreholes"]
                            if b.get("x") is not None and b.get("crs_epsg"))
            if epsgs:                                        # Gutachten mit Zonenkennung, Standort ohne (oder umgekehrt)
                docs = self._ins_system(nach, docs, n_nach, p, epsgs.most_common(1)[0][0])
            sgd = ziel / "sgd.json"
            if sgd.exists():
                erg = json.loads(sgd.read_text(encoding="utf-8"))
                eigene = [b for b in pj.gelaende_eingabe(docs, p) if not str(b["id"]).startswith(neu)]
                erg["gegenprobe"] = self._gegenprobe(erg, eigene)
                json_schreiben(sgd, erg)
            p.lage_modus = pj.LAGE_KOORDINATEN
            p.version += 1
            self.sichern(nach)

    def _ins_system(self, sig: str, docs: list[dict], n_gutachten: int, p: pj.Projekt, ziel: int) -> list[dict]:
        """Bohrungen der Laender, DGM und Gebaeude eines Projekts ins System ziel derselben UTM-Zone umschreiben
        (Zonenkennung hinzu oder weg, docs/16 S17); eine andere Zone bleibt, wie sie ist (die Pruefungen markieren)."""
        if len(docs) > n_gutachten:
            fremd = docs[n_gutachten]
            for b in fremd["boreholes"]:
                v = utm.versatz(b.get("crs_epsg"), ziel)
                if v:
                    b["x"], b["crs_epsg"] = float(b["x"]) + v, ziel
            json_schreiben(self.ordner(sig) / "fremd.json", fremd)
        for kopf in (p.dgm, p.gebaeude):
            v = utm.versatz((kopf or {}).get("epsg"), ziel)
            if not v:
                continue
            kopf["epsg"] = ziel
            kopf["stand"] = hashlib.sha256(f"{kopf.get('stand')}:{ziel}".encode()).hexdigest()[:12]
            for k in ("x0",):
                if k in kopf:
                    kopf[k] += v
            for kasten in (kopf.get("ausdehnung"), (kopf.get("quelle") or {}).get("ausschnitt")):
                if kasten:
                    kasten[0] += v
                    kasten[2] += v
            if kopf is p.gebaeude and (self.ordner(sig) / "gebaeude.json").exists():
                daten = json.loads((self.ordner(sig) / "gebaeude.json").read_text(encoding="utf-8"))
                for g in daten["gebaeude"]:
                    for f in g["flaechen"]:
                        for ring in [f["ring"], *f.get("loecher", [])]:
                            for punkt in ring:
                                punkt[0] += v
                daten["epsg"] = ziel
                json_schreiben(self.ordner(sig) / "gebaeude.json", daten)
        return docs

    @staticmethod
    def _gegenprobe(erg: dict, eigene: list[dict]) -> dict:
        """Gegenprobe im System der Abfrage: Bohrungen des Gutachtens mit Zonenkennung (4647) gegen Treffer ohne."""
        gleich = []
        for b in eigene:
            v = utm.versatz(b["epsg"], erg["epsg"]) if b.get("epsg") else 0.0
            if v is not None:
                gleich.append({**b, "x": b["x"] + v if b.get("x") is not None else None})
        return bohrdaten.doppelte(erg["treffer"], gleich)

    def _system(self, docs: list[dict], p: pj.Projekt) -> int | None:
        """EPSG des Projekts (Standort, sonst das haeufigste der Bohrungen, sonst der kalibrierte Plan) oder None."""
        try:
            return int(pj.projekt_mitte(docs, p)[2])
        except (ValueError, TypeError):
            return None

    def liste(self) -> list[dict]:
        """Zuletzt bearbeitete Projekte (neueste zuerst)."""
        out = []
        for ordner in (self.arbeit / "projekte").glob("*/projekt.json"):
            try:
                d = json.loads(ordner.read_text(encoding="utf-8"))
                docs = json.loads((ordner.parent / "docs.json").read_text(encoding="utf-8"))
            except (OSError, ValueError):
                continue
            try:                                          # uebernommene Bohrungen der Laender zaehlen mit
                fremd = len(json.loads((ordner.parent / "fremd.json").read_text(encoding="utf-8"))["boreholes"])
            except (OSError, ValueError, KeyError):
                fremd = 0
            n = sum(len(x["boreholes"]) for x in docs) + fremd + len((d.get("hand") or {}).get("bohrungen") or [])
            gep = sum(1 for o in d.get("bohrung", {}).values() if o.get("geprueft"))
            out.append({"signatur": ordner.parent.name, "name": d.get("name") or ordner.parent.name,
                        "dokumente": [x["document"]["file"] for x in docs], "bohrungen": n, "fremd": fremd, "geprueft": gep,
                        "eincheckungen": len(d.get("eincheckungen") or []), "geaendert": d.get("geaendert") or "",
                        "schritt": d.get("schritt") or "bohrungen", "standort": pj.standort_von(docs) is not None})
        return sorted(out, key=lambda x: x["geaendert"], reverse=True)

    # ------------------------------------------------------------ Aenderungen
    def aendern(self, sig: str, ops: list[dict]) -> list[str]:
        """Aenderungen der Reihe nach; bei einem Fehler bleibt der Stand vor diesem Aufruf (alles oder nichts)."""
        with self.sperre(sig):
            docs, p = self.laden(sig)
            sicherung = pj.speichern(p)
            meldungen = []
            try:
                for op in ops:
                    if op.get("op") == "gok_aus_dgm":            # Werte rechnet der Server aus dem DGM
                        op = {**op, "werte": self._gok_vorschlaege(sig, docs, p, op.get("ids"))}
                    m = pj.aendern(docs, p, op)
                    if m:
                        meldungen.append(m)
            except (ValueError, KeyError, TypeError, IndexError) as fehler:
                p = pj.laden(sicherung)
                self._projekte[sig] = (vh.einsetzen(docs, p), p)
                raise ValueError(str(fehler).strip("'\"")) from fehler
            self.sichern(sig)
            return meldungen

    # ------------------------------------------------------------ Zustand fuer die Oberflaeche
    def vorbereitung(self, docs: list[dict], p: pj.Projekt) -> tuple[pj.Vorbereitung, tuple[float, float], str]:
        vorb = pj.modell_eingabe(docs, p)
        ursprung = pj.ursprung(p, vorb, pj.standort_von(docs))
        return vorb, ursprung, self._schluessel(vorb, p, ursprung)

    def _schluessel(self, vorb: pj.Vorbereitung, p: pj.Projekt, ursprung) -> str:
        """Schluessel der Modell-Eingaben (ohne Pruefhaken: Haken setzen rechnet nicht neu)."""
        e = pj.einstellungen(p)
        eingabe = {"docs": pl.ohne_pruefvermerke(vorb.docs), "vorgabe": p.vorgabe, "methode": e.methode,
                   "puffer": e.puffer, "raster": e.raster, "basis": e.basis, "ursprung": list(ursprung),
                   **({"orientierung": e.orientierung} if e.orientierung and e.methode == "implizit" else {}),
                   **({"abschnitt_m": e.abschnitt_m} if e.abschnitt_m else {}),
                   "dgm": p.dgm.get("stand") if self._mit_dgm(p) else None}
        return hashlib.sha256(json.dumps(eingabe, sort_keys=True).encode()).hexdigest()[:16]

    def zustand(self, sig: str) -> dict:
        with self.sperre(sig):
            docs, p = self.laden(sig)
            vorb, ursprung, schluessel = self.vorbereitung(docs, p)
            gecacht = self._modell_holen(schluessel)
            bericht = gecacht[1] if gecacht else None
            epsgs = Counter(b.get("crs_epsg") for d in vorb.docs for b in d["boreholes"] if b.get("crs_epsg"))
            u = dict(p.unterlage) if p.unterlage else None
            kal_epsg = ((u or {}).get("kalibrierung") or {}).get("epsg")      # Plan kalibriert, noch keine Bohrung gesetzt
            standort = pj.standort_von(docs)
            if u:
                u["url"] = f"/dateien/unterlagen/{Path(u['datei']).name}"
                u.pop("datei", None)
                u.pop("pdf", None)
            letzter = p.eincheckungen[-1] if p.eincheckungen else None
            return {
                "signatur": sig, "name": p.name, "version": p.version, "schritt": p.schritt,
                "dokumente": [{"index": i, "datei": d["document"]["file"], "seiten": d["document"].get("pages"),
                               "pdf": pl.pdf_pfad(d["document"]) is not None} for i, d in enumerate(docs)],
                "lage_modus": p.lage_modus, "erzeugt": p.erzeugt, "auto": p.auto,
                "standort": {**standort, "dienste": bohrdaten.am_ort(standort["x"], standort["y"], standort["epsg"])}
                if standort else None, "reifegrad": pj.reifegrad(docs, p),
                "durchmesser": p.durchmesser, "durchmesser_auto": pj.durchmesser_auto(vorb),
                "ueberhoehung": p.ueberhoehung, "einstellungen": p.einstellungen,
                "unterlage": u, "reihe": pj.reihe_liste(docs, p), "reihe_standard": p.reihe["standard"],
                "vorgabe": p.vorgabe, "eincheckungen": p.eincheckungen,
                "homogenbereiche": p.homogenbereiche, "hb_modell": p.hb_modell, "bodenkennwerte": p.bodenkennwerte,
                "pruefstand": pj.pruefstand(docs, p), "abgleich": vh.abgleich(docs, p),
                "plausibilitaet": pb.pruefen(docs, p),
                "eingecheckt": pj.stand_text(letzter) if letzter else None,
                "seit_einchecken_geaendert": pj.seit_einchecken_geaendert(docs, p, schluessel),
                "bohrungen": pj.bohrungen_liste(docs, p),
                "sondierungen": sd.zeilen(docs, p),
                "klassen": pj.klassen_liste(),
                "hinweise": vorb.hinweise, "nicht_im_modell": vorb.nicht_im_modell,
                "lesefehler": self._lesefehler(sig, docs),
                "modell": {"schluessel": schluessel, "aktuell": gecacht is not None,
                           "ifc": f"/dateien/modelle/{self._ifc_name(schluessel, docs, p)}"
                           if gecacht and (self.web / "modelle" / self._ifc_name(schluessel, docs, p)).exists() else None},
                "punkte": p.punkte,
                "gelaende": self._gelaende(sig, docs, p),
                "gebaeude": self._gebaeude_kopf(p, epsgs.most_common(1)[0][0] if epsgs else None),   # LoD2 (Kopf)
                "sgd": self._sgd(sig, docs),
                "geoldg": self._geoldg(docs, p, vorb, standort),
                "bereitschaft": self._bereitschaft(docs, p, vorb),
                "viewer": {"bohrungen": pj.viewer_bohrungen(docs, p, vorb, bericht), "ursprung": list(ursprung),
                           "epsg": epsgs.most_common(1)[0][0] if epsgs else kal_epsg or (standort or {}).get("epsg"),
                           "modus": p.lage_modus,
                           "punkte": p.punkte, "sondierungen": sd.viewer(docs, p)},
            }

    def bohrung(self, sig: str, bid: str) -> dict:
        with self.sperre(sig):
            docs, p = self.laden(sig)
            zeile = next((z for z in pj.bohrungen_liste(docs, p) if z["id"] == bid), None)
            if zeile is None:
                raise KeyError(bid)
            return {"bohrung": zeile, "schichten": pj.schichten_liste(docs, p, bid)}

    def sondierung(self, sig: str, sid: str) -> dict:
        with self.sperre(sig):
            docs, p = self.laden(sig)
            try:
                return sd.detail(docs, p, sid)
            except ValueError:
                raise KeyError(sid) from None

    # ------------------------------------------------------------ Modell
    def _ifc_name(self, schluessel: str, docs: list[dict], p: pj.Projekt) -> str:
        """IFC fuer den Viewer: Geometrie-Schluessel + Durchmesser und Gebaeude (gehoeren zum IFC, nicht zur Geometrie)."""
        dm = json.dumps([IFC_STAND, p.durchmesser, pj.durchmesser_je_code(docs, p), (p.gebaeude or {}).get("stand"),
                         self._hb_fuer_ifc(p), p.sondierung,                         # Sondierungen gehoeren zum IFC
                         sorted(k for quelle in (p.bohrung, p.schicht) for k, o in quelle.items() if o.get("geprueft"))],
                        sort_keys=True)                                             # die Pruefhaken auch ("Geprueft")
        return f"{p.signatur}_{schluessel}_{hashlib.sha256(dm.encode()).hexdigest()[:6]}.ifc"

    def hb_vorschlag(self, sig: str, atv: str) -> dict:
        """Vorschlag der Homogenbereiche fuer eine ATV aus den Einheiten des Modells (docs/28 §5); aendert nichts."""
        from baugrundmodell import homogenbereiche as hb
        erg = self.modell(sig)
        if erg["fehler"]:
            return {"fehler": erg["fehler"]}
        try:
            einheiten = erg["bericht"]["einheiten"]
            out = {"fehler": "", **hb.vorschlag_fuer(atv, einheiten), "gutachten": None}
            docs, _ = self.laden(sig)
            if gb := hb.gutachten_bereiche(docs, atv):     # Bereiche des Gutachters zuerst (Issue #21)
                out["gutachten"] = hb.vorschlag_aus_gutachten(atv, einheiten, gb)
            return out
        except ValueError as err:
            return {"fehler": str(err)}

    def hb_kennwerte(self, sig: str, atv: str) -> dict:
        """Je Homogenbereich der ATV (ohne Zuordnung: je Einheit), was die Beschreibungen zu den verlangten
        Kennwerten hergeben (docs/28 §6); liest nur."""
        from baugrundmodell import homogenbereiche as hb
        with self.sperre(sig):
            erg, paar = self._modell(sig)
            if paar is None:
                return {"fehler": erg["fehler"]}
            docs, p = self.laden(sig)
            einheiten = erg["bericht"]["einheiten"]
            m = paar[0]
            son_je, son_hinweise = ga.sondierung_je_einheit(m, sd.fuer_modell(docs, p, m.epsg)[0])   # Issue #29: Messwerte
            try:
                je = (p.homogenbereiche or {}).get(atv) or {}
                gruppen, _ = hb.bereiche(je, [e["name"] for e in einheiten])
                schichten = {e["name"]: e["schichten"] for e in einheiten}
                return {"fehler": "", "atv": atv, "zugeordnet": bool(je), "sondierung_hinweise": son_hinweise,
                        "bereiche": [
                    {"name": g["bereich"] or g["einheiten"][0], "ohne_bereich": g["bereich"] is None,
                     "einheiten": g["einheiten"],
                     **hb.kennwerte_bereich(atv, [s for e in g["einheiten"] for s in schichten[e]],
                                            ga.sondierung_zusammenfassen([son_je[e] for e in g["einheiten"] if e in son_je]))}
                    for g in gruppen]}
            except ValueError as err:
                return {"fehler": str(err)}

    def bodenkennwerte(self, sig: str) -> dict:
        """Kennwert-Zeilen aus dem Gutachten (Issue #18), Vorschlag je Einheit und die gesetzte Zuordnung; liest nur."""
        from baugrundmodell import bodenkennwerte as bk
        with self.sperre(sig):
            docs, p = self.laden(sig)
            zeilen = bk.eintraege(docs)
            from baugrundmodell import labor
            proben = labor.proben(docs)
            erg = self.modell(sig) if zeilen or proben else {"fehler": ""}
            einheiten = (erg.get("bericht") or {}).get("einheiten") or [] if not erg["fehler"] else []
            return {"fehler": "", "zeilen": zeilen, "einheiten": [e["name"] for e in einheiten],
                    "vorschlag": bk.vorschlag(einheiten, zeilen, (erg.get("bericht") or {}).get("bohrungen"))
                    if zeilen and einheiten else {},
                    "zuordnung": p.bodenkennwerte or {}, "modell_fehler": erg.get("fehler") or "",
                    "labor": self._labor_je_einheit(einheiten, proben)}

    @staticmethod
    def _labor_je_einheit(einheiten: list[dict], proben: list[dict]) -> dict:
        """Laborwerte (Issue #18): je Einheit die Statistik, dazu die Proben, die an keiner Schicht des Modells haengen."""
        from baugrundmodell import labor
        je = {e["name"]: {k: {**s, "text": labor.text({k: s}, k)} for k, s in labor.statistik(e["schichten"]).items()}
              for e in einheiten}
        an = {x["ref"] for e in einheiten for s in e["schichten"] for x in s.get("labor") or []}
        ohne = [p for p in proben if p["ref"] not in an]
        return {"proben": len(proben), "je_einheit": {k: v for k, v in je.items() if v}, "ohne_schicht": ohne}

    @staticmethod
    def _hb_fuer_ifc(p: pj.Projekt) -> dict:
        """Homogenbereiche fuer ifc_schreiben (docs/28): Psets je ATV und auf Wunsch das Modell nur aus Bereichen."""
        out = {"homogenbereiche": p.homogenbereiche, "nur_homogenbereiche": p.hb_modell} if p.homogenbereiche else {}
        if p.bodenkennwerte:                          # Kennwert-Zeilen des Gutachtens je Einheit (Issue #18)
            out["bodenkennwerte"] = p.bodenkennwerte
        return out

    def _modell_holen(self, schluessel: str) -> tuple[object, dict] | None:
        with self._modelle_sperre:
            if schluessel in self._modelle:
                self._modelle.move_to_end(schluessel)
            return self._modelle.get(schluessel)

    def _modell_merken(self, schluessel: str, paar: tuple[object, dict]) -> None:
        with self._modelle_sperre:
            self._modelle[schluessel] = paar
            while len(self._modelle) > MODELLE_IM_SPEICHER:
                self._modelle.popitem(last=False)

    def modell(self, sig: str) -> dict:
        """Modell rechnen (oder aus dem Speicher) und das IFC fuer den Viewer ablegen."""
        return self._modell(sig)[0]

    def _modell_paar(self, sig: str) -> tuple[object, dict]:
        """(Modell, Bericht) zum jetzigen Stand des Projekts; ValueError, wenn keines zu rechnen ist."""
        erg, paar = self._modell(sig)
        if paar is None:
            raise ValueError(erg["fehler"])
        return paar

    def _modell(self, sig: str) -> tuple[dict, tuple[object, dict] | None]:
        """Antwort fuer die Seite und dazu das Modell selbst: wer es braucht, liest es nie noch einmal aus dem Speicher
        (ein anderes Projekt kann es dort inzwischen verdraengt haben, D117)."""
        with self.sperre(sig):
            docs, p = self.laden(sig)
            vorb, ursprung, schluessel = self.vorbereitung(docs, p)
            if not p.erzeugt:
                p.erzeugt = True
                self.sichern(sig)
            fehler = ""
            paar = self._modell_holen(schluessel)
            if paar is None:
                if not vorb.lage and not any(True for _ in pj.bohrungen(docs)):
                    fehler = ("noch keine Bohrung – im Schritt Lage die Bohrungen der Länder abfragen und übernehmen "
                              "(Schichtdaten bisher NRW und Baden-Württemberg)" if pj.standort_von(docs)
                              else "keine Bohrung im Projekt")
                elif not vorb.lage:
                    fehler = "keine Bohrung mit Lage – im Schritt Lage setzen oder 'Reihe' wählen"
                else:
                    e = pj.einstellungen(p)
                    try:
                        m = pl.modell_bauen(vorb.docs, p.vorgabe, e.methode, e.puffer, e.raster, e.basis, ursprung,
                                            *self._dgm_fuer_modell(sig, p),
                                            orientierung=e.orientierung if e.methode == "implizit" else None,
                                            abschnitt_m=e.abschnitt_m)
                        paar = (m, pl.bericht(m))
                        self._modell_merken(schluessel, paar)
                    except ValueError as err:
                        fehler = str(err)
            if fehler:
                return {"schluessel": schluessel, "fehler": fehler, "bericht": None, "ifc": None,
                        "hinweise": vorb.hinweise, "nicht_im_modell": vorb.nicht_im_modell}, None
            m, bericht = paar
            name = self._ifc_name(schluessel, docs, p)
            ziel = self.web / "modelle" / name
            if not ziel.exists():
                ziel.write_bytes(pl.ifc_bytes(m, vorb.docs, durchmesser=p.durchmesser,
                                              durchmesser_je=pj.durchmesser_je_code(docs, p),
                                              **self._gebaeude_fuer_ifc(sig, p, m), **self._hb_fuer_ifc(p),
                                      sondierungen=sd.fuer_modell(docs, p, m.epsg)[0]))
                alte = sorted((self.web / "modelle").glob("*.ifc"), key=lambda f: f.stat().st_mtime)[:-20]
                for f in alte:
                    f.unlink(missing_ok=True)
            raus = sd.fuer_modell(docs, p, bericht["epsg"])[1]
            s_hinweis = ["Sondierungen nicht im IFC: " + ", ".join(f"{r['code']} ({r['grund']})" for r in raus)] if raus else []
            return {"schluessel": schluessel, "fehler": "", "bericht": bericht, "ifc": f"/dateien/modelle/{name}",
                    "hinweise": list(dict.fromkeys(vorb.hinweise + bericht["hinweise"] + s_hinweis)),
                    "nicht_im_modell": vorb.nicht_im_modell + bericht["ausgeschlossen"]}, paar

    # ------------------------------------------------------------ Ground Analysis (docs/27, G2)
    def _analyse_rechnen(self, sig: str, laeufe: int | None) -> tuple[object, dict]:
        """Modell (aus dem Speicher) und seine Analyse; die Analyse liest das Modell und aendert nichts.
        laeufe None: die vorhandene Analyse des Modells, sonst 50 Laeufe."""
        erg, paar = self._modell(sig)
        if paar is None:
            raise ValueError(erg["fehler"])
        schluessel, m = erg["schluessel"], paar[0]
        with self._modelle_sperre:
            a = self._analysen.get(schluessel)
        if laeufe is None:
            laeufe = a["laeufe"] if a else 50
        if a is None or a["laeufe"] < laeufe:
            k = ga.kreuzprobe(m)                           # ValueError unter drei Bohrungen
            u = ga.unsicherheit(m, k, laeufe=laeufe)
            a = {"laeufe": laeufe, "schluessel": schluessel, "kreuzprobe": k, "unsicherheit": u}
        with self._modelle_sperre:
            self._analysen[schluessel] = a
            self._analysen.move_to_end(schluessel)
            while len(self._analysen) > MODELLE_IM_SPEICHER:
                self._analysen.popitem(last=False)
        return m, a

    def analyse(self, sig: str, laeufe: int = 100) -> dict:
        laeufe = max(10, min(int(laeufe), 500))
        with self.sperre(sig):
            try:
                m, a = self._analyse_rechnen(sig, laeufe)
            except ValueError as err:
                return {"fehler": str(err)}
            k, u = a["kreuzprobe"], a["unsicherheit"]
            sig_knoten = u["_sigma"]
            return {"fehler": "", "schluessel": a["schluessel"], "epsg": m.epsg,
                    "mitte": [round(m.ursprung[0], 2), round(m.ursprung[1], 2)],
                    "bohrungen": [{"code": b.code, "x": round(b.x, 2), "y": round(b.y, 2)} for b in m.bohrungen],
                    "kreuzprobe": {x: v for x, v in k.items() if not x.startswith("_")},
                    "unsicherheit": ga.unsicherheit_zusammenfassung(u),
                    "vorschlaege": ga.vorschlaege(m, u, anzahl=3),
                    "sigma_max_m": round(float(np.nanmax(sig_knoten)), 2) if np.isfinite(sig_knoten).any() else None}

    def bereitschaft(self, sig: str) -> dict:
        with self.sperre(sig):
            docs, p = self.laden(sig)
            return self._bereitschaft(docs, p, self.vorbereitung(docs, p)[0])

    def grundwasser(self, sig: str) -> dict:
        """Grundwasserflaeche aus den Wasserstaenden (docs/27 G5): Staende, Pruefungen, Flaeche fuer den Viewer."""
        with self.sperre(sig):
            erg, paar = self._modell(sig)
            if paar is None:
                return {"fehler": erg["fehler"]}
            docs, p = self.laden(sig)
            vorb, _, _ = self.vorbereitung(docs, p)
            m = paar[0]
            g = ga.grundwasser(m, vorb.docs)
            z = g.pop("z")
            flaeche = None
            if z is not None:
                flaeche = {"name": "Grundwasser",
                           "punkte": [[round(float(m.punkte[k, 0] + m.ursprung[0]), 2),
                                       round(float(m.punkte[k, 1] + m.ursprung[1]), 2), round(float(z[k]), 3)]
                                      for k in range(len(m.punkte))],
                           "dreiecke": m.dreiecke.tolist(), "z_min": round(float(z.min()), 2), "z_max": round(float(z.max()), 2)}
            return {"fehler": "", **g, "flaeche": flaeche}

    def analyse_flaeche(self, sig: str, j: int) -> dict:
        """Unterkante der Einheit j mit sigma je Knoten fuer den Viewer: nur Dreiecke, in denen sie vorkommt."""
        with self.sperre(sig):
            try:
                m, a = self._analyse_rechnen(sig, None)
            except ValueError as err:
                return {"fehler": str(err)}
            if not 0 <= j < len(m.einheiten):
                return {"fehler": f"keine Einheit {j}"}
            s = a["unsicherheit"]["_sigma"][j + 1]
            da = (m.flaechen[j] - m.flaechen[j + 1]) >= 0.005
            dreiecke = m.dreiecke[da[m.dreiecke].any(axis=1)]
            if not len(dreiecke):
                return {"fehler": f"{m.einheiten[j].name} kommt im Modell nicht vor"}
            knoten = np.unique(dreiecke)
            neu = np.full(len(m.punkte), -1)
            neu[knoten] = np.arange(len(knoten))
            werte = [None if not np.isfinite(v) else round(float(v), 3) for v in s[knoten]]
            endlich = [v for v in werte if v is not None]
            return {"fehler": "", "name": m.einheiten[j].name,
                    "punkte": [[round(float(m.punkte[k, 0] + m.ursprung[0]), 2), round(float(m.punkte[k, 1] + m.ursprung[1]), 2),
                                round(float(m.flaechen[j + 1][k]), 3)] for k in knoten],
                    "dreiecke": neu[dreiecke].tolist(), "sigma": werte,
                    "sigma_max": max(endlich) if endlich else 0.0,
                    "hinweis": "" if endlich else "Unterkante nicht bezifferbar (keine Bohrung erreicht sie)"}

    def endteufe(self, sig: str) -> dict:
        """Endteufenflaeche und Schichtflaechen auf dem Netz des Modells: der Viewer schraffiert daraus, was unter der
        Endteufe der Bohrungen liegt (D119). Netz einmal, Hoehen je Flaeche auf cm: so bleibt eine lange Trasse klein."""
        from baugrundmodell.modell import endteufenflaeche
        try:
            m, bericht = self._modell_paar(sig)
        except ValueError as err:
            return {"fehler": str(err)}
        return {"fehler": "", "einheiten": [e.name for e in m.einheiten],
                "x": np.round(m.punkte[:, 0] + m.ursprung[0], 2).tolist(), "y": np.round(m.punkte[:, 1] + m.ursprung[1], 2).tolist(),
                "dreiecke": m.dreiecke.tolist(), "rand": m.rand.tolist(),
                "flaechen": [np.round(z, 2).tolist() for z in m.flaechen], "ende": np.round(endteufenflaeche(m), 2).tolist(),
                "anteil": bericht["pruefungen"]["anteil_unter_endteufe"]}

    def virtuelle_bohrung(self, sig: str, x: float, y: float) -> dict:
        with self.sperre(sig):
            try:
                m, a = self._analyse_rechnen(sig, None)
                return {"fehler": "", **ga.virtuelle_bohrung(m, x, y, a["unsicherheit"])}
            except ValueError as err:
                return {"fehler": str(err)}

    def einchecken(self, sig: str, kommentar: str) -> dict:
        with self.sperre(sig):
            docs, p = self.laden(sig)
            _, _, schluessel = self.vorbereitung(docs, p)
            # der Fingerabdruck ist der Schluessel der Eingaben, ob das Modell schon gerechnet ist oder nicht:
            # sonst gaelte ein Stand ohne gerechnetes Modell sofort als geaendert (zustand vergleicht mit dem Schluessel)
            eintrag = pj.einchecken(docs, p, schluessel, kommentar)
            self.sichern(sig)
            return eintrag

    def export(self, sig: str, art: str, organisation: str = "") -> tuple[bytes, str, str]:
        """(Inhalt, Dateiname, Medientyp) fuer den Download; organisation nur fuer BoreholeML."""
        if art == "3dtiles":
            return self._export_3dtiles(sig)
        if art == "geoldg":
            return self._export_geoldg(sig, organisation)
        if art == "agsi":
            return self._export_agsi(sig, organisation)
        if art == "groundpackage":                    # Paket der Ground Family fuer GroundTunnel
            dateien, _ = self.ground_paket(sig)
            stamm = geoldg.dateiname(self.laden(sig)[1].name or "baugrundmodell")
            return groundpackage.zip_bytes(dateien, ordner=stamm), f"{stamm}_ground-package.zip", "application/zip"
        with self.sperre(sig):
            docs, p = self.laden(sig)
            stamm = p.name or "baugrundmodell"
            vorb, _, schluessel = self.vorbereitung(docs, p)
            if art == "extraktion":
                return pl.json_bytes(docs if len(docs) > 1 else docs[0]), f"{stamm}_extraktion.json", "application/json"
            if art == "eingabe":
                return pl.json_bytes(vorb.docs), f"{stamm}_modell_eingabe.json", "application/json"
            if art == "projekt":
                return pl.json_bytes(pj.speichern(p)), f"{stamm}_projekt.json", "application/json"
            if art == "boreholeml":                     # nur gepruefte Bohrungen mit UTM und GOK (docs/23 §2.1)
                s_drin, s_raus = sd.fuer_ifc(docs, p)               # Sondierungen (Issue #27 Teil 4)
                epsgs = Counter(b.get("crs_epsg") for d in vorb.docs for b in d["boreholes"] if b.get("crs_epsg"))
                inhalt, bericht = boreholeml.exportieren(
                    vorb.docs, projekt=p.name, organisation=organisation, sig=sig,
                    dgm_zelle=(p.dgm or {}).get("dx"), sondierungen=s_drin, sondierungen_draussen=s_raus,
                    epsg_projekt=epsgs.most_common(1)[0][0] if epsgs else None)
                return _mit_bericht(inhalt, bericht), f"{stamm}_boreholeml.xml", "application/xml"
            if art == "ags4":                           # AGS4 fuer OpenGround / Leapfrog -> PLAXIS (docs/30 §5, #30)
                from server.api import VERSION as VERSION_APP      # spaet: api importiert dieses Modul
                s_drin, s_raus = sd.fuer_ifc(docs, p)
                inhalt, _ = ags4.exportieren(vorb.docs, projekt=p.name, organisation=organisation, sig=sig,
                                             sondierungen=s_drin, sondierungen_draussen=s_raus, version=VERSION_APP)
                return inhalt, f"{stamm}.ags", "text/plain"
        with self.sperre(sig):
            m, bericht = self._modell_paar(sig)
            if art == "bericht":
                return pl.json_bytes(bericht), f"{stamm}_bericht.json", "application/json"
            entwurf = "_ENTWURF" if pj.entwurf(docs, p, schluessel) else ""
            if art == "pruefbericht":
                d = pruefbericht.daten(docs, p, vorb, bericht, schluessel)
                return pruefbericht.html(d).encode("utf-8"), f"{stamm}_pruefbericht{entwurf}.html", "text/html; charset=utf-8"
            if art == "einheiten":
                return pl.json_bytes(bericht["vorlage_einheiten"]), f"{stamm}_einheiten.json", "application/json"
            if art == "ifc":
                letzter = p.eincheckungen[-1] if p.eincheckungen else None
                inhalt = pl.ifc_bytes(m, vorb.docs, pruefstand=pj.stand_text(letzter) if letzter else "nicht eingecheckt",
                                      durchmesser=p.durchmesser, durchmesser_je=pj.durchmesser_je_code(docs, p),
                                      **self._gebaeude_fuer_ifc(sig, p, m), **self._hb_fuer_ifc(p),
                                      sondierungen=sd.fuer_modell(docs, p, m.epsg)[0])
                return inhalt, f"{stamm}{entwurf}.ifc", "application/x-step"
        raise KeyError(art)

    def _export_3dtiles(self, sig: str, holer=None) -> tuple[bytes, str, str]:
        """Baugrundmodell als 3D Tiles 1.1 (Cesium, D87): ellipsoidische Hoehen mit dem Quasigeoid GCG2016."""
        with self.sperre(sig):
            docs, p = self.laden(sig)
            if p.lage_modus != pj.LAGE_KOORDINATEN:
                raise ValueError("3D Tiles nur mit Lage nach Koordinaten (ETRS89/UTM)")
        geoid = quasigeoid.laden(self.arbeit / "cache", holer=holer)      # Netz nur beim ersten Mal, ohne Sperre
        ifc, _, _ = self.export(sig, "ifc")
        with self.sperre(sig):
            docs, p = self.laden(sig)
            m, bericht = self._modell_paar(sig)
            try:
                utm.zone(m.epsg)
            except (ValueError, TypeError):
                raise ValueError(f"3D Tiles nur mit ETRS89/UTM (25832/25833, mit Zonenkennung 4647/5650), nicht "
                                 f"EPSG:{m.epsg}") from None
            info = {"projekt": p.name, "reifegrad": bericht.get("reifegrad"), "namensnennung": self._quellen(docs, p)}
            stamm = p.name or "baugrundmodell"
        inhalt, _ = tiles3d.exportieren(ifc, int(m.epsg), geoid, info)
        return inhalt, f"{stamm}_3dtiles.zip", "application/zip"

    # ------------------------------------------------------------ Bewertbarkeit (A3, Issue #35, docs/29 §8.3)
    @staticmethod
    def _bereitschaft(docs: list[dict], p: pj.Projekt, vorb: pj.Vorbereitung) -> dict:
        """Was dieses Projekt bewerten kann und was fehlt: der Planer des Wissenskatalogs (A2) auf den Grundgroessen
        des Projekts. Lage in der Reihe gilt als fehlend (schematisch, angenommen); Sondierungen zaehlen nur mit Lage,
        GOK und Werten (wie im IFC)."""
        da = {g for g in wissen.verfuegbar_aus_dokumenten(vorb.docs, p.homogenbereiche or None)
              if not g.startswith("sondierung.")}
        if p.lage_modus == pj.LAGE_REIHE:
            da.discard("bohrung.lage")
        for s in sd.fuer_ifc(docs, p)[0]:
            if s.get("werte") and not any(k[0] == "Schlagzahl" for k in s["kurven"]):    # je 20 cm gezaehlt: kein N10
                da.add("sondierung.cpt_qc" if str(s.get("art", "")).upper().startswith("CPT") else "sondierung.dph_n10")
        from baugrundmodell import normen
        angenommen = set()
        if "labor.korngroesse" not in da:              # #35: Feinkorn nur aus der Ansprache, ohne Siebanalyse
            klassen = [normen.feinkorn_klasse(ly.get("description_raw") or ly.get("description") or "")
                       for d in vorb.docs for b in d.get("boreholes") or [] for ly in b.get("layers") or []]
            if any(k and k["angenommen"] for k in klassen):
                angenommen.add("boden.feinkorn_klasse")
        return bereitschaft_lesbar(wissen.planen(da, angenommen_im_projekt=angenommen))

    @staticmethod
    def _geoldg(docs: list[dict], p: pj.Projekt, vorb: pj.Vorbereitung, standort: dict | None) -> dict:
        """Pruefliste nach GeolDG (docs/21 §5.3): eigene Bohrungen im Modell mit ihren wirksamen Werten, Fristen."""
        sondierungen = sum(len(d.get("soundings") or {}) for d in docs)
        return geoldg.pruefen([b for d in vorb.docs for b in d["boreholes"]], p.geoldg,
                              reihe=p.lage_modus == pj.LAGE_REIHE, sondierungen=sondierungen, standort=bool(standort))

    def _export_geoldg(self, sig: str, organisation: str = "") -> tuple[bytes, str, str]:
        """Paket fuer den Geologischen Dienst: Fachdaten (BoreholeML), Bewertungsdaten (IFC, Pruefbericht,
        Modelldokumentation) und die Pruefliste je Bohrung. Was nicht geht, steht mit Grund im LIESMICH."""
        with self.sperre(sig):
            docs, p = self.laden(sig)
            name, stamm = p.name, geoldg.dateiname(p.name or "baugrundmodell")
            u = self._geoldg(docs, p, self.vorbereitung(docs, p)[0], pj.standort_von(docs))
        if not u["bohrungen"]:                          # nur Bohrungen der Laender: liegen dem Land schon vor
            raise ValueError("keine eigene Bohrung im Projekt – nichts an den Geologischen Dienst zu übermitteln "
                             "(Bohrungen der Länder liegen dem Land vor)")
        dateien: dict[str, bytes] = {}
        fehlt: list[str] = []
        try:
            dateien[f"fachdaten_GeolDG_9/{stamm}_boreholeml.xml"] = self.export(sig, "boreholeml", organisation)[0]
        except ValueError:
            gruende = Counter(e["boreholeml"] for e in u["bohrungen"] if e["boreholeml"])
            fehlt.append("BoreholeML (Fachdaten): keine exportierbare Bohrung ("
                         + ", ".join(f"{n} × {g}" for g, n in gruende.most_common()) + "; je Bohrung in pruefliste.csv)")
        try:
            ifc = self.export(sig, "ifc")[0]
        except ValueError as err:
            fehlt.append(f"Baugrundmodell (Bewertungsdaten): {err}")
        else:
            with self.sperre(sig):
                docs, p = self.laden(sig)
                vorb, _, schluessel = self.vorbereitung(docs, p)
                _, bericht = self._modell_paar(sig)
                blatt = pruefbericht.daten(docs, p, vorb, bericht, schluessel)
                letzter = p.eincheckungen[-1] if p.eincheckungen else None
                doku = geoldg.modelldokumentation(bericht, name, pj.stand_text(letzter) if letzter else "nicht eingecheckt",
                                                  self._quellen(docs, p))
            entwurf = "_ENTWURF" if blatt["entwurf"] else ""
            dateien[f"bewertungsdaten_GeolDG_10/{stamm}{entwurf}.ifc"] = ifc
            dateien[f"bewertungsdaten_GeolDG_10/{stamm}_pruefbericht{entwurf}.html"] = pruefbericht.html(blatt).encode("utf-8")
            dateien[f"bewertungsdaten_GeolDG_10/{stamm}_pruefbericht.json"] = pl.json_bytes(bericht)
            dateien["bewertungsdaten_GeolDG_10/modelldokumentation.txt"] = doku.encode("utf-8")
        fehlt.append("das Gutachten selbst (PDF; Bewertungsdaten nach § 10 Abs. 2 Satz 1 Nr. 1) – liegt Ihnen vor")
        return geoldg.paket(u, name, dateien, fehlt), f"{p.name or 'baugrundmodell'}_geoldg.zip", "application/zip"

    # ------------------------------------------------------------ Ground Family: Paket fuer GroundTunnel
    def ground_paket(self, sig: str, ruecklink: str = "", jetzt=None) -> tuple[dict[str, bytes], dict]:
        """Paket ground-package/0.1 (geodaten.groundpackage): IFC, Pruefbericht und die Themen bohrungen, bohrprofile,
        sondierungen in den Groessen des Data Dictionary. Rechnet das Modell, wenn es noch nicht da ist. jetzt: Zeit
        im Manifest (fuer das abgelegte Beispiel fest, sonst die Uhr)."""
        from server.api import VERSION                     # spaet: api importiert dieses Modul
        ifc = self.export(sig, "ifc")[0]                   # ValueError ohne Modell
        with self.sperre(sig):
            docs, p = self.laden(sig)
            vorb, _, schluessel = self.vorbereitung(docs, p)
            m, bericht = self._modell_paar(sig)
            geprueft = {b["code"]: bool(b.get("layers")) and all(ly.get("geprueft") for ly in b["layers"])
                        for d in vorb.docs for b in d["boreholes"]}
            # Station des Laengsschnitts nur, wo sie im Schnitt gesetzt oder lueckenlos von einer dort gesetzten
            # Bohrung aus gemessen ist; Anfang und Standardabstand sind keine Stationen der Trasse
            station_absolut: set[str] = set()
            if p.lage_modus == pj.LAGE_REIHE:
                belegt = pj.stationen_belegt(docs, p)
                station_absolut = {code for bid, code in pj.kennungen(docs, p).items() if bid in belegt}
            sond, kennung = [], sd.kennungen(docs, p)
            for z in sd.zeilen(docs, p):
                if z["entfernt"] or not z["werte_n"]:
                    continue
                _, s = sd.finden(docs, z["id"])
                sond.append({**z, "code": kennung[z["id"]], "werte": s.get("werte") or [],
                             "einheiten": s.get("einheiten") or {}})
            return groundpackage.bauen(m, projekt=p.name or "Baugrundmodell", geprueft=geprueft,
                                       station_absolut=station_absolut, sondierungen=sond, ifc=ifc, bericht=bericht,
                                       version=VERSION, signatur=sig, ruecklink=ruecklink, jetzt=jetzt,
                                       nicht_im_modell=vorb.nicht_im_modell,
                                       hinweise_projekt=[f"Entwurf: {'; '.join(g)}." for g in [pj.entwurf_gruende(docs, p, schluessel)] if g]
                                       + [h for h in vorb.hinweise if h.startswith(vh.HINWEIS)]
                                       + vorb.mehrfach + sd.kennung_hinweise(docs, p))

    UEBERGABE_S = 3600                                     # so lange kann GroundTunnel das Paket abholen
    UEBERGABEN_MAX = 8

    def uebergabe(self, sig: str, ruecklink: str = "") -> dict:
        """Paket bereitstellen und ein Token dafuer ausgeben: GroundTunnel holt es im Browser ab (der Server von
        GroundTunnel bleibt ohne Netz). Das Token ist zufaellig, gilt eine Stunde und nur fuer dieses Paket."""
        dateien, uebersicht = self.ground_paket(sig, ruecklink)
        token = secrets.token_urlsafe(24)
        with self._sperre:
            jetzt = time.time()
            for alt in [k for k, (ablauf, _) in self._uebergaben.items() if ablauf < jetzt]:
                del self._uebergaben[alt]
            self._uebergaben[token] = (jetzt + self.UEBERGABE_S, dateien)
            while len(self._uebergaben) > self.UEBERGABEN_MAX:
                self._uebergaben.popitem(last=False)
        return {"token": token, "uebersicht": uebersicht, "dateien": sorted(dateien)}

    def uebergabe_datei(self, token: str, pfad: str) -> bytes:
        with self._sperre:
            eintrag = self._uebergaben.get(token)
        if eintrag is None or eintrag[0] < time.time():
            raise KeyError("Übergabe unbekannt oder abgelaufen")
        if pfad not in eintrag[1]:
            raise KeyError(pfad)
        return eintrag[1][pfad]

    def _export_agsi(self, sig: str, organisation: str = "") -> tuple[bytes, str, str]:
        """Informationspaket v0 (Issue #33, docs/29): AGSi 1.0.1 + Manifest + Bericht, dazu IFC, BoreholeML und AGS4.
        Die Ground Analysis geht mit, wenn sie schon gerechnet ist; sonst nur die Kreuzprobe (ab drei Bohrungen)."""
        from urllib.parse import quote

        from server.api import VERSION                     # spaet: api importiert dieses Modul
        ifc = self.export(sig, "ifc")[0]                   # ValueError ohne Modell
        try:
            bml = self.export(sig, "boreholeml", organisation)[0]
        except ValueError:
            bml = None                                     # keine exportierbare Bohrung: steht im Manifest unter offen
        try:
            ags = self.export(sig, "ags4", organisation)[0]
        except ValueError:
            ags = None                                     # nichts geprueft: wie BoreholeML nicht im Paket
        with self.sperre(sig):
            docs, p = self.laden(sig)
            vorb, _, schluessel = self.vorbereitung(docs, p)
            m, bericht = self._modell_paar(sig)
            a = self._analysen.get(schluessel)
            meth = m.parameter.get("methode", "idw")
            analyse = None
            try:
                k = a["kreuzprobe"] if a else ga.kreuzprobe(m)
            except ValueError:                             # unter drei Bohrungen: keine Kreuzprobe
                k = None
            if k is not None and meth in k.get("methoden", {}):
                analyse = {"kreuzprobe": {"methode": meth, "gesamt": k["methoden"][meth]["gesamt"]}}
                if a:
                    s_ = a["unsicherheit"]["_sigma"]
                    if np.isfinite(s_).any():
                        analyse["sigma_max_m"] = round(float(np.nanmax(s_)), 2)
                    analyse["unsicherheit_laeufe"] = a["laeufe"]
            stamm = geoldg.dateiname(p.name or "baugrundmodell")
            dateien = {f"geometrie/{stamm}.ifc": ifc}
            if bml:
                dateien[f"fachdaten/{stamm}_boreholeml.xml"] = bml
            if ags:
                dateien[f"fachdaten/{stamm}.ags"] = ags
            g, manifest = agsi.bauen(m, bericht, vorb.docs, projekt=p.name or "Baugrundmodell",
                                     ifc_uri=quote(f"geometrie/{stamm}.ifc"),
                                     boreholeml_uri=quote(f"fachdaten/{stamm}_boreholeml.xml") if bml else None,
                                     ags4_uri=quote(f"fachdaten/{stamm}.ags") if ags else None,
                                     homogenbereiche=p.homogenbereiche or None, analyse=analyse, version=VERSION,
                                     bereitschaft=self._bereitschaft(docs, p, vorb),
                                     entwurf=pj.entwurf_gruende(docs, p, schluessel))
        fehler = agsi.pruefen(g) + agsi.manifest_pruefen(g, manifest)
        if fehler:                                         # Fehler des Exporters, nicht der Eingabe
            raise RuntimeError("AGSi-Paket inkonsistent: " + "; ".join(fehler[:5]))
        return agsi.paket(g, manifest, stamm, dateien), f"{p.name or 'baugrundmodell'}_agsi.zip", "application/zip"

    @staticmethod
    def _quellen(docs: list[dict], p: pj.Projekt) -> list[str]:
        """Namensnennungen der Daten der Laender im Modell (DGM, Gebaeude, Bohrungen) fuer Exporte."""
        quellen = []
        if p.dgm:
            q = p.dgm.get("quelle") or {}
            quellen.append(q.get("namensnennung") or f"DGM: {p.dgm.get('name') or 'eigene Datei'}")
        for d in ((p.gebaeude or {}).get("quelle") or {}).get("dienste", []):
            quellen.append(d.get("namensnennung") or d.get("titel", ""))
        quellen += [b["namensnennung"] for d in docs for b in d["boreholes"] if b.get("namensnennung")]
        return list(dict.fromkeys(q for q in quellen if q))

    # ------------------------------------------------------------ Unterlage (Lageplan / Laengsschnitt)
    def unterlage_setzen(self, sig: str, name: str, daten: bytes | None, art: str, seite: int) -> None:
        """Neues PDF (daten) oder nur andere Seite/Ansicht der vorhandenen Unterlage (daten=None)."""
        if art not in ("plan", "schnitt"):
            raise ValueError("Ansicht: plan oder schnitt")
        with self.sperre(sig):
            docs, p = self.laden(sig)
            alt = p.unterlage or {}
            if daten is None:
                if not alt:
                    raise ValueError("keine Unterlage")
                if not alt.get("pdf"):                    # aus einer Projektdatei ohne PDFs: nur das Bild der Seite
                    raise ValueError("Das PDF des Plans ist nicht auf diesem Rechner; für eine andere Seite den Plan neu laden")
                daten = Path(alt["pdf"]).read_bytes()
                name = alt["name"]
            sha = hashlib.sha256(daten).hexdigest()[:16]
            pdf = self.arbeit / "unterlagen" / f"{sha}.pdf"
            pdf.parent.mkdir(parents=True, exist_ok=True)
            if not pdf.exists():
                pdf.write_bytes(daten)
            bild = pl.unterlage_rendern(daten, seite)
            seite = min(max(0, int(seite)), bild["seiten"] - 1)
            png = self.web / "unterlagen" / f"{sha}_{seite}.png"
            png.write_bytes(bild["png"])
            gleich = (alt.get("sha"), alt.get("seite"), alt.get("art")) == (sha, seite, art)
            p.unterlage = {"sha": sha, "seite": seite, "seiten": bild["seiten"], "art": art, "name": name,
                           "datei": str(png), "pdf": str(pdf), "breite": bild["breite"], "hoehe": bild["hoehe"],
                           "mm_pro_px": bild["mm_pro_px"], "kalibrierung": alt.get("kalibrierung") if gleich else None}
            p.lage_modus = pj.LAGE_KOORDINATEN if art == "plan" else pj.LAGE_REIHE
            p.unterlage_zaehler += 1
            p.version += 1
            self.sichern(sig)
        if alt.get("sha") and alt["sha"] != sha:
            self._loeschen_offen.add(alt["sha"])
            self._ablage_aufraeumen()

    def unterlage_entfernen(self, sig: str) -> None:
        with self.sperre(sig):
            _, p = self.laden(sig)
            alt = p.unterlage or {}
            p.unterlage = None
            p.version += 1
            self.sichern(sig)
        if alt.get("sha"):
            self._loeschen_offen.add(alt["sha"])
            self._ablage_aufraeumen()

    # ------------------------------------------------------------ Gelaende (DGM aus Dateien des Nutzers, docs/23)
    def dgm_setzen(self, sig: str, dateien: list[tuple[str, bytes]], epsg: int | None) -> None:
        """DGM-Kachel(n) lesen, zusammenfuegen und im Projektordner ablegen; ersetzt ein vorhandenes DGM."""
        raster = gelaende.dateien_lesen(dateien, epsg)
        namen = [n for n, _ in dateien]
        self._dgm_ablegen(sig, raster, namen[0] if len(namen) == 1 else f"{len(namen)} Dateien", namen)

    def dgm_abrufen(self, sig: str, rand: float | None = None, holer=None) -> None:
        """DGM des Ausschnitts um die Bohrungen vom Dienst des Landes (nur auf Klick); ersetzt ein vorhandenes DGM."""
        with self.sperre(sig):
            docs, p = self.laden(sig)
            punkte, epsg = pj.projekt_punkte(docs, p)
        box = dgm_dienst.ausschnitt(punkte, dgm_dienst.RAND_STANDARD if rand is None else rand)
        raster, quelle = dgm_dienst.abrufen(*box, epsg, holer=holer)          # Netz: ohne Sperre
        self._dgm_ablegen(sig, raster, f"{quelle['titel']} ({quelle['land']})", [], quelle)

    def _dgm_ablegen(self, sig: str, raster: gelaende.Raster, name: str, dateien: list[str],
                     quelle: dict | None = None) -> None:
        with self.sperre(sig):
            _, p = self.laden(sig)
            ziel = self.ordner(sig) / "dgm.npy"
            kopf = gelaende.speichern(raster, ziel)
            p.dgm = {**kopf, "name": name, "dateien": dateien, "datei": ziel.name, "geladen": pj.jetzt(),
                     "quelle": quelle,                     # Dienst des Landes: Lizenz, Namensnennung, Zeit
                     "stand": hashlib.sha256(raster.z.tobytes() + json.dumps(kopf, sort_keys=True).encode())
                     .hexdigest()[:12]}                    # Inhalt und Georeferenz (gleiche Datei, anderes EPSG)
            p.version += 1
            self.sichern(sig)

    def dgm_entfernen(self, sig: str) -> None:
        """DGM aus dem Projekt nehmen; uebernommene GOK bleiben (Quelle DGM, in der Tabelle aenderbar)."""
        with self.sperre(sig):
            _, p = self.laden(sig)
            p.dgm = None
            (self.ordner(sig) / "dgm.npy").unlink(missing_ok=True)
            p.version += 1
            self.sichern(sig)

    def _raster(self, sig: str, p: pj.Projekt) -> gelaende.Raster | None:
        if not p.dgm:
            return None
        pfad = self.ordner(sig) / p.dgm.get("datei", "dgm.npy")
        if not pfad.exists():
            return None
        schluessel = (str(pfad), p.dgm.get("stand"))
        with self._dgm_sperre:
            if schluessel not in self._dgm:
                self._dgm[schluessel] = gelaende.laden(pfad, p.dgm)
                while len(self._dgm) > DGM_IM_SPEICHER:
                    self._dgm.popitem(last=False)
            self._dgm.move_to_end(schluessel)
            return self._dgm[schluessel]

    # ------------------------------------------------------------ Gebaeude der Laender (LoD2, docs/23 P4, nur auf Klick)
    def gebaeude_abrufen(self, sig: str, rand: float | None = None, holer=None) -> None:
        """LoD2-Gebaeude im Ausschnitt um die Bohrungen aus den Kacheln der Laender; ersetzt vorhandene."""
        with self.sperre(sig):
            docs, p = self.laden(sig)
            punkte, epsg = pj.projekt_punkte(docs, p)
        box = lod2.ausschnitt(punkte, lod2.RAND_STANDARD if rand is None else rand)
        liste, quelle = lod2.abrufen(*box, epsg, holer=holer)                 # Netz: ohne Sperre
        if not liste:
            raise ValueError("keine LoD2-Gebäude im Ausschnitt"
                             + (f" (keine Kachel: {', '.join(quelle['ohne_kachel'])})" if quelle["ohne_kachel"] else ""))
        daten = {"epsg": epsg, "quelle": quelle, "gebaeude": liste}
        with self.sperre(sig):
            _, p = self.laden(sig)
            json_schreiben(self.ordner(sig) / "gebaeude.json", daten)
            p.gebaeude = {"anzahl": len(liste), "flaechen": sum(len(b["flaechen"]) for b in liste), "epsg": epsg,
                          "quelle": quelle, "geladen": pj.jetzt(),
                          "stand": hashlib.sha256(json.dumps(daten, sort_keys=True).encode()).hexdigest()[:12]}
            p.version += 1
            self.sichern(sig)

    def gebaeude_entfernen(self, sig: str) -> None:
        with self.sperre(sig):
            _, p = self.laden(sig)
            p.gebaeude = None
            (self.ordner(sig) / "gebaeude.json").unlink(missing_ok=True)
            p.version += 1
            self.sichern(sig)

    @staticmethod
    def _gebaeude_kopf(p: pj.Projekt, system: int | None) -> dict | None:
        """Kopf der Gebaeude fuer die Oberflaeche; in einem anderen System als die Bohrungen kommen sie nicht ins IFC -
        das wird gesagt, nicht still weggelassen."""
        if not p.gebaeude:
            return None
        kopf = dict(p.gebaeude)
        if system and kopf.get("epsg") and int(kopf["epsg"]) != int(system):
            kopf["hinweis"] = (f"Gebäude in EPSG:{kopf['epsg']}, die Bohrungen in EPSG:{system} – sie kommen nicht ins "
                               "Modell; neu abrufen")
        return kopf

    def _gebaeude_fuer_ifc(self, sig: str, p: pj.Projekt, m) -> dict:
        """Gebaeude und Angaben je Dienst fuer ifc_schreiben (nur im System des Modells)."""
        pfad = self.ordner(sig) / "gebaeude.json"
        if not p.gebaeude or not pfad.exists() or p.gebaeude.get("epsg") != m.epsg:
            return {}
        daten = json.loads(pfad.read_text(encoding="utf-8"))
        q = daten["quelle"]
        return {"gebaeude": daten["gebaeude"],
                "gebaeude_info": {"Abgerufen": q["abgerufen"], "Hinweis": "Bestand aus dem LoD2 des Landes (Umgebung)",
                                  "dienste": {d["dienst"]: {"Quelle": f"{d['titel']} ({d['land']})", "Anbieter": d["anbieter"],
                                                            "Lizenz": d["lizenz"], "Namensnennung": d["namensnennung"]}
                                              for d in q["dienste"]}}}

    @staticmethod
    def _mit_dgm(p: pj.Projekt) -> bool:
        """Oberkante des Modells aus dem DGM: DGM geladen, Lage nach Koordinaten, Einstellung an."""
        return bool(p.dgm) and p.lage_modus == pj.LAGE_KOORDINATEN and pj.einstellungen(p).gelaende_dgm

    def _dgm_fuer_modell(self, sig: str, p: pj.Projekt) -> tuple:
        """(Raster, Angaben) fuer den Modellierer oder (None, None)."""
        raster = self._raster(sig, p) if self._mit_dgm(p) else None
        if raster is None:
            return None, None
        return raster, {"name": p.dgm.get("name"), "raster_m": p.dgm.get("dx"), "quelle_dienst": p.dgm.get("quelle")}

    def _gelaende(self, sig: str, docs: list[dict], p: pj.Projekt) -> dict | None:
        """Kopf des DGM und Vergleich GOK - DGM fuer die Oberflaeche (None ohne DGM)."""
        if not p.dgm:
            return None
        kopf = {k: v for k, v in p.dgm.items() if k != "datei"}
        raster = self._raster(sig, p)
        if raster is None:
            return {"info": kopf, "pruefung": None, "fehler": "DGM-Datei fehlt im Projektordner – bitte neu laden"}
        if p.lage_modus != pj.LAGE_KOORDINATEN:
            return {"info": kopf, "pruefung": None, "fehler": "Vergleich nur mit Lage nach Koordinaten"}
        return {"info": kopf, "pruefung": gelaende.gok_pruefen(raster, pj.gelaende_eingabe(docs, p)), "fehler": ""}

    def _gok_vorschlaege(self, sig: str, docs: list[dict], p: pj.Projekt, ids: list[str] | None) -> dict[str, float]:
        raster = self._raster(sig, p)
        if raster is None:
            raise ValueError("kein DGM geladen")
        return gelaende.gok_vorschlaege(raster, pj.gelaende_eingabe(docs, p), ids)

    # ------------------------------------------------------------ Bohrungen der Laender (docs/23 §2.2, nur auf Klick)
    def sgd_abfragen(self, sig: str, radius: float | None = None, holer=None) -> dict:
        """Dienste der Laender um die Mitte des Projekts abfragen; Treffer mit Gegenprobe gegen das Gutachten."""
        with self.sperre(sig):
            docs, p = self.laden(sig)
            x, y, epsg = pj.projekt_mitte(docs, p)
        erg = bohrdaten.abfragen(x, y, epsg, radius or bohrdaten.RADIUS_STANDARD, holer=holer)   # Netz: ohne Sperre
        with self.sperre(sig):
            docs, p = self.laden(sig)
            eigene = [b for b in pj.gelaende_eingabe(docs, p) if not str(b["id"]).startswith(f"{len(self._gutachten(sig))}:")]
            erg["gegenprobe"] = self._gegenprobe(erg, eigene)
            json_schreiben(self.ordner(sig) / "sgd.json", erg)
            p.version += 1
            self.sichern(sig)
            return erg

    def sgd_uebernehmen(self, sig: str, auswahl: list[dict], holer=None) -> str:
        """Gewaehlte Bohrungen (BoreholeML mit Schichtdaten) als weiteres Dokument ins Projekt; Herkunft markiert."""
        with self.sperre(sig):
            self.laden(sig)                              # unbekanntes Projekt: KeyError (404), bevor ein Dienst gefragt wird
        je_dienst: dict[str, list[str]] = {}
        for a in auswahl:
            je_dienst.setdefault(str(a.get("dienst")), []).append(str(a.get("id")))
        geholt = [bohrdaten.holen(d, ids, holer=holer) for d, ids in je_dienst.items()]   # Netz: ohne Sperre
        with self.sperre(sig):
            docs, p = self.laden(sig)
            gutachten = self._gutachten(sig)
            fremd = docs[len(gutachten)] if len(docs) > len(gutachten) else {
                "document": {"file": "Bohrungen der Länder (SGD)", "sha256": "", "parser_version": "sgd", "pages": None},
                "boreholes": [], "soundings": {}}
            schon = {(b.get("quelle"), b.get("fremd_id")) for b in fremd["boreholes"]}
            neu = [b for doc in geholt for b in doc["boreholes"] if (b.get("quelle"), b.get("fremd_id")) not in schon]
            if not neu:
                raise ValueError("diese Bohrungen sind schon im Projekt")
            system = self._system(docs, p)               # die Dienste liefern ohne Zonenkennung, das Projekt evtl. mit
            for b in neu:
                v = utm.versatz(b.get("crs_epsg"), system) if system else None
                if v:
                    b["x"], b["crs_epsg"] = float(b["x"]) + v, system
            fremd["boreholes"] += neu
            json_schreiben(self.ordner(sig) / "fremd.json", fremd)
            self._projekte[sig] = (vh.einsetzen(gutachten + [fremd], p), p)
            p.version += 1
            self.sichern(sig)
            fehlen = [i for doc in geholt for i in doc.get("fehlen", [])]
            return (f"{len(neu)} Bohrungen der Länder übernommen ({', '.join(b['code'] for b in neu[:6])}"
                    f"{' …' if len(neu) > 6 else ''})" + (f"; nicht geliefert: {', '.join(fehlen)}" if fehlen else ""))

    def sgd_verwerfen(self, sig: str) -> None:
        """Die letzte Abfrage vergessen (uebernommene Bohrungen bleiben; entfernen wie jede Bohrung)."""
        with self.sperre(sig):
            _, p = self.laden(sig)
            (self.ordner(sig) / "sgd.json").unlink(missing_ok=True)
            p.version += 1
            self.sichern(sig)

    def _gutachten(self, sig: str) -> list[dict]:
        return json.loads((self.ordner(sig) / "docs.json").read_text(encoding="utf-8"))

    def _sgd(self, sig: str, docs: list[dict]) -> dict | None:
        datei = self.ordner(sig) / "sgd.json"
        if not datei.exists():
            return None
        erg = json.loads(datei.read_text(encoding="utf-8"))
        n = len(self._gutachten(sig))
        drin = {(b.get("quelle"), b.get("fremd_id")) for d in docs[n:] for b in d["boreholes"]}
        for t in erg["treffer"]:
            t["uebernommen"] = (t["dienst"], t["id"]) in drin
            t["uebernehmbar"] = t["schichten"] == "boreholeml" and not t.get("gutachten") and not t["uebernommen"]
        return erg

    # ------------------------------------------------------------ Seiten des Gutachtens (Quelle einer Schicht)
    def seite(self, sig: str, dokument: int, seite: int) -> dict:
        docs, _ = self.laden(sig)
        if not 0 <= dokument < len(docs):
            raise KeyError(dokument)
        pfad = pl.pdf_pfad(docs[dokument]["document"])
        if pfad is None:
            raise KeyError("PDF nicht abgelegt (Beispiel ohne PDF)")
        import pymupdf
        sha = docs[dokument]["document"]["sha256"][:16]
        ziel = self.web / "seiten" / f"{sha}_{seite}.png"
        with pymupdf.open(pfad) as pdf:
            if not 0 <= seite < pdf.page_count:
                raise KeyError(seite)
            r = pdf[seite].rect
            skala = min(2400 / max(r.width, r.height), 200 / 72)
            if not ziel.exists():
                pdf[seite].get_pixmap(matrix=pymupdf.Matrix(skala, skala), alpha=False).save(str(ziel))
        return {"url": f"/dateien/seiten/{ziel.name}", "px_je_pt": skala, "breite_pt": r.width, "hoehe_pt": r.height,
                "seite": seite, "seiten": docs[dokument]["document"].get("pages")}

    # ------------------------------------------------------------ Extraktion im Hintergrund
    def extrahieren(self, dateien: list[tuple[str, bytes]], ocr: bool, standort: str | None = None) -> Auftrag:
        """standort: Signatur eines Standort-Projekts, dessen Bohrungen der Laender, DGM und Gebaeude mitkommen."""
        if standort:
            self.laden(standort)                                 # KeyError, wenn es das Projekt nicht gibt
        a = Auftrag(uuid.uuid4().hex[:12], [n for n, _ in dateien])
        self._auftraege[a.id] = a
        threading.Thread(target=self._extrahieren, args=(a, dateien, ocr, standort), daemon=True).start()
        return a

    def _extrahieren(self, a: Auftrag, dateien: list[tuple[str, bytes]], ocr: bool, standort: str | None = None) -> None:
        """Der Auftrag endet immer: die Seite fragt, bis er fertig ist."""
        try:
            self._dateien_extrahieren(a, dateien, ocr, standort)
        except Exception as err:                               # noqa: BLE001 - Meldung statt endlosem Warten
            a.fehler.append(f"Projekt nicht angelegt: {type(err).__name__}: {err}")
            traceback.print_exc()
        finally:
            a.fertig = True
            self._ablage_aufraeumen()

    def _dateien_extrahieren(self, a: Auftrag, dateien: list[tuple[str, bytes]], ocr: bool, standort: str | None) -> None:
        docs = []
        with self._extraktion:
            for nr, (name, daten) in enumerate(dateien, start=1):
                a.stand.update(datei=name, nr=nr, dateien=len(dateien), seite=0, seiten=0, klasse="")
                if not daten.startswith(b"%PDF-"):              # Extraktion als JSON oder Bohrungen als BoreholeML
                    try:
                        docs += [boreholeml.importieren(daten, name)] if _ist_xml(daten) else extraktion_aus_json(daten)
                    except ValueError as err:
                        a.fehler.append(f"{name}: {err}")
                    continue

                def melden(seite: int, seiten: int, klasse: str) -> None:
                    a.stand.update(seite=seite, seiten=seiten, klasse=klasse)
                try:
                    docs.append(pl.pdf_extrahieren(name, daten, ocr, melden))
                except Exception as err:                  # ein kaputtes PDF stoppt die anderen nicht
                    a.fehler.append(f"{name}: {type(err).__name__}: {err}")
                    traceback.print_exc()
        if docs and any(d["boreholes"] for d in docs):
            a.projekt = self.anlegen(docs)
            if standort:
                try:
                    self._standort_uebernehmen(standort, a.projekt)
                except Exception as err:                       # das Gutachten-Projekt bleibt in jedem Fall
                    a.fehler.append(f"Standort nicht übernommen: {type(err).__name__}: {err}")
                    traceback.print_exc()
        elif docs:
            a.fehler.append("In den Dokumenten wurde keine Bohrung erkannt. Ist eine Seite mit Bohrprofilen dabei? "
                            "Bei Scans OCR einschalten.")

    def auftrag(self, aid: str) -> Auftrag:
        return self._auftraege[aid]

    def beispiel(self, schluessel: str, ocr: bool = False) -> dict:
        """Beispiel oeffnen: JSON direkt als Projekt, das PDF ueber die Extraktion (Auftrag), ein Standort als Projekt am
        Punkt (im Schritt Lage; schon angelegt: wie zuletzt)."""
        if schluessel in STANDORT_BEISPIELE:
            _, x, y, epsg, name = STANDORT_BEISPIELE[schluessel]
            sig, vorhanden = self.standort_anlegen(x, y, epsg, name)
            with self.sperre(sig):
                return {"projekt": sig, "schritt": self.laden(sig)[1].schritt if vorhanden else "lage"}
        _, datei = BEISPIELE[schluessel]
        pfad = pl.BEISPIELE / datei
        if pfad.suffix == ".pdf":
            return {"auftrag": self.extrahieren([(pfad.name, pfad.read_bytes())], ocr).id}
        docs = [json.loads(pfad.read_text(encoding="utf-8"))]
        neu = not (self.ordner(signatur(docs)) / "projekt.json").exists()
        sig = self.anlegen(docs)
        if neu:
            self.beispiel_geprueft(sig)
        return {"projekt": sig, **({"schritt": "modell"} if schluessel == HAUPTBEISPIEL and neu else {})}

    def beispiel_geprueft(self, sig: str) -> list[str]:
        """Ein Beispiel nennt seine geprueften Bohrungen (document.geprueft): sie werden beim Anlegen geprueft, wie
        von Hand (Schritt Bohrungen); die anderen bleiben ungeprueft und gehen so markiert weiter (Ground Family)."""
        with self.sperre(sig):
            docs, _ = self.laden(sig)
            codes = set(docs[0]["document"].get("geprueft") or [])
            ops = [{"op": "bohrung_pruefen", "id": bid, "wert": True} for bid, _, b in pj.bohrungen(docs)
                   if b["code"] in codes]
        return self.aendern(sig, ops) if ops else []

    @staticmethod
    def beispiel_signatur(schluessel: str) -> str | None:
        """Signatur des Projekts, das ein JSON-Beispiel anlegt (die Seite erkennt daran das Hauptbeispiel)."""
        datei = BEISPIELE.get(schluessel, ("", ""))[1]
        pfad = pl.BEISPIELE / datei
        if not datei.endswith(".json") or not pfad.is_file():
            return None
        return signatur([json.loads(pfad.read_text(encoding="utf-8"))])

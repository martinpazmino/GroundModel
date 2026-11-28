"""Werkzeuge fuer LLMs: das Informationspaket nur lesen (D108, docs/29 §7, #30).

Ein LLM bekommt keine Zahlen aus dem Gedaechtnis, sondern aus diesen Funktionen: jede Antwort nennt die Ids, aus
denen sie kommt (AGSi-Id, Eintrag im Manifest, Katalog-Id) und die Wertart (observed, interpreted, modelled, derived,
assumed). Nichts wird geschrieben, nichts gerechnet ausser dem Planer des Katalogs (deterministisch). Das Paket ist
das ZIP aus dem Export ``agsi`` (AGSi 1.0.1 + manifest.json); beim Oeffnen werden die sha256 der Teile gegen das
Manifest geprueft, ein veraendertes Paket wird gemeldet.

Reine Daten und Logik (keine anderen Bereiche des Repositorys); der MCP-Server darueber ist ``wissen.mcp_server``.
"""
from __future__ import annotations

import hashlib
import json
import zipfile
from pathlib import Path

from . import katalog, planen

HINWEIS = ("GroundTwin leitet ab; charakteristische Werte legt der Ingenieur fest. Zahlen nur mit ihrer Id und Wertart "
           "weitergeben.")


class Paket:
    """Ein geoeffnetes Informationspaket (nur lesen)."""

    def __init__(self, pfad: str | Path):
        self.pfad = Path(pfad)
        with zipfile.ZipFile(self.pfad) as z:
            self._dateien = {n: z.read(n) for n in z.namelist() if not n.endswith("/")}
        self.manifest = json.loads(self._dateien["manifest.json"])
        name = next((n for n in self._dateien if n.endswith("_agsi.json")), None)
        if name is None:
            raise ValueError("kein AGSi-Teil (<name>_agsi.json) im Paket")
        self.agsi_datei = name
        self.agsi = json.loads(self._dateien[name])
        self.integritaet = self._pruefen()
        self._nach_id = {w["agsi_id"]: w for w in self.manifest.get("werte") or []}

    def _pruefen(self) -> dict:
        """sha256 jedes Teils gegen das Manifest; abweichend oder fehlend wird genannt, nie still uebergangen."""
        abweichend, fehlt = [], []
        for name, t in (self.manifest.get("teile") or {}).items():
            daten = self._dateien.get(t.get("pfad") or name)
            if daten is None:
                fehlt.append(name)
            elif t.get("sha256") and hashlib.sha256(daten).hexdigest() != t["sha256"]:
                abweichend.append(name)
        return {"ok": not abweichend and not fehlt, "abweichend": abweichend, "fehlt": fehlt}

    # ------------------------------------------------------------ Bausteine
    def _modelle(self) -> list[dict]:
        return list(self.agsi.get("agsiModel") or [])

    def _protokoll(self, agsi_id: str) -> dict | None:
        """Eintrag des Manifests zu einer Id: Wertart und Herkunft."""
        w = self._nach_id.get(agsi_id)
        return None if w is None else {k: w[k] for k in ("kind", "groesse", "herkunft", "unsicherheit") if k in w}

    def _quelle(self, *ids: str) -> dict:
        return {"paket": self.pfad.name, "ids": [i for i in ids if i], "integritaet_ok": self.integritaet["ok"]}

    # ------------------------------------------------------------ Werkzeuge
    def uebersicht(self) -> dict:
        """Projekt, Koordinatensystem, Quellen (sha256), Modelle, Bohrungen, Bewertbarkeit, Pruefung der Teile."""
        p = self.agsi.get("agsProject") or {}
        crs = (p.get("agsProjectCoordinateSystem") or [{}])[0]
        modelle = [{"id": m.get("modelID"), "name": m.get("modelName"), "art": m.get("modelType"),
                    "einheiten": len(m.get("agsiModelElement") or []),
                    "bohrungen": sum(len(o.get("agsiObservationExpHole") or []) for o in m.get("agsiObservationSet") or []),
                    "verwendung": m.get("usage"), "unsicherheit": m.get("uncertainty")} for m in self._modelle()]
        return {"projekt": p.get("projectName"), "koordinatensystem": {"lage": crs.get("systemNameXY"),
                                                                        "hoehe": crs.get("systemNameZ")},
                "erzeugt": self.manifest.get("erzeugt"), "groundtwin": self.manifest.get("groundtwin_version"),
                "quellen": self.manifest.get("quellen") or [], "modelle": modelle,
                "bewertbarkeit": (self.manifest.get("bereitschaft") or {}).get("zusammenfassung"),
                "analyse": self.manifest.get("analyse"), "teile": sorted(self.manifest.get("teile") or {}),
                "integritaet": self.integritaet, "hinweis": HINWEIS, "quelle": self._quelle(self.agsi_datei)}

    def einheiten(self, modell_id: str | None = None) -> dict:
        """Einheiten (agsiModelElement) eines oder aller Modelle mit Eigenschaften, je mit Wertart und Herkunft."""
        out = []
        for m in self._modelle():
            if modell_id and m.get("modelID") != modell_id:
                continue
            for e in m.get("agsiModelElement") or []:
                eig = [{"id": s.get("dataID"), "eigenschaft": s.get("codeID"), "fall": s.get("caseID"),
                        "min": s.get("valueMin"), "max": s.get("valueMax"), "mittel": s.get("valueMean"),
                        "n": s.get("valueCount"), "text": s.get("valueSummaryText"),
                        "protokoll": self._protokoll(str(s.get("dataID") or ""))}
                       for s in (e.get("agsiDataPropertySummary") or [])]
                geo = (e.get("agsiGeometry") or {}).get("geometryID")
                out.append({"modell": m.get("modelID"), "id": e.get("elementID"), "name": e.get("elementName"),
                            "art": e.get("elementType"), "beschreibung": e.get("description"),
                            "geometrie": geo, "protokoll": self._protokoll(str(geo or e.get("elementID"))),
                            "eigenschaften": eig})
        if modell_id and not out:
            raise KeyError(f"kein Modell {modell_id}")
        return {"einheiten": out, "quelle": self._quelle(*[e["id"] for e in out])}

    def bohrungen(self, code: str | None = None) -> dict:
        """Bohrungen (agsiObservationExpHole) mit Lage, Endtiefe und Schichten; mit code nur diese."""
        out = []
        for m in self._modelle():
            for o in m.get("agsiObservationSet") or []:
                for h in o.get("agsiObservationExpHole") or []:
                    if code and h.get("holeName") != code and h.get("holeID") != code:
                        continue
                    spalten = [{"oben_m": c.get("topDepth"), "unten_m": c.get("bottomDepth"),
                                "beschreibung": c.get("description"), "einheit": c.get("geologyCode"),
                                "legende": c.get("legendCode")} for c in h.get("agsiObservationColumn") or []]
                    out.append({"id": h.get("holeID"), "code": h.get("holeName"), "art": h.get("holeType"),
                                "lage": h.get("topCoordinate"), "endtiefe_m": h.get("verticalHoleDepth"),
                                "schichten": spalten, "bemerkung": h.get("remarks"),
                                "protokoll": {"lage_gok": self._protokoll(str(h.get("holeID"))),
                                              "schichten": self._protokoll(f"{h.get('holeID')}/Spalten")}})
        if code and not out:
            raise KeyError(f"keine Bohrung {code}")
        return {"bohrungen": out, "quelle": self._quelle(*[b["id"] for b in out])}

    def wert(self, agsi_id: str) -> dict:
        """Ein Objekt des Pakets nach seiner Id (Modell, Einheit, Bohrung, Eigenschaft) mit seinem Manifest-Eintrag."""
        objekte = list(_objekte(self.agsi))
        treffer = next((o for o in objekte if any(str(o.get(k)) == agsi_id for k in PRIMAER)), None) \
            or next((o for o in objekte if agsi_id in _ids(o)), None)        # Codes (codeID) erst danach
        protokoll = self._protokoll(agsi_id)
        if protokoll is None and "/" in agsi_id:                     # Schicht B1/S1: Protokoll der Spalten von B1
            protokoll = self._protokoll(agsi_id.split("/")[0] + "/Spalten") or self._protokoll(agsi_id.split("/")[0])
        if protokoll is None and treffer is not None and (treffer.get("agsiGeometry") or {}).get("geometryID"):
            protokoll = self._protokoll(treffer["agsiGeometry"]["geometryID"])   # Einheit: Protokoll ihrer Geometrie
        if treffer is None and protokoll is None:
            raise KeyError(f"keine Id {agsi_id} im Paket")
        flach = None if treffer is None else {k: v for k, v in treffer.items() if not isinstance(v, (list, dict))}
        return {"id": agsi_id, "objekt": flach, "protokoll": protokoll, "quelle": self._quelle(agsi_id)}

    def luecken(self) -> dict:
        """Was fehlt: offene Punkte des Manifests, Bewertungen blockiert/hinweisend mit fehlenden und angenommenen
        Groessen, Vollstaendigkeit je Einheit."""
        b = self.manifest.get("bereitschaft") or {}
        nicht = [{"id": e.get("id"), "titel": e.get("titel"), "status": e.get("status"), "fehlt": e.get("fehlt") or [],
                  "angenommen": e.get("angenommen") or []}
                 for e in b.get("eintraege") or [] if e.get("status") != "moeglich"]
        return {"offen": self.manifest.get("offen") or [], "bewertungen": nicht,
                "vollstaendigkeit": self.manifest.get("vollstaendigkeit") or {}, "quelle": self._quelle("manifest.json")}

    def bewertbarkeit(self) -> dict:
        """Bewertbarkeit, wie sie beim Export berechnet wurde (Manifest): je Eintrag moeglich / hinweisend /
        blockiert und je fehlender Groesse, was sie liefert."""
        return {**(self.manifest.get("bereitschaft") or {}), "quelle": self._quelle("manifest.json")}


def planen_mit(groessen: list[str]) -> dict:
    """Planer des Katalogs (deterministisch) fuer frei gewaehlte Grundgroessen: 'was waere bewertbar, wenn …'."""
    return {**planen(set(groessen)), "quelle": {"ids": ["katalog"]}}


def katalog_eintrag(eintrag_id: str | None = None) -> dict:
    """Ein Eintrag des Wissenskatalogs (Eingaben, Ausgaben, Gueltigkeit, Unsicherheit, Quelle) oder die Liste."""
    k = katalog()
    if eintrag_id is None:
        return {"eintraege": [{"id": e["id"], "titel": e.get("title"), "art": e["kind"], "quelle": e["source"]["citation"]}
                              for e in k.values()]}
    if eintrag_id not in k:
        raise KeyError(f"kein Katalogeintrag {eintrag_id}")
    return {k_: v for k_, v in k[eintrag_id].items() if k_ != "daten"} | {"quelle": {"ids": [eintrag_id]}}


PRIMAER = ("elementID", "holeID", "columnID", "geometryID", "dataID", "modelID", "observationSetID", "documentID")


def _ids(o: dict) -> set[str]:
    return {str(v) for k, v in o.items() if k.endswith("ID") and isinstance(v, (str, int))}


def _objekte(o):
    if isinstance(o, dict):
        yield o
        for v in o.values():
            yield from _objekte(v)
    elif isinstance(o, list):
        for x in o:
            yield from _objekte(x)

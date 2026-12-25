"""HTTP-Schnittstelle der Baugrundmodell-App (FastAPI). Die Oberflaeche (apps/web, Schritt-App) liegt gebaut in
apps/web/dist und wird hier mit ausgeliefert: ein Prozess, ein Port, kein Node noetig (docs/21).

    python -m server            -> http://127.0.0.1:8500

Im Netz (docs/22): GEO_AGENT_PASSWORT schuetzt alles mit HTTP-Basic-Anmeldung, GEO_AGENT_MAX_MB begrenzt Uploads,
/gesund antwortet ohne Anmeldung (Health-Check der Plattform). Lizenz AGPL-3.0-or-later (LICENSE).
"""
from __future__ import annotations

import base64
import binascii
import os
import re
import secrets
import tempfile
import unicodedata
import urllib.parse
from pathlib import Path

from fastapi import FastAPI, File, Form, Request, UploadFile
from fastapi.responses import JSONResponse, Response, StreamingResponse
from fastapi.staticfiles import StaticFiles
from pydantic import BaseModel

from ui import pipeline as pl

from .arbeitsplatz import BEISPIELE, HAUPTBEISPIEL, STANDORT_BEISPIELE, Arbeitsplatz, bohrdaten
from . import dienste_werkzeug as werkzeug
from . import projektdatei

DIST = Path(__file__).resolve().parents[1] / "apps" / "web" / "dist"
VERSION = "3.0"
LIZENZ = "AGPL-3.0-or-later"
QUELLCODE = "https://github.com/martinpazmino/GroundTwin"          # AGPL § 13: Quelltext fuer Nutzer im Netz
GROUNDTUNNEL = "http://localhost:8600"            # naechste App der Ground Family (GroundTunnel, eigener Server)
GROUNDML = "http://localhost:8700"                # GroundML (Seite im Stil von Orange), nur der Link im Kopf
PAKET_TYP = {".json": "application/json", ".csv": "text/csv; charset=utf-8", ".ifc": "application/x-step"}


def herunterladen(name: str) -> str:
    """Content-Disposition eines Downloads: ohne die Zeichen, die Windows im Dateinamen verbietet, als ASCII-Ersatz und
    voll als UTF-8 (RFC 6266). Mit "–" oder "✓" im Projektnamen brach sonst jeder Export ab (Kopfzeilen sind latin-1)."""
    sauber = re.sub(r'[<>:"/\\|?*\x00-\x1f]', "_", name).strip(" .") or "export"
    ersatz = unicodedata.normalize("NFKD", sauber).encode("ascii", "ignore").decode("ascii").strip(" .") or "export"
    return f"attachment; filename=\"{ersatz}\"; filename*=UTF-8''{urllib.parse.quote(sauber)}"


def anmeldung_ok(kopf: str | None, passwort: str, benutzer: str = "") -> bool:
    """HTTP-Basic-Anmeldung pruefen (zeitkonstant); ohne festen Benutzer zaehlt nur das Passwort."""
    if not kopf or not kopf.lower().startswith("basic "):
        return False
    try:
        name, _, wort = base64.b64decode(kopf[6:].strip()).decode("utf-8").partition(":")
    except (binascii.Error, UnicodeDecodeError):
        return False
    name_ok = secrets.compare_digest(name.encode(), benutzer.encode()) if benutzer else True
    return secrets.compare_digest(wort.encode(), passwort.encode()) and name_ok


class Groessengrenze:
    """Zaehlt die Bytes beim Empfang: eine Anfrage in Stuecken (chunked) nennt ihre Groesse vorher nicht (D117)."""

    def __init__(self, app, max_bytes: int):
        self.app, self.max_bytes = app, max_bytes

    async def __call__(self, scope, receive, send):
        if scope["type"] != "http":
            return await self.app(scope, receive, send)
        stand = {"bytes": 0, "zu_gross": False, "begonnen": False}

        async def empfangen():
            nachricht = await receive()
            stand["bytes"] += len(nachricht.get("body") or b"")
            if stand["bytes"] > self.max_bytes:
                stand["zu_gross"] = True
                return {"type": "http.disconnect"}             # der Rest wird nicht mehr gelesen
            return nachricht

        async def senden(nachricht):
            if stand["zu_gross"] and not stand["begonnen"]:
                return                                         # statt der Folgefehler kommt unten die 413
            stand["begonnen"] = True
            await send(nachricht)

        try:
            await self.app(scope, empfangen, senden)
        except Exception:                                      # noqa: BLE001 - Abbruch, den die Grenze ausgeloest hat
            if not stand["zu_gross"]:
                raise
        if stand["zu_gross"] and not stand["begonnen"]:
            await JSONResponse({"detail": f"Anfrage zu groß (höchstens {self.max_bytes / 1024 / 1024:g} MB)"},
                               status_code=413)(scope, receive, send)


class Aenderungen(BaseModel):
    ops: list[dict]


class Kommentar(BaseModel):
    kommentar: str = ""


class Beispiel(BaseModel):
    name: str
    ocr: bool = False


class Standort(BaseModel):
    x: float
    y: float
    epsg: int
    name: str = ""


class SgdAbfrage(BaseModel):
    radius: float | None = None


class DgmAbruf(BaseModel):
    rand: float | None = None


class GebaeudeAbruf(BaseModel):
    rand: float | None = None


class Analyse(BaseModel):
    laeufe: int = 100


class Punkt2(BaseModel):
    x: float
    y: float


class SgdAuswahl(BaseModel):
    auswahl: list[dict]


class Seite(BaseModel):
    seite: int = 0
    art: str = "plan"


class Register(BaseModel):
    dienste: list[dict]
    version: str


class RegisterPruefen(BaseModel):
    id: str = ""
    eintrag: dict | None = None


def app_erstellen(arbeit: Path | None = None, passwort: str | None = None, max_mb: float | None = None) -> FastAPI:
    """passwort / max_mb: sonst aus GEO_AGENT_PASSWORT (leer = ohne Anmeldung, nur fuer localhost gedacht) und
    GEO_AGENT_MAX_MB (Standard 200 MB je Anfrage)."""
    ap = Arbeitsplatz(arbeit)
    app = FastAPI(title="GroundTwin – Baugrundmodell", version=VERSION)
    app.state.arbeitsplatz = ap
    passwort = os.environ.get("GEO_AGENT_PASSWORT", "") if passwort is None else passwort
    benutzer = os.environ.get("GEO_AGENT_BENUTZER", "")
    max_mb = float(os.environ.get("GEO_AGENT_MAX_MB") or 200) if max_mb is None else max_mb
    quellcode = os.environ.get("GEO_AGENT_QUELLCODE") or QUELLCODE
    groundtunnel = (os.environ.get("GEO_AGENT_GROUNDTUNNEL") or GROUNDTUNNEL).rstrip("/")
    groundml = (os.environ.get("GEO_AGENT_GROUNDML") or GROUNDML).rstrip("/")

    @app.middleware("http")
    async def zugang(request: Request, call_next):
        """Im Netz: Anmeldung fuer alles ausser der Pruefung /gesund und den Uebergabe-Paketen (/paket/<token>/...:
        das zufaellige Token einer angemeldeten Uebergabe ist der Zugang); zu grosse Anfragen gleich abweisen."""
        if request.url.path != "/gesund" and not request.url.path.startswith("/paket/"):
            if passwort and not anmeldung_ok(request.headers.get("authorization"), passwort, benutzer):
                return Response("Anmeldung erforderlich", status_code=401,
                                headers={"WWW-Authenticate": 'Basic realm="GroundTwin", charset="UTF-8"'})
            laenge = request.headers.get("content-length", "")
            if laenge.isdigit() and int(laenge) > max_mb * 1024 * 1024:
                return JSONResponse({"detail": f"Anfrage zu groß (höchstens {max_mb:g} MB)"}, status_code=413)
            if request.method not in ("GET", "HEAD", "OPTIONS") \
                    and request.headers.get("sec-fetch-site", "same-origin") not in ("same-origin", "none"):
                return JSONResponse({"detail": "Anfrage von einer fremden Seite"}, status_code=403)   # Browser nennt sie
        return await call_next(request)

    app.add_middleware(Groessengrenze, max_bytes=int(max_mb * 1024 * 1024))

    @app.exception_handler(KeyError)
    async def nicht_gefunden(_: Request, err: KeyError):
        return JSONResponse({"detail": f"nicht gefunden: {err.args[0] if err.args else ''}"}, status_code=404)

    @app.exception_handler(ValueError)
    async def ungueltig(_: Request, err: ValueError):
        return JSONResponse({"detail": str(err)}, status_code=400)

    @app.exception_handler(werkzeug.Konflikt)
    async def konflikt(_: Request, err: Exception):
        return JSONResponse({"detail": str(err)}, status_code=409)

    @app.exception_handler(werkzeug.Gesperrt)
    async def gesperrt(_: Request, err: Exception):
        return JSONResponse({"detail": str(err)}, status_code=403)

    @app.exception_handler(bohrdaten.DienstFehler)
    async def dienst_fehler(_: Request, err: Exception):
        """Ein Dienst des Landes antwortet nicht oder mit Fehler: Meldung an die Oberflaeche statt Serverfehler."""
        return JSONResponse({"detail": f"Dienst des Landes: {err}"}, status_code=502)

    # ------------------------------------------------------------ Start
    @app.get("/gesund")
    def gesund():
        """Lebenszeichen fuer die Plattform (ohne Anmeldung, ohne Daten)."""
        return {"ok": True, "version": VERSION}

    @app.get("/api/homogenbereiche")
    def homogenbereiche_daten():
        from baugrundmodell import homogenbereiche as hb      # Kennwerte je ATV der VOB/C (docs/28), mit Quelle
        d = hb.daten()
        return {"atv": d["atv"], "kennwerte": d["kennwerte"], "matrix": d["matrix"], "quelle": d["quelle"],
                "legende": d["legende"]}

    @app.get("/api/info")
    def info():
        return {"version": VERSION, "ocr": pl.ocr_verfuegbar(), "implizit": pl.implizit_verfuegbar(),
                "lizenz": LIZENZ, "quellcode": quellcode, "groundtunnel": groundtunnel, "groundml": groundml,
                "beispiele": [{"name": k, "titel": t} for k, (t, _) in BEISPIELE.items()]
                + [{"name": k, "titel": v[0], "standort": True} for k, v in STANDORT_BEISPIELE.items()],
                "hauptbeispiel": {"name": HAUPTBEISPIEL, "titel": BEISPIELE[HAUPTBEISPIEL][0],
                                  "sig": ap.beispiel_signatur(HAUPTBEISPIEL)}}

    @app.get("/api/projekte")
    def projekte():
        return ap.liste()

    @app.post("/api/gutachten")
    async def gutachten(dateien: list[UploadFile] = File(...), ocr: bool = Form(True), standort: str = Form("")):
        inhalt = [(f.filename or "dokument.pdf", await f.read()) for f in dateien]
        if not inhalt or not all(d[:5] == b"%PDF-" or n.lower().endswith((".json", ".xml")) for n, d in inhalt):
            raise ValueError("bitte PDF-Dateien hochladen (oder eine Extraktion als JSON, Bohrungen als BoreholeML)")
        return ap.extrahieren(inhalt, ocr and pl.ocr_verfuegbar(), standort.strip() or None).als_dict()

    @app.post("/api/projektdatei")
    def projektdatei_oeffnen(datei: UploadFile = File(...)):
        """Projekt aus einer Projektdatei anlegen (D122); entpackt hoechstens das Zehnfache einer Anfrage."""
        return projektdatei.oeffnen(ap, datei.file, 10 * max_mb, VERSION)

    @app.post("/api/standort")
    def standort(s: Standort):
        """Projekt an einem Punkt ohne Gutachten (Vorerkundung, docs/23 §2.3)."""
        sig, vorhanden = ap.standort_anlegen(s.x, s.y, s.epsg, s.name)
        return {"projekt": sig, "vorhanden": vorhanden}

    @app.get("/api/standort/punkt")
    def standort_punkt(laenge: float, breite: float, epsg: int | None = None):
        """Klick in die Karte -> Rechts-/Hochwert in ETRS89/UTM und die Dienste der Laender an diesem Ort."""
        return ap.standort_punkt(laenge, breite, epsg)

    # ------------------------------------------------------------ Werkzeug „Dienste der Länder“ (dienste.html)
    bearbeiten, grund = werkzeug.bearbeiten_erlaubt(passwort)

    @app.get("/api/dienste")
    def dienste_register():
        return werkzeug.ansicht(bearbeiten, grund)

    @app.put("/api/dienste")
    def dienste_speichern(r: Register):
        werkzeug.speichern(r.dienste, r.version, bearbeiten)
        return werkzeug.ansicht(bearbeiten, grund)

    @app.post("/api/dienste/pruefen")
    def dienste_pruefen(r: RegisterPruefen):
        return werkzeug.pruefen(r.id, r.eintrag, bearbeiten)

    @app.get("/api/auftrag/{aid}")
    def auftrag(aid: str):
        return ap.auftrag(aid).als_dict()

    @app.post("/api/beispiel")
    def beispiel(b: Beispiel):
        if b.name not in BEISPIELE and b.name not in STANDORT_BEISPIELE:
            raise KeyError(b.name)
        return ap.beispiel(b.name, b.ocr and pl.ocr_verfuegbar())

    # ------------------------------------------------------------ Projekt
    @app.get("/api/projekt/{sig}")
    def zustand(sig: str):
        return ap.zustand(sig)

    @app.delete("/api/projekt/{sig}")
    def loeschen(sig: str):
        ap.loeschen(sig)
        return {"ok": True}

    @app.post("/api/projekt/{sig}/aendern")
    def aendern(sig: str, a: Aenderungen):
        meldungen = ap.aendern(sig, a.ops)
        return {"meldungen": meldungen, "zustand": ap.zustand(sig)}

    @app.get("/api/projekt/{sig}/projektdatei")
    def projektdatei_sichern(sig: str, pdf: bool = False):
        """Projekt als eine Datei; pdf: mit dem Gutachten und dem Plan. Zwischendatei ohne Namen: es bleibt nichts liegen."""
        zwischen = tempfile.TemporaryFile()
        try:
            _, name = projektdatei.sichern(ap, sig, zwischen, pdf, VERSION)
        except BaseException:
            zwischen.close()
            raise
        groesse = zwischen.tell()
        zwischen.seek(0)

        def stuecke():
            with zwischen:
                while block := zwischen.read(projektdatei.BLOCK):
                    yield block
        return StreamingResponse(stuecke(), media_type="application/zip", headers={
            "Content-Disposition": herunterladen(name), "Content-Length": str(groesse)})

    @app.get("/api/projekt/{sig}/verlauf")
    def verlauf(sig: str):
        return ap.verlauf(sig)                             # was sich geaendert hat, ohne Personen (D123)

    @app.post("/api/projekt/{sig}/zuruecksetzen")
    def zuruecksetzen(sig: str):
        ap.zuruecksetzen(sig)
        return ap.zustand(sig)

    @app.get("/api/projekt/{sig}/bohrung/{bid}")
    def bohrung(sig: str, bid: str):
        return ap.bohrung(sig, bid)

    @app.get("/api/projekt/{sig}/sondierung/{sid}")
    def sondierung(sig: str, sid: str):
        return ap.sondierung(sig, sid)

    @app.get("/api/projekt/{sig}/seite/{dokument}/{seite}")
    def seite(sig: str, dokument: int, seite: int):
        return ap.seite(sig, dokument, seite)

    @app.post("/api/projekt/{sig}/unterlage")
    async def unterlage(sig: str, datei: UploadFile = File(...), art: str = Form("plan"), seite: int = Form(0)):
        daten = await datei.read()
        if daten[:5] != b"%PDF-":
            raise ValueError("bitte ein PDF hochladen")
        ap.unterlage_setzen(sig, datei.filename or "unterlage.pdf", daten, art, seite)
        return ap.zustand(sig)

    @app.post("/api/projekt/{sig}/unterlage/seite")
    def unterlage_seite(sig: str, s: Seite):
        ap.unterlage_setzen(sig, "", None, s.art, s.seite)
        return ap.zustand(sig)

    @app.delete("/api/projekt/{sig}/unterlage")
    def unterlage_entfernen(sig: str):
        ap.unterlage_entfernen(sig)
        return ap.zustand(sig)

    @app.post("/api/projekt/{sig}/dgm")
    async def dgm(sig: str, dateien: list[UploadFile] = File(...), epsg: str = Form("")):
        inhalt = [(f.filename or "dgm", await f.read()) for f in dateien]
        code = epsg.strip()
        if code and not code.isdigit():
            raise ValueError("EPSG als Zahl (z. B. 25832)")
        ap.dgm_setzen(sig, inhalt, int(code) if code else None)
        return ap.zustand(sig)

    @app.post("/api/projekt/{sig}/dgm/abruf")
    def dgm_abruf(sig: str, a: DgmAbruf):
        ap.dgm_abrufen(sig, a.rand)
        return ap.zustand(sig)

    @app.post("/api/projekt/{sig}/gebaeude/abruf")
    def gebaeude_abruf(sig: str, a: GebaeudeAbruf):
        ap.gebaeude_abrufen(sig, a.rand)
        return ap.zustand(sig)

    @app.delete("/api/projekt/{sig}/gebaeude")
    def gebaeude_entfernen(sig: str):
        ap.gebaeude_entfernen(sig)
        return ap.zustand(sig)

    @app.delete("/api/projekt/{sig}/dgm")
    def dgm_entfernen(sig: str):
        ap.dgm_entfernen(sig)
        return ap.zustand(sig)

    @app.post("/api/projekt/{sig}/sgd/abfrage")
    def sgd_abfrage(sig: str, a: SgdAbfrage):
        ap.sgd_abfragen(sig, a.radius)
        return ap.zustand(sig)

    @app.post("/api/projekt/{sig}/sgd/uebernehmen")
    def sgd_uebernehmen(sig: str, a: SgdAuswahl):
        meldung = ap.sgd_uebernehmen(sig, a.auswahl)
        return {"meldungen": [meldung], "zustand": ap.zustand(sig)}

    @app.delete("/api/projekt/{sig}/sgd")
    def sgd_verwerfen(sig: str):
        ap.sgd_verwerfen(sig)
        return ap.zustand(sig)

    @app.post("/api/projekt/{sig}/modell")
    def modell(sig: str):
        erg = ap.modell(sig)
        return {**erg, "zustand": ap.zustand(sig)}

    @app.post("/api/projekt/{sig}/analyse")
    def analyse(sig: str, a: Analyse):
        return ap.analyse(sig, a.laeufe)                   # Ground Analysis (docs/27 G2): liest das Modell

    @app.get("/api/projekt/{sig}/homogenbereiche/vorschlag")
    def hb_vorschlag(sig: str, atv: str):
        return ap.hb_vorschlag(sig, atv)                   # je Anwendungsfall (docs/28 §5), nur ein Vorschlag

    @app.get("/api/projekt/{sig}/homogenbereiche/kennwerte")
    def hb_kennwerte(sig: str, atv: str):
        return ap.hb_kennwerte(sig, atv)                   # Ansprache aus den Beschreibungen je Bereich (docs/28 §6)

    @app.get("/api/projekt/{sig}/bodenkennwerte")
    def bodenkennwerte(sig: str):
        return ap.bodenkennwerte(sig)                      # Kennwert-Tabellen des Gutachtens je Einheit (Issue #18)

    @app.get("/api/projekt/{sig}/bereitschaft")
    def bereitschaft(sig: str):
        return ap.bereitschaft(sig)                        # Bewertbarkeit (A3): moeglich / hinweisend / blockiert

    @app.get("/api/projekt/{sig}/analyse/grundwasser")
    def analyse_grundwasser(sig: str):
        return ap.grundwasser(sig)                         # Grundwasserflaeche (docs/27 G5), nicht im IFC

    @app.get("/api/projekt/{sig}/analyse/flaeche/{j}")
    def analyse_flaeche(sig: str, j: int):
        return ap.analyse_flaeche(sig, j)                  # Unterkante mit sigma fuer den Viewer

    @app.get("/api/projekt/{sig}/endteufe")
    def endteufe(sig: str):
        return ap.endteufe(sig)                            # was unter der Endteufe liegt, fuer die Schraffur im Viewer

    @app.post("/api/projekt/{sig}/analyse/punkt")
    def analyse_punkt(sig: str, p: Punkt2):
        return ap.virtuelle_bohrung(sig, p.x, p.y)

    @app.post("/api/projekt/{sig}/einchecken")
    def einchecken(sig: str, k: Kommentar):
        eintrag = ap.einchecken(sig, k.kommentar)
        return {"eintrag": eintrag, "zustand": ap.zustand(sig)}

    @app.get("/api/projekt/{sig}/export/{art}")
    def export(sig: str, art: str, organisation: str = ""):
        inhalt, name, typ = ap.export(sig, art, organisation)
        return Response(inhalt, media_type=typ, headers={"Content-Disposition": herunterladen(name)})

    # ------------------------------------------------------------ Ground Family: Uebergabe an GroundTunnel
    @app.post("/api/projekt/{sig}/uebergabe")
    def uebergabe(sig: str, request: Request):
        """Paket fuer GroundTunnel bereitstellen: Adresse des Manifests (mit Token) und die Adresse, die GroundTunnel
        damit oeffnet (docs/04 §4 von GroundTunnel: ?pkg=<Manifest>)."""
        basis = str(request.base_url)
        if request.headers.get("x-forwarded-proto") == "https" and basis.startswith("http://"):
            basis = "https://" + basis[len("http://"):]           # hinter dem Proxy einer Plattform (docs/22)
        u = ap.uebergabe(sig, ruecklink=f"{basis}#/{sig}/modell")
        pkg = f"{basis}paket/{u['token']}/ground-package.json"
        return {**u, "pkg": pkg, "groundtunnel": groundtunnel,
                "ziel": f"{groundtunnel}/?pkg={urllib.parse.quote(pkg, safe='')}"}

    @app.get("/paket/{token}/{pfad:path}")
    def paket_datei(token: str, pfad: str):
        """Eine Datei des Uebergabe-Pakets, fuer die Seite von GroundTunnel (anderer Ursprung: CORS, ohne Anmeldung)."""
        kopf = {"Access-Control-Allow-Origin": "*", "Cache-Control": "no-store"}
        try:
            inhalt = ap.uebergabe_datei(token, pfad)
        except KeyError as err:
            return JSONResponse({"detail": str(err.args[0] if err.args else err)}, status_code=404, headers=kopf)
        return Response(inhalt, media_type=PAKET_TYP.get(Path(pfad).suffix.lower(), "application/octet-stream"),
                        headers=kopf)

    # ------------------------------------------------------------ Dateien und Oberflaeche
    app.mount("/dateien", StaticFiles(directory=ap.web), name="dateien")
    if (DIST / "index.html").exists():
        app.mount("/", StaticFiles(directory=DIST, html=True), name="app")
    return app

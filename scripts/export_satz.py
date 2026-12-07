"""Exportsatz eines Baugrundmodells, nach Art der Datei in Ordnern (docs/18 §8):

    python scripts/export_satz.py <extraktion.json> [...] --ziel <ordner> [--methoden idw tps implizit]
                                  [--sondierungen s.json] [--name modell] [--ohne-frag]

    <ziel>/ifc/<name>_<methode>.ifc       IFC 4.3 (IfcGeomodel, Bohrungen, Sondierungen)
    <ziel>/frag/<name>_<methode>.frag     Fragments von That Open (apps/web/scripts/ifc_zu_frag.mjs, braucht Node
                                          und apps/web/node_modules; sonst ausgelassen und im LIESMICH genannt)
    <ziel>/json/<name>_<methode>.bericht.json   Pruefbericht des Modellierers
    <ziel>/json/vergleich.json             je Einheit Volumen und groesste Maechtigkeit je Methode
    <ziel>/json/eingabe/                   die Eingaben (Extraktion, Sondierungen) unveraendert
    <ziel>/LIESMICH.md                     was wo liegt, mit sha256 jeder Datei

Methoden: idw, tps (Duennplatten-Spline) und implizit (GemPy, nur mit requirements-analyse.txt). Eine nicht
verfuegbare Methode wird genannt und uebersprungen, nie still ersetzt.
"""
from __future__ import annotations

import argparse
import hashlib
import json
import shutil
import subprocess
import sys
from datetime import datetime, timezone
from pathlib import Path

REPO = Path(__file__).resolve().parents[1]
sys.path[:0] = [str(REPO / "services" / "modeler"), str(REPO / "services" / "analyse")]

from baugrundmodell.modell import bauen, bericht, ifc_schreiben  # noqa: E402  (Suchpfad oben)

FRAG_SKRIPT = REPO / "apps" / "web" / "scripts" / "ifc_zu_frag.mjs"
METHODEN_TEXT = {"idw": "Inverse Distanzgewichtung (p = 2)", "tps": "Dünnplatten-Spline mit linearem Trend",
                 "implizit": "implizites Skalarfeld je Fläche (GemPy)"}


def _sha(p: Path) -> str:
    return hashlib.sha256(p.read_bytes()).hexdigest()


def methoden_pruefen(methoden: list[str]) -> tuple[list[str], list[str]]:
    """(verfuegbar, Hinweise): implizit nur mit GemPy."""
    ok, hinweise = [], []
    for m in methoden:
        if m == "implizit":
            from baugrundanalyse import implizit
            if not implizit.registrieren():
                hinweise.append("implizit: GemPy nicht installiert (requirements-analyse.txt) – ausgelassen")
                continue
        elif m not in ("idw", "tps"):
            hinweise.append(f"{m}: unbekannte Methode – ausgelassen")
            continue
        ok.append(m)
    return ok, hinweise


def frag_erzeugen(ifcs: list[Path], ordner: Path) -> tuple[list[Path], str | None]:
    """IFC → .frag mit dem Konverter des Viewers; ohne Node oder Pakete ein Hinweis statt der Dateien."""
    node = shutil.which("node")
    if node is None or not (REPO / "apps" / "web" / "node_modules" / "@thatopen" / "fragments").is_dir():
        return [], "Fragments (.frag) nicht erzeugt: Node oder apps/web/node_modules fehlt (npm ci in apps/web)"
    r = subprocess.run([node, str(FRAG_SKRIPT), *map(str, ifcs), "--ordner", str(ordner)], cwd=REPO / "apps" / "web",
                       capture_output=True, text=True, timeout=1800)
    if r.returncode != 0:
        return [], f"Fragments (.frag) nicht erzeugt: {r.stderr.strip()[-400:]}"
    return [ordner / (p.stem + ".frag") for p in ifcs], None


def vergleich(berichte: dict[str, dict]) -> dict:
    einheiten: dict[str, dict] = {}
    for methode, b in berichte.items():
        for e in b["einheiten"]:
            z = einheiten.setdefault(e["name"], {})
            z[methode] = {"volumen_m3": round(e["volumen_m3"], 1), "maechtigkeit_max_m": round(e["maechtigkeit_max_m"], 2)}
    for z in einheiten.values():
        vol = [v["volumen_m3"] for v in z.values()]
        z["spanne_volumen_prozent"] = round(100 * (max(vol) - min(vol)) / max(max(vol), 1e-9), 1) if len(vol) > 1 else 0.0
    return {"methoden": {m: METHODEN_TEXT.get(m, m) for m in berichte}, "einheiten": einheiten,
            "abweichung_an_bohrungen_m": {m: b["pruefungen"]["max_abweichung_an_bohrungen_m"] for m, b in berichte.items()},
            "hinweis": "An den Bohrungen sind alle Methoden exakt; dazwischen unterscheiden sie sich. Die Spanne zeigt, "
                       "wie sehr das Volumen einer Einheit von der Interpolation abhaengt (nicht, welche richtig ist)."}


def main(argv: list[str] | None = None) -> int:
    ap = argparse.ArgumentParser(prog="export_satz", description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    ap.add_argument("jsons", type=Path, nargs="+")
    ap.add_argument("--ziel", type=Path, required=True)
    ap.add_argument("--methoden", nargs="+", default=["idw", "tps", "implizit"])
    ap.add_argument("--sondierungen", type=Path, help="Sondierungen im Format von ui.sondierung.fuer_ifc (JSON-Liste)")
    ap.add_argument("--name", default="baugrundmodell")
    ap.add_argument("--ohne-frag", action="store_true")
    a = ap.parse_args(argv)
    docs = [json.loads(p.read_text(encoding="utf-8")) for p in a.jsons]
    sond = json.loads(a.sondierungen.read_text(encoding="utf-8")) if a.sondierungen else []
    methoden, hinweise = methoden_pruefen(a.methoden)
    if not methoden:
        print("keine Methode verfuegbar:", "; ".join(hinweise))
        return 2
    for o in ("ifc", "frag", "json", "json/eingabe"):
        (a.ziel / o).mkdir(parents=True, exist_ok=True)
    for p in a.jsons + ([a.sondierungen] if a.sondierungen else []):
        shutil.copyfile(p, a.ziel / "json" / "eingabe" / p.name)
    berichte, ifcs = {}, []
    for methode in methoden:
        m = bauen(docs, methode=methode)
        ifc = a.ziel / "ifc" / f"{a.name}_{methode}.ifc"
        ifc_schreiben(m, ifc, docs, projekt=f"{a.name} ({METHODEN_TEXT[methode]})", sondierungen=sond)
        b = bericht(m)
        (a.ziel / "json" / f"{a.name}_{methode}.bericht.json").write_text(json.dumps(b, ensure_ascii=False, indent=1),
                                                                          encoding="utf-8")
        berichte[methode], ifcs = b, ifcs + [ifc]
        print(f"{methode}: {ifc.name}, {len(m.einheiten)} Einheiten, Abweichung an Bohrungen "
              f"{b['pruefungen']['max_abweichung_an_bohrungen_m']} m, geschlossen {b['pruefungen']['alle_koerper_geschlossen']}")
    (a.ziel / "json" / "vergleich.json").write_text(json.dumps(vergleich(berichte), ensure_ascii=False, indent=1),
                                                    encoding="utf-8")
    if a.ohne_frag:
        hinweise.append("Fragments (.frag) auf Wunsch nicht erzeugt (--ohne-frag)")
    else:
        _, h = frag_erzeugen(ifcs, a.ziel / "frag")
        if h:
            hinweise.append(h)
    for h in hinweise:
        print("Hinweis:", h)
    dateien = sorted(p for p in a.ziel.rglob("*") if p.is_file() and p.name != "LIESMICH.md")
    zeilen = [f"# Exportsatz {a.name}", "",
              f"Erzeugt {datetime.now(timezone.utc).isoformat(timespec='seconds')} mit GroundModel "
              "(`scripts/export_satz.py`). Ordner nach Art der Datei:", "",
              "- `ifc/` IFC 4.3: IfcGeomodel mit den Einheiten (IfcGeotechnicalStratum), Bohrsäulen (IfcBorehole), "
              "Sondierungen (IfcBorehole, ObjectType `Sondierung <Art>`, Kurve als IfcPropertyTableValue)",
              "- `frag/` dasselbe als Fragments von That Open (lädt schneller, gleiche Eigenschaften)",
              "- `json/` Prüfbericht je Methode, `vergleich.json`, `eingabe/` die Eingaben", "",
              "Methoden: " + "; ".join(f"`{m}` = {METHODEN_TEXT[m]}" for m in methoden), ""]
    zeilen += [f"Hinweis: {h}" for h in hinweise] + ([""] if hinweise else [])
    zeilen += ["| Datei | Bytes | sha256 |", "|---|---|---|"]
    zeilen += [f"| `{p.relative_to(a.ziel).as_posix()}` | {p.stat().st_size} | `{_sha(p)}` |" for p in dateien]
    (a.ziel / "LIESMICH.md").write_text("\n".join(zeilen) + "\n", encoding="utf-8")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())

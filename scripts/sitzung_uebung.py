"""Uebung fuer die Sitzung mit einem Geotechniker (docs/32 §4): eine Bohrung aus einem gelesenen Projekt nehmen.

"Sind alle Bohrungen des Gutachtens da?" ist nur dann eine echte Aufgabe, wenn eine fehlt, und auswerten laesst sie sich
nur, wenn man die fehlende kennt. Das Projekt heisst danach "... (Übung)". Die entnommenen Werte stehen in
<ordner>/entnommen.json: damit vergleicht man nach der Sitzung, was von Hand eingetragen wurde.

    python -m server --arbeit C:\\sitzung             Gutachten oeffnen, lesen lassen, dann die App beenden
    python scripts/sitzung_uebung.py C:\\sitzung "RKB 6"

Nur in einem eigenen Ordner: im Arbeitsordner der App waere das Projekt still unvollstaendig.
"""
from __future__ import annotations

import argparse
import json
import re
import sys
from pathlib import Path

REPO = Path(__file__).resolve().parents[1]
if str(REPO) not in sys.path:
    sys.path.insert(0, str(REPO))

from ui import pipeline, projekt as pj  # noqa: E402


# weicht eines davon von einem neuen Projekt ab, hat jemand geprueft, korrigiert oder schon eine Bohrung entnommen (Name)
ARBEIT_AM_PROJEKT = ("name", "bohrung", "schicht", "sondierung", "hand", "laut_gutachten", "unterlage", "punkte", "einstellungen",
                     "homogenbereiche", "eincheckungen")


def gleich(a: str, b: str) -> bool:
    return re.sub(r"\s+", "", a).casefold() == re.sub(r"\s+", "", b).casefold()


def entnehmen(arbeit: Path, code: str) -> dict:
    """Nimmt die Bohrung heraus und gibt sie zurueck; ValueError, wenn dabei Arbeit verloren ginge."""
    arbeit = arbeit.resolve()
    if arbeit == Path(pipeline.ARBEIT).resolve():
        raise ValueError(f"{arbeit} ist der Arbeitsordner der App: bitte einen eigenen Ordner (--arbeit) nehmen")
    treffer = []
    for datei in sorted((arbeit / "projekte").glob("*/docs.json")):
        docs = json.loads(datei.read_text(encoding="utf-8"))
        treffer += [(datei, docs, d, b) for d in docs for b in d.get("boreholes") or [] if gleich(b["code"], code)]
    if len(treffer) != 1:
        raise ValueError(f"„{code}“ gibt es {len(treffer)}-mal in {arbeit}, gebraucht wird genau eine"
                         + (" (ist das Gutachten schon gelesen?)" if not treffer else ""))
    datei, docs, dok, bohrung = treffer[0]
    sig, stand = datei.parent.name, datei.with_name("projekt.json")
    neu = pj.neues_projekt(docs, sig)
    if stand.exists():
        alt = pj.laden(json.loads(stand.read_text(encoding="utf-8")))
        if any(getattr(alt, f) != getattr(neu, f) for f in ARBEIT_AM_PROJEKT):
            raise ValueError(f"an „{alt.name}“ wurde schon gearbeitet: bitte das Gutachten in einem leeren Ordner neu lesen")
    dok["boreholes"] = [b for b in dok["boreholes"] if b is not bohrung]
    name = f"{neu.name} (Übung)"
    neu = pj.neues_projekt(docs, sig)
    neu.name = name
    (arbeit / "entnommen.json").write_text(json.dumps({"projekt": sig, "datei": dok["document"]["file"], "bohrung": bohrung},
                                                      ensure_ascii=False, indent=1), encoding="utf-8")
    datei.write_text(json.dumps(docs, ensure_ascii=False), encoding="utf-8")
    stand.write_text(json.dumps(pj.speichern(neu), ensure_ascii=False), encoding="utf-8")
    return bohrung


def main() -> int:
    ap = argparse.ArgumentParser(description="Eine Bohrung für die Übung entnehmen (docs/32)")
    ap.add_argument("ordner", type=Path)
    ap.add_argument("code")
    args = ap.parse_args()
    try:
        b = entnehmen(args.ordner, args.code)
    except ValueError as e:
        print(f"Nicht geändert: {e}")
        return 1
    print(f"{b['code']} entnommen (GOK {b.get('gok_nhn')} m, Endteufe {b.get('end_depth')} m, {len(b['layers'])} Schichten); "
          f"gelesene Werte in {args.ordner / 'entnommen.json'}")
    print("War die App noch offen: jetzt neu starten, bevor etwas geändert wird, sonst schreibt sie den alten Stand zurück.")
    return 0


if __name__ == "__main__":
    sys.exit(main())

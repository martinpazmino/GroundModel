"""Paket des Beispielvortriebs fuer GroundTunnel (Ground Family, docs/21 §5.5):

    python scripts/beispiel_paket.py --ziel <ordner> [--beispiel data/beispiele/beispielvortrieb.json]

Legt das Beispiel als Projekt in einem leeren Arbeitsordner an, rechnet das Modell und schreibt das Paket
ground-package/0.1, wie *Weiter in GroundTunnel* es uebergibt (Themen bohrungen und bohrprofile, IFC, herkunft.json).
GroundTunnel legt es als Eingabe seines Beispiels ab (dort werkzeuge/beispiel_kette.py); die Zeit im Manifest ist
fest, damit dasselbe Beispiel dasselbe Manifest ergibt.
"""
from __future__ import annotations

import argparse
import json
import sys
import tempfile
from datetime import datetime, timezone
from pathlib import Path

REPO = Path(__file__).resolve().parents[1]
sys.path.insert(0, str(REPO))

from server.arbeitsplatz import Arbeitsplatz  # noqa: E402  (Suchpfad oben)

BEISPIEL = REPO / "data" / "beispiele" / "beispielvortrieb.json"
ZEIT = datetime(2026, 12, 9, 12, 0, tzinfo=timezone.utc)


def schreiben(ziel: Path, beispiel: Path = BEISPIEL, ruecklink: str = "http://localhost:8500/?beispiel=beispielvortrieb"
              ) -> dict:
    with tempfile.TemporaryDirectory(prefix="beispiel-") as tmp:
        ap = Arbeitsplatz(Path(tmp))
        sig = ap.anlegen([json.loads(beispiel.read_text(encoding="utf-8"))])
        ap.beispiel_geprueft(sig)
        dateien, uebersicht = ap.ground_paket(sig, ruecklink, jetzt=ZEIT)
    ziel.mkdir(parents=True, exist_ok=True)
    for pfad, inhalt in dateien.items():
        (ziel / pfad).parent.mkdir(parents=True, exist_ok=True)
        (ziel / pfad).write_bytes(inhalt)
    return uebersicht


def main(argv: list[str] | None = None) -> int:
    a = argparse.ArgumentParser(description=__doc__.splitlines()[0])
    a.add_argument("--ziel", required=True, type=Path, help="Zielordner des Pakets")
    a.add_argument("--beispiel", type=Path, default=BEISPIEL)
    args = a.parse_args(argv)
    u = schreiben(args.ziel, args.beispiel)
    print(json.dumps(u, ensure_ascii=False, indent=1, default=str))
    return 0


if __name__ == "__main__":
    sys.exit(main())

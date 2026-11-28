"""MCP-Server ueber ein Informationspaket: nur lesende, deterministische Werkzeuge fuer LLMs (D108, docs/29 §7, #30).

    python -m wissen.mcp_server <paket_agsi.zip>          # stdio, z. B. fuer Claude Desktop / Claude Code

Optional: braucht das Paket ``mcp`` (requirements-mcp.txt). Die Werkzeuge selbst stehen in ``wissen.paket`` und gehen
ohne MCP. Jedes Ergebnis nennt die Ids, aus denen es kommt; kein Werkzeug schreibt etwas.
"""
from __future__ import annotations

import sys
from pathlib import Path

from .paket import Paket, katalog_eintrag, planen_mit

ANWEISUNG = ("Werkzeuge zu einem Baugrund-Informationspaket von GroundTwin (AGSi 1.0.1 + Manifest). Zahlen nur aus "
             "Werkzeug-Ergebnissen und immer mit ihrer Id und Wertart (observed, interpreted, modelled, derived, "
             "assumed) nennen. GroundTwin leitet ab; charakteristische Werte legt der Ingenieur fest. Fehlt etwas, "
             "sagt 'luecken' warum – nichts ergänzen oder schätzen.")


def server(pfad: str | Path):
    """MCP-Server mit den Werkzeugen des Pakets (alle mit read_only_hint)."""
    from mcp.server.mcpserver import MCPServer
    from mcp.types import ToolAnnotations

    p = Paket(pfad)
    s = MCPServer("groundtwin-paket", instructions=ANWEISUNG)
    lesen = ToolAnnotations(read_only_hint=True, idempotent_hint=True, destructive_hint=False, open_world_hint=False)

    @s.tool(annotations=lesen)
    def uebersicht() -> dict:
        """Projekt, Koordinatensystem, Quellen mit sha256, Modelle, Bewertbarkeit und Pruefung der Teile des Pakets."""
        return p.uebersicht()

    @s.tool(annotations=lesen)
    def einheiten(modell_id: str | None = None) -> dict:
        """Einheiten (Schichtkoerper) eines Modells oder aller, mit Eigenschaften, Wertart und Herkunft."""
        return p.einheiten(modell_id)

    @s.tool(annotations=lesen)
    def bohrungen(code: str | None = None) -> dict:
        """Bohrungen mit Lage, Endtiefe und Schichten (Beschreibung aus dem Gutachten, Einheit); mit code nur eine."""
        return p.bohrungen(code)

    @s.tool(annotations=lesen)
    def wert(agsi_id: str) -> dict:
        """Ein Objekt des Pakets nach Id (z. B. E1, B3, B3/S2, G1) mit Wertart und Herkunft aus dem Manifest."""
        return p.wert(agsi_id)

    @s.tool(annotations=lesen)
    def luecken() -> dict:
        """Was fehlt: offene Punkte, blockierte und hinweisende Bewertungen (fehlend, angenommen), Vollstaendigkeit."""
        return p.luecken()

    @s.tool(annotations=lesen)
    def bewertbarkeit() -> dict:
        """Bewertbarkeit beim Export: je Katalogeintrag moeglich / hinweisend / blockiert, was jede Luecke liefert."""
        return p.bewertbarkeit()

    @s.tool(annotations=lesen)
    def planen(groessen: list[str]) -> dict:
        """Planer des Wissenskatalogs fuer frei gewaehlte Grundgroessen ('was waere mit einer Siebanalyse bewertbar')."""
        return planen_mit(groessen)

    @s.tool(annotations=lesen)
    def katalog(eintrag_id: str | None = None) -> dict:
        """Wissenskatalog: Liste der Eintraege oder einer mit Eingaben, Ausgaben, Gueltigkeit, Unsicherheit, Quelle."""
        return katalog_eintrag(eintrag_id)

    return s


def main(argv: list[str] | None = None) -> int:
    argv = sys.argv[1:] if argv is None else argv
    if len(argv) != 1:
        print(__doc__, file=sys.stderr)
        return 2
    server(argv[0]).run("stdio")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())

"""Schlagzahlen der Rammsondierungen lesen: eine Stelle fuer Paket, IFC, Exporte und Kennwerte.

N10 ist die Schlagzahl je 10 cm Eindringung (DIN EN ISO 22476-2). DPSH, SRS und aeltere Tabellen zaehlen je 20 oder
30 cm: ein solcher Wert ist kein N10 und wird nicht umgerechnet, weil offen ist, wie sich die Schlaege in der Stufe
verteilen. Welche Stufe gilt, sagen die gelesenen Tiefen selbst.
"""
from __future__ import annotations

import statistics

STUFE_N10_MAX_M = 0.15      # Mitte zwischen 10 und 20 cm: aus Diagrammen gelesene Stufen streuen um 2 bis 3 cm


def wert(v) -> tuple[float | None, bool]:
    """(Schlagzahl oder Messwert, zensiert) aus Zahl, {'wert', 'zensiert'} oder '>50'. Zensiert: der Wert ist die
    Grenze der Achse bzw. des Abbruchs, die Schlagzahl ist mindestens so gross."""
    if isinstance(v, dict):
        w, _ = wert(v.get("wert"))
        return w, bool(v.get("zensiert")) and w is not None
    if v is None or isinstance(v, (int, float)):
        return (None if v is None else float(v)), False
    text = str(v).strip()
    try:
        return float(text.lstrip(">").replace(",", ".")), text.startswith(">")
    except ValueError:
        return None, False


def stufe_m(werte: list) -> float | None:
    """Uebliche Stufe einer Rammsondierung in m (Median ueber [oben, unten, Schlagzahl]); None ohne Stufen."""
    hoehen = [float(r[1]) - float(r[0]) for r in werte or []
              if len(r) >= 3 and r[0] is not None and r[1] is not None and float(r[1]) > float(r[0])]
    return round(statistics.median(hoehen), 3) if hoehen else None


def stufe_cm(werte: list) -> int:
    """Stufe in cm fuer Texte und Einheiten."""
    return round((stufe_m(werte) or 0.1) * 100)


def ist_n10(werte: list) -> bool:
    """Sind die Schlaege je 10 cm gezaehlt? Eine einzelne laengere Stufe (Vorbohrung, Messluecke) aendert das nicht."""
    s = stufe_m(werte)
    return s is None or s <= STUFE_N10_MAX_M

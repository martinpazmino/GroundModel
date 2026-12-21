"""Vergleichsinterpolatoren der Kreuzprobe: so, wie Planer zwischen Bohrungen interpolieren (docs/27 §6.9, D116).

Eine statische Berechnung oder ein gezeichneter Laengsschnitt verbindet die Schichtgrenzen zweier Bohrungen meist mit
einer Geraden; ausserhalb der aeussersten Bohrung gilt die Grenze waagrecht weiter. Die Kreuzprobe rechnet diese
Interpolation neben IDW, Spline und GemPy, damit sich zeigen laesst, wie gut die uebliche Annahme die Bohrungen
voraussagt, die sie nicht gesehen hat (Hinweis der Zwischenpraesentation der Bachelorarbeit, 16.12.2026: eigene
Interpolation, statische Berechnung und Sensordaten vergleichen).

- ``linear``: Punkte auf einer Linie (eine Trasse) linear entlang der Hauptrichtung, am Rand waagrecht weiter; sonst
  stueckweise linear auf der Delaunay-Triangulation, ausserhalb der Huelle die naechste Bohrung.
- ``naechste``: die Grenze der naechsten Bohrung (Voronoi), die einfachste Annahme.

Beide sind exakt an den Bohrungen. Sie sind nur Vergleich: der Modellierer bietet sie nicht als Methode an.
"""
from __future__ import annotations

import numpy as np
from scipy.interpolate import LinearNDInterpolator
from scipy.spatial import cKDTree

VERGLEICH = ("linear", "naechste")
NAMEN = {"linear": "linear zwischen Bohrungen (wie Statik)", "naechste": "nächste Bohrung"}


def _kollinear(xy: np.ndarray) -> bool:
    if len(xy) < 3:
        return True
    s = np.linalg.svd(xy - xy.mean(0), compute_uv=False)
    return s[1] <= 1e-3 * max(s[0], 1e-9)          # Bohrungen einer Trasse: Versatz klein gegen die Laenge


def naechste(ziel: np.ndarray, xy: np.ndarray, z: np.ndarray) -> np.ndarray:
    return np.asarray(z, dtype=float)[cKDTree(xy).query(ziel)[1]]


def linear(ziel: np.ndarray, xy: np.ndarray, z: np.ndarray) -> np.ndarray:
    xy, z, ziel = np.asarray(xy, float), np.asarray(z, float), np.asarray(ziel, float)
    if len(z) == 1:
        return np.full(len(ziel), z[0])
    if _kollinear(xy):
        mitte = xy.mean(0)
        richtung = np.linalg.svd(xy - mitte)[2][0]
        t, tz = (xy - mitte) @ richtung, (ziel - mitte) @ richtung
        reihe = np.argsort(t)
        t, zz = t[reihe], z[reihe]
        if np.ptp(t) < 1e-9:                         # alle an einer Stelle
            return np.full(len(ziel), float(z.mean()))
        return np.interp(tz, t, zz)                  # np.interp haelt den Randwert: waagrecht weiter
    out = LinearNDInterpolator(xy, z)(ziel)
    aussen = ~np.isfinite(out)
    if aussen.any():
        out[aussen] = naechste(ziel[aussen], xy, z)
    return out


def registrieren() -> None:
    """Fuer die Kreuzprobe anmelden (der Modellierer sucht Methoden ausser idw/tps in ERWEITERUNGEN)."""
    from baugrundmodell import flaechen
    flaechen.ERWEITERUNGEN.setdefault("linear", linear)
    flaechen.ERWEITERUNGEN.setdefault("naechste", naechste)

"""Vergleichsinterpolatoren der Kreuzprobe (D116): linear wie die Statik, naechste Bohrung, Fehler nach Abstand."""
from __future__ import annotations

import json

import numpy as np
import pytest
from baugrundmodell import flaechen
from baugrundmodell import synthetisch as syn
from baugrundmodell.modell import bauen

from baugrundanalyse import kreuzprobe
from baugrundanalyse import linear as lin


def test_linear_auf_einer_trasse_und_waagrecht_am_rand():
    xy = np.array([[0.0, 0.0], [100.0, 0.0], [200.0, 0.0]])
    z = np.array([10.0, 20.0, 10.0])
    ziel = np.array([[50.0, 0.0], [150.0, 0.0], [-40.0, 0.0], [260.0, 0.0], [100.0, 0.0]])
    assert lin.linear(ziel, xy, z) == pytest.approx([15.0, 15.0, 10.0, 10.0, 20.0])
    # Bohrungen einer Trasse mit kleinem Versatz gelten als eine Linie
    assert lin.linear(np.array([[50.0, 1.0]]), xy + [[0, 0.01], [0, -0.01], [0, 0.0]], z) == pytest.approx([15.0], abs=0.01)


def test_linear_in_der_flaeche_exakt_auf_ebenen_aussen_naechste():
    rng = np.random.default_rng(0)
    xy = rng.uniform(0, 100, (12, 2))
    z = 5.0 + 0.1 * xy[:, 0] - 0.05 * xy[:, 1]
    innen = np.array([xy[:3].mean(0)])
    assert lin.linear(innen, xy, z)[0] == pytest.approx(5.0 + 0.1 * innen[0, 0] - 0.05 * innen[0, 1])
    aussen = np.array([[500.0, 500.0]])
    assert lin.linear(aussen, xy, z)[0] == pytest.approx(lin.naechste(aussen, xy, z)[0])


def test_naechste_bohrung():
    xy = np.array([[0.0, 0.0], [10.0, 0.0]])
    assert lin.naechste(np.array([[2.0, 1.0], [9.0, 5.0]]), xy, np.array([1.0, 2.0])).tolist() == [1.0, 2.0]


def test_kreuzprobe_vergleicht_mit_der_interpolation_der_planer():
    """Geneigte Ebenen: linear ist innen exakt, nur die Ecken (Extrapolation) liegen daneben; der Spline bleibt die
    beste Methode, der Vergleich zaehlt nicht fuer die Wahl."""
    k = kreuzprobe(bauen([syn.dokument(syn.geneigt())]))
    v = k["vergleich"]
    assert set(v) == {"linear", "naechste"} and k["beste"] == "tps"
    assert k["methoden"]["tps"]["gesamt"]["mae"] < v["linear"]["gesamt"]["mae"] < v["naechste"]["gesamt"]["mae"]
    assert v["linear"]["auffaellig"] == []                                  # ohne die teure Pruefung
    json.dumps({x: y for x, y in k.items() if not x.startswith("_")})


def test_fehler_nach_abstand_gesamt_und_je_einheit():
    k = kreuzprobe(bauen([syn.dokument(syn.FAELLE["demo"]())]))
    for eintrag in [*k["methoden"].values(), *k["vergleich"].values()]:
        baender = eintrag["nach_abstand"]
        assert sum(b["n"] for b in baender) == eintrag["gesamt"]["n"]
        for b in baender:
            assert sum(e["n"] for e in b["einheiten"].values()) == b["n"]
    assert [b["band"] for b in k["methoden"]["idw"]["nach_abstand"]] == ["25–50 m", "50–100 m"]


def test_ohne_vergleich_und_die_anmeldung_ueberschreibt_nichts():
    m = bauen([syn.dokument(syn.geneigt())])
    assert "vergleich" not in kreuzprobe(m, vergleich=())
    eigene = flaechen.ERWEITERUNGEN.get("linear")
    flaechen.ERWEITERUNGEN["linear"] = eigene or lin.linear
    lin.registrieren()
    assert flaechen.ERWEITERUNGEN["linear"] is (eigene or lin.linear)

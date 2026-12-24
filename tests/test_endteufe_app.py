"""Extrapoliertes und Angenommenes in der App (D119): Schraffur fuer den Viewer, und kein Volumen in den Paketen ohne
den Teil, den keine Bohrung erreicht hat."""
import io
import json
import zipfile

import numpy as np
import pytest
from fastapi.testclient import TestClient

from server.api import app_erstellen
from ui import pipeline as pl


@pytest.fixture()
def client(tmp_path, monkeypatch):
    monkeypatch.setattr(pl, "ARBEIT", tmp_path)
    with TestClient(app_erstellen(tmp_path)) as c:
        yield c


def oeffnen(client, name):
    sig = client.post("/api/beispiel", json={"name": name}).json()["projekt"]
    return sig, client.post(f"/api/projekt/{sig}/modell").json()["bericht"]


def test_schraffur_liegt_auf_dem_netz_des_modells(client):
    """Das Netz kommt einmal, die Hoehen je Flaeche; an jeder Bohrung liegt die Endteufe dort, wo sie im Bericht steht."""
    sig, b = oeffnen(client, "berlin")
    d = client.get(f"/api/projekt/{sig}/endteufe").json()
    n = len(d["x"])
    assert d["fehler"] == "" and d["einheiten"] == [e["name"] for e in b["einheiten"]]
    assert len(d["y"]) == len(d["ende"]) == n and [len(f) for f in d["flaechen"]] == [n] * (len(d["einheiten"]) + 1)
    assert np.array(d["dreiecke"]).max() < n and np.array(d["rand"]).max() < n
    for i, bohr in enumerate(b["bohrungen"]):
        assert abs(d["x"][i] - bohr["x"]) < 0.01 and abs(d["ende"][i] - bohr["endteufe_nhn"]) < 0.01
    assert d["anteil"] == b["pruefungen"]["anteil_unter_endteufe"] and 0.2 < d["anteil"] < 0.5
    assert client.get("/api/projekt/" + "0" * 12 + "/endteufe").status_code == 404


def test_kein_volumen_ohne_seine_aussage(client):
    """Mit bekannter Lage nennt jedes Paket den extrapolierten Teil, in der angenommenen Reihe gar kein Volumen."""
    def texte(sig):
        agsi = zipfile.ZipFile(io.BytesIO(client.get(f"/api/projekt/{sig}/export/agsi").content))
        modell = next(json.loads(agsi.read(n)) for n in agsi.namelist() if n.endswith(".json") and "manifest" not in n)
        teile = [e["description"] for m in modell["agsiModel"] for e in m["agsiModelElement"] if "Volumen" in e["description"]]
        dienst = zipfile.ZipFile(io.BytesIO(client.get(f"/api/projekt/{sig}/export/geoldg").content))
        doku = dienst.read("bewertungsdaten_GeolDG_10/modelldokumentation.txt").decode("utf-8")
        teil = doku.split("EINHEITEN")[1].split("BOHRUNGEN")[0].strip().splitlines()
        assert teile and teil
        return teile + teil + [client.get(f"/api/projekt/{sig}/export/pruefbericht").text]

    berlin, _ = oeffnen(client, "berlin")
    *zeilen, blatt = texte(berlin)
    assert all("unter der Endteufe extrapoliert" in t for t in zeilen), zeilen
    assert "34 % des Modellvolumens" in blatt
    talheim, b = oeffnen(client, "talheim")
    *zeilen, blatt = texte(talheim)
    assert "Abstände" in b["pruefungen"]["lage_aussage"]
    assert all("Volumen nicht angegeben (Lage angenommen" in t for t in zeilen), zeilen
    assert b["pruefungen"]["lage_aussage"] in blatt

"""Pruefbericht zum Drucken und die Art der Pruefung: ein Klick fuer alles ist keine Einzelpruefung und beurteilt
keine Schicht ohne Bodenart; ein ungeprueftes Modell heisst Entwurf."""
import io
import json
import time
import zipfile

import pytest
from fastapi.testclient import TestClient

from server.api import app_erstellen
from ui import pipeline as pl
from ui import projekt as pj


@pytest.fixture()
def client(tmp_path, monkeypatch):
    monkeypatch.setattr(pl, "ARBEIT", tmp_path)
    with TestClient(app_erstellen(tmp_path)) as c:
        yield c


def oeffnen(client, name):
    return client.post("/api/beispiel", json={"name": name}).json()["projekt"]


def aendern(client, sig, *ops):
    r = client.post(f"/api/projekt/{sig}/aendern", json={"ops": list(ops)})
    assert r.status_code == 200, r.text
    return r.json()


def blatt(client, sig):
    r = client.get(f"/api/projekt/{sig}/export/pruefbericht")
    assert r.status_code == 200 and r.headers["content-type"].startswith("text/html")
    return r.text, r.headers["content-disposition"]


def docs_mit_luecke():
    ly = [{"top_depth": 0.0, "bottom_depth": 1.0, "soil_class": "Sand", "provenance": [{"page": 3}]},
          {"top_depth": 1.0, "bottom_depth": 2.0, "soil_class": None, "provenance": [{"page": 3}]}]
    return [{"document": {"file": "a.pdf"}, "boreholes": [{"code": "BK1", "gok_nhn": 10.0, "layers": ly},
                                                           {"code": "BK2", "gok_nhn": 10.0, "layers": [dict(ly[0])]}]}]


def test_alle_bestaetigen_laesst_schichten_ohne_bodenart_offen():
    docs, p = docs_mit_luecke(), pj.Projekt("x")
    meldung = pj.aendern(docs, p, {"op": "alle_pruefen", "wert": True})
    s = pj.pruefstand(docs, p)
    assert s["schichten"] == [2, 3] and s["bohrungen"] == [1, 2] and s["unklassifiziert_offen"] == 1
    assert "1 Schicht(en) ohne Bodenart bleiben offen" in meldung
    pj.aendern(docs, p, {"op": "schicht", "id": "0:0", "k": 1, "feld": "geprueft", "wert": True})   # bewusst zur Kenntnis
    assert pj.pruefstand(docs, p)["unklassifiziert_offen"] == 0


def test_pruefart_bleibt_und_alte_projekte_werden_nicht_geraten():
    docs, p = docs_mit_luecke(), pj.Projekt("x")
    pj.aendern(docs, p, {"op": "schicht", "id": "0:0", "k": 0, "feld": "geprueft", "wert": True})
    pj.aendern(docs, p, {"op": "alle_pruefen", "wert": True})
    assert pj.pruefart(p, "0:0", 0) == "schicht" and pj.pruefart(p, "0:1", 0) == "alle"
    pj.aendern(docs, p, {"op": "alle_pruefen", "wert": False})
    assert pj.pruefart(p, "0:0", 0) is None and pj.pruefstand(docs, p)["schichten"] == [0, 3]
    pj.aendern(docs, p, {"op": "bohrung_pruefen", "id": "0:1", "wert": True})
    assert pj.pruefart(p, "0:1", 0) == "bohrung"
    alt = pj.laden({"signatur": "x", "schicht": {"0:0/0": {"geprueft": True}}})
    assert pj.pruefart(alt, "0:0", 0) is None


def test_bericht_sagt_was_offen_geaendert_und_angenommen_ist(client):
    sig = oeffnen(client, "talheim")
    vorher, name = blatt(client, sig)
    assert "pruefbericht_ENTWURF.html" in name and "Entwurf – nicht freigegeben" in vorher
    assert "nicht vermessen, nur zur Anschauung" in vorher and "Lage angenommen – Abstände" in vorher
    z = client.get(f"/api/projekt/{sig}").json()
    b = next(b for b in z["bohrungen"] if b["code"] == "BK1")
    draussen = next(b for b in z["bohrungen"] if b["code"] == "GWM1")       # ohne GOK: nicht im Modell
    aendern(client, sig, {"op": "schicht", "id": b["id"], "k": 0, "feld": "unten", "wert": 0.17},
            {"op": "schicht", "id": draussen["id"], "k": 0, "feld": "unten", "wert": 1.23}, {"op": "alle_pruefen", "wert": True})
    nachher, _ = blatt(client, sig)
    n = sum(x["schichten_n"] for x in z["bohrungen"] if x["code"].startswith("BK"))
    offen = sum(x["unklassifiziert"] for x in z["bohrungen"] if x["code"].startswith("BK"))
    assert f"Gezählt sind die {n} Schichten der 8 Bohrungen im Modell" in nachher and offen
    assert "0,17" in nachher and "1,23" not in nachher and "GWM1: keine Koordinaten" in nachher
    assert f"<b>1</b> von {n} Schichten einzeln geprüft" in nachher
    assert f"<b>{n - 1 - offen}</b> von {n} Schichten gesammelt bestätigt" in nachher
    assert f"<b>{offen}</b> von {n} Schichten nicht geprüft" in nachher and f"<b>{offen}</b> Schichten ohne Bodenart" in nachher
    assert "nicht erkannt wurden, stehen hier nicht" in nachher


def test_extrapolation_je_bohrung_an_ihrem_ort(client):
    """Nicht gegen den tiefsten Punkt des ganzen Modells: jede Bohrung gegen die Unterkante an ihrem Ort."""
    sig = oeffnen(client, "talheim")
    text, _ = blatt(client, sig)
    b = client.get(f"/api/projekt/{sig}/export/bericht").json()["bohrungen"]
    tiefer = {x["code"]: x["endteufe_nhn"] - min(e["uk_modell"] for e in x["einheiten"]) for x in b}
    zeile = text.split("Unter der Endteufe extrapoliert bei ")[1].split("</li>")[0]
    assert zeile.startswith(f"{sum(t > 0.05 for t in tiefer.values())} von {len(b)} Bohrungen")
    for code, t in tiefer.items():
        assert (f"{code} (" in zeile) == (t > 0.05)
        assert t <= 0.05 or f"{code} ({t:.1f} m)".replace(".", ",") in zeile


def test_entwurf_im_dateinamen_bis_geprueft_und_eingecheckt(client):
    sig = oeffnen(client, "demo")
    ifc = lambda: client.get(f"/api/projekt/{sig}/export/ifc").headers["content-disposition"]   # noqa: E731
    assert "synthetisch_demo_ENTWURF.ifc" in ifc()
    client.post(f"/api/projekt/{sig}/einchecken", json={"kommentar": ""})
    assert "_ENTWURF" in ifc()                            # eingecheckt, aber nicht geprueft
    aendern(client, sig, {"op": "alle_pruefen", "wert": True})
    assert "_ENTWURF" in ifc()                            # geprueft, aber seither nicht eingecheckt
    client.post(f"/api/projekt/{sig}/einchecken", json={"kommentar": ""})
    offen = client.get(f"/api/projekt/{sig}").json()["pruefstand"]["schichten"]
    assert ("_ENTWURF" in ifc()) == (offen[0] < offen[1])
    text, name = blatt(client, sig)
    assert offen[0] < offen[1] or ("_ENTWURF" not in name and "Freigabe durch Unterschrift" in text)


def test_bericht_maskiert_fremden_text(client):
    daten = [{"schema_version": "0.1", "document": {"file": "<img src=x onerror=alert(1)>.pdf", "sha256": "ab" * 32},
              "boreholes": [{"code": f"B{i}", "x": 500000.0 + 30 * i, "y": 5700000.0 + 7 * i, "crs_epsg": 25832, "gok_nhn": 50.0,
                             "layers": [{"top_depth": 0.0, "bottom_depth": 3.0, "soil_class": "Sand"},
                                        {"top_depth": 3.0, "bottom_depth": 6.0, "soil_class": "Ton"}]} for i in range(4)]}]
    r = client.post("/api/gutachten", files=[("dateien", ("x.json", json.dumps(daten[0]).encode(), "application/json"))])
    assert r.status_code == 200, r.text
    auftrag = r.json()
    for _ in range(100):
        if "projekt" in auftrag and auftrag["projekt"]:
            break
        time.sleep(0.05)
        auftrag = client.get(f"/api/auftrag/{r.json()['id']}").json()
    text, _ = blatt(client, auftrag["projekt"])
    assert "<img src=x" not in text and "&lt;img" in text and "Weitester Abstand" in text


def test_der_grund_des_entwurfs_geht_mit_jedem_paket(client):
    """Wer nur das ZIP hat, sieht die Oberflaeche nicht: der Grund steht im Paket. Freigegeben steht dort nichts."""
    sig = oeffnen(client, "talheim")
    client.post(f"/api/projekt/{sig}/modell")

    def pakete():
        out = {}
        for art, datei, feld in (("agsi", "manifest.json", "offen"), ("groundpackage", "herkunft.json", "uebersicht")):
            r = client.get(f"/api/projekt/{sig}/export/{art}")
            assert r.status_code == 200, r.text
            z = zipfile.ZipFile(io.BytesIO(r.content))
            name = next(n for n in z.namelist() if n.endswith(datei))
            out[art] = json.dumps(json.loads(z.read(name))[feld], ensure_ascii=False)
        return out

    offen = pakete()
    assert all("Entwurf: " in t and "nicht eingecheckt" in t for t in offen.values()), offen
    z = client.get(f"/api/projekt/{sig}").json()
    ops = [{"op": "bohrung_pruefen", "id": b["id"], "wert": True} for b in z["bohrungen"]]
    aendern(client, sig, *ops)
    client.post(f"/api/projekt/{sig}/modell")
    r = client.post(f"/api/projekt/{sig}/einchecken", json={"kommentar": "Test"})
    assert r.status_code == 200, r.text
    assert not any("Entwurf: " in t for t in pakete().values())

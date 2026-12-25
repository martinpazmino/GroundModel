"""Verlauf (D123): jede Aenderung steht darin, mit Ort, altem und neuem Wert und Zeit - und ohne Person."""
import json
from dataclasses import fields

import pymupdf
import pytest
from fastapi.testclient import TestClient

from server.api import app_erstellen
from test_funktionskarte import ops_im_code
from ui import projekt as pj
from ui import verlauf

PLAN = {"massstab": {"n": 500}, "bezug": {"u": 100, "v": 100, "x": 394700, "y": 5818300}, "drehung": 0, "epsg": 25833, "gesperrt": True}
OHNE = {"schritt", "auto", "ueberhoehung", "erzeugen"}         # Ansicht, kein Wert des Projekts


@pytest.fixture
def client(tmp_path):
    return TestClient(app_erstellen(tmp_path))


def oeffnen(client, name):
    return client.post("/api/beispiel", json={"name": name}).json()["projekt"]


def aendern(client, sig, *ops, status=200):
    r = client.post(f"/api/projekt/{sig}/aendern", json={"ops": list(ops)})
    assert r.status_code == status, r.text
    return r.json()


def eintraege(client, sig):
    return client.get(f"/api/projekt/{sig}/verlauf").json()["eintraege"]


def mit_plan(client, sig):
    pdf = pymupdf.open()
    pdf.new_page(width=1190, height=842).insert_text((50, 50), "Lageplan 1:500")
    r = client.post(f"/api/projekt/{sig}/unterlage", files={"datei": ("plan.pdf", pdf.tobytes(), "application/pdf")}, data={"art": "plan"})
    assert r.status_code == 200, r.text
    aendern(client, sig, {"op": "kalibrierung", "wert": PLAN})


def bid(client, sig, code):
    return next(b["id"] for b in client.get(f"/api/projekt/{sig}").json()["bohrungen"] if b["code"] == code)


def test_feld_der_bohrung_mit_ort_altem_und_neuem_wert(client):
    sig = oeffnen(client, "demo")
    b = client.get(f"/api/projekt/{sig}").json()["bohrungen"][0]
    alt = client.get(f"/api/projekt/{sig}/bohrung/{b['id']}").json()["schichten"][1]
    aendern(client, sig, {"op": "bohrung", "id": b["id"], "feld": "gok", "wert": b["gok"] + 1.5},
            {"op": "schicht", "id": b["id"], "k": 1, "feld": "bodenart", "wert": "Ton"})
    je = {e.get("feld"): e for e in eintraege(client, sig)}
    assert je["GOK in m NHN"]["orte"] == [b["code"]] and je["GOK in m NHN"]["von"] == b["gok"] and je["GOK in m NHN"]["auf"] == b["gok"] + 1.5
    assert je["Bodenart"]["orte"] == [f"{b['code']}, Schicht 2"] and je["Bodenart"]["von"] == alt["bodenart"] and je["Bodenart"]["auf"] == "Ton"
    assert je["Prüfung"]["von"] == "offen" and je["Prüfung"]["auf"] == "einzeln geprüft"        # wer korrigiert, hat geprueft
    assert all(e["zeit"] for e in eintraege(client, sig)) and eintraege(client, sig)[-1]["text"] == "Projekt angelegt"
    aendern(client, sig, {"op": "bohrung", "id": b["id"], "feld": "gok", "wert": None})
    e = eintraege(client, sig)[0]
    assert (e["feld"], e["von"], e["auf"]) == ("GOK in m NHN", b["gok"] + 1.5, b["gok"])         # zurueckgenommen steht auch da


def test_gesammelte_pruefung_steht_einmal_da(client):
    """Alle Schichten von zwölf Bohrungen, ein Klick: ein Eintrag für die Schichten, einer für die Bohrungen."""
    sig = oeffnen(client, "demo")
    aendern(client, sig, {"op": "alle_pruefen", "wert": True})
    neu = {e["feld"]: e for e in eintraege(client, sig)[:-1]}
    assert set(neu) == {"Prüfung", "Bohrung geprüft"} and all(len(e["orte"]) == 12 for e in neu.values())
    assert neu["Prüfung"]["auf"] == "gesammelt bestätigt" and neu["Bohrung geprüft"]["auf"] is True


def test_gescheiterte_aenderung_steht_nicht_darin(client):
    sig = oeffnen(client, "demo")
    vorher = eintraege(client, sig)
    aendern(client, sig, {"op": "durchmesser", "wert": 2.0}, {"op": "gibtsnicht"}, status=400)
    assert eintraege(client, sig) == vorher
    aendern(client, sig, {"op": "durchmesser", "wert": 2.0})
    assert [e["feld"] for e in eintraege(client, sig)[:-1]] == ["Durchmesser der Säulen in m"]


def test_schicht_von_hand_verschiebt_die_anderen_nicht(client):
    """Eine ergaenzte Schicht rueckt die folgenden um eine Stelle: das ist keine Aenderung an ihnen."""
    sig = oeffnen(client, "berlin")
    b = client.get(f"/api/projekt/{sig}").json()["bohrungen"][0]
    ende = client.get(f"/api/projekt/{sig}/bohrung/{b['id']}").json()["schichten"][-1]["bis"]
    aendern(client, sig, {"op": "bohrung_pruefen", "id": b["id"], "wert": True})
    n = len(eintraege(client, sig))
    aendern(client, sig, {"op": "schicht_ergaenzen", "id": b["id"], "von": ende, "bis": ende + 2, "bodenart": "Ton", "seite": 1})
    neu = eintraege(client, sig)[:-n]
    assert [e["feld"] for e in neu] == ["Schicht von Hand", "Bohrung geprüft"] and neu[1]["auf"] is False   # die neue ist offen
    assert neu[0]["von"] is None and neu[0]["auf"].endswith("m Ton")
    z = client.get(f"/api/projekt/{sig}/bohrung/{b['id']}").json()["schichten"]
    aendern(client, sig, {"op": "schicht_entfernen", "id": b["id"], "k": len(z) - 1})
    weg = eintraege(client, sig)[0]
    assert weg["feld"] == "Schicht von Hand" and weg["auf"] is None and weg["von"] == neu[0]["auf"]


def test_jede_operation_kommt_im_verlauf_vor(client):
    """Je Operation der App ein Fall: wer eine neue schreibt, muss hier zeigen, dass der Verlauf sie sieht."""
    sig = oeffnen(client, "berlin")
    mit_plan(client, sig)
    s2a, erste = bid(client, sig, "S2a"), client.get(f"/api/projekt/{sig}").json()["bohrungen"][0]["id"]
    z = client.get(f"/api/projekt/{sig}/bohrung/{erste}").json()["schichten"]
    unklar = [s["k"] for s in client.get(f"/api/projekt/{sig}/bohrung/{s2a}").json()["schichten"] if s["unklassifiziert"] and s["vorschlag"]]
    einheit = "Sand"
    faelle = [
        {"op": "bohrung", "id": erste, "feld": "gok", "wert": 30.0},
        {"op": "bohrung_ergaenzen", "dokument": 0, "code": "BK X", "seite": 1, "gok": 33.0, "schichten": [{"bis": 3, "bodenart": "Sand"}]},
        {"op": "schicht_ergaenzen", "id": erste, "von": z[-1]["bis"], "bis": z[-1]["bis"] + 1, "bodenart": "Ton", "seite": 1},
        {"op": "schicht_entfernen", "id": erste, "k": len(z)},
        {"op": "bohrungen_im_gutachten", "dokument": 0, "wert": 9},
        {"op": "entfernen", "id": erste}, {"op": "wiederherstellen", "id": erste},
        {"op": "schicht", "id": erste, "k": 0, "feld": "unten", "wert": z[0]["bis"] + 0.1},
        *([{"op": "vorschlag", "id": s2a, "k": unklar[0]}] if unklar else []),
        {"op": "bohrung_pruefen", "id": s2a, "wert": True},
        {"op": "alle_pruefen", "wert": True},
        {"op": "reihe", "standard": 33.0},
        {"op": "lage_modus", "wert": "reihe"}, {"op": "lage_modus", "wert": "koordinaten"},
        {"op": "punkt", "x": 394750.0, "y": 5818350.0, "bohrung": s2a},
        {"op": "lage", "id": s2a, "x": 394810.0, "y": 5818420.0},
        {"op": "lage_loesen", "id": s2a},
        {"op": "punkt_zuordnen", "punkt": "letzter", "bohrung": s2a},
        {"op": "lage_umhaengen", "id": s2a, "nach": erste},
        {"op": "lage_entfernen", "id": erste},
        {"op": "punkt", "x": 394751.0, "y": 5818351.0}, {"op": "punkt_loeschen", "punkt": "letzter"},
        {"op": "station", "id": erste, "station": 120.0},
        {"op": "geprueft", "id": erste, "wert": False},
        {"op": "kalibrierung", "wert": {**PLAN, "massstab": {"n": 1000}}},
        {"op": "einstellungen", "methode": "tps"},
        {"op": "durchmesser", "wert": 0.8},
        {"op": "vorgabe", "wert": [{"name": einheit, "bodenarten": ["Sand"]}]},
        {"op": "homogenbereiche", "atv": "DIN 18300", "zuordnung": {einheit: "A"}},
        {"op": "hb_modell", "wert": "DIN 18300"},
        {"op": "geoldg", "beginn": "2026-01-10"},
    ]
    gesehen = set()
    for op in faelle:
        if op.get("punkt") == "letzter":
            op["punkt"] = client.get(f"/api/projekt/{sig}").json()["punkte"][-1]["id"]
        n = len(eintraege(client, sig))
        aendern(client, sig, op)
        assert len(eintraege(client, sig)) > n, f"{op['op']} steht nicht im Verlauf"
        gesehen.add(op["op"])
    # eigene Tests weiter unten, weil sie ein anderes Beispiel brauchen
    eigene = {"gok", "gok_aus_dgm", "sondierung", "bodenkennwerte"} | (set() if unklar else {"vorschlag"})
    assert ops_im_code() == gesehen | eigene | OHNE


def test_werte_aus_anderen_quellen(client):
    """GOK aus dem Schnitt oder dem DGM, Sondierungen und Kennwerte: ueber den Stand, nicht ueber die Oberflaeche."""
    doc = {"document": {"file": "a.pdf", "sha256": "", "pages": 1}, "boreholes": [
        {"code": "B1", "gok_nhn": None, "layers": [{"top_depth": 0.0, "bottom_depth": 2.0, "soil_class": "Sand"}]}],
        "sondierungen": [{"code": "DPH 1", "art": "DPH", "werte": []}]}
    p = pj.neues_projekt([doc], "x")
    leer = verlauf.abbild([doc], p)
    p.bohrung["0:0"] = {"gok": 12.0, "gok_quelle": "DGM"}
    p.sondierung["0:S0"] = {"geprueft": True, "gok": 11.5}
    p.bodenkennwerte = {"Sand": "a.pdf#0"}
    je = {(e["feld"], *e["orte"]): (e["von"], e["auf"]) for e in verlauf.vergleichen(leer, verlauf.abbild([doc], p))}
    assert je == {("GOK in m NHN", "B1"): (None, 12.0), ("GOK in m NHN", "Sondierung DPH 1"): (None, 11.5),
                  ("Prüfung", "Sondierung DPH 1"): ("offen", "geprüft"), ("Kennwerte des Gutachtens", "Sand"): (None, "a.pdf#0")}


def test_unterlage_einchecken_und_verwerfen(client):
    sig = oeffnen(client, "berlin")
    mit_plan(client, sig)
    client.post(f"/api/projekt/{sig}/einchecken", json={"kommentar": "erster Stand"})
    felder = [e.get("feld") for e in eintraege(client, sig)]
    assert {"Unterlage", "Kalibrierung der Unterlage", "Eingecheckt"} <= set(felder)
    client.delete(f"/api/projekt/{sig}/unterlage")
    assert ("Unterlage", None) in {(e.get("feld"), e.get("auf")) for e in eintraege(client, sig)[:3]}
    n = len(eintraege(client, sig))
    client.post(f"/api/projekt/{sig}/zuruecksetzen")
    neu = eintraege(client, sig)[:-n]
    assert neu[-1]["text"].startswith("Alle Korrekturen verworfen") and "Eingecheckt" in {e.get("feld") for e in neu}


def test_projekt_aus_einer_frueheren_version_sagt_wo_der_verlauf_beginnt(client, tmp_path):
    sig = oeffnen(client, "talheim")
    datei = tmp_path / "projekte" / sig / "verlauf.jsonl"
    datei.unlink()
    neu = TestClient(app_erstellen(tmp_path))
    assert eintraege(neu, sig) == []
    aendern(neu, sig, {"op": "alle_pruefen", "wert": True})
    assert eintraege(neu, sig)[-1]["text"].startswith("Hier beginnt der Verlauf") and len(eintraege(neu, sig)) >= 2


def test_abgebrochene_zeile_verdirbt_die_naechste_nicht(client, tmp_path):
    sig = oeffnen(client, "talheim")
    datei = tmp_path / "projekte" / sig / "verlauf.jsonl"
    with open(datei, "a", encoding="utf-8") as f:
        f.write('{"zeit": "2026')                              # Strom weg mitten im Schreiben
    aendern(client, sig, {"op": "alle_pruefen", "wert": True})
    v = client.get(f"/api/projekt/{sig}/verlauf").json()
    assert v["unlesbar"] == 1 and v["eintraege"][0]["feld"] == "Bohrung geprüft" and v["eintraege"][-1]["text"] == "Projekt angelegt"


def test_kein_feld_faellt_still_heraus():
    """Ein neues Feld des Projekts steht im Abbild oder nennt den Grund, warum nicht."""
    import inspect
    quelltext = inspect.getsource(verlauf.abbild) + inspect.getsource(verlauf._projekt) + "p.bohrung p.schicht p.hand"
    fehlt = [f.name for f in fields(pj.Projekt) if f.name not in verlauf.OHNE_EINTRAG and f"p.{f.name}" not in quelltext]
    assert fehlt == ["einstellungen"]                          # gelesen ueber pj.einstellungen, je Feld:
    assert set(verlauf.EINSTELLUNGEN) == set(pj.Einstellungen.__dataclass_fields__)


def test_keine_person_im_verlauf(client, tmp_path):
    sig = oeffnen(client, "demo")
    aendern(client, sig, {"op": "alle_pruefen", "wert": True})
    for zeile in (tmp_path / "projekte" / sig / "verlauf.jsonl").read_text(encoding="utf-8").splitlines():
        assert set(json.loads(zeile)) <= {"zeit", "feld", "orte", "von", "auf", "text"}

"""Bohrungen und Schichten von Hand (D120): was im Gutachten steht und nicht gelesen wurde, kommt dazu, wird geprueft
und exportiert wie das Gelesene, bleibt aber als "von Hand, Seite n" erkennbar."""
import copy
import io
import json
import zipfile

import pytest
from fastapi.testclient import TestClient

from server.api import app_erstellen
from server.arbeitsplatz import Arbeitsplatz
from ui import pipeline as pl
from ui import projekt as pj
from ui import von_hand as vh


@pytest.fixture()
def ap(tmp_path, monkeypatch):
    monkeypatch.setattr(pl, "ARBEIT", tmp_path)
    return Arbeitsplatz(tmp_path)


def beispiel(name="berlin_v67b"):
    d = json.loads((pl.BEISPIELE / f"{name}.json").read_text(encoding="utf-8"))
    return copy.deepcopy(d if isinstance(d, list) else [d])


def angaben(b, seite=1):
    """Was jemand aus dem Bohrprofil abtippt."""
    return {"op": "bohrung_ergaenzen", "dokument": 0, "seite": seite, "code": b["code"], "gok": b["gok_nhn"], "x": b["x"],
            "y": b["y"], "epsg": b["crs_epsg"], "endteufe": b["end_depth"],
            "schichten": [{"bis": ly["bottom_depth"], "bodenart": ly["soil_class"], "beschreibung": ly["description_raw"]}
                          for ly in b["layers"]]}


def ohne(docs, code):
    neu = copy.deepcopy(docs)
    neu[0]["boreholes"] = [b for b in neu[0]["boreholes"] if b["code"] != code]
    return neu


def test_fehlende_bohrung_nachtragen_pruefen_und_exportieren(ap, tmp_path):
    """Das Abnahmekriterium: eine absichtlich entfernte Bohrung kommt zurueck. Das Modell ist dasselbe wie mit der
    gelesenen, und sie steht geprueft in IFC, AGS4, Paket und Pruefbericht."""
    voll = beispiel()
    n = sum(bool(b["layers"]) for b in voll[0]["boreholes"])               # eine Bezeichnung ohne Schichten zaehlt nicht
    fehlt = next(b for b in voll[0]["boreholes"][:-1] if b.get("x") is not None and len(b["layers"]) > 3)
    ganz = ap.modell(ap.anlegen(voll))["bericht"]
    sig = ap.anlegen(ohne(voll, fehlt["code"]))
    assert ap.aendern(sig, [{"op": "bohrungen_im_gutachten", "dokument": 0, "wert": n}]) == [
        f"1 von {n} Bohrungen des Gutachtens nicht im Projekt (ohne Schichten gelesen: B 1/17)"]
    ap.aendern(sig, [angaben(fehlt, seite=1)])
    z = ap.zustand(sig)
    neu = z["bohrungen"][-1]
    assert neu["code"] == fehlt["code"] and neu["von_hand"] and neu["schichten_geprueft"] == 0      # nie schon geprueft
    assert z["abgleich"][0]["stimmt"] and z["abgleich"][0]["von_hand"] == 1
    mit = ap.modell(sig)["bericht"]
    assert {e["name"]: e["volumen_m3"] for e in mit["einheiten"]} == pytest.approx(
        {e["name"]: e["volumen_m3"] for e in ganz["einheiten"]}, rel=1e-6)

    with TestClient(app_erstellen(tmp_path)) as c:
        def ags():
            return c.get(f"/api/projekt/{sig}/export/ags4").content.decode("utf-8", "replace")
        z = c.get(f"/api/projekt/{sig}").json()                                                    # ueberlebt den Neustart
        assert z["bohrungen"][-1]["code"] == fehlt["code"]
        c.post(f"/api/projekt/{sig}/aendern", json={"ops": [{"op": "bohrung_pruefen", "id": neu["id"], "wert": True}]})
        assert f'"{fehlt["code"]}"' in ags() and "von Hand eingetragen (Seite 1) und vom Bearbeiter geprueft" in ags()
        assert ags().count("mit GroundTwin gelesen und vom Bearbeiter") == 0                    # sonst ist noch keine geprueft
        blatt = c.get(f"/api/projekt/{sig}/export/pruefbericht").text
        assert "Von Hand ergänzt" in blatt and f"alle {n} Bohrungen des Gutachtens im Projekt" in blatt
        ifc = c.get(f"/api/projekt/{sig}/export/ifc").text
        assert "Gutachten (von Hand)" in ifc and "S.1 von Hand" in ifc
        paket = zipfile.ZipFile(io.BytesIO(c.get(f"/api/projekt/{sig}/export/groundpackage").content))
        herkunft = json.loads(next(paket.read(x) for x in paket.namelist() if x.endswith("herkunft.json")))
        assert herkunft["bohrungen"][fehlt["code"]]["herkunft"] == "Gutachten (von Hand)"


def test_eine_schicht_von_hand_steht_in_ags4_und_paket(ap):
    """In einer gelesenen Bohrung sagt es sonst niemand: die Bohrung selbst heisst weiter "gelesen"."""
    docs = beispiel()
    weg = docs[0]["boreholes"][0]["layers"].pop(2)
    sig = ap.anlegen(docs)
    ap.aendern(sig, [{"op": "schicht_ergaenzen", "id": "0:0", "von": weg["top_depth"], "bis": weg["bottom_depth"],
                      "bodenart": weg["soil_class"], "seite": 4}, {"op": "bohrung_pruefen", "id": "0:0", "wert": True}])
    ags = ap.export(sig, "ags4")[0]
    ags = ags if isinstance(ags, bytes) else ags.encode()
    assert b"von Hand eingetragen (Seite 4)" in ags and b"mit GroundTwin gelesen und vom Bearbeiter" in ags
    assert b"oder von Hand eingetragen (LOCA_REM, GEOL_REM)" in ags
    paket = zipfile.ZipFile(io.BytesIO(ap.export(sig, "groundpackage")[0]))
    text = next(paket.read(x) for x in paket.namelist() if x.endswith("herkunft.json")).decode()
    assert "Von Hand ergänzt, nicht aus dem PDF gelesen" in text and "Gutachten S. 4" in text


def test_schicht_nachtragen_haelt_die_haken_der_anderen(ap):
    """Eine Schicht zwischen gelesenen: die Pruefhaken und Korrekturen der anderen bleiben an ihrer Schicht, die neue ist
    offen, auch wenn die Bohrung schon geprueft war. Entfernen stellt den alten Stand her."""
    docs = beispiel()
    b = docs[0]["boreholes"][0]
    weg = copy.deepcopy(b["layers"].pop(2))
    sig = ap.anlegen(docs)
    ap.aendern(sig, [{"op": "schicht", "id": "0:0", "k": 3, "feld": "bodenart", "wert": "Torf"},
                     {"op": "bohrung_pruefen", "id": "0:0", "wert": True}])
    vorher = ap.bohrung(sig, "0:0")["schichten"]
    ap.aendern(sig, [{"op": "schicht_ergaenzen", "id": "0:0", "von": weg["top_depth"], "bis": weg["bottom_depth"],
                      "bodenart": weg["soil_class"], "beschreibung": weg["description_raw"], "seite": 1}])
    d = ap.bohrung(sig, "0:0")
    neu = d["schichten"]
    assert [s["von_hand"] for s in neu[:4]] == [False, False, True, False]
    assert [s["geprueft"] for s in neu] == [s["k"] != 2 for s in neu] and not d["bohrung"]["geprueft"]
    assert neu[4]["bodenart"] == "Torf" and neu[4]["korrigiert"] and neu[2]["quelle"]["methode"] == "von Hand"
    assert ap.zustand(sig)["pruefstand"]["schichten"][1] - ap.zustand(sig)["pruefstand"]["schichten"][0] >= 1
    ap.aendern(sig, [{"op": "schicht_entfernen", "id": "0:0", "k": 2}])
    assert ap.bohrung(sig, "0:0")["schichten"] == vorher
    _, p = ap.laden(sig)
    assert p.hand == {"bohrungen": [], "schichten": {}}


def test_mehrere_schichten_in_derselben_luecke_nach_tiefe(ap):
    """Reihenfolge des Eintippens egal, auch nach dem Neuladen; dieselbe Tiefe zweimal wird abgelehnt."""
    docs = beispiel()
    b = docs[0]["boreholes"][0]
    b["layers"] = [b["layers"][0], b["layers"][-1]]
    oben, unten = b["layers"][0]["bottom_depth"], b["layers"][1]["top_depth"]
    t = [round(oben + (unten - oben) * i / 3, 2) for i in range(4)]
    t[0], t[3] = oben, unten
    sig = ap.anlegen(docs)
    for i in (2, 0, 1):
        ap.aendern(sig, [{"op": "schicht_ergaenzen", "id": "0:0", "von": t[i], "bis": t[i + 1], "bodenart": "Sand", "seite": 1}])
    def tiefen(a):
        return [(s["von"], s["bis"]) for s in a.bohrung(sig, "0:0")["schichten"]]
    erwartet = [(b["layers"][0]["top_depth"], oben), *zip(t, t[1:]), (unten, b["layers"][1]["bottom_depth"])]
    assert tiefen(ap) == erwartet
    assert tiefen(Arbeitsplatz(ap.arbeit)) == erwartet
    with pytest.raises(ValueError, match="überschneidet Schicht 2"):
        ap.aendern(sig, [{"op": "schicht_ergaenzen", "id": "0:0", "von": t[0], "bis": t[1], "bodenart": "Ton", "seite": 1}])
    assert tiefen(ap) == erwartet                                                               # alles oder nichts


def test_berichtigen_aendert_den_eintrag_und_ersetzen_nimmt_den_haken(ap):
    docs = beispiel()
    fehlt = docs[0]["boreholes"][1]
    sig = ap.anlegen(ohne(docs, fehlt["code"]))
    ap.aendern(sig, [angaben(fehlt)])
    bid = ap.zustand(sig)["bohrungen"][-1]["id"]
    ap.aendern(sig, [{"op": "schicht", "id": bid, "k": 0, "feld": "bodenart", "wert": "Torf"},
                     {"op": "bohrung", "id": bid, "feld": "gok", "wert": 12.34},
                     {"op": "bohrung_pruefen", "id": bid, "wert": True}])
    d = ap.bohrung(sig, bid)
    assert d["schichten"][0]["bodenart"] == "Torf" and not d["schichten"][0]["korrigiert"] and d["bohrung"]["gok"] == 12.34
    assert ap.zustand(sig)["pruefstand"]["korrigiert"] == 0
    ap.aendern(sig, [{**angaben(fehlt), "id": bid, "code": "B neu"}])
    d = ap.bohrung(sig, bid)
    assert d["bohrung"]["code"] == "B neu" and not d["bohrung"]["geprueft"] and not any(s["geprueft"] for s in d["schichten"])
    with pytest.raises(ValueError, match="gelesen"):
        ap.aendern(sig, [{**angaben(fehlt), "id": "0:0"}])


@pytest.mark.parametrize("aenderung, meldung", [
    ({"code": ""}, "Bezeichnung"), ({"seite": 0}, "Seite"), ({"dokument": 7}, "Dokument 7"), ({"schichten": []}, "mindestens eine"),
    ({"x": 1.0, "y": None}, "gehören zusammen"), ({"endteufe": 0.5}, "Endteufe"), ({"gok": "hoch"}, None),
    ({"schichten": [{"bis": 2.0}, {"bis": 1.0}]}, "tiefer"), ({"schichten": [{"bis": 2.0}, {"von": 1.0, "bis": 3.0}]}, "überschneidet")])
def test_unbrauchbare_angaben_aendern_nichts(ap, aenderung, meldung):
    docs = beispiel()
    docs[0]["document"]["pages"] = 9
    fehlt = docs[0]["boreholes"][1]
    sig = ap.anlegen(ohne(docs, fehlt["code"]))
    if meldung is None:                                    # keine Zahl: leer, nie geraten
        ap.aendern(sig, [{**angaben(fehlt), **aenderung}])
        assert ap.zustand(sig)["bohrungen"][-1]["gok"] is None
        return
    with pytest.raises(ValueError, match=meldung):
        ap.aendern(sig, [{**angaben(fehlt), **aenderung}])
    _, p = ap.laden(sig)
    assert p.hand["bohrungen"] == [] and len(ap.zustand(sig)["bohrungen"]) == len(docs[0]["boreholes"]) - 1


def test_gleiche_bezeichnung_wird_abgelehnt(ap):
    """Sonst verdraengte der Eintrag still die gelesene Bohrung aus dem Modell (doppelte Bezeichnung)."""
    docs = beispiel()
    sig = ap.anlegen(docs)
    with pytest.raises(ValueError, match="gibt es schon"):
        ap.aendern(sig, [angaben(docs[0]["boreholes"][0])])


def test_abgleich_sagt_was_fehlt_und_haelt_den_entwurf(ap):
    """Ohne Zahl heisst es 'nicht geprueft' und sperrt nichts; eine fehlende Bohrung haelt das Modell im Entwurf, eine
    bewusst entfernte erklaert sich."""
    docs = beispiel()
    docs[0]["boreholes"] = [b for b in docs[0]["boreholes"] if b["layers"]]
    n = len(docs[0]["boreholes"])
    sig = ap.anlegen(docs)
    d, p = ap.laden(sig)
    assert vh.abgleich(d, p)[0]["stimmt"] is None and "nicht angegeben" in vh.abgleich(d, p)[0]["text"]
    def grund():
        return [g for g in pj.entwurf_gruende(*ap.laden(sig), None) if "Bohrung" in g]
    assert grund() == []
    ap.aendern(sig, [{"op": "bohrungen_im_gutachten", "wert": n + 2}])
    assert grund() == [f"2 von {n + 2} Bohrungen des Gutachtens nicht im Projekt"]
    ap.aendern(sig, [{"op": "bohrungen_im_gutachten", "wert": n}, {"op": "entfernen", "id": "0:0"}])
    assert grund() == [] and "1 bewusst entfernt" in ap.zustand(sig)["abgleich"][0]["text"]
    ap.aendern(sig, [{"op": "bohrungen_im_gutachten", "wert": n - 2}])
    assert grund() == [f"1 Bohrung(en) mehr im Projekt als im Gutachten ({n - 1} statt {n - 2})"]
    ap.aendern(sig, [{"op": "bohrungen_im_gutachten", "wert": None}])
    assert ap.laden(sig)[1].laut_gutachten == {}


def test_standort_und_laender_bekommen_nichts_von_hand(ap):
    """Von Hand geht nur, was in einem Gutachten steht; die uebernommenen Bohrungen der Laender behalten ihre Kennung."""
    sig, _ = ap.standort_anlegen(368130, 5724400, 25832)
    with pytest.raises(ValueError, match="kein Gutachten"):
        ap.aendern(sig, [angaben(beispiel()[0]["boreholes"][0])])
    docs = beispiel()
    fehlt = docs[0]["boreholes"][1]
    sig = ap.anlegen(ohne(docs, fehlt["code"]))
    fremd = {"document": {"file": "Bohrungen der Länder (SGD)", "sha256": "", "parser_version": "sgd", "pages": None},
             "boreholes": [{**copy.deepcopy(fehlt), "code": "L 1", "herkunft": "SGD"}], "soundings": {}}
    (ap.ordner(sig) / "fremd.json").write_text(json.dumps(fremd), encoding="utf-8")
    ap2 = Arbeitsplatz(ap.arbeit)
    ap2.aendern(sig, [{"op": "bohrung_pruefen", "id": "1:0", "wert": True}, angaben(fehlt)])
    z = {b["id"]: b for b in ap2.zustand(sig)["bohrungen"]}
    n = len(docs[0]["boreholes"]) - 1
    assert z["1:0"]["code"] == "L 1" and z["1:0"]["geprueft"] and z[f"0:{n}"]["code"] == fehlt["code"]
    with pytest.raises(ValueError, match="kein Gutachten"):
        ap2.aendern(sig, [{"op": "schicht_ergaenzen", "id": "1:0", "von": 90, "bis": 91, "seite": 1}])
    assert next(p for p in ap2.liste() if p["signatur"] == sig)["bohrungen"] == n + 2


def test_schicht_unter_der_letzten_vertieft_die_bohrung(ap):
    """Fehlt die unterste Schicht, reicht die Bohrung danach tiefer: Liste, Modell und AGS4 nennen dieselbe Endteufe."""
    docs = beispiel()
    b = docs[0]["boreholes"][0]
    weg = b["layers"].pop()
    b["end_depth"] = b["layers"][-1]["bottom_depth"]
    sig = ap.anlegen(docs)
    ap.aendern(sig, [{"op": "schicht_ergaenzen", "id": "0:0", "von": weg["top_depth"], "bis": weg["bottom_depth"],
                      "bodenart": weg["soil_class"], "seite": 1}, {"op": "bohrung_pruefen", "id": "0:0", "wert": True}])
    assert ap.zustand(sig)["bohrungen"][0]["endteufe"] == weg["bottom_depth"]
    m, _ = ap._modell_paar(sig)
    x = next(x for x in m.bohrungen if x.code == b["code"])
    assert x.gok - x.ende == pytest.approx(weg["bottom_depth"])
    zeile = next(z for z in ap.export(sig, "ags4")[0].decode().splitlines() if z.startswith(f'"DATA","{b["code"]}","EH"'))
    assert str(weg["bottom_depth"]) in zeile


def test_abgleich_nennt_die_bezeichnung_ohne_schichten(ap):
    """Gelesen wurde nur der Name: ohne den Hinweis stuenden sieben Bohrungen da und "eine fehlt"."""
    docs = beispiel()
    leer = next(b["code"] for b in docs[0]["boreholes"] if not b["layers"])
    sig = ap.anlegen(docs)
    ap.aendern(sig, [{"op": "bohrungen_im_gutachten", "wert": len(docs[0]["boreholes"])}])
    z = ap.zustand(sig)["abgleich"][0]
    assert z["ohne_schichten"] == [leer] and f"ohne Schichten gelesen: {leer}" in z["text"]
    bid = next(b["id"] for b in ap.zustand(sig)["bohrungen"] if b["code"] == leer)
    ap.aendern(sig, [{"op": "schicht_ergaenzen", "id": bid, "von": 0, "bis": 2, "bodenart": "Sand", "seite": 1}])
    z = ap.zustand(sig)["abgleich"][0]
    assert z["stimmt"] and z["ohne_schichten"] == []


def test_doppelte_bohrung_im_zweiten_gutachten_fehlt_nicht(ap):
    """Zwei Gutachten mit derselben Bohrung: sie steht einmal im Modell und fehlt trotzdem in keinem."""
    a, b = beispiel(), beispiel()
    b[0]["document"].update(file="zweites.pdf", sha256="f" * 64)
    b[0]["boreholes"] = b[0]["boreholes"][:2]
    sig = ap.anlegen(a + b)
    assert ap.zustand(sig)["bohrungen"][-1]["doppelt_in"]
    ap.aendern(sig, [{"op": "bohrungen_im_gutachten", "dokument": 1, "wert": 2}])
    assert ap.zustand(sig)["abgleich"][1]["stimmt"] is True
    ap.aendern(sig, [{"op": "entfernen", "id": "0:0"}])                       # jetzt steht sie nirgends mehr im Modell
    assert "1 bewusst entfernt" in ap.zustand(sig)["abgleich"][1]["text"]

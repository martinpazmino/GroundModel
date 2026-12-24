"""Was keine Bohrung erreicht hat (D119): Anteil unter der Endteufe je Einheit, und was die Lage nicht hergibt."""
import json

import numpy as np

from baugrundmodell import synthetisch as syn
from baugrundmodell.modell import bauen, bericht, endteufenflaeche, ifc_schreiben


def doc(*bohrungen, quelle=None):
    """(code, x, y, GOK, [(Bodenart, bis)]) -> Extraktion"""
    out = []
    for code, x, y, gok, schichten in bohrungen:
        oben, ly = 0.0, []
        for art, bis in schichten:
            ly.append({"top_depth": oben, "bottom_depth": bis, "soil_class": art, "description": art})
            oben = bis
        out.append({"code": code, "x": x, "y": y, "crs_epsg": syn.EPSG, "gok_nhn": gok, "end_depth": oben, "layers": ly,
                    **({"coord_source": quelle} if quelle else {})})
    return [{"document": {"file": "a.pdf"}, "boreholes": out}]


X, Y = 500000.0, 5700000.0


def test_gleich_tief_ist_nichts_extrapoliert_und_die_basis_darunter_genau():
    """Zwei Bohrungen bis 10 m: bis dort ist gebohrt. Reicht das Modell 5 m tiefer, ist genau ein Drittel extrapoliert."""
    d = doc(("B1", X, Y, 100.0, [("Sand", 4.0), ("Ton", 10.0)]), ("B2", X + 40, Y, 100.0, [("Sand", 4.0), ("Ton", 10.0)]))
    m = bauen(d)
    assert bericht(m)["pruefungen"]["anteil_unter_endteufe"] == 0.0
    b = bericht(bauen(d, basis=85.0))
    sand, ton = b["einheiten"]
    assert sand["volumen_unter_endteufe_m3"] == 0.0
    assert abs(ton["volumen_unter_endteufe_m3"] / ton["volumen_m3"] - 5 / 11) < 1e-3
    assert abs(b["pruefungen"]["anteil_unter_endteufe"] - 1 / 3) < 1e-3


def test_flaeche_geht_durch_die_endteufen_und_nie_ueber_das_gelaende():
    d = doc(("B1", X, Y, 100.0, [("Sand", 4.0)]), ("B2", X + 60, Y, 70.0, [("Sand", 2.0), ("Ton", 12.0)]))
    m = bauen(d)
    z = endteufenflaeche(m)
    assert np.allclose(z[:2], [96.0, 58.0]) and (z <= m.flaechen[0] + 1e-9).all()
    # die flache Bohrung steht auf einer Saeule bis zur Basis: das zaehlt, und keine Einheit hat mehr davon als Volumen
    b = bericht(m)
    assert b["pruefungen"]["anteil_unter_endteufe"] > 0.5
    assert all(0 <= e["volumen_unter_endteufe_m3"] <= e["volumen_m3"] for e in b["einheiten"])


def test_lage_angenommen_oder_nur_die_querlage(tmp_path):
    schichten = [("Sand", 4.0), ("Ton", 10.0)]
    paar = (("B1", X, Y, 100.0, schichten), ("B2", X + 40, Y, 100.0, schichten))
    aussage = {q: bericht(bauen(doc(*paar, quelle=q)))["pruefungen"]["lage_aussage"]
               for q in ("Text", "schematisch", "Reihe (Station im Schnitt gesetzt)")}
    assert aussage["Text"] == "" and "Abstände" in aussage["schematisch"]
    assert "Querlage unbekannt" in aussage["Reihe (Station im Schnitt gesetzt)"] and "Abstände" not in aussage["Reihe (Station im Schnitt gesetzt)"]
    d = doc(*paar, quelle="schematisch")
    m = bauen(d, basis=85.0)
    ifc_schreiben(m, tmp_path / "m.ifc", d)
    import ifcopenshell
    import ifcopenshell.util.element as ue
    f = ifcopenshell.open(str(tmp_path / "m.ifc"))
    ps = [p for s in f.by_type("IfcGeotechnicalStratum") if (p := ue.get_psets(s).get("CPset_Modelleinheit"))]
    assert len(ps) == 2 and all(p["Volumen_Aussage"] == aussage["schematisch"] for p in ps)
    assert sum(p["Volumen_unter_Endteufe_m3"] for p in ps) > 0
    kopf = ue.get_psets(f.by_type("IfcGeomodel")[0])["CPset_Baugrundmodell"]
    assert kopf["Lage_Aussage"] == aussage["schematisch"] and abs(kopf["Anteil_unter_Endteufe"] - 1 / 3) < 1e-3
    assert json.dumps(bericht(m))                         # alles reine Zahlen

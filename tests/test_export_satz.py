"""Exportsatz eines Baugrundmodells (docs/18 §8): Ordner nach Art, Methoden, Sondierungen im IFC, Fragments."""
import json
import re
import shutil
import subprocess
import sys
from pathlib import Path

import pytest

REPO = Path(__file__).resolve().parents[1]
sys.path[:0] = [str(REPO / "scripts"), str(REPO / "services" / "modeler")]

import export_satz  # noqa: E402  (Suchpfad oben)
from baugrundmodell import synthetisch as syn  # noqa: E402


@pytest.fixture(scope="module")
def satz(tmp_path_factory):
    d = tmp_path_factory.mktemp("satz")
    f = syn.demo()
    (d / "demo.json").write_text(json.dumps(syn.dokument(f)), encoding="utf-8")
    (d / "cpt.json").write_text(json.dumps([syn.sondierung(f, "CPT 1", 30.0, 20.0, 18.0)]), encoding="utf-8")
    ziel = d / "aus"
    assert export_satz.main([str(d / "demo.json"), "--sondierungen", str(d / "cpt.json"), "--ziel", str(ziel),
                             "--methoden", "idw", "tps", "kriging", "--name", "demo", "--ohne-frag"]) == 0
    return ziel


def test_ordner_nach_art_und_methoden(satz):
    assert sorted(p.name for p in (satz / "ifc").iterdir()) == ["demo_idw.ifc", "demo_tps.ifc"]
    assert (satz / "json" / "demo_tps.bericht.json").is_file() and (satz / "json" / "eingabe" / "cpt.json").is_file()
    v = json.loads((satz / "json" / "vergleich.json").read_text(encoding="utf-8"))
    assert set(v["methoden"]) == {"idw", "tps"} and all(x == 0.0 for x in v["abweichung_an_bohrungen_m"].values())
    assert all(set(z) >= {"idw", "tps", "spanne_volumen_prozent"} for z in v["einheiten"].values())
    text = (satz / "LIESMICH.md").read_text(encoding="utf-8")
    assert "kriging: unbekannte Methode" in text and "--ohne-frag" in text           # genannt, nicht still
    assert re.search(r"`ifc/demo_idw.ifc` \| \d+ \| `[0-9a-f]{64}`", text)


def test_sondierung_im_ifc(satz):
    ifcopenshell = pytest.importorskip("ifcopenshell")
    f = ifcopenshell.open(str(satz / "ifc" / "demo_tps.ifc"))
    sond = [b for b in f.by_type("IfcBorehole") if b.ObjectType == "Sondierung CPT"]
    assert len(sond) == 1 and sond[0].Name == "CPT 1"
    tabellen = {t.Name for t in f.by_type("IfcPropertyTableValue")}
    assert tabellen == {"q_c", "f_s", "R_f"}
    assert len([b for b in f.by_type("IfcBorehole") if b.ObjectType != "Sondierung CPT"]) == 12


def test_konverter_und_viewer_behalten_dieselben_klassen():
    """Der IfcImporter verwirft Geotechnik-Klassen, wenn man sie nicht anmeldet: Viewer und Konverter melden dieselben."""
    def klassen(text):
        block = re.search(r"GEOTECHNIK\s*=\s*\[(.*?)\]", text, re.S).group(1)
        return set(re.findall(r"WEBIFC\.(IFC[A-Z]+)", block))
    viewer = klassen((REPO / "apps/web/src/viewer/viewer.ts").read_text(encoding="utf-8"))
    konverter = klassen((REPO / "apps/web/scripts/ifc_zu_frag.mjs").read_text(encoding="utf-8"))
    assert viewer == konverter and {"IFCBOREHOLE", "IFCGEOTECHNICALSTRATUM", "IFCGEOMODEL"} <= viewer


@pytest.mark.skipif(shutil.which("node") is None or not (REPO / "apps/web/node_modules/@thatopen/fragments").is_dir(),
                    reason="Node oder apps/web/node_modules fehlt")
def test_frag_mit_geotechnik_und_eigenschaften(satz, tmp_path):
    r = subprocess.run(["node", "scripts/ifc_zu_frag.mjs", str(satz / "ifc" / "demo_tps.ifc"), "--ordner", str(tmp_path)],
                       cwd=REPO / "apps/web", capture_output=True, text=True, timeout=600)
    assert r.returncode == 0, r.stderr
    assert (tmp_path / "demo_tps.frag").stat().st_size > 10000
    for teil in ("IFCGEOTECHNICALSTRATUM", "IFCBOREHOLE 13", "IFCPROPERTYTABLEVALUE 3", "IFCPROPERTYSET"):
        assert teil in r.stdout, r.stdout

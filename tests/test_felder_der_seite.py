"""Zahlenfelder der Schritt-App (M45): live() ueberschreibt beim Neuzeichnen, was gerade getippt wird.

Der Ablauf im Browser steht in scripts/check_app.mjs ("Getippt: ..."); er laeuft in der CI nur auf Knopfdruck, diese
Pruefung immer.
"""
import re
from pathlib import Path

import pytest

SRC = Path(__file__).resolve().parents[1] / "apps" / "web" / "src"


def eingabefelder(text: str) -> list[str]:
    """Jedes <input ...> mit seinen Bindungen; Klammern in ${...} werden mitgezaehlt (dort steht auch '=>')."""
    felder = []
    for m in re.finditer(r"<input\b", text):
        i, tiefe = m.end(), 0
        while i < len(text) and (tiefe or text[i] != ">"):
            tiefe += (text[i] == "{") - (text[i] == "}")
            i += 1
        felder.append(text[m.start():i + 1])
    return felder


def fehler_im_feld(feld: str) -> str:
    m = re.search(r"\.value=\$\{live\((.*)", feld, re.S)
    if not m:
        return ""
    if "@input=" not in feld:
        return "speichert erst beim Bestaetigen, live() loescht das Getippte vorher"
    if "String(" in m.group(1).split("@")[0]:
        return "Zahl und zurueck: aus 10.0 wird beim Tippen 10"
    return ""


@pytest.mark.parametrize("feld, ok", [
    ('<input .value=${live(b.gok === null ? "" : String(b.gok))} @change=${op("gok")}>', False),
    ('<input .value=${live(String(d.drehung))}\n @input=${(ev) => { d.drehung = eingabe(ev) ?? 0; }}>', False),
    ('<input .value=${live(z.bis)} @input=${setzen(z, "bis")}>', True),
    ('<input .value=${feldwert(b.gok, `${b.id}/gok`)} @change=${op("gok")}>', True),
])
def test_regel_erkennt_die_faelle(feld, ok):
    assert eingabefelder(feld) == [feld] and (fehler_im_feld(feld) == "") is ok


def test_kein_feld_loescht_getipptes():
    felder = [(p.name, f) for p in sorted(SRC.rglob("*.ts")) for f in eingabefelder(p.read_text(encoding="utf-8"))]
    assert len(felder) > 50, "Eingabefelder nicht gefunden"
    schlecht = [f"{n}: {fehler_im_feld(f)} – {' '.join(f.split())[:110]}" for n, f in felder if fehler_im_feld(f)]
    assert not schlecht, "feldwert() (feldwert.ts) statt live():\n" + "\n".join(schlecht)

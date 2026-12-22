# Bericht: Routine `test_luecken`

**Datum:** 2026-12-09  
**Zweig:** `agy/routine-test_luecken` (Basis: `origin/main`)

## Issue vorschlagen

- **`sgd_uebernehmen` fragt vor der Projektprüfung den Landesdienst ab:** `server/arbeitsplatz.py:1206` ruft `bohrdaten.holen(...)` vor `self.laden(sig)` (`server/arbeitsplatz.py:1208`) auf. Bei einem unbekannten Projekt (`sig = "000000000000"`) geht daher trotzdem eine WFS-Anfrage heraus, und ist der Dienst nicht erreichbar (`DienstFehler`), liefert `POST /api/projekt/{sig}/sgd/uebernehmen` HTTP `502` statt `404` — dokumentiert durch `tests/test_bohrdaten_app.py::test_sgd_uebernehmen_unbekanntes_projekt_vor_dienstanfrage` (`@pytest.mark.xfail(strict=True)`).

## Was geprüft

- **Gewählte Funktion aus `docs/feature_map.json`:** `lage-laender` (`POST /api/projekt/{sig}/sgd/abfrage`, `POST /api/projekt/{sig}/sgd/uebernehmen`, `DELETE /api/projekt/{sig}/sgd`; zuvor nur 2 Tests in `beweis.tests`, ohne Fehlerfälle für `/sgd/uebernehmen`, ohne `DienstFehler` über die HTTP-Schnittstelle und ohne Prüfung, dass `DELETE /sgd` nach einer Übernahme nur die Abfrage verwirft).
- **Mutationen-Gegenprobe (Schritt 3):** `server/arbeitsplatz.py:1235` (`(self.ordner(sig) / "sgd.json").unlink(missing_ok=True)`) vorübergehend auskommentiert → `pytest -v tests/test_bohrdaten_app.py -k test_sgd_fehlerfaelle_und_abfrage_verwerfen` schlug mit `FAILED` fehl (`AssertionError` bei `assert z["sgd"] is None`). Änderung vollständig zurückgenommen → Test wieder grün.
- **Prüfläufe nach letzter Änderung:**
  - `pytest -v tests/test_bohrdaten_app.py`: 5 passed, 1 xfailed.
  - `pytest -q tests/test_hausregeln.py tests/test_funktionskarte.py`: 23 passed.
  - `python -m agenten doku`: 84 Dateien, 0 Fehler.

## Was geändert

- `tests/test_bohrdaten_app.py` (`test_sgd_fehlerfaelle_und_abfrage_verwerfen`): prüft `404` bei unbekanntem Projekt (`/sgd/abfrage`, `DELETE /sgd`), `422`/`400` bei ungültiger oder leerer `auswahl` sowie unbekanntem Dienst auf `/sgd/uebernehmen`, `DienstFehler` in `/sgd/abfrage` (`200` mit Eintrag in `sgd["fehler"]`) und `/sgd/uebernehmen` (`502`), Radius-Untergrenze (`5` → `10.0` m) sowie `DELETE /api/projekt/{sig}/sgd` nach Übernahme (Abfrage verworfen, übernommene Bohrung `NW-1` bleibt nach Cache-Leerung `_projekte.clear()` erhalten).
- `tests/test_bohrdaten_app.py` (`test_sgd_uebernehmen_unbekanntes_projekt_vor_dienstanfrage`, `xfail(strict=True)`): dokumentiert den oben gemeldeten Fehler bei `POST /api/projekt/{sig}/sgd/uebernehmen` mit unbekanntem Projekt.
- `docs/feature_map.json`: `tests/test_bohrdaten_app.py::test_sgd_fehlerfaelle_und_abfrage_verwerfen` in `lage-laender.beweis.tests` ergänzt.

## Was offen ist

- Behebung des gemeldeten Fehlers in `server/arbeitsplatz.py:1206-1208` (`self.laden(sig)` bzw. Existenzprüfung vor `bohrdaten.holen(...)`, inkl. Entfernen von `xfail` in `tests/test_bohrdaten_app.py`).

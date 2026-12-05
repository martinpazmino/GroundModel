# Bericht: Routine `test_luecken`

**Datum:** 2026-12-05  
**Zweig:** `agy/routine-test_luecken` (Basis: `origin/main`)

## Issue vorschlagen

- **Einchecken vor Modellberechnung markiert Zustand sofort als geändert:** `server/arbeitsplatz.py:740` (`einchecken`) speichert `modell=None`, wenn `schluessel not in self._modelle`; `server/arbeitsplatz.py:470` (`zustand`) übergibt `pj.seit_einchecken_geaendert` jedoch stets `schluessel`. Dadurch liefert bereits die Antwort auf `POST /api/projekt/{sig}/einchecken` unmittelbar `seit_einchecken_geaendert: true` (und nach einem Server-Neustart vor erneuter Modellberechnung ebenso), dokumentiert durch `tests/test_server.py::test_einchecken_ohne_modell_markiert_nicht_sofort_als_geaendert` (`@pytest.mark.xfail(strict=True)`).

## Was geprüft

- **Gewählte Funktion aus `docs/feature_map.json`:** `modell-einchecken` (`POST /api/projekt/{sig}/einchecken`; zuvor nur 2 Tests, `test_app_pipeline.py::test_einchecken` ohne HTTP-Route/Persistenz und ein Einzelschritt in `test_server.py::test_ganzer_ablauf_mit_beispiel`, ohne Fehlerfälle, ohne Verlauf über mehrere Check-ins und ohne Zurücksetzen).
- **Mutationen-Gegenprobe (Schritt 3):** `server/arbeitsplatz.py:741` (`self.sichern(sig)`) vorübergehend auskommentiert → `pytest -v tests/test_server.py -k test_einchecken_verlauf_fehler_und_neustart` schlug mit `FAILED` fehl (`AssertionError: assert (1 == 2)` nach Cache-Leerung `_projekte.clear()`). Änderung vollständig zurückgenommen → Test wieder grün.
- **Prüfläufe nach letzter Änderung:**
  - `pytest -v tests/test_server.py`: 13 passed, 1 xfailed.
  - `pytest -q tests/test_hausregeln.py tests/test_funktionskarte.py`: 23 passed.
  - `python -m agenten doku`: 84 Dateien, 0 Fehler.

## Was geändert

- `tests/test_server.py` (`test_einchecken_verlauf_fehler_und_neustart`): prüft `404` bei unbekanntem Projekt, `422` bei ungültigem `kommentar`, ersten und zweiten Check-in (`v1` → `v2`) inkl. Modell-Schlüssel, Änderungserkennung über `alle_pruefen` und `entfernen`, Persistenz über `_projekte.clear()` sowie Verwerfen der Eincheckungen bei `POST /api/projekt/{sig}/zuruecksetzen`.
- `tests/test_server.py` (`test_einchecken_ohne_modell_markiert_nicht_sofort_als_geaendert`, `xfail(strict=True)`): dokumentiert das oben gemeldete Verhalten bei Check-in ohne gecachtes Modell.
- `docs/feature_map.json`: `tests/test_server.py::test_einchecken_verlauf_fehler_und_neustart` in `modell-einchecken.beweis.tests` ergänzt.

## Was offen ist

- Behebung des gemeldeten Fehlers in `server/arbeitsplatz.py:470` / `server/arbeitsplatz.py:740` (inkl. Entfernen von `xfail` in `tests/test_server.py`).
- Das bereits früher gemeldete Issue in `services/modeler/baugrundmodell/bodenkennwerte.py:169-172` (Typprüfung `isinstance(zuordnung, dict)`) ist weiterhin offen.

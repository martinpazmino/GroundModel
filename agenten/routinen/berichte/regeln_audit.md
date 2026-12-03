# Bericht: Routine `regeln_audit`

**Datum:** 2026-12-02  
**Zweig:** `agy/routine-regeln_audit` (Basis: `origin/main` @ `872d53d`)

## Was geprüft

1. **Regeln in `CLAUDE.md` (Working rules, App/model/viewer) und `docs/16_lessons_learned.md` (P, E, G, T, B, W, S, R, M, X):** vollständig gegen `tests/test_hausregeln.py`, `tests/test_funktionskarte.py`, die Modul-/App-Tests (`tests/`, `services/modeler/tests/`, `services/analyse/tests/`), `apps/web/scripts/check.mjs`, `scripts/check_app.mjs` und `.github/workflows/pruefungen.yml` abgeglichen.
2. **`BESTAND`-Listen in `tests/test_hausregeln.py`:** `BESTAND_IMPORT` (`tests/test_hausregeln.py:43-46`) enthält zwei Einträge (`services/extractor/prototyp_v2.py` → `geo_agent` laut `services/extractor/prototyp_v2.py:30` und `ui/excel_v1.py` → `geo_agent` laut `ui/excel_v1.py:11-14`). Beide Importe bestehen noch; `test_bestand_der_importe_ist_noch_noetig` ist grün. Keine weiteren `BESTAND`-Listen in `tests/test_hausregeln.py`.
3. **Pflichtprüfungen nach Änderungen:**
   - `python -m pytest -q tests/test_hausregeln.py tests/test_funktionskarte.py`: `16 passed`.
   - `python -m agenten doku`: `83 Dateien, 0 Fehler`.

## Was geändert

- `docs/31_agent_guardrails.md:133-182` (Abschnitt *7. Rule audit*):
  - **Drei neue Prüfvorschläge** (nach Nutzen geordnet):
    1. **`E3` (`page.get_text()` nicht direkt außerhalb `textebene` / `E1`):** AST-Suche in `services/extractor/*.py` (mit schrumpfendem `BESTAND` für `prototyp_v2.py`, `kennwerte.py:92,101,109`, `homogenbereiche_text.py:57,97`).
    2. **`X9`, `X10` (`web-ifc` auf `0.0.77` festpinnen, keine externen WASM/Worker-CDNs):** Prüfung von `apps/web/package.json` und `apps/web/src/`.
    3. **`X27` (keine generischen Umgebungsvariablen wie `HOST` in `server/` und `ui/`):** AST-Prüfung der `os.environ`/`os.getenv`-Schlüssel auf `GEO_AGENT_*` / `PORT` (und explizite Ausnahmen).
  - Vollständige Zuordnungstabelle für `CLAUDE.md` und `docs/16_lessons_learned.md` (*Check*, *Checkable, prose only*, *Judgement only*).

## Was offen ist (für nächste Läufe vorgemerkt)

- **`P10`/`P11` (`benchmark/ablation_v4.md`):** Vier Schalter in `prototyp_v4.RULES` (`dashed_exclusion`, `table_filter`, `top_convention`, `single_sheet_anchor`) zeigen in `ablation_v4.md` noch `0` verschlechterte Fälle und keinen gezielten Ablationstest in `tests/test_blindrunde*.py`.
- **`CLAUDE.md` Doku-Format:** `agenten/doku.py` prüft relative Links/Anker und `D`/`P`-Obergrenzen, noch nicht YAML-Frontmatter, `Up:`-Verweis und englische Dateinamen ohne Umlaute.
- **`M3` (`ifcopenshell`-Kapselung):** Import-Prüfung, dass `ifcopenshell` nur in `ifc4x3.py` (und `tiles3d.py`) verwendet wird.
- **`X35` / `X40`:** Statische Prüfungen in `scripts/*.mjs` und `apps/web/scripts/*.mjs` auf `getByLabel` ohne `{ exact: true }` sowie `import.meta.url` + `.pathname` statt `fileURLToPath`.

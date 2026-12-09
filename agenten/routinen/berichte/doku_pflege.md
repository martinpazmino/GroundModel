# Bericht: Routine `doku_pflege`

**Datum:** 2026-12-09  
**Zweig:** `agy/routine-doku_pflege` (Basis: `origin/main` @ `4090996`)

## Was geprüft

1. **`python -m agenten doku`:** 84 Markdown-Dateien geprüft → `0 Fehler`.
2. **`CHANGELOG.md` gegen Commits auf `origin/main` (seit `22992c5`):** `a0b0905`, `e8f999b`, `c814aa6`, `f7daa14`, `872d53d`, `2c3f1a5`, `86833e3` und `4090996` waren unter `[Unreleased]` erfasst (`96c0dca` betrifft nur Doku/Audit-Bericht); es fehlten die Verhaltensänderungen aus `050484b` (CPT-Innenrahmen/Mehrfachachsen, Exportsatz/`.frag`, Einchecken ohne Modell) und `2e0bcfe` (Ground Family / *Weiter in GroundTunnel*, `D114`).
3. **Doku ↔ Code:**
   - Alle 114 zitierten Entscheidungen (`D1`–`D114`) aus `CLAUDE.md` und `docs/*.md` stehen in `docs/11_decisions.md`.
   - Alle 22 Einträge in `docs/feature_map.json` zeigen mit `doku` auf die jeweilige beschreibende Datei (inkl. `modell-groundtunnel` → `docs/21_app_schritte_normen.md`).
   - Pfade, Module und CLI-Aufrufe in `docs/*.md` gegen `git ls-files` und `python -m agenten --help` geprüft.
4. **Pflichtprüfungen nach Änderung:** `python -m pytest -q tests/test_hausregeln.py tests/test_funktionskarte.py` → `23 passed`; `python -m agenten doku` → `84 Dateien, 0 Fehler`.

## Was geändert

- `CHANGELOG.md:13-26, 158-160`: unter `[Unreleased]` unter `### Added` die Einträge für `2e0bcfe` (Ground-Family-Übergabe an GroundTunnel, `D114`, `docs/21 §5.4`, `docs/22`) sowie `050484b` (mehrfeldrige CPT-Diagramme `docs/05 §5.4–5.5`, Exportsatz & `.frag` `docs/18 §8`) ergänzt; unter `### Fixed` die Korrektur für *Einchecken vor Modellberechnung* (`server/arbeitsplatz.py`, `tests/test_server.py`) ergänzt.
- `docs/21_app_schritte_normen.md:1016`: Viewer-Prüfbefehl von `node scripts/check.mjs` auf den Pfad ab Repo-Wurzel `node apps/web/scripts/check.mjs` korrigiert.

## Was offen ist (Widersprüche / nicht entschieden)

- **`docs/29_groundtwin_analysis.md`:** Frontmatter (`status: accepted`, Zeile 6) und §§8.1–8.3 (`A1`–`A3 built`) widersprechen Zeile 15 (`Decision D108 (proposed)` vs. `accepted` in `docs/11_decisions.md`), Zeilen 17–18 (`Status: proposed, nothing built`) sowie der Statusspalte in §6 (Zeilen 123–126, u. a. DAUB `not built`, Grundwasserfläche `kinds mixed, #26`).
- **`docs/05_sondierungen.md`:** Zeile 17 (`CPT: design`) und Zeilen 84–85 (`Not wired into the model, IFC, BoreholeML or the app yet (parts 2–4 of #27)`) widersprechen §5.4 (CPT umgesetzt) und §§6–8 desselben Dokuments (Teile 2–4 umgesetzt).
- **`docs/25_laender_dgm_lod2_research.md`:** Tabelle/Fußnote (Zeilen 30–46, 52, 67–68) führen `NI-DGM1`, `NI-LOD2-GML`, `MV-DGM1` als `aktiv: false` und `RP`/`BY`/`MV`/`SN` LoD2 als `geprueft_nicht_aufgenommen`, während der Nachtrag (Zeilen 62–64), `docs/README.md:43` und `services/geodaten/geodaten/dienste.json` die Dienste als aktiv führen.
- **`docs/27_ground_analysis_gempy.md`:** Entwurfstabelle/Phasenliste (Zeilen 218, 231) nennen `vergleich.py` und `orientierung.py` unter `services/analyse/baugrundanalyse/`, die laut `git ls-files` nicht existieren; Zeile 242 nennt den historischen G1-Stand `15` Tests (aktuell 38 `def test_`-Funktionen in `services/analyse/tests/`).
- **`docs/31_agent_guardrails.md`:** Frontmatter nennt `status: proposed` (Zeile 6), obwohl §§3, 6 und 7 umgesetzt sind; Zeile 102 nennt unter `§5 Next steps` das geplante Kommando `python -m agenten app <funktion>` (noch nicht in `agenten/__main__.py`).
- **Abweichende Test-/Prüfzahlen in Schnappschüssen:** `docs/18_layer_modeler.md:24` (`31` Modeler-Tests vs. 63 `def test_`-Funktionen in `services/modeler/tests/`), `docs/21_app_schritte_normen.md:1013-1017` (`63` Modeler / `173` App / `55/55` E2E-Prüfungen Stand 2026-11-05) vs. `docs/31_agent_guardrails.md:32` (`58` E2E-Prüfungen) vs. `docs/15_results_real_pdfs.md:629` (`60/60` E2E-Prüfungen).

---
title: "31 Agent guardrails: rules as checks, feature map, verification"
date: 2026-11-20
tags: [agents, verification, static-analysis, architecture, feature-map, ci, guardrails]
aliases: [Hausregeln, Funktionskarte, Agent guardrails]
status: proposed
---

# 31 Agent guardrails: rules as checks, feature map, verification

GroundTwin is written mostly by agents (Claude, Gemini agents, Antigravity; [24](24_agent_team.md)). Agents copy what
the repository shows them, and they skip prose when a shortcut looks cheaper. This note takes the practice described by
Lauren Tan (talk *All Code Is Slop (Except Mine)*, AI Engineer Code Summit, 2026-11-14, and a summary of her interview,
ConquerAI, 2026-11-16; both summaries were machine-made and are not verified) and applies to GroundTwin what fits.

## 1. The idea in five lines

1. **Code is the agent's memory.** A workaround in the repository is copied; so the repository must show only the
   right way.
2. **Order of investment** (her "pyramid"): architecture of the code > static checks > runtime and formal
   verification > prose (rules, skills, AGENTS.md/CLAUDE.md) > human review.
3. **Every correction of an agent becomes a deterministic check**, not one more line of prose.
4. **Verification first:** the agent must be able to prove its own change (tests, a feature map, a driver for the
   app), so that a person does not have to.
5. **Inner loop before outer loop:** automating a loop that produces slop only produces more slop.

## 2. What GroundTwin already had

| Practice | Already in GroundTwin |
|---|---|
| Verification of the extraction | Regression on real, stress and synthetic PDFs with a baseline; ablation; perturbations ([09](09_validation_benchmark.md)) |
| Runtime verification of the app | `scripts/check_app.mjs` (Playwright, 58 checks), `apps/web/scripts/check.mjs`, `scripts/testplan.py` |
| One verdict instead of logs | `python -m agenten pruefen` ([24 §3](24_agent_team.md)) |
| Tests that must kill mutants | `python -m agenten tests` |
| Prose rules | CLAUDE.md, AGENTS.md, [16 lessons learned](16_lessons_learned.md) (P, E, G, L, W … rules) |

What was missing: most rules of CLAUDE.md were prose only. Nothing failed when an agent broke them.

## 3. Built (2026-11-20)

### 3.1 House rules as tests (`tests/test_hausregeln.py`)

Each rule had been prose; now `pytest` fails with a message that says how to do it right. `BESTAND` lists old places
that may break a rule; the list may only get shorter.

| Rule | Check | Was prose in |
|---|---|---|
| Layers of the code | Imports between areas only as allowed: extractor and modeler import no app code; analysis and geodata only the modeler; `ui` no `server`; v1 (`geo_agent`) only from two old files | Architecture, CLAUDE.md |
| Network | `urllib.request`, `http.client`, `requests`, `httpx`, `socket` only in `geodaten/netz.py` (and the agent team's `anbieter.py`; hand tools in `werkzeuge/`) | X33 |
| Nothing hidden | No broad `except` that swallows silently | "a doubtful value is marked, never hidden" |
| `# noqa` names its rule | No bare `# noqa` | — (from the talk: workarounds multiply) |
| No third-party Gutachten | No PDF in the repository except own synthetic ones; images only in `docs/img` and the web app | "Third-party PDFs are not pushed" |
| Ground truth is checkable | Every `benchmark/groundtruth/*.json` has `source` and `sha256` | Blind-test rules |
| No model identifiers | No Claude model id in tracked files | Session rule |
| No secrets | No `.env`, no key patterns | SECURITY.md |
| Characteristic values stay with the engineer | No `_char` key in the modeler | D108, docs/28 §9 |
| **Extraction changes pass the regression** | `benchmark/baseline_v4.modul.json` holds the sha256 of `prototyp_v4.py` the baseline was computed with; `regression.py --write` writes it; a changed module without a new baseline fails | CLAUDE.md working rules |
| Sondierungen are measured again | `benchmark/baseline_sondierungen.json` carries the hash of `sondierungen.py` (`sondierungen_eval.py --write`) | docs/05 §5 |
| No paths that differ only in case | Two such files overwrite each other on Windows and macOS (seen: `agenten/routinen/README.md` and `readme.md`) | — |

Each check was mutation-tested: an import of `server` in the modeler, a `urllib.request` in `ui`, a silent `except`,
a renamed route and a changed `prototyp_v4.py` each made the suite fail.

### 3.2 `apps/web/dist` matches the source (CI)

The web job builds and then fails if `git status -- apps/web/dist` is not empty ("after changing anything
`npm run build` and commit `apps/web/dist`"). The build is reproducible: a rebuild with Node 22 and `npm ci` gives
byte-identical files.

### 3.3 Feature map (`docs/feature_map.json`, `tests/test_funktionskarte.py`)

The feature map is the shared vocabulary between agents and people: per function its Schritt, whether it sits under
*Erweitert*, its API routes and project operations (`ui/projekt.aendern`), the doc, and the **proof** (unit tests,
checks of `check_app.mjs`). The test fails when:

- a route of `server/api.py` or an operation of `aendern` is not in the map (a new function must say where it lives
  and what proves it);
- the map names a route or operation that is gone (D99: never delete a function, fold it; removing one is now a
  visible decision);
- a named test or end-to-end check does not exist.

Building the map found three operations without any test (`erzeugen`, `auto`, `ueberhoehung`) and one without bounds:
`ueberhoehung` accepted 0 or negative factors. It now takes integers 1–50 and a test covers all four.

### 3.4 Two commands for agents (`.claude/commands`)

- `/regel`: when you correct an agent, turn the correction into a check (test or lint), clean up the existing
  places, and record it in §3.1.
- `/verifizieren`: before saying "done", find the touched functions in the feature map and run their proofs.

## 4. Not adopted, with reasons

| From the talk | Decision for GroundTwin |
|---|---|
| Ban (almost) all comments | **No.** Here comments and docstrings carry the evidence of a domain rule (norm, paragraph, measured case) and are part of "a doubtful value is marked". The failure mode the ban targets (a comment that justifies a workaround) is addressed by the silent-`except` and `# noqa` checks; more can follow per case through `/regel`. |
| Ban nuanced framework APIs (React `useEffect`) | Not applicable in this form; the web app uses lit. Candidate later: a lint for the viewer (e.g. no direct `three` scene changes outside the viewer module). |
| Formal verification (TLA+, Lean) | Not now. Candidates where it would pay: the project state machine (`aendern`, lock of the plan, Standort → Gutachten) and the closed-solid invariant of the modeler (property-based tests first). |
| Auto-merge of agent PRs, fuzzing release builds | Not before the inner loop is trusted; main requires a squash merge by a person. |

## 5. Next steps (proposed)

1. **App driver for agents** (runtime verification): a small CLI over the API (`python -m agenten app <funktion>`)
   that runs one feature-map entry against a running server and writes proof (JSON, screenshot), so an agent can show
   a change works without the full 15-minute end-to-end run.
2. **Property tests** for the modeler invariants (exact contacts, closed solids, unit METRE) on random layer-cake
   data.
3. **Evals of the skills/commands**: run the same task with and without a command in parallel worktrees and score
   the result against the checks (the agent team already scores tests by mutants, [24](24_agent_team.md)).
4. **Ratchet the prose**: go through CLAUDE.md and docs/16 and mark each rule as *check* (with its test) or *prose
   only*; move every rule that can be checked into §3.1.
5. **Outer loop** (later): a scheduled run of the regression and of `check_app.mjs` that opens an issue on a
   regression. Only after 1–4.

## 6. Scheduled routines for Antigravity

The user schedules them in Antigravity on their own machine (it has the real PDFs and the network to the Länder).
The instruction there is one line, *read `agenten/routinen/README.md` and run `agenten/routinen/<name>.md`*; the task
itself is versioned in the repository. Each routine works in its own worktree from `origin/main`, may touch only its
listed files, must pass the house rules and the feature map before a push, and pushes only to its own branch
`agy/routine-<name>` (never `main`, never `--force`); Claude reviews and squash-merges. Routines with *report only*
never change data (`dienste.json`, baselines, constraints).

| Routine | Rhythm | Push |
|---|---|---|
| README and doc index | weekly | docs |
| Doc upkeep (CHANGELOG, links, doc ↔ code) | weekly | docs |
| Dienste der Länder from the user's machine | weekly | report |
| Regression on the real PDFs (+ raster150) | weekly | report |
| Rule audit (prose → check), table below | every two weeks | docs |
| Dependencies (outdated, audit, licences) | monthly | report |
| One test gap of the feature map closed | weekly | tests |

## 7. Rule audit

Filled by the routine `regeln_audit` (rule, source, check or proposal). Last run: **2026-12-02** (`origin/main` @ `872d53d`; max 3 new proposals per run, queued items marked for later runs).

### Top 3 new proposals (this run) — built as checks on 2026-12-03

| Rule | Source | Status | Check or proposal |
|---|---|---|---|
| `E3`: normalised text/geometry primitives only, never `page.get_text()` directly | `docs/16 §E` | **Check** (`test_seitentext_nur_aus_der_textschicht`, `test_bestand_get_text_ist_noch_noetig`, `test_get_text_pruefung_greift`; the dead helpers in `kennwerte.py` and `homogenbereiche_text.py` were removed, the prefilter goes through `textebene.rohtext`, `BESTAND_GET_TEXT` holds only `prototyp_v2.py`) | Search `services/extractor/*.py` (excluding `textebene.py`, `prototyp_v4.py`, `sondierungen.py`, and a shrinking `BESTAND_GET_TEXT` for `prototyp_v2.py`, `kennwerte.py`, `homogenbereiche_text.py`) for `.get_text(` calls via AST. Fail with a message naming `<file>:<line>` and instructing to read primitives from `textebene` / the normalised `E1` layer so page rotation and OCR are not bypassed. |
| `X9`, `X10`: keep `web-ifc` pinned to `0.0.77` and load WASM/workers locally from `public/vendor` | `CLAUDE.md` (App), `docs/16 §X` | **Check** (`test_viewer_web_ifc_gepinnt_und_wasm_lokal`, `test_viewer_pruefung_greift`; also the version in `package-lock.json` and `autoSetWasm: false` wherever `IfcLoader` is set up) | Check `apps/web/package.json` (`dependencies["web-ifc"] == "0.0.77"`) and scan `apps/web/src/` for external WASM/worker CDN URLs (`unpkg.com`, `jsdelivr.net`). Fail with a message explaining that `web-ifc 0.0.78` breaks browser meshing (`X9`) and offline assets belong in `public/vendor` via `npm run vendor` (`X10`). |
| `X27`: app-specific environment variables (`GEO_AGENT_*`), only `PORT` stays generic | `docs/16 §X`, `CLAUDE.md` (App) | **Check** (`test_umgebungsvariablen_tragen_den_app_namen`, `test_umgebung_pruefung_greift`; allowed: `GEO_AGENT_*`, `GEO_OCR_*`, `PORT`) | Walk `server/*.py` and `ui/*.py` via AST for `os.environ` / `os.getenv` string keys outside an allowlist (`GEO_AGENT_*`, `PORT`, `GEO_OCR_CACHE`, `CLOUDFLARED`, `LOCALAPPDATA`, `HOME`). Fail with a message naming `<file>:<line>` and `<KEY>` so generic names like `HOST` cannot collide with shell variables. |

### Full audit (`CLAUDE.md` and `docs/16_lessons_learned.md`)

| Rule | Source | Status | Check or proposal |
|---|---|---|---|
| Code layers (allowed imports between areas only; v1 `geo_agent` frozen) | `CLAUDE.md` (Working rules) | Check | `tests/test_hausregeln.py::test_bereiche_importieren_nur_erlaubte_bereiche`, `test_bestand_der_importe_ist_noch_noetig` |
| Network calls only through `geodaten/netz.py` (`agenten/anbieter.py`, `werkzeuge/` exempt) | `CLAUDE.md` (Working rules), `docs/16` (`X33`) | Check | `tests/test_hausregeln.py::test_netzzugriff_nur_ueber_netz_py`, `tests/test_netz.py` |
| No silent exception swallowing; doubtful values marked | `CLAUDE.md` (Working rules) | Check | `tests/test_hausregeln.py::test_kein_fehler_wird_still_verschluckt`, `services/modeler/tests/test_modell.py::test_stoerungen_markiert_statt_versteckt`, `test_normen.py::test_unsicheres_wird_markiert` |
| No bare `# noqa` without rule code | `docs/31 §3.1` | Check | `tests/test_hausregeln.py::test_noqa_nennt_die_regel` |
| No case-colliding paths in git | `docs/31 §3.1` | Check | `tests/test_hausregeln.py::test_keine_pfade_die_sich_nur_in_gross_klein_schreibung_unterscheiden` |
| No third-party PDFs or Gutachten images in repo | `CLAUDE.md` (Working rules), `docs/16` (`P8`) | Check | `tests/test_hausregeln.py::test_keine_gutachten_dritter_im_repository` |
| Ground truth carries `source` URL and `sha256` | `CLAUDE.md` (Working rules), `docs/16` (`P8`) | Check | `tests/test_hausregeln.py::test_wahrheit_nennt_quelle_und_sha256` |
| No Claude model IDs or `.env`/API secrets in repo | `CLAUDE.md` (Working rules, Agententeam) | Check | `tests/test_hausregeln.py::test_keine_claude_modellkennung_im_repository`, `test_keine_geheimnisse_im_repository` |
| Characteristic values stay with the engineer (`_char` never emitted) | `CLAUDE.md` (Working rules, `docs/28`), `docs/29` | Check | `tests/test_hausregeln.py::test_bodenkennwerte_setzen_nie_char`, `tests/test_agsi.py::test_manifest_jeder_wert_mit_wertart_und_quelle` |
| Extraction and Sondierungen changes pass regression + hash-bound baseline | `CLAUDE.md` (Working rules), `docs/16` (`P5`) | Check | `tests/test_hausregeln.py::test_baseline_passt_zur_extraktion`, `test_baseline_der_sondierungen_passt_zur_stufe` |
| Every API route and project op in `docs/feature_map.json` with existing proof | `CLAUDE.md` (Working rules) | Check | `tests/test_funktionskarte.py::test_jede_route_steht_in_der_karte`, `test_jede_operation_steht_in_der_karte`, `test_jede_funktion_hat_einen_beweis_der_existiert` |
| `apps/web/dist` rebuilt and committed with source | `CLAUDE.md` (App) | Check | `.github/workflows/pruefungen.yml` (job `web` fails if `git status --porcelain -- dist` is non-empty) |
| Blind test workflow (`P1`–`P3`): freeze and push predictions before opening PDF; keep blind vs training separate | `CLAUDE.md` (Working rules), `docs/16 §P` | Judgement only | Needs human/git-history discipline before inspecting a new PDF and when writing result reports |
| `P4`, `P6`: false Bohrung worse than missing one; general drawing rules, never exceptions per PDF or office | `CLAUDE.md` (Working rules), `docs/16 §P` | Judgement only | Zero-false assertions exist in `tests/test_blindrunde5_regeln.py` and `test_blindrunde8_regeln.py`, but generality of a rule requires human review |
| `P7`, `P9`, `P12`: image-transcribed ground truth, perturbations, cm-exact boundaries | `docs/16 §P` | Check | `benchmark/perturb.py`, `tests/test_blindrunde8_regeln.py::test_fall_ganz_ohne_falsche` (`Grenzen exakt`); SV cross-check (`P7`) is Judgement only |
| `P10`, `P11`: every extraction rule protected by ablation and a stress case | `docs/16 §P`, `benchmark/ablation_v4.md` | Checkable, prose only (queued) | `tests/test_blindrunde5_regeln.py`, `tests/test_blindrunde8_regeln.py`, `tests/test_sondierungen_extraktion.py`; 4 legacy switches in `ablation_v4.md` (`dashed_exclusion`, `table_filter`, `top_convention`, `single_sheet_anchor`) still show 0 worsened cases |
| `P13`–`P16`, `P20`, `P21`: Playwright strict mode, `page.request` for 4xx, official code mapping, screenshot hull check, unusable reasons, fold under *Erweitert* (D99) | `CLAUDE.md` (App), `docs/16 §P` | Check | `scripts/check_app.mjs` (`huelleImBild`, folded checks), `tests/test_boreholeml.py::test_codetabelle_deckt_alle_bodenarten_der_app`; whether a new feature belongs under *Erweitert* (`P21`) is Judgement only |
| `P17`–`P19`: edge-case + second e2e run, SGD Bohrungen never exported as own, GeolDG § links & deadlines | `CLAUDE.md` (App), `docs/16 §P` | Check | `tests/test_standort_app.py`, `tests/test_server.py`, `tests/test_bohrdaten_app.py`, `tests/test_geoldg.py`, CI `ende-zu-ende` |
| Doc language (English + German terms), linked notes (frontmatter, `Up:`/`Related:`), English filenames; code/UI in German | `CLAUDE.md` (Working rules) | Checkable, prose only (queued) | `python -m agenten doku` (`agenten/doku.py`) checks relative links/anchors and `D`/`P` upper bounds; frontmatter, `Up:`, English filenames, and German UI language are queued |
| `L1`, `L2`, `L11`, `L17`, `L18`, `L18b`, `E1`, `E2`, `E4`–`E10`: page classification, rotation, OCR/SHX, encoded text, reading order, ruler scale | `docs/16 §E` | Check | `tests/test_textebene_ocr.py`, `tests/test_zeilen_leserichtung.py`, `tests/test_raster_massstab_sv_wasser.py`, `tests/test_blindrunde8_regeln.py::test_kodierte_textlage_geht_in_die_ocr`, `benchmark/ablation_v4.md` |
| `G1`–`G10`, `L6`: column geometry, continuous boundaries, thin-layer gap, grid lines, Sondierung frames & stroke widening | `docs/16 §G` | Check | `tests/test_sondierungen_extraktion.py`, `tests/test_blindrunde8_regeln.py` (`saeule_luecke`, `rasterlinie_quer`), `benchmark/ablation_v4.md` (`G2`/`G4` queued under `P10`) |
| `L3`, `L4`, `L8`, `L9`, `L12`–`L15b`, `T1`–`T22`: headers, scales, suffixes, title-block filter, station/legend codes, double labels, text blocks, table vs bar Sondierung, prose filter | `docs/16 §T` | Check | `tests/test_blindrunde5_regeln.py`, `tests/test_blindrunde8_regeln.py`, `tests/test_sondierungen_extraktion.py`, `benchmark/ablation_v4.md` (`L3`/`T3` queued under `P10`) |
| `L7`, `L16`, `L16b`, `B1`–`B4`: Bodenart noun/abbreviation/Steine, leader lines, raw text preserved, norms as non-silent proposals | `CLAUDE.md` (App), `docs/16 §B` | Check | `services/modeler/tests/test_normen.py`, `test_modell.py::test_bodenansprache_beschreibungen_und_durchmesser`, `tests/test_blindrunde8_regeln.py`, `benchmark/ablation_v4.md` |
| `W1`–`W9`, `L10`, `L10b`: water symbols, legend rules, raster GW, SV column water, Längsschnitt water lines, text/blue labels, down-pointing triangle | `CLAUDE.md` (App), `docs/16 §W` | Check | `tests/test_wasser_extraktion.py`, `tests/test_wassertabelle.py`, `tests/test_raster_gw.py`, `tests/test_raster_massstab_sv_wasser.py`, `tests/test_wasserlinien_laengsschnitt.py`, `tests/test_blindrunde5_regeln.py`, `services/modeler/tests/test_wasser.py` |
| `S1`–`S23`: Schichtenverzeichnis, cell-wise tables, coordinate table, Länder services, DGM/LoD2 quirks, UTM zone prefixes, Germany check, WMS cap | `CLAUDE.md` (App), `docs/16 §S` | Check | `tests/test_koordinatentabelle.py`, `tests/test_bohrdaten.py`, `tests/test_bohrdaten_wms.py`, `tests/test_bohrdaten_datei.py`, `tests/test_dgm_dienst.py`, `tests/test_gebaeude.py`, `tests/test_laender.py`, `tests/test_standort_app.py`; `S12`/`S19` live checks are Judgement only |
| `R1`–`R3`: swissgeol label tolerance, no unvalidated Bohrung assignment, AGPL clean-room primitives | `docs/16 §R` | Judgement only | `R1` (`ocr_decimal_fix`) checked in `benchmark/ablation_v4.md`; clean-room boundary (`R3`) is Judgement only |
| `M1`, `M2`, `M4`–`M17`, `M36`, `M43`, `M44`: IFC 4.3 classes, empty Psets forbidden, PostGIS schema, censored Endteufe, exact contacts, closed solids, unit METRE, terrain ring, Sondierungen support off by default, Trasse sections | `CLAUDE.md` (App), `docs/16 §M` | Check | `services/modeler/tests/test_modell.py` (`test_invarianten`, `test_ifc_valide`, `test_ifc_mit_gelaende_um_das_modell`, `test_trasse_einheiten_je_abschnitt`), `services/analyse/tests/test_sondierung.py`, `tests/test_trasse_abschnitte_app.py` |
| `M3`: encapsulate `ifcopenshell` behind the IFC writer | `docs/16 §M` | Checkable, prose only (queued) | Currently `ifcopenshell` is only imported in `ifc4x3.py` and `tiles3d.py`; AST import check queued |
| `M18`–`M35`, `M37`, `M38`, `M42`: viewer camera near/far, local origin, calibration, BUI/lit rendering, no flicker in Lage, orbit limits, stale view reset | `CLAUDE.md` (App), `docs/16 §M` | Check | `apps/web/scripts/check.mjs`, `scripts/check_app.mjs` (`C2`, `B5`, `F`); GPU-only render timing (`X22`) is Judgement only |
| `M39`–`M41`: 3D Tiles UTM→ECEF, GCG2016 GeoTIFF predictor 3, negative GLB validator test | `CLAUDE.md` (App), `docs/16 §M` | Check | `tests/test_tiles3d.py`, `scripts/check_tiles3d.mjs` |
| App project state (`aendern`), DGM, Homogenbereiche, Ground Analysis, Ground Water, BoreholeML, GeolDG, Dienste, Online, Agententeam | `CLAUDE.md` (App) | Check | `tests/test_app_pipeline.py`, `tests/test_homogenbereiche_app.py`, `services/modeler/tests/test_homogenbereiche.py`, `tests/test_analyse_app.py`, `services/analyse/tests/test_analyse.py`, `test_grundwasser.py`, `tests/test_boreholeml.py`, `tests/test_geoldg.py`, `tests/test_dienste_werkzeug.py`, `tests/test_server.py`, `tests/test_online.py`, `tests/test_agenten.py` |
| `X1`–`X8`, `X11`–`X26`, `X29`–`X32`, `X37`, `X39`: cloud session / Docker / Playwright environment notes (`pkill -f`, OCR RAM, SwiftShader, proxy, bot-check refusal) | `docs/16 §X` | Judgement only | Operational constraints for agents and CI (`container` job covers `X25`); `X3`/`X19` (`pkill -f`) in scripts is Checkable, prose only (queued) |
| `X28`, `X33`, `X34`, `X38`: `urllib` proxy bypass, TLS system+certifi, RFC 6266 latin-1 headers, anchored example names | `docs/16 §X` | Check | `tests/test_netz.py`, `tests/test_server.py::test_export_mit_sonderzeichen_im_namen`, `scripts/check_app.mjs` (`B`), `scripts/online.py` |
| `X35`, `X36`, `X40`, `X41`: `getByLabel` `{ exact: true }`, `Promise.race` waiter cleanup, `fileURLToPath` instead of `URL.pathname`, lit `<select>` `.value` + `?selected`, CSS class prefix | `docs/16 §X` | Checkable, prose only (queued) | `X40` (`URL(...).pathname`) and `X35` (`getByLabel` without `exact: true`) are static-check candidates; CSS collision (`X40` #2) is Judgement only |

---

Up: [Index](README.md)

Related: [24 Agent team](24_agent_team.md) · [16 Lessons learned](16_lessons_learned.md) ·
[09 Validation](09_validation_benchmark.md) · [11 Decisions](11_decisions.md) · [21 Step app](21_app_schritte_normen.md)

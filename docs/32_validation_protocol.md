---
title: "32 Validation with a geotechnical engineer: protocol and demo"
date: 2026-12-01
tags: [validation, demo, use-case, geotechnik, protocol]
aliases: [Validierung, Demo, Validation protocol]
status: proposed
---

# 32 Validation with a geotechnical engineer: protocol and demo

Up: [Index](README.md) · Related: [21 Step app](21_app_schritte_normen.md) · [15 Results](15_results_real_pdfs.md) ·
[29 GroundTwin Analysis](29_groundtwin_analysis.md) · [22 Deployment](22_deployment.md)

The use case (D99, [21 §1.1](21_app_schritte_normen.md)) is a Gutachten **shown interactively and checked for
plausibility**, also against the Bohrungen der Länder. No practising engineer has tested it yet. This note fixes how
the first session runs, what is measured and how the findings come back into the repository, so that the session
gives evidence, not impressions.

## 1. Goal and questions

One session of about 90 minutes with one Geotechniker (ideally the author or reviewer of Gutachten).

| # | Question | Answer recorded as |
|---|---|---|
| F1 | Does the app read **their** Gutachten well enough to start checking (Bohrungen, Schichten, GOK, GW)? | counts from the step *Bohrungen* + the record sheet (§5) |
| F2 | Are the **marks** (issues, *unklassifiziert*, low confidence) the places an engineer would look at anyway? | per mark: useful / noise / missing |
| F3 | Is the **model** (Einheiten, Kreuzprobe, σ, Grundwasserfläche) a fair picture of the ground they know? | per Einheit: plausible / not, why |
| F4 | Do the **Homogenbereiche** proposal and the Kennwerte from the descriptions match their own? | differences per ATV |
| F5 | Is the comparison with the **Bohrungen der Länder** useful for a plausibility check? | yes / no / with conditions |
| F6 | Would they use it, and for what (own check, review of others, tender, BIM handover)? | one sentence in their words |

## 2. Before the session

1. **Their PDFs are a blind round.** Ask for 1–2 Gutachten in advance and **freeze the predictions before anyone opens
   them** (`python benchmark/blind_test.py freeze <ordner> benchmark/frozen/runde9`, push the frozen files; CLAUDE.md,
   blind protocol). Third-party PDFs never go into the repository: only URL or a note "provided by …", sha256 and facts.
   Ask whether the figures may be published.
2. **Prepare a fallback** in case their PDF does not read: a public report that reads well (§4) and the built-in
   examples (`berlin`, `demo`, `trasse`, `standort_dortmund`).
3. **Environment:** latest `main`, `start.bat` (Windows) or `python -m server`, port 8500; online only with a password
   (`start_online.bat`, [22](22_deployment.md)). Check the network for the services of the Länder (B3–B5 of
   `check_app.mjs`) the day before; without network the session runs, only the Länder step shows the portal links.
4. Print the record sheet (§5) or keep it open next to the app.
5. Say the limits at the start (§6) so that the session does not spend time on known gaps.

## 3. Session plan (≈ 90 min)

| Time | Step in the app | What the engineer does | What we watch |
|---|---|---|---|
| 0–10 | Start | Explain the use case and the limits (§6) | — |
| 10–30 | **Gutachten PDF → Bohrungen** | Open their PDF; go through the list; open the PDF page next to each Bohrung; review, correct, mark *geprüft* | time to the first reviewed Bohrung; every correction is a finding (F1, F2) |
| 30–45 | **Lage** | Calibrate the Lageplan (scale, point, rotation) or take the coordinate list; DGM and Gebäude under *Erweitert*; Bohrungen der Länder on a click | is the Lage step understood without help; does the Gegenprobe say something they did not know (F5) |
| 45–65 | **Einheiten → Modell** | Look at the Einheiten and the 3D model; Kreuzprobe flags; σ of the bases; a virtual Bohrung where they know the ground | plausible / not per Einheit (F3) |
| 65–80 | **Homogenbereiche** (Einheiten → Erweitert) | Proposal per ATV (DIN 18300 first); compare with their own Bereiche; Kennwerte from the descriptions | differences (F4) |
| 80–90 | **Export** and wrap-up | IFC in their viewer if they have one; AGS4/BoreholeML if they use OpenGround/Leapfrog; ask F6 | one sentence (F6) |

The person running the session does not touch the keyboard after the first five minutes unless asked. A question
the engineer asks is itself a finding (what was not clear).

## 4. Demo material (public, reads well since 2026-12-01)

For a demo without their PDF, the public reports of round 8 that the extraction now reads completely (training figures,
[15 §8.14](15_results_real_pdfs.md)); the PDFs are fetched from their URL in `benchmark/manifest.tsv`:

| Report | Why it is a good demo |
|---|---|
| Hasenweidweg (Regierung von Schwaben) | 4 Bohrungen to 22 m with GOK, water and 4 DPH with all N10 values; a Planfeststellung |
| Lichtenau Neufeld Ost | 9 RKB, each with GOK and water level: a small, clean model |
| Wolfsburg (GGU sheets) | 11 Bohrungen with DPL next to each profile; a GWM; shows the height axis handled |
| Dresden VB 6065 | 16 Aufschlüsse (Schürfe, RKS, Kampfmittel-Bohrungen) and 16 DPL/DPM tables |
| Built-in `berlin` | georeferenced, Bohrungen der Länder (Berlin) and DGM work without a PDF |
| `standort_dortmund` | no Gutachten: a Vorerkundung from 24 Bohrungen of NRW with Schichtdaten |

## 5. Record sheet

One row per observation; the engineer's words, not ours.

| # | Step | Bohrung / Einheit / Seite | Observation | Kind | Expected (engineer) | Evidence (page, value) |
|---|---|---|---|---|---|---|
| 1 | | | | falsch · fehlt · unklar · passt | | |

Kinds: **falsch** (a wrong value or a false Bohrung), **fehlt** (something in the PDF the app did not show), **unklar**
(the app shows it, the engineer does not understand it), **passt** (worth keeping as it is).

After the session:
- every *falsch* and *fehlt* becomes an issue (label `validierung`), with the page and value, never the PDF;
- the frozen predictions are scored against a ground truth of their PDF (blind figures, docs/15) if they agree;
- every *unklar* goes to the UI texts or to [21](21_app_schritte_normen.md);
- F1–F6 go into a short result section of this note (§7), dated.

## 6. Limits to say at the start

- **GroundTwin derives, the engineer decides.** Kennwerte come from the descriptions (Ansprache) and the report's
  tables; characteristic values are never set by the app (`_char` does not exist, D108).
- **Extraction:** every value has its page; doubtful values are marked, not hidden. Known gaps (docs/15 §8.13–8.14):
  - the same Bohrung drawn twice under two codes (Gutachter's profile and driller's sheet) appears twice;
  - Bodenart from abbreviations (`U, s, t'`) is the main part only;
  - soundings on scans are listed without values;
  - a coordinate system is left open when the text and the digits do not agree.
- **Bohrungen der Länder:** 5 Länder with a service, the others as portal links (*ungeprüft*); a query only on a click.
- **Model:** layer-cake interpolation by default; the Ground Analysis says where the model is unsure, not what is there.

## 7. Results

To be filled after the first session (date, engineer's role, PDFs used, F1–F6, link to the issues).

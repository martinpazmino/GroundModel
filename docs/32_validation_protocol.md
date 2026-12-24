---
title: "32 Validation with a geotechnical engineer: protocol and demo"
date: 2026-12-01
updated: 2026-12-24
tags: [validation, demo, use-case, geotechnik, protocol]
aliases: [Validierung, Demo, Validation protocol]
status: proposed
---

# 32 Validation with a geotechnical engineer: protocol and demo

Up: [Index](README.md) · Related: [21 Step app](21_app_schritte_normen.md) · [15 Results](15_results_real_pdfs.md) ·
[29 GroundTwin Analysis](29_groundtwin_analysis.md) · [22 Deployment](22_deployment.md)

The use case (D99, [21 §1.1](21_app_schritte_normen.md)) is a Gutachten **shown interactively and checked for
plausibility**. No practising engineer has tested it yet. This note fixes how the first session runs, what is measured
and how the findings come back, so that the session gives evidence, not impressions.

Updated 2026-12-24 for the entry by hand (D120), the hatching below the Endteufe (D119) and the Prüfbericht (D118). The
tasks of part A were rehearsed once in the app with the real public report. Nobody outside the project has done them.

## 1. Goal and questions

One session of about 90 minutes with one Geotechniker (ideally the author or reviewer of Gutachten). **The question
that decides:** can they prepare a model without help, and would they stand behind it?

| # | Question | Answer recorded as |
|---|---|---|
| F1 | Do they notice that a **Bohrung is missing**, and can they add it by hand? How complete is **their** Gutachten after reading? | task A1; counts from the step *Bohrungen* (§5) |
| F2 | Do they find a **wrong value that the app does not mark**? Are the marks the places they would look at anyway? | task A2; per mark: useful / noise / missing |
| F3 | Do they see **how far the ground is known** and what is assumed? Is the model a fair picture of the ground they know? | tasks A3, A4; per Einheit: plausible / not, why |
| F4 | Do the **Homogenbereiche** proposal and the Kennwerte match their own? | only if time is left; differences per ATV |
| F5 | Is the comparison with the **Bohrungen der Länder** useful? | only if time is left; yes / no / with conditions |
| F6 | Would they use it, for what, and **what is missing before they would sign the Prüfbericht**? | part C; their words |

## 2. Before the session

1. **Their PDF is confidential until they say otherwise.** This repository is public, and a frozen reading holds the
   codes, heights, Schichten and water levels of the project. For a report that is not public:
   - agree in writing what may be kept, for how long, and whether figures may be published without a name;
   - name the file `gutachten_1.pdf`, so that no title goes into a file name;
   - freeze it **outside the repository**, before anyone opens it:
     `python benchmark/blind_test.py freeze <private folder> <private folder>/frozen`;
   - only the SHA-256 of the frozen JSON, the date and the code revision may go into the repository. The PDF, its
     hash (it is inside the frozen JSON), the frozen JSON and the ground truth stay private.

   Only a report that is already public is frozen in `benchmark/frozen/` and pushed, as in the rounds before.
2. **Own work folder:** `python -m server --arbeit C:\sitzung` (port 8500). The app keeps copies of the PDF there;
   deleting the folder after the session deletes them. Exports (IFC, Prüfbericht) go to the downloads of the browser and
   have to be deleted too. No online version (`start_online.bat`) with a confidential report.
3. **Prepare part A** in the same folder (§4), then start the app again and look at it once.
4. **Ask before a click on a service of the Länder** (DGM, Gebäude, Bohrungen): it sends the location of the project.
5. Print the tasks and the record sheet (§5). Say the limits at the start (§6), but not what is wrong in part A.

## 3. Session plan (≈ 90 min)

The times are a proposal, not measured. The person running the session does not touch the keyboard and does not explain
the screen. A question of the engineer is a finding (what was not clear); answer it only when they are stuck.

| Time | Part | What the engineer does | What we watch |
|---|---|---|---|
| 0–5 | Start | Aim, notes, confidentiality, limits (§6) | — |
| 5–30 | **A Exercise**, the same for everybody | Tasks A1–A4 (§4) | reached without help / with help / not; time; what they compared with what |
| 30–70 | **B Their Gutachten** | Compare the number of Bohrungen, add what is missing; review three Bohrungen of their choice completely; set the Lage if there is a plan or coordinates; look at the Einheiten and the model | every correction, and whether the app had marked it (F1, F2); plausible or not per Einheit (F3) |
| 70–80 | **C Prüfbericht** | Create it for their model. *What is missing before you would sign?* Nobody signs anything | what they read first; what they miss (F6) |
| 80–90 | End | F6 in one sentence; who else should see it | their words |

If their PDF does not read, take a report of §4 for part B and record why it did not read: that is a result too.

## 4. Part A: an exercise with a known truth

The public report **Lichtenau Neufeld Ost** (9 RKB on p. 32–40, one profile per page;
`benchmark/manifest.tsv`, ground truth in `benchmark/groundtruth/lichtenau_neufeld.json`). Two things in it are wrong
for certain, so finding them can be checked:

- **RKB 6 is missing.** Read the report in the work folder, close the app, then
  `python scripts/sitzung_uebung.py C:\sitzung "RKB 6"`. The script takes the Bohrung out, calls the project *(Übung)*
  and writes the values it had read to `entnommen.json`. It refuses the normal work folder and a project somebody has
  worked on.
- **RKB 3, 0.5–2.1 m: the app says *Schluff*, the report says *Feinkies*** (p. 34). A real reading error, and the app
  does not mark it. The end of the description above slipped into this Schicht. Do not correct it before the session.

| # | Task, as it is said | Reached when | Answers |
|---|---|---|---|
| A1 | *Prüfen Sie, ob alle Bohrungen des Gutachtens im Projekt sind. Wenn etwas fehlt, ergänzen Sie es.* | RKB 6 is named and entered with its page; compare with `entnommen.json` and p. 37 | F1 |
| A2 | *Prüfen Sie RKB 3 und RKB 8 so, wie Sie es in einem Projekt tun würden.* | RKB 3: the Kies is noticed. RKB 8: the Asphalt without a Bodenart is noticed | F2 |
| A3 | *Bis wohin ist der Baugrund bei RKB 2 erkundet? Was zeigt das Modell darunter?* | 3.0 m; below that nothing was drilled (hatched) | F3 |
| A4 | *Wie viel Kies liegt hier? Würden Sie mit der Zahl rechnen?* | They say that the Lage is assumed and that there is no volume for this reason | F3 |

After A2, confirming a Bohrung with one button (*Alle Schichten geprüft*) without looking at the PDF is the most
important thing to write down. The button also confirms a Schicht without a Bodenart; the Prüfbericht lists it.

**Other public reports**, for part B or a demo (training figures, [15 §8.14](15_results_real_pdfs.md); read again with
the app on 2026-12-24):

| Report | Read | Good for |
|---|---|---|
| Hasenweidweg (Regierung von Schwaben) | 4 of 4 Bohrungen, 4 DPH; one Schicht without a Bodenart | Bohrungen to 22 m with GOK and water |
| Wolfsburg (GGU sheets) | 11 of 12: KB 7a on p. 30 is missing (0.11 m Asphalt and Beton) | DPL next to each profile; is a short core a Bohrung for the model? |
| Dresden VB 6065 | 16 of 16 | Schürfe, RKS and 16 tables of DPL/DPM |
| Built-in `berlin` | — | coordinates, volumes, services of the Länder without a PDF |
| `standort_dortmund` | — | no Gutachten: a Vorerkundung from the Bohrungen of NRW |

## 5. Record sheet

One row per observation; the engineer's words, not ours. For A1–A4 also: without help / with help / not reached, minutes.

| # | Task or step | Bohrung / Einheit / Seite | Observation | Kind | Marked by the app? | Expected (engineer) |
|---|---|---|---|---|---|---|
| 1 | | | | falsch · fehlt · unklar · passt | yes / no | |

Kinds: **falsch** (a wrong value or a false Bohrung), **fehlt** (something in the PDF the app did not show), **unklar**
(the app shows it, the engineer does not understand it), **passt** (worth keeping as it is).

After the session:
- every *falsch* and *fehlt* becomes an issue. From a confidential report the issue describes only the pattern, with a
  synthetic case that shows it: no page, value, code, place or name;
- the frozen reading is scored against a ground truth of their PDF, privately, if they agree. The totals go into
  docs/15 only with their permission;
- every *unklar* goes to the UI texts or to [21](21_app_schritte_normen.md);
- F1–F6 go into §7, dated, without a name or a company; then the work folder and the exports are deleted.

**What follows from it**, fixed before the first session. One person shows problems, not percentages.

| If | Then |
|---|---|
| the Kies in RKB 3 is not noticed | the app has to mark such a contradiction before anyone gets a model from it |
| the missing Bohrung is not noticed | the number of Bohrungen in the Gutachten has to be asked for before the review starts |
| a value typed by hand differs from the report | look at the form first, not at the person |
| they would give a volume from an assumed Lage | the marking of D119 is not enough |
| they prepare the model without help and name what is missing before signing | a second person with another report, then a pilot |

## 6. Limits to say at the start

- **The app derives, the engineer decides.** Kennwerte come from the descriptions (Ansprache) and the report's tables;
  characteristic values are never set by the app (`_char` does not exist, D108). The app releases nothing.
- **Not every reading error is marked.** Doubtful values are marked where the app notices them; the page of the PDF is
  next to every Bohrung for this reason. Known gaps (docs/15 §8.13–8.14):
  - the same Bohrung drawn twice under two codes (Gutachter's profile and driller's sheet) appears twice;
  - Bodenart from abbreviations (`U, s, t'`) is the main part only;
  - soundings on scans are listed without values;
  - a coordinate system is left open when the text and the digits do not agree.
- **Bohrungen der Länder:** 5 Länder with a service (BW, BE, BB, HH, NW), the others as portal links; a query
  only on a click.
- **Model:** layer-cake interpolation by default; hatched below the Endteufe, and no volume while the Lage is assumed.

## 7. Results

To be filled after the first session (date, role of the engineer, F1–F6, link to the issues).

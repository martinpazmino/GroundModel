# Bericht: Routine `regression`

**Datum:** 2026-12-04  
**Zweig:** `agy/routine-regression` (Basis: `origin/main` @ `2c3f1a5`)

## Ergebnis

**Status:** `OK: keine Regression` — 0 `REGRESSION`-Zeilen gegen `benchmark/baseline_v4.json` (`services/extractor/prototyp_v4.py`, `pymupdf` `2.0` in `.venv`). Alle 13 vorhandenen echten PDFs (`real`), alle 48 Stressfälle (`s01`–`s48` aus `stress_v4`) und alle 6 Synthesefälle (`synth_A`–`synth_B`) erreichen ohne Abweichung die Baseline bei `0` falschen Bohrungen, `0` falschen Grenzen und `0` falschem GW.

## SUMME

- **Hauptlauf** (`..\gt-pdfs\real`, `..\gt-pdfs\stress_v4`, `..\gt-pdfs\synth` mit `GEO_OCR_CACHE=..\gt-pdfs\ocr_cache`):  
  `{'Bohrungen': '125/130', 'Grenzen': '723/736', 'Grenzen exakt': '715/736', 'Bodenart': '481/509', 'GOK': '110/117', 'GW': '51/56', 'falsche Bohrungen': 0, 'falsche Grenzen': 0, 'falsches GW': 0, 'XY': '25/25', 'GW-Status': '21/24'}`
- **Zusatzlauf `raster150`** (`..\gt-pdfs\raster\raster150` nach `benchmark/perturb.py ... raster150`, ohne Baseline):  
  `{'Bohrungen': '47/61', 'Grenzen': '203/369', 'Grenzen exakt': '197/369', 'Bodenart': '108/130', 'GOK': '35/53', 'GW': '13/18', 'falsche Bohrungen': 0, 'falsche Grenzen': 0, 'falsches GW': 0, 'XY': '4/7', 'GW-Status': '17/20'}`

*(Hinweis zu den Ordnern unter `..\gt-pdfs`: Der OCR-Cache liegt dort unter `ocr_cache` statt `ocr`; für die Stressfälle wurde `stress_v4` mit allen 48 Fällen `s01`–`s48` statt des älteren Ordners `stress` mit nur `s01`–`s19` verwendet.)*

## Vergleich mit dem letzten Bericht

Gegenüber dem letzten Bericht auf `origin/main` vom `2026-11-26` (`origin/main` @ `de49a8a`, `stress_v4` mit `s01`–`s30`, Hauptlauf `Bohrungen 102/107`, `Grenzen 606/619`, `Grenzen exakt 598/619`, `Bodenart 365/393`, `GOK 87/94`, `GW 44/49`, `falsche Bohrungen 0`, `falsche Grenzen 0`, `falsches GW 0`, `XY 25/25`, `GW-Status 20/23`):

- Die Zuwächse im Hauptlauf (`+23/23` Bohrungen, `+117/117` Grenzen, `+117/117` Grenzen exakt, `+116/116` Bodenart, `+23/23` GOK, `+7/7` GW, `+1/1` GW-Status) stammen aus den hinzugekommenen Stressfällen `s31`–`s48` in `stress_v4` (alle 67 geprüften Fälle entsprechen `benchmark/baseline_v4.json`).
- Im Zusatzlauf `raster150` steigt `Grenzen exakt` um `+1` von `196/369` auf `197/369`; alle übrigen Kennzahlen der `SUMME` sind unverändert (`47/61` Bohrungen, `203/369` Grenzen, `108/130` Bodenart, `35/53` GOK, `13/18` GW, `0` falsche, `4/7` XY, `17/20` GW-Status).
- Gegenüber dem noch ungemergten Lauf vom `2026-12-03` (`26f277c`) sind beide `SUMME`-Zeilen identisch (`OK: keine Regression`).

## Laufzeit je PDF

### Echte PDFs (`real`) und `raster150`

| Fall | Laufzeit `real` | Laufzeit `raster150` |
|---|---|---|
| `real/16132` | 6.9s | 1.9s |
| `real/A7367` | 2.7s | 1.0s |
| `real/berlin_v67b` | 25.1s | 37.5s |
| `real/clipping_test` | 0.2s | 0.7s |
| `real/example_borehole_profile` | 5.2s | 3.2s |
| `real/halle` | 10.2s | 14.1s |
| `real/hausham` | 26.4s | 57.1s |
| `real/marl_251` | 112.2s | 60.8s |
| `real/rednitzhembach` | 54.5s | 36.6s |
| `real/talheim` | 50.7s | 23.3s |
| `real/triefenstein_bp41` | 48.6s | 45.2s |
| `real/wachenroth` | 75.8s | 56.2s |
| `real/wesel_anlage12` | 11.9s | 17.0s |

### Stressfälle (`stress_v4`) und Synthesefälle (`synth`)

| Fall | Laufzeit | Fall | Laufzeit |
|---|---|---|---|
| `stress/s01_kontrolle` | 0.3s | `stress/s28_zeile_grundlinie` | 0.3s |
| `stress/s02_gedreht` | 0.2s | `stress/s29_ls_wasserlinien` | 0.3s |
| `stress/s03_titel_zusatz` | 0.3s | `stress/s30_ls_wasserlinien_fallen` | 0.3s |
| `stress/s04_einheit_gwtext` | 1.0s | `stress/s31_projektnummer` | 0.4s |
| `stress/s05_oberkante` | 0.2s | `stress/s32_stationscode` | 0.3s |
| `stress/s06_proben_gwm` | 0.3s | `stress/s33_schnitt_doppellabel` | 0.3s |
| `stress/s07_schnitt_dph` | 0.9s | `stress/s34_unterkante_text_darueber` | 0.3s |
| `stress/s08_kuerzel` | 0.3s | `stress/s35_gw_label_text` | 0.3s |
| `stress/s09_schraffur` | 0.2s | `stress/s36_doppel_anderer_code` | 0.5s |
| `stress/s10_tabelle` | 0.4s | `stress/s37_ausbauplan` | 0.4s |
| `stress/s11_shx_sv` | 1.4s | `stress/s38_code_zusatz` | 1.4s |
| `stress/s12_raster` | 1.4s | `stress/s39_kein_wasser` | 0.3s |
| `stress/s13_fremdcode` | 0.2s | `stress/s40_gw_label_nn` | 0.3s |
| `stress/s14_massstab_widerspruch` | 0.3s | `stress/s41_legende_kuerzel` | 0.3s |
| `stress/s15_oberkante_mehrzeilig` | 0.3s | `stress/s42_doppellabel_ohne_linie` | 0.3s |
| `stress/s16_kopf_fern` | 0.3s | `stress/s43_pfeil_ansatzpunkt` | 0.3s |
| `stress/s17_schraffur_gestrichelt` | 0.2s | `stress/s44_beschreibungsbloecke` | 0.3s |
| `stress/s18_legende_dach` | 0.3s | `stress/s45_wasserlabel_seite` | 0.4s |
| `stress/s19_dach_ohne_legende` | 0.3s | `stress/s46_unterkante_zeilenanfang` | 0.2s |
| `stress/s20_raster_gw_symbol` | 1.3s | `stress/s47_rasterlinie_quer` | 0.8s |
| `stress/s21_raster_schraffur_dreiecke` | 1.2s | `stress/s48_doppelcode` | 0.3s |
| `stress/s22_raster_dreieck_ohne_linie` | 1.3s | `synth/synth_A` | 1.3s |
| `stress/s23_raster_legende_dach` | 1.4s | `synth/synth_A2` | 1.3s |
| `stress/s24_raster_tiefenlineal_gw` | 1.2s | `synth/synth_A3` | 1.2s |
| `stress/s25_raster_lineal_widerspruch` | 1.3s | `synth/synth_A4` | 1.3s |
| `stress/s26_sv_wasserstand` | 0.9s | `synth/synth_A5` | 1.3s |
| `stress/s27_sv_kein_grundwasser` | 0.9s | `synth/synth_B` | 1.0s |

## Offen

- Die 12 echten PDFs der Blindrunde 8 aus `benchmark/baseline_v4.json` (`real/aurich_schirum`, `real/dresden`, `real/dresden_vb6065`, `real/hasenweidweg`, `real/hh_borchertring`, `real/hh_gropiusring`, `real/lichtenau_neufeld`, `real/nlwkn_profil_a`, `real/offenstetten`, `real/oppenau`, `real/rothenburg_wolff`, `real/wolfsburg_ggu`) sowie 7 weitere Grundwahrheiten in `benchmark/groundtruth/` (`a20_unterlage_20_1`, `ber_baugrund_1`, `geotechnisches_gutachten_101s`, `ifb_standsicherheit_ofd`, `planfeststellung_deponie_talheim`, `planfeststellung_unterlage_23_1`, `u09_ramm_sondierungsprofile_lageplan`) liegen lokal noch nicht unter `..\gt-pdfs\real` und wurden daher nicht geprüft.
- `..\gt-pdfs\stress` enthält weiterhin nur `s01`–`s19` und `..\gt-pdfs\ocr_cache` heißt nicht `ocr` (Anpassung der lokalen Ordner oder der Pfade in der Routine bei Bedarf).

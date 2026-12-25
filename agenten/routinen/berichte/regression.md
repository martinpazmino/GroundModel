# Bericht: Routine `regression`

**Datum:** 2026-12-25  
**Zweig:** `agy/routine-regression` (Basis: `origin/main` @ `dd6c44d`)

## Ergebnis

**Status:** `OK: keine Regression` — 0 `REGRESSION`-Zeilen gegen `benchmark/baseline_v4.json` (`services/extractor/prototyp_v4.py`, `pymupdf` `2.0` in `.venv`). Gegenüber dem letzten Bericht auf `origin/main` vom `2026-12-22` (`507ccc3`, Basis `fc408f7`) sowie dem Vorbericht auf `origin/agy/routine-regression` vom `2026-12-24` (`3eeaaa3`/`30c97aa`, Basis `2c00c0b`) sind beide `SUMME`-Zeilen im Hauptlauf und im Zusatzlauf `raster150` exakt identisch.

## SUMME

- **Hauptlauf** (`..\gt-pdfs\real`, `..\gt-pdfs\stress_v4`, `..\gt-pdfs\synth` mit `GEO_OCR_CACHE=..\gt-pdfs\ocr_cache`):  
  `{'Bohrungen': '125/130', 'Grenzen': '723/736', 'Grenzen exakt': '715/736', 'Bodenart': '481/509', 'GOK': '110/117', 'GW': '51/56', 'falsche Bohrungen': 0, 'falsche Grenzen': 0, 'falsches GW': 0, 'XY': '25/25', 'GW-Status': '21/24'}`
- **Zusatzlauf `raster150`** (`..\gt-pdfs\raster\raster150` nach `benchmark/perturb.py ..\gt-pdfs\real ..\gt-pdfs\raster raster150`, ohne Baseline):  
  `{'Bohrungen': '47/61', 'Grenzen': '203/369', 'Grenzen exakt': '197/369', 'Bodenart': '108/130', 'GOK': '35/53', 'GW': '13/18', 'falsche Bohrungen': 0, 'falsche Grenzen': 0, 'falsches GW': 0, 'XY': '4/7', 'GW-Status': '17/20'}`

*(Hinweis zu den Ordnern unter `..\gt-pdfs`: Der OCR-Cache liegt dort unter `ocr_cache` statt `ocr`; für die Stressfälle wurde `stress_v4` mit allen 48 Fällen `s01`–`s48` statt des älteren Ordners `stress` mit nur `s01`–`s19` verwendet.)*

## Laufzeit je PDF

### Echte PDFs (`real`) und `raster150`

| Fall | Laufzeit `real` | Laufzeit `raster150` |
|---|---|---|
| `real/16132` | 6.1s | 1.7s |
| `real/A7367` | 2.7s | 1.0s |
| `real/berlin_v67b` | 22.6s | 36.5s |
| `real/clipping_test` | 0.2s | 0.8s |
| `real/example_borehole_profile` | 5.1s | 3.1s |
| `real/halle` | 9.6s | 13.5s |
| `real/hausham` | 24.2s | 53.7s |
| `real/marl_251` | 105.6s | 57.8s |
| `real/rednitzhembach` | 49.8s | 34.6s |
| `real/talheim` | 47.1s | 22.0s |
| `real/triefenstein_bp41` | 44.1s | 43.0s |
| `real/wachenroth` | 69.3s | 53.3s |
| `real/wesel_anlage12` | 11.0s | 16.0s |

### Stressfälle (`stress_v4`) und Synthesefälle (`synth`)

| Fall | Laufzeit | Fall | Laufzeit |
|---|---|---|---|
| `stress/s01_kontrolle` | 0.2s | `stress/s28_zeile_grundlinie` | 0.2s |
| `stress/s02_gedreht` | 0.2s | `stress/s29_ls_wasserlinien` | 0.2s |
| `stress/s03_titel_zusatz` | 0.2s | `stress/s30_ls_wasserlinien_fallen` | 0.2s |
| `stress/s04_einheit_gwtext` | 0.9s | `stress/s31_projektnummer` | 0.3s |
| `stress/s05_oberkante` | 0.2s | `stress/s32_stationscode` | 0.2s |
| `stress/s06_proben_gwm` | 0.3s | `stress/s33_schnitt_doppellabel` | 0.3s |
| `stress/s07_schnitt_dph` | 0.8s | `stress/s34_unterkante_text_darueber` | 0.2s |
| `stress/s08_kuerzel` | 0.3s | `stress/s35_gw_label_text` | 0.3s |
| `stress/s09_schraffur` | 0.2s | `stress/s36_doppel_anderer_code` | 0.4s |
| `stress/s10_tabelle` | 0.4s | `stress/s37_ausbauplan` | 0.4s |
| `stress/s11_shx_sv` | 1.4s | `stress/s38_code_zusatz` | 1.1s |
| `stress/s12_raster` | 1.3s | `stress/s39_kein_wasser` | 0.2s |
| `stress/s13_fremdcode` | 0.2s | `stress/s40_gw_label_nn` | 0.3s |
| `stress/s14_massstab_widerspruch` | 0.2s | `stress/s41_legende_kuerzel` | 0.3s |
| `stress/s15_oberkante_mehrzeilig` | 0.2s | `stress/s42_doppellabel_ohne_linie` | 0.2s |
| `stress/s16_kopf_fern` | 0.2s | `stress/s43_pfeil_ansatzpunkt` | 0.2s |
| `stress/s17_schraffur_gestrichelt` | 0.2s | `stress/s44_beschreibungsbloecke` | 0.2s |
| `stress/s18_legende_dach` | 0.3s | `stress/s45_wasserlabel_seite` | 0.3s |
| `stress/s19_dach_ohne_legende` | 0.2s | `stress/s46_unterkante_zeilenanfang` | 0.2s |
| `stress/s20_raster_gw_symbol` | 1.2s | `stress/s47_rasterlinie_quer` | 0.6s |
| `stress/s21_raster_schraffur_dreiecke` | 1.2s | `stress/s48_doppelcode` | 0.2s |
| `stress/s22_raster_dreieck_ohne_linie` | 1.1s | `synth/synth_A` | 1.1s |
| `stress/s23_raster_legende_dach` | 1.3s | `synth/synth_A2` | 1.1s |
| `stress/s24_raster_tiefenlineal_gw` | 1.2s | `synth/synth_A3` | 1.1s |
| `stress/s25_raster_lineal_widerspruch` | 1.1s | `synth/synth_A4` | 1.1s |
| `stress/s26_sv_wasserstand` | 0.9s | `synth/synth_A5` | 1.1s |
| `stress/s27_sv_kein_grundwasser` | 0.8s | `synth/synth_B` | 0.9s |

## Offen

- Die 12 echten PDFs der Blindrunde 8 aus `benchmark/baseline_v4.json` (`aurich_schirum`, `dresden`, `dresden_vb6065`, `hasenweidweg`, `hh_borchertring`, `hh_gropiusring`, `lichtenau_neufeld`, `nlwkn_profil_a`, `offenstetten`, `oppenau`, `rothenburg_wolff`, `wolfsburg_ggu`) sowie 7 weitere Grundwahrheiten in `benchmark/groundtruth/` (`a20_unterlage_20_1`, `ber_baugrund_1`, `geotechnisches_gutachten_101s`, `ifb_standsicherheit_ofd`, `planfeststellung_deponie_talheim`, `planfeststellung_unterlage_23_1`, `u09_ramm_sondierungsprofile_lageplan`) liegen lokal noch nicht unter `..\gt-pdfs\real` und wurden daher nicht geprüft.
- `..\gt-pdfs\stress` enthält weiterhin nur `s01`–`s19` und `..\gt-pdfs\ocr_cache` heißt nicht `ocr`.

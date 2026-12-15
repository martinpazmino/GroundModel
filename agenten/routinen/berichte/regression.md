# Bericht: Routine `regression`

**Datum:** 2026-12-15  
**Zweig:** `agy/routine-regression` (Basis: `origin/main` @ `fc408f7`)

## Ergebnis

**Status:** `OK: keine Regression` — 0 `REGRESSION`-Zeilen gegen `benchmark/baseline_v4.json` (`services/extractor/prototyp_v4.py`, `pymupdf` `2.0` in `.venv`). Gegenüber dem noch ungemergten Vorbericht auf `origin/agy/routine-regression` vom `2026-12-13` (`036f2e4`/`6c1943f`, Basis `origin/main` @ `6d0d209`) sowie dem letzten Bericht auf `origin/main` vom `2026-12-06` (`2c3f1a5`/`050484b`) sind beide `SUMME`-Zeilen im Hauptlauf und im Zusatzlauf `raster150` exakt identisch.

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
| `real/16132` | 7.8s | 2.1s |
| `real/A7367` | 3.1s | 1.0s |
| `real/berlin_v67b` | 27.0s | 37.7s |
| `real/clipping_test` | 0.4s | 0.8s |
| `real/example_borehole_profile` | 5.9s | 3.1s |
| `real/halle` | 14.6s | 14.6s |
| `real/hausham` | 47.1s | 57.4s |
| `real/marl_251` | 125.7s | 61.2s |
| `real/rednitzhembach` | 56.4s | 37.3s |
| `real/talheim` | 55.8s | 23.4s |
| `real/triefenstein_bp41` | 52.9s | 45.8s |
| `real/wachenroth` | 79.0s | 56.9s |
| `real/wesel_anlage12` | 13.3s | 17.0s |

### Stressfälle (`stress_v4`) und Synthesefälle (`synth`)

| Fall | Laufzeit | Fall | Laufzeit |
|---|---|---|---|
| `stress/s01_kontrolle` | 0.3s | `stress/s28_zeile_grundlinie` | 0.3s |
| `stress/s02_gedreht` | 0.4s | `stress/s29_ls_wasserlinien` | 0.3s |
| `stress/s03_titel_zusatz` | 0.4s | `stress/s30_ls_wasserlinien_fallen` | 0.3s |
| `stress/s04_einheit_gwtext` | 1.7s | `stress/s31_projektnummer` | 0.5s |
| `stress/s05_oberkante` | 0.4s | `stress/s32_stationscode` | 0.4s |
| `stress/s06_proben_gwm` | 0.4s | `stress/s33_schnitt_doppellabel` | 0.4s |
| `stress/s07_schnitt_dph` | 1.7s | `stress/s34_unterkante_text_darueber` | 0.4s |
| `stress/s08_kuerzel` | 0.5s | `stress/s35_gw_label_text` | 0.4s |
| `stress/s09_schraffur` | 0.5s | `stress/s36_doppel_anderer_code` | 0.6s |
| `stress/s10_tabelle` | 0.8s | `stress/s37_ausbauplan` | 0.5s |
| `stress/s11_shx_sv` | 2.3s | `stress/s38_code_zusatz` | 1.3s |
| `stress/s12_raster` | 1.9s | `stress/s39_kein_wasser` | 0.3s |
| `stress/s13_fremdcode` | 0.3s | `stress/s40_gw_label_nn` | 0.3s |
| `stress/s14_massstab_widerspruch` | 0.4s | `stress/s41_legende_kuerzel` | 0.4s |
| `stress/s15_oberkante_mehrzeilig` | 0.4s | `stress/s42_doppellabel_ohne_linie` | 0.4s |
| `stress/s16_kopf_fern` | 0.4s | `stress/s43_pfeil_ansatzpunkt` | 0.4s |
| `stress/s17_schraffur_gestrichelt` | 0.4s | `stress/s44_beschreibungsbloecke` | 0.4s |
| `stress/s18_legende_dach` | 0.5s | `stress/s45_wasserlabel_seite` | 0.6s |
| `stress/s19_dach_ohne_legende` | 0.4s | `stress/s46_unterkante_zeilenanfang` | 0.4s |
| `stress/s20_raster_gw_symbol` | 1.4s | `stress/s47_rasterlinie_quer` | 1.0s |
| `stress/s21_raster_schraffur_dreiecke` | 1.2s | `stress/s48_doppelcode` | 0.3s |
| `stress/s22_raster_dreieck_ohne_linie` | 1.2s | `synth/synth_A` | 1.6s |
| `stress/s23_raster_legende_dach` | 1.3s | `synth/synth_A2` | 1.4s |
| `stress/s24_raster_tiefenlineal_gw` | 1.3s | `synth/synth_A3` | 1.4s |
| `stress/s25_raster_lineal_widerspruch` | 1.3s | `synth/synth_A4` | 1.4s |
| `stress/s26_sv_wasserstand` | 0.9s | `synth/synth_A5` | 1.4s |
| `stress/s27_sv_kein_grundwasser` | 0.9s | `synth/synth_B` | 1.2s |

## Offen

- Die 12 echten PDFs der Blindrunde 8 aus `benchmark/baseline_v4.json` (`aurich_schirum`, `dresden`, `dresden_vb6065`, `hasenweidweg`, `hh_borchertring`, `hh_gropiusring`, `lichtenau_neufeld`, `nlwkn_profil_a`, `offenstetten`, `oppenau`, `rothenburg_wolff`, `wolfsburg_ggu`) sowie 7 weitere Grundwahrheiten in `benchmark/groundtruth/` (`a20_unterlage_20_1`, `ber_baugrund_1`, `geotechnisches_gutachten_101s`, `ifb_standsicherheit_ofd`, `planfeststellung_deponie_talheim`, `planfeststellung_unterlage_23_1`, `u09_ramm_sondierungsprofile_lageplan`) liegen lokal noch nicht unter `..\gt-pdfs\real` und wurden daher nicht geprüft.
- `..\gt-pdfs\stress` enthält weiterhin nur `s01`–`s19` und `..\gt-pdfs\ocr_cache` heißt nicht `ocr`.

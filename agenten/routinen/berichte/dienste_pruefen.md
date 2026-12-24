# Bericht: Routine `dienste_pruefen`

**Datum:** 2026-12-24  
**Zweig:** `agy/routine-dienste_pruefen` (Basis: `origin/main` @ `2c00c0b`)

## Issue vorschlagen

Kein Dienst ist zweimal hintereinander ausgefallen. Die im letzten Bericht (`2026-12-22`) ausgefallenen Dienste `SN-DGM` und `SN-LOD2` (`www.geodaten.sachsen.de`) sind heute wieder `ok`; alle 12 heute ausgefallenen Dienste waren am `2026-12-22` erreichbar.

## Was geprüft

Ausführung auf dem Rechner des Nutzers im Worktree `gt-routine`:

```text
C:\Users\HP\Geo_Agent\GroundTwin\.venv\Scripts\python.exe scripts\dienste_pruefen.py
Python 3.13.0 · Windows 11 · OpenSSL 3.0.15 3 Sep 2024 · certifi 2026.10.23
```

Geprüft wurden alle 57 Einträge aus `services/geodaten/geodaten/dienste.json`: **45 ok**, **12 Fehler** (Rückgabewert `1`, `12 Dienst(e) mit Fehler`).

*Hinweis zu weiteren Einträgen (`ok` nach `scripts/dienste_pruefen.py:43-44`):* `NI` (`portal-bohrungen`, `nibis.lbeg.de`: HTTP 401) antwortete mit gültigem TLS-Zertifikat und zählt im Skript als erreichbar. `HE` (`portal-bohrungen`, `geologie.hessen.de`) antwortete in `35.7 s` (`4 KB`). `SN-DGM` und `SN-LOD2` (`www.geodaten.sachsen.de`) antworteten wieder regulär (`89 KB in 1.8 s`).

## Dienste mit Fehler

| ID | Land | Art | Host | Fehler | Seit wann |
|---|---|---|---|---|---|
| `SH-LOD2` | Schleswig-Holstein | LoD2 (`portal-gebaeude`) | `geodaten.schleswig-holstein.de` | Zeitüberschreitung (`keine Antwort in 30 s`) | `2026-12-24` (am `2026-12-22` `ok`) |
| `HH` | Hamburg | Bohrungen (`wfs-boreholeml`) | `geodienste.hamburg.de` | Zeitüberschreitung (`keine Antwort in 30 s`) | `2026-12-24` (am `2026-12-22` `ok`) |
| `HH-DGM` | Hamburg | DGM (`portal-dgm`) | `transparenz.hamburg.de` | Zeitüberschreitung (`keine Antwort in 30 s`) | `2026-12-24` (am `2026-12-22` `ok`) |
| `HH-LOD2` | Hamburg | LoD2 (`portal-gebaeude`) | `transparenz.hamburg.de` | Zeitüberschreitung (`keine Antwort in 30 s`) | `2026-12-24` (am `2026-12-22` `ok`) |
| `HB-WMS` | Bremen | Bohrungen (`wms-kopf`) | `geodienste.bremen.de` | Zeitüberschreitung (`keine Antwort in 30 s`) | `2026-12-24` (am `2026-12-22` `ok`) |
| `HB-DGM` | Bremen | DGM (`portal-dgm`) | `geoportal.bremen.de` | Zeitüberschreitung (`keine Antwort in 30 s`) | `2026-12-24` (am `2026-12-22` `ok`) |
| `HB-LOD2` | Bremen | LoD2 (`portal-gebaeude`) | `geoportal.bremen.de` | Zeitüberschreitung (`keine Antwort in 30 s`) | `2026-12-24` (am `2026-12-22` `ok`) |
| `NW-DGM1` | Nordrhein-Westfalen | DGM (`wcs-dgm`) | `www.wcs.nrw.de` | Zeitüberschreitung (`keine Antwort in 30 s`) | `2026-12-24` (am `2026-12-22` `ok`) |
| `NW-LOD2` | Nordrhein-Westfalen | LoD2 (`lod2-kacheln`) | `www.opengeodata.nrw.de` | Zeitüberschreitung (`keine Antwort in 30 s`) | `2026-12-24` (am `2026-12-22` `ok`) |
| `ST` | Sachsen-Anhalt | Bohrungen (`portal-bohrungen`) | `lagb.sachsen-anhalt.de` | Zeitüberschreitung (`keine Antwort in 30 s`) | `2026-12-24` (am `2026-12-22` `ok`) |
| `ST-DGM` | Sachsen-Anhalt | DGM (`portal-dgm`) | `www.lvermgeo.sachsen-anhalt.de` | Zeitüberschreitung (`keine Antwort in 30 s`) | `2026-12-24` (am `2026-12-22` `ok`) |
| `ST-LOD2` | Sachsen-Anhalt | LoD2 (`portal-gebaeude`) | `www.lvermgeo.sachsen-anhalt.de` | Zeitüberschreitung (`keine Antwort in 30 s`) | `2026-12-24` (am `2026-12-22` `ok`) |

## Vergleich mit dem letzten Bericht

Im letzten Bericht vom `2026-12-22` (auf `origin/main` @ `2c00c0b`) waren 55 von 57 Diensten `ok`; nur `SN-DGM` und `SN-LOD2` (`www.geodaten.sachsen.de`) fielen per Zeitüberschreitung aus. Beide antworten heute wieder regulär (`89 KB in 1.8 s`).  
Neu ausgefallen sind heute 12 Dienste (Schleswig-Holstein, Hamburg, Bremen, Nordrhein-Westfalen, Sachsen-Anhalt), alle mit `keine Antwort in 30 s`. Keiner dieser Dienste fällt damit zweimal hintereinander aus.

## Was geändert

- Aktualisiert: `agenten/routinen/berichte/dienste_pruefen.md`
- Unverändert: `services/geodaten/geodaten/dienste.json` (gemäß Regel)

## Offen

- Bei der nächsten Ausführung prüfen, ob die 12 heute per Zeitüberschreitung ausgefallenen Dienste wieder erreichbar sind (bei erneutem Ausfall Issue vorschlagen).

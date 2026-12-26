# Bericht: Routine `dienste_pruefen`

**Datum:** 2026-12-26  
**Zweig:** `agy/routine-dienste_pruefen` (Basis: `origin/main` @ `dd6c44d`)

## Issue vorschlagen

Bereits zum dritten Mal hintereinander ausgefallen (`2026-12-24` und `2026-12-25` auf `origin/agy/routine-dienste_pruefen` @ `60227b4` / `7ea6942` sowie heute `2026-12-26`, jeweils `keine Antwort in 30 s`; Hinweis: die Berichte vom `2026-12-24` und `2026-12-25` sind noch nicht nach `origin/main` zusammengeführt):

```text
FEHL  SH-LOD2  portal-gebaeude geodaten.schleswig-holstein.de keine Antwort in 30 s
FEHL  HH       wfs-boreholeml  geodienste.hamburg.de        keine Antwort in 30 s
FEHL  HH-DGM   portal-dgm      transparenz.hamburg.de       keine Antwort in 30 s
FEHL  HH-LOD2  portal-gebaeude transparenz.hamburg.de       keine Antwort in 30 s
FEHL  HB-WMS   wms-kopf        geodienste.bremen.de         keine Antwort in 30 s
FEHL  HB-DGM   portal-dgm      geoportal.bremen.de          keine Antwort in 30 s
FEHL  HB-LOD2  portal-gebaeude geoportal.bremen.de          keine Antwort in 30 s
FEHL  NW-DGM1  wcs-dgm         www.wcs.nrw.de               keine Antwort in 30 s
FEHL  NW-LOD2  lod2-kacheln    www.opengeodata.nrw.de       keine Antwort in 30 s
FEHL  ST       portal-bohrungen lagb.sachsen-anhalt.de       keine Antwort in 30 s
FEHL  ST-DGM   portal-dgm      www.lvermgeo.sachsen-anhalt.de keine Antwort in 30 s
FEHL  ST-LOD2  portal-gebaeude www.lvermgeo.sachsen-anhalt.de keine Antwort in 30 s
```

## Was geprüft

Ausführung auf dem Rechner des Nutzers im Worktree `gt-routine`:

```text
C:\Users\HP\Geo_Agent\GroundTwin\.venv\Scripts\python.exe C:\Users\HP\Geo_Agent\gt-routine\scripts\dienste_pruefen.py
Python 3.13.0 · Windows 11 · OpenSSL 3.0.15 3 Sep 2024 · certifi 2026.10.23
```

Geprüft wurden alle 57 Einträge aus `services/geodaten/geodaten/dienste.json`: **43 ok**, **14 Fehler** (Rückgabewert `1`, `14 Dienst(e) mit Fehler`).

*Hinweis zu weiteren Einträgen:* `SN-DGM` und `SN-LOD2` (`www.geodaten.sachsen.de`) antworteten regulär (`89 KB in 2.1 s` bzw. `1.6 s`).

## Dienste mit Fehler

| ID | Land | Art | Host | Fehler | Seit wann |
|---|---|---|---|---|---|
| `DE-BGR` | Deutschland | Bohrungen (`portal-bohrungen`) | `boreholemap.bgr.de` | Zeitüberschreitung (`keine Antwort in 30 s`) | `2026-12-26` (1. Ausfall; am `2026-12-25` und `2026-12-22` `ok`) |
| `SH-LOD2` | Schleswig-Holstein | LoD2 (`portal-gebaeude`) | `geodaten.schleswig-holstein.de` | Zeitüberschreitung (`keine Antwort in 30 s`) | `2026-12-24` (3. Ausfall in Folge auf `agy/routine-dienste_pruefen`; am `2026-12-22` auf `origin/main` `ok`) |
| `HH` | Hamburg | Bohrungen (`wfs-boreholeml`) | `geodienste.hamburg.de` | Zeitüberschreitung (`keine Antwort in 30 s`) | `2026-12-24` (3. Ausfall in Folge auf `agy/routine-dienste_pruefen`; am `2026-12-22` auf `origin/main` `ok`) |
| `HH-DGM` | Hamburg | DGM (`portal-dgm`) | `transparenz.hamburg.de` | Zeitüberschreitung (`keine Antwort in 30 s`) | `2026-12-24` (3. Ausfall in Folge auf `agy/routine-dienste_pruefen`; am `2026-12-22` auf `origin/main` `ok`) |
| `HH-LOD2` | Hamburg | LoD2 (`portal-gebaeude`) | `transparenz.hamburg.de` | Zeitüberschreitung (`keine Antwort in 30 s`) | `2026-12-24` (3. Ausfall in Folge auf `agy/routine-dienste_pruefen`; am `2026-12-22` auf `origin/main` `ok`) |
| `NI` | Niedersachsen | Bohrungen (`portal-bohrungen`) | `nibis.lbeg.de` | Verbindungsabbruch (`nicht erreichbar (Remote end closed connection without response)`) | `2026-12-26` (1. Ausfall; am `2026-12-25` und `2026-12-22` `ok` mit HTTP 401) |
| `HB-WMS` | Bremen | Bohrungen (`wms-kopf`) | `geodienste.bremen.de` | Zeitüberschreitung (`keine Antwort in 30 s`) | `2026-12-24` (3. Ausfall in Folge auf `agy/routine-dienste_pruefen`; am `2026-12-22` auf `origin/main` `ok`) |
| `HB-DGM` | Bremen | DGM (`portal-dgm`) | `geoportal.bremen.de` | Zeitüberschreitung (`keine Antwort in 30 s`) | `2026-12-24` (3. Ausfall in Folge auf `agy/routine-dienste_pruefen`; am `2026-12-22` auf `origin/main` `ok`) |
| `HB-LOD2` | Bremen | LoD2 (`portal-gebaeude`) | `geoportal.bremen.de` | Zeitüberschreitung (`keine Antwort in 30 s`) | `2026-12-24` (3. Ausfall in Folge auf `agy/routine-dienste_pruefen`; am `2026-12-22` auf `origin/main` `ok`) |
| `NW-DGM1` | Nordrhein-Westfalen | DGM (`wcs-dgm`) | `www.wcs.nrw.de` | Zeitüberschreitung (`keine Antwort in 30 s`) | `2026-12-24` (3. Ausfall in Folge auf `agy/routine-dienste_pruefen`; am `2026-12-22` auf `origin/main` `ok`) |
| `NW-LOD2` | Nordrhein-Westfalen | LoD2 (`lod2-kacheln`) | `www.opengeodata.nrw.de` | Zeitüberschreitung (`keine Antwort in 30 s`) | `2026-12-24` (3. Ausfall in Folge auf `agy/routine-dienste_pruefen`; am `2026-12-22` auf `origin/main` `ok`) |
| `ST` | Sachsen-Anhalt | Bohrungen (`portal-bohrungen`) | `lagb.sachsen-anhalt.de` | Zeitüberschreitung (`keine Antwort in 30 s`) | `2026-12-24` (3. Ausfall in Folge auf `agy/routine-dienste_pruefen`; am `2026-12-22` auf `origin/main` `ok`) |
| `ST-DGM` | Sachsen-Anhalt | DGM (`portal-dgm`) | `www.lvermgeo.sachsen-anhalt.de` | Zeitüberschreitung (`keine Antwort in 30 s`) | `2026-12-24` (3. Ausfall in Folge auf `agy/routine-dienste_pruefen`; am `2026-12-22` auf `origin/main` `ok`) |
| `ST-LOD2` | Sachsen-Anhalt | LoD2 (`portal-gebaeude`) | `www.lvermgeo.sachsen-anhalt.de` | Zeitüberschreitung (`keine Antwort in 30 s`) | `2026-12-24` (3. Ausfall in Folge auf `agy/routine-dienste_pruefen`; am `2026-12-22` auf `origin/main` `ok`) |

## Vergleich mit dem letzten Bericht

- **Gegenüber `origin/agy/routine-dienste_pruefen` (`2026-12-25`, `7ea6942`):** Die 12 bereits am `2026-12-24` und `2026-12-25` per Zeitüberschreitung (`keine Antwort in 30 s`) ausgefallenen Dienste fielen auch heute erneut aus (3. Ausfall in Folge, oben unter **Issue vorschlagen**). Neu hinzugekommen sind `DE-BGR` (`boreholemap.bgr.de`, `keine Antwort in 30 s`) und `NI` (`nibis.lbeg.de`, `nicht erreichbar (Remote end closed connection without response)`). Damit stieg die Zahl der Fehler von 12 auf 14 (43 statt 45 Dienste `ok`).
- **Gegenüber `origin/main` (`2026-12-22`, `dd6c44d`):** Auf `origin/main` waren alle 14 heute ausgefallenen Dienste noch `ok`, während `SN-DGM` und `SN-LOD2` (`www.geodaten.sachsen.de`) ausfielen; `SN-DGM` und `SN-LOD2` waren heute (wie am `2026-12-24` und `2026-12-25`) wieder regulär erreichbar.

## Was geändert

- Aktualisiert: `agenten/routinen/berichte/dienste_pruefen.md`
- Unverändert: `services/geodaten/geodaten/dienste.json` (gemäß Regel)

## Offen

- Issue zu den 12 mehrfach hintereinander per Zeitüberschreitung ausgefallenen Diensten in Schleswig-Holstein (`SH-LOD2`), Hamburg (`HH`, `HH-DGM`, `HH-LOD2`), Bremen (`HB-WMS`, `HB-DGM`, `HB-LOD2`), Nordrhein-Westfalen (`NW-DGM1`, `NW-LOD2`) und Sachsen-Anhalt (`ST`, `ST-DGM`, `ST-LOD2`) prüfen bzw. anlegen (inkl. Prüfung der lokalen Netz-/Firewall-Erreichbarkeit, da dieselben 12 Ziele seit dem `2026-12-24` gemeinsam auf Zeitüberschreitung laufen).
- Neuausfälle `DE-BGR` (`boreholemap.bgr.de`) und `NI` (`nibis.lbeg.de`) beim nächsten Lauf beobachten.

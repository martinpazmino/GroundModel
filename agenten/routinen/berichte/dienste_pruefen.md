# Bericht: Routine `dienste_pruefen`

**Datum:** 2026-12-22  
**Zweig:** `agy/routine-dienste_pruefen` (Basis: `origin/main` @ `fc408f7`)

## Issue vorschlagen

Zweimal hintereinander ausgefallen (`2026-12-18` und `2026-12-22`, Host `www.geodaten.sachsen.de`):

```text
FEHL  SN-DGM   portal-dgm      www.geodaten.sachsen.de      keine Antwort in 30 s
FEHL  SN-LOD2  portal-gebaeude www.geodaten.sachsen.de      keine Antwort in 30 s
```

## Was geprüft

Ausführung auf dem Rechner des Nutzers im Worktree `gt-routine`:

```text
C:\Users\HP\Geo_Agent\GroundTwin\.venv\Scripts\python.exe scripts/dienste_pruefen.py
Python 3.13.0 · Windows 11 · OpenSSL 3.0.15 3 Sep 2024 · certifi 2026.10.23
```

Geprüft wurden alle 57 Einträge aus `services/geodaten/geodaten/dienste.json`: **55 ok**, **2 Fehler** (Rückgabewert `1`, `2 Dienst(e) mit Fehler`).

*Hinweis zu weiteren Einträgen (`ok` nach `scripts/dienste_pruefen.py:43-44`):* Die Portale `NI` (`portal-bohrungen`, `nibis.lbeg.de`: HTTP 401), `HB-DGM` (`portal-dgm`, `geoportal.bremen.de`: HTTP 404) und `HB-LOD2` (`portal-gebaeude`, `geoportal.bremen.de`: HTTP 404) antworten weiterhin mit gültigem TLS-Zertifikat und zählen im Skript als erreichbar. `ST-DGM` und `ST-LOD2` (`www.lvermgeo.sachsen-anhalt.de`) antworteten regulär (`565 KB` in `8.7 s` bzw. `10.6 s`).

## Dienste mit Fehler

| ID | Land | Art | Host | Fehler | Seit wann |
|---|---|---|---|---|---|
| `SN-DGM` | Sachsen | DGM (`portal-dgm`) | `www.geodaten.sachsen.de` | Zeitüberschreitung (`keine Antwort in 30 s`) | `2026-12-18` (2. Ausfall in Folge; am `2026-12-05` `ok`) |
| `SN-LOD2` | Sachsen | LoD2 (`portal-gebaeude`) | `www.geodaten.sachsen.de` | Zeitüberschreitung (`keine Antwort in 30 s`) | `2026-12-18` (2. Ausfall in Folge; am `2026-12-05` `ok`) |

## Vergleich mit dem letzten Bericht

Im letzten Bericht auf diesem Zweig vom `2026-12-18` (`659591e`) fielen `SN-DGM` und `SN-LOD2` (`www.geodaten.sachsen.de`) erstmals mit `keine Antwort in 30 s` aus (auf `origin/main` liegt noch der Stand `2026-12-05` mit 57/57 ok).  
Beide Dienste fallen damit **zweimal hintereinander** aus und sind oben unter **Issue vorschlagen** aufgeführt. `SN` (Bohrungen, `www.umwelt.sachsen.de`) und `SN-LOD2-GML` (`geocloud.landesvermessung.sachsen.de`) waren erreichbar; alle übrigen 55 Dienste waren `ok`.

## Was geändert

- Aktualisiert: `agenten/routinen/berichte/dienste_pruefen.md`
- Unverändert: `services/geodaten/geodaten/dienste.json` (gemäß Regel)

## Offen

- Issue zu `www.geodaten.sachsen.de` (`SN-DGM`, `SN-LOD2`) prüfen bzw. anlegen (zweiter Ausfall in Folge per Zeitüberschreitung nach 30 s).

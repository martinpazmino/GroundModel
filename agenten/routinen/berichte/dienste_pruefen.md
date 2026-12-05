# Bericht: Routine `dienste_pruefen`

**Datum:** 2026-12-05  
**Zweig:** `agy/routine-dienste_pruefen` (Basis: `origin/main` @ `2c3f1a5`)

## Was geprüft

Ausführung auf dem Rechner des Nutzers im Worktree `gt-routine`:

```text
C:\Users\HP\Geo_Agent\GroundTwin\.venv\Scripts\python.exe scripts/dienste_pruefen.py
Python 3.13.0 · Windows 11 · OpenSSL 3.0.15 3 Sep 2024 · certifi 2026.10.23
```

Geprüft wurden alle 57 Einträge aus `services/geodaten/geodaten/dienste.json`: **57 ok**, **0 Fehler** (Rückgabewert `0`, `alle Dienste erreichbar`).

*Hinweis zu weiteren Einträgen (`ok` nach `scripts/dienste_pruefen.py:43-44`):* Die Portale `NI` (`portal-bohrungen`, `nibis.lbeg.de`: HTTP 401), `HB-DGM` (`portal-dgm`, `geoportal.bremen.de`: HTTP 404), `HB-LOD2` (`portal-gebaeude`, `geoportal.bremen.de`: HTTP 404) sowie neu `ST-DGM` (`portal-dgm`, `www.lvermgeo.sachsen-anhalt.de`: HTTP 500) und `ST-LOD2` (`portal-gebaeude`, `www.lvermgeo.sachsen-anhalt.de`: HTTP 500) antworten mit gültigem TLS-Zertifikat und zählen im Skript als erreichbar.

## Dienste mit Fehler

Keine – alle 57 Dienste waren erreichbar.

## Vergleich mit dem letzten Bericht

Im letzten Bericht vom `2026-11-25` waren ebenfalls alle 57 Dienste erreichbar (0 Fehler).  
Damit fällt kein Dienst zweimal hintereinander aus („Issue vorschlagen“ entfällt). Auffällig gegenüber `2026-11-25`: `ST-DGM` und `ST-LOD2` (`www.lvermgeo.sachsen-anhalt.de`) antworteten in diesem Lauf auf `/` mit HTTP 500 statt 2xx/3xx.

## Was geändert

- Aktualisiert: `agenten/routinen/berichte/dienste_pruefen.md`
- Unverändert: `services/geodaten/geodaten/dienste.json` (gemäß Regel)

## Offen

- Keine harten Ausfälle; beobachten, ob `www.lvermgeo.sachsen-anhalt.de` (`ST-DGM`, `ST-LOD2`) dauerhaft HTTP 500 liefert.

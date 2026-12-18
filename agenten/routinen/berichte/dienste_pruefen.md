# Bericht: Routine `dienste_pruefen`

**Datum:** 2026-12-18  
**Zweig:** `agy/routine-dienste_pruefen` (Basis: `origin/main` @ `fc408f7`)

## Was geprüft

Ausführung auf dem Rechner des Nutzers im Worktree `gt-routine`:

```text
C:\Users\HP\Geo_Agent\GroundTwin\.venv\Scripts\python.exe scripts/dienste_pruefen.py
Python 3.13.0 · Windows 11 · OpenSSL 3.0.15 3 Sep 2024 · certifi 2026.10.23
```

Geprüft wurden alle 57 Einträge aus `services/geodaten/geodaten/dienste.json`: **55 ok**, **2 Fehler** (Rückgabewert `1`, `2 Dienst(e) mit Fehler`).

*Hinweis zu weiteren Einträgen (`ok` nach `scripts/dienste_pruefen.py:43-44`):* Die Portale `NI` (`portal-bohrungen`, `nibis.lbeg.de`: HTTP 401), `HB-DGM` (`portal-dgm`, `geoportal.bremen.de`: HTTP 404) und `HB-LOD2` (`portal-gebaeude`, `geoportal.bremen.de`: HTTP 404) antworten weiterhin mit gültigem TLS-Zertifikat und zählen im Skript als erreichbar. `ST-DGM` und `ST-LOD2` (`www.lvermgeo.sachsen-anhalt.de`) antworteten wieder regulär (`565 KB` in `5.4 s` bzw. `6.4 s`).

## Dienste mit Fehler

| ID | Land | Art | Host | Fehler | Seit wann |
|---|---|---|---|---|---|
| `SN-DGM` | Sachsen | DGM (`portal-dgm`) | `www.geodaten.sachsen.de` | Zeitüberschreitung (`keine Antwort in 30 s`) | `2026-12-18` (am `2026-12-05` `ok`) |
| `SN-LOD2` | Sachsen | LoD2 (`portal-gebaeude`) | `www.geodaten.sachsen.de` | Zeitüberschreitung (`keine Antwort in 30 s`) | `2026-12-18` (am `2026-12-05` `ok`) |

Fehlerzeilen aus dem Lauf (`scripts/dienste_pruefen.py:73`):

```text
FEHL  SN-DGM   portal-dgm      www.geodaten.sachsen.de      keine Antwort in 30 s
FEHL  SN-LOD2  portal-gebaeude www.geodaten.sachsen.de      keine Antwort in 30 s
```

## Vergleich mit dem letzten Bericht

Im letzten Bericht vom `2026-12-05` waren alle 57 Dienste erreichbar (0 Fehler).  
Damit fällt kein Dienst zweimal hintereinander aus („Issue vorschlagen“ entfällt in diesem Lauf). Neu ausgefallen ist der Host `www.geodaten.sachsen.de` (`SN-DGM` und `SN-LOD2` per Zeitüberschreitung nach 30 s; `SN` Bohrungen und `SN-LOD2-GML` waren erreichbar). Erholt gegenüber `2026-12-05` (HTTP 500) haben sich `ST-DGM` und `ST-LOD2`.

## Was geändert

- Aktualisiert: `agenten/routinen/berichte/dienste_pruefen.md`
- Unverändert: `services/geodaten/geodaten/dienste.json` (gemäß Regel)

## Offen

- Beobachten, ob `www.geodaten.sachsen.de` (`SN-DGM`, `SN-LOD2`) beim nächsten Lauf wieder antwortet; bei erneutem Ausfall Issue vorschlagen.

// Was im Gutachten steht, aber nicht gelesen wurde (D120): Bohrung oder Schichten von Hand eintragen, rechts daneben die
// Seite des Gutachtens; dazu der Abgleich mit der Zahl der Bohrungen, die das Gutachten nennt.
import { html, nothing } from "lit";
import { live } from "lit/directives/live.js";
import { api, type Bohrung, type Op, type Schicht } from "./api";
import { bodenartOptionen } from "./bodenart";
import { epsgAuswahl } from "./epsg";
import { hilfe } from "./hilfe";
import { S, aendern, bohrungWaehlen, neu, versuchen } from "./store";

const UNKLASSIFIZIERT = "unklassifiziert";
const WASSER: [string, string][] = [["unbestimmt", "Art nicht angegeben"], ["Ruhewasser", "Ruhewasser"], ["angetroffen", "angetroffen (Anschnitt)"],
                                    ["Bohrende", "nach Bohrende"], ["Schichtenwasser", "Schichtenwasser"]];

/** von: nur bei einer Lücke zur vorigen Schicht, sonst beginnt die Zeile an deren Unterkante. */
interface Zeile { von?: string; bis: string; bodenart: string; beschreibung: string }
interface Formular {
  sig: string; id: string | null;                      // Bohrung, um die es geht (null = neue)
  nurSchichten: boolean;                               // Schichten einer gelesenen Bohrung ergaenzen
  dokument: number; seite: number; von: string;        // von: Oberkante der ersten Zeile, danach folgt jede der vorigen
  code: string; gok: string; x: string; y: string; epsg: number | null; endteufe: string; wasser: string; wasserArt: string;
  zeilen: Zeile[];
}

let f: Formular | null = null;
let bild: { schluessel: string; daten: Awaited<ReturnType<typeof api.seite>> } | null = null;
let laedt = "";
let zoom = 0.5;
const getippt = new Map<string, string>();             // noch nicht bestaetigte Zahlen: ein Neuzeichnen darf sie nicht loeschen

const leer = (): Zeile => ({ bis: "", bodenart: UNKLASSIFIZIERT, beschreibung: "" });
const text = (v: number | null | undefined) => (v === null || v === undefined ? "" : String(v));
const zahl = (t: string) => (t.trim() === "" ? null : Number(t.trim().replace(",", ".")));

export const formularOffen = () => f !== null && f.sig === S.sig;
/** Gutachten, zu denen von Hand ergänzt werden kann (nicht Standort, nicht Bohrungen der Länder). */
export const istGutachten = (bid: string) => (S.z?.abgleich ?? []).some((a) => a.dokument === Number(bid.split(":")[0]));

function oeffnen(neuesFormular: Omit<Formular, "sig">) {
  f = { sig: S.sig, ...neuesFormular };
  neu();
  requestAnimationFrame(() => document.querySelector<HTMLInputElement>(".von-hand input:not([type=hidden])")?.focus());
}

export function bohrungErgaenzen(dokument: number) {
  const nachbarn = S.z!.bohrungen.filter((b) => b.id.startsWith(`${dokument}:`));
  const gewaehlt = nachbarn.find((b) => b.id === S.bid) ?? nachbarn[nachbarn.length - 1];
  oeffnen({ id: null, nurSchichten: false, dokument, seite: gewaehlt?.seite ?? 1, von: "0", code: "", gok: "", x: "", y: "",
            epsg: nachbarn.find((b) => b.epsg)?.epsg ?? null, endteufe: "", wasser: "", wasserArt: "unbestimmt", zeilen: [leer()] });
}

/** Schichten einer gelesenen Bohrung: beginnt in der ersten Lücke, sonst unter der letzten Schicht. */
export function schichtErgaenzen(b: Bohrung, sch: Schicht[]) {
  const sortiert = [...sch].sort((a, c) => a.von - c.von);
  let tiefe = 0;
  let ende = "";
  for (const s of sortiert) {
    if (s.von > tiefe + 0.01) { ende = String(s.von); break; }
    tiefe = Math.max(tiefe, s.bis);
  }
  oeffnen({ id: b.id, nurSchichten: true, dokument: Number(b.id.split(":")[0]), seite: b.seite ?? 1, von: String(tiefe), code: b.code,
            gok: "", x: "", y: "", epsg: null, endteufe: "", wasser: "", wasserArt: "unbestimmt", zeilen: [{ ...leer(), bis: ende }] });
}

export function eintragAendern(b: Bohrung, sch: Schicht[]) {
  oeffnen({ id: b.id, nurSchichten: false, dokument: Number(b.id.split(":")[0]), seite: b.seite ?? 1, von: text(sch[0]?.von ?? 0), code: b.code,
            gok: text(b.gok), x: text(b.x), y: text(b.y), epsg: b.epsg, endteufe: text(b.von_hand?.endteufe),
            wasser: text(b.von_hand?.grundwasser), wasserArt: b.von_hand?.grundwasser_art ?? "unbestimmt",
            zeilen: sch.map((s, i) => ({ von: i && Math.abs(s.von - sch[i - 1].bis) > 0.001 ? String(s.von) : undefined, bis: String(s.bis), bodenart: s.bodenart, beschreibung: s.beschreibung })) });
}

/** Vor dem Wechsel zu einer anderen Bohrung: Eingetipptes nicht still verwerfen. */
export function formularVerlassen(): boolean {
  if (!formularOffen()) return true;
  const e = f!;
  const angefangen = e.zeilen.some((z) => z.bis.trim() || z.beschreibung.trim()) || (!e.nurSchichten && !!e.code.trim());
  if (angefangen && !confirm("Den angefangenen Eintrag verwerfen?")) return false;
  f = null;
  return true;
}

function schliessen() {
  f = null;
  neu();
}

async function speichern() {
  if (!f) return;
  const e = f;
  // leere letzte Zeile: nicht ausgefuellt, kein Fehler
  const zeilen = e.zeilen.filter((z, i) => i === 0 || z.bis.trim() || z.beschreibung.trim() || z.bodenart !== UNKLASSIFIZIERT);
  const schichten = zeilen.map((z, i) => ({ von: zahl(i ? zeilen[i].von ?? zeilen[i - 1].bis : e.von), bis: zahl(z.bis), bodenart: z.bodenart, beschreibung: z.beschreibung }));
  const ops: Op[] = e.nurSchichten
    ? schichten.map((s) => ({ op: "schicht_ergaenzen", id: e.id!, seite: e.seite, ...s }))
    : [{ op: "bohrung_ergaenzen", ...(e.id ? { id: e.id } : { dokument: e.dokument }), seite: e.seite, code: e.code, gok: zahl(e.gok),
         x: zahl(e.x), y: zahl(e.y), epsg: e.epsg, endteufe: zahl(e.endteufe), grundwasser: zahl(e.wasser), grundwasser_art: e.wasserArt, schichten }];
  if (!(await aendern(ops))) return;                                           // Fehler: das Formular bleibt, wie es ist
  f = null;
  const ziel = e.id ?? S.z!.bohrungen.find((b) => b.von_hand && b.code === e.code.trim().replace(/\s+/g, " "))?.id;
  if (ziel) await bohrungWaehlen(ziel);
  neu();
}

async function seiteHolen(di: number, seite: number) {
  const schluessel = `${S.sig}/${di}/${seite}`;
  if (bild?.schluessel === schluessel || laedt === schluessel) return;
  laedt = schluessel;
  const d = await versuchen(() => api.seite(S.sig, di, seite - 1));
  laedt = "";
  if (d) {
    bild = { schluessel, daten: d };
    neu();
  }
}

// ------------------------------------------------------------------ Teile
function feld(titel: string, inhalt: unknown) {
  return html`<label class="feld"><span>${titel}</span>${inhalt}</label>`;
}

function eingabe(name: "code" | "gok" | "x" | "y" | "endteufe" | "wasser", platz = "", art = "number") {
  return html`<input type=${art} step="0.01" name=${name} placeholder=${platz} .value=${live(f![name])}
    @input=${(e: Event) => { f![name] = (e.target as HTMLInputElement).value; }}>`;
}

function schichtZeilen() {
  const e = f!;
  const setzen = (z: Zeile, name: keyof Zeile) => (ev: Event) => {
    z[name] = (ev.target as HTMLInputElement).value;
    if (name === "bis") neu();                                                 // die naechste Zeile beginnt hier
  };
  const weiter = (i: number) => (ev: KeyboardEvent) => {
    if (ev.key !== "Enter") return;
    ev.preventDefault();
    if (i === e.zeilen.length - 1) e.zeilen.push(leer());
    neu();
    requestAnimationFrame(() => document.querySelectorAll<HTMLInputElement>(".von-hand input[name=bis]")[i + 1]?.focus());
  };
  return html`
    <table class="tabelle">
      <thead><tr><th>von [m]</th><th>bis [m]</th><th>Bodenart</th><th>Beschreibung wie im Gutachten</th><th></th></tr></thead>
      <tbody>${e.zeilen.map((z, i) => html`<tr>
        <td>${i && z.von === undefined ? html`<output class="tief">${e.zeilen[i - 1].bis || "–"}</output>`
          : i ? html`<input type="number" step="0.01" min="0" class="tief" name="von" title="Lücke zur vorigen Schicht" .value=${live(z.von!)} @input=${setzen(z, "von")}>` : html`<input type="number" step="0.01" min="0" class="tief" name="von"
            .value=${live(e.von)} @input=${(ev: Event) => { e.von = (ev.target as HTMLInputElement).value; }}>`}</td>
        <td><input type="number" step="0.01" min="0" class="tief" name="bis" .value=${live(z.bis)} @input=${setzen(z, "bis")} @keydown=${weiter(i)}></td>
        <td><select aria-label="Bodenart" @change=${setzen(z, "bodenart")}>${bodenartOptionen(z.bodenart)}</select></td>
        <td class="beschreibung"><input type="text" name="beschreibung" .value=${live(z.beschreibung)} @input=${setzen(z, "beschreibung")} @keydown=${weiter(i)}></td>
        <td>${e.zeilen.length > 1 ? html`<button class="symbol leise-knopf" title="Zeile entfernen" aria-label=${`Zeile ${i + 1} entfernen`}
          @click=${() => { e.zeilen.splice(i, 1); neu(); }}>✕</button>` : nothing}</td>
      </tr>`)}</tbody>
    </table>
    <button class="link" @click=${() => { e.zeilen.push(leer()); neu(); }}>+ weitere Schicht</button>`;
}

export function vonHandFormular() {
  const e = f!;
  const dok = S.z!.dokumente[e.dokument];
  return html`
    <section class="bohrung-detail von-hand">
      <div class="detail-kopf">
        <h2>${e.nurSchichten ? `${e.code}: Schichten ergänzen` : e.id ? `${e.code}: Angaben ändern` : "Bohrung ergänzen"} ${hilfe("von_hand")}</h2>
        <p class="leise klein">${dok.datei} · Der Eintrag heißt überall „von Hand“ mit dieser Seite und ist danach zu prüfen wie jede gelesene Schicht.</p>
        <div class="felder">
          ${dok.seiten || dok.pdf ? feld("Seite im PDF", html`<input type="number" min="1" max=${dok.seiten ?? nothing} step="1" class="kurz" name="seite" .value=${live(getippt.get("seite") ?? String(e.seite))}
            @input=${(ev: Event) => getippt.set("seite", (ev.target as HTMLInputElement).value)}
            @change=${(ev: Event) => { getippt.delete("seite"); e.seite = Math.min(dok.seiten ?? 1e5, Math.max(1, Math.round(Number((ev.target as HTMLInputElement).value) || 1))); neu(); }}>`) : nothing}
          ${e.nurSchichten ? nothing : html`
            ${feld("Bezeichnung", eingabe("code", "z. B. BK 7", "text"))}
            ${feld("GOK [m NHN]", eingabe("gok", "unbekannt"))}
            ${feld("Rechtswert", eingabe("x", "unbekannt"))}
            ${feld("Hochwert", eingabe("y", "unbekannt"))}
            ${feld("Koordinatensystem (EPSG)", epsgAuswahl(e.epsg, (c) => { e.epsg = c; neu(); }))}
            ${feld("Endteufe [m]", eingabe("endteufe", "automatisch"))}
            ${feld("Grundwasser [m u. GOK]", eingabe("wasser", "keines"))}
            ${feld("Art des Wasserstands", html`<select @change=${(ev: Event) => { e.wasserArt = (ev.target as HTMLSelectElement).value; }}>
              ${WASSER.map(([w, t]) => html`<option value=${w} .selected=${w === e.wasserArt}>${t}</option>`)}</select>`)}`}
        </div>
      </div>
      ${schichtZeilen()}
      ${e.id && !e.nurSchichten ? html`<p class="hinweise">ℹ Nach dem Ändern ist die ganze Bohrung neu zu prüfen.</p>` : nothing}
      <div class="detail-fuss">
        <button class="primaer" @click=${speichern}>${e.id && !e.nurSchichten ? "Änderung übernehmen" : "Ergänzen"}</button>
        <button class="leise-knopf" @click=${schliessen}>Abbrechen</button>
      </div>
    </section>`;
}

/** Die Seite des Gutachtens neben dem Formular: blaettern heisst auch die Seite des Eintrags waehlen. */
export function vonHandSeite() {
  const e = f!;
  const dok = S.z!.dokumente[e.dokument];
  if (!dok.pdf) return html`<aside class="quelle-spalte"></aside>`;
  void seiteHolen(e.dokument, e.seite);
  const d = bild?.schluessel === `${S.sig}/${e.dokument}/${e.seite}` ? bild.daten : null;
  const zu = (n: number) => { e.seite = Math.min(dok.seiten ?? 1e5, Math.max(1, n)); neu(); };
  const g = d ? d.px_je_pt * zoom : 1;
  return html`
    <aside class="quelle-spalte nur-pdf"><div class="pdf-rahmen">
      <div class="pdf-kopf">
        <button class="symbol" title="Vorige Seite" ?disabled=${e.seite <= 1} @click=${() => zu(e.seite - 1)}>‹</button>
        <b>Seite ${e.seite}${dok.seiten ? ` von ${dok.seiten}` : ""}</b>
        <button class="symbol" title="Nächste Seite" ?disabled=${!!dok.seiten && e.seite >= dok.seiten} @click=${() => zu(e.seite + 1)}>›</button>
        <span class="fueller"></span>
        <button class="symbol" title="kleiner" @click=${() => { zoom = Math.max(0.25, zoom / 1.4); neu(); }}>−</button>
        <button class="symbol" title="größer" @click=${() => { zoom = Math.min(1.5, zoom * 1.4); neu(); }}>+</button>
      </div>
      ${!d ? html`<p class="leise klein">Seite wird geladen …</p>` : html`<div class="pdf-seite">
        <div class="pdf-flaeche" style=${`width:${d.breite_pt * g}px;height:${d.hoehe_pt * g}px`}><img src=${d.url} alt=${`Seite ${e.seite}`} draggable="false"></div></div>`}
    </div></aside>`;
}

/** Je Gutachten: wie viele Bohrungen nennt es, wie viele sind im Projekt? */
export function abgleichZeilen() {
  const alle = S.z!.abgleich ?? [];
  return html`${alle.map((a) => html`
    <div class="abgleich klein">
      <label>${alle.length > 1 ? `${a.datei}: ` : ""}Bohrungen im Gutachten
        <input type="number" min="0" step="1" class="tief" placeholder="Zahl" aria-label=${`Bohrungen im Gutachten ${a.datei}`}
          .value=${live(getippt.get(`${S.sig}/${a.dokument}`) ?? text(a.laut_gutachten))}
          @input=${(e: Event) => getippt.set(`${S.sig}/${a.dokument}`, (e.target as HTMLInputElement).value)}
          @change=${(e: Event) => { getippt.delete(`${S.sig}/${a.dokument}`); void aendern([{ op: "bohrungen_im_gutachten", dokument: a.dokument, wert: zahl((e.target as HTMLInputElement).value) }], { leise: true }); }}></label>
      ${hilfe("abgleich")}
      <span class=${a.stimmt === null ? "leise" : a.stimmt ? "ok" : "warn"}>${a.stimmt === null ? "" : a.stimmt ? "✓ " : "⚠ "}${a.text}${a.von_hand ? ` · ${a.von_hand} von Hand ergänzt` : ""}</span>
      <button class="link" @click=${() => bohrungErgaenzen(a.dokument)}>+ Bohrung ergänzen</button>
    </div>`)}`;
}

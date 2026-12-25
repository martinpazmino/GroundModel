// Verlauf des Projekts (D123): was sich geaendert hat, von welchem Wert auf welchen, wo und wann. Eingeklappt neben dem
// Protokoll der Eincheckungen; geladen erst beim Aufklappen und wieder, wenn sich das Projekt geaendert hat.
import { html, nothing } from "lit";
import { api, type Verlauf, type VerlaufEintrag, type VerlaufWert } from "./api";
import { hilfe } from "./hilfe";
import { S, neu, versuchen } from "./store";

const SEITE = 40;                                        // so viele zuerst, der Rest auf Klick
let auf = false;
let zahl = SEITE;
let stand: { sig: string; version: number; v: Verlauf | null } = { sig: "", version: -1, v: null };

async function laden() {
  const sig = S.sig, version = S.z!.version;
  if (stand.sig === sig && stand.version === version) return;
  if (stand.sig !== sig) zahl = SEITE;
  stand = { sig, version, v: stand.sig === sig ? stand.v : null };       // bis die neuen da sind, bleiben die alten stehen
  const v = await versuchen(() => api.verlauf(sig));
  if (v && stand.sig === sig && stand.version === version) {
    stand.v = v;
    neu();
  }
}

function wert(w: VerlaufWert | undefined): string {
  if (w === null || w === undefined || w === "") return "–";
  if (typeof w === "boolean") return w ? "ja" : "nein";
  return typeof w === "number" ? w.toLocaleString("de-DE", { maximumFractionDigits: 3, useGrouping: Math.abs(w) >= 1e4 }) : w;
}

function orte(liste: string[]) {
  const vorn = liste.slice(0, 3).join(" · ");
  return liste.length <= 3 ? vorn : html`<details class="verlauf-orte"><summary>${vorn} und ${liste.length - 3} weitere</summary>${
    liste.slice(3).join(" · ")}</details>`;
}

const zeile = (e: VerlaufEintrag) => html`<li><span class="leise">${e.zeit}</span> ${e.text ?? html`<b>${e.feld}</b>${
  e.orte?.length ? html` · ${orte(e.orte)}` : nothing}
  <div>${wert(e.von)} → <b>${wert(e.auf)}</b></div>`}</li>`;

export function verlaufTeil() {
  if (auf) void laden();
  const v = stand.sig === S.sig ? stand.v : null;
  return html`
    <details class="protokoll verlauf" ?open=${auf} @toggle=${(e: Event) => {
      if (e.target !== e.currentTarget) return;           // die Orte darin klappen fuer sich auf
      auf = (e.currentTarget as HTMLDetailsElement).open;
      neu();
    }}>
      <summary>Verlauf der Änderungen ${hilfe("verlauf")}</summary>
      ${!v ? html`<p class="leise klein">wird geladen …</p>` : v.eintraege.length ? html`
        <ul>${v.eintraege.slice(0, zahl).map(zeile)}</ul>
        ${v.eintraege.length > zahl ? html`<button class="link" @click=${() => { zahl += 200; neu(); }}>ältere zeigen (${v.eintraege.length - zahl})</button>` : nothing}`
        : html`<p class="leise klein">Noch keine Änderung.</p>`}
      ${v?.unlesbar ? html`<p class="warn klein">${v.unlesbar} Zeile(n) des Verlaufs nicht lesbar</p>` : nothing}
    </details>`;
}

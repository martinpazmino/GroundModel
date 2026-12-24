// Auswahl der Bodenart nach Gruppen (Klassen der Normen-Datenbank): Schichttabelle und Eintrag von Hand.
import { html, nothing } from "lit";
import { S } from "./store";

const ARTEN: [string, string][] = [["boden", "Böden"], ["organisch", "Organisch"], ["geologisch", "Geologische Benennung"],
                                   ["fels", "Fels"], ["anthropogen", "Anthropogen"], ["unbekannt", "Nicht klassifiziert"]];

export function bodenartOptionen(gewaehlt: string) {
  const klassen = S.z!.klassen;
  return html`
    ${klassen.some((k) => k.klasse === gewaehlt) ? nothing : html`<option .selected=${true} value=${gewaehlt}>${gewaehlt}</option>`}
    ${ARTEN.map(([art, titel]) => html`
      <optgroup label=${titel}>
        ${klassen.filter((k) => k.art === art).map((k) => html`
          <option value=${k.klasse} .selected=${k.klasse === gewaehlt}>${k.name}${k.din4023 ? ` (${k.din4023})` : ""}</option>`)}
      </optgroup>`)}`;
}

// Wert eines Eingabefelds: zeigt den gueltigen Stand, laesst aber stehen, was gerade getippt wird.
//
// Die Seite zeichnet sich oft neu (eine Meldung laeuft ab, ein anderes Feld ist gespeichert, der Viewer meldet sich).
// live() schreibt dabei jedes Mal den gespeicherten Wert ins Feld: eine halb getippte GOK war weg und wurde auch nicht
// gespeichert, aus "10.05" m wahrer Laenge wurde beim Tippen 105 (nach "10.0" stand wieder "10" im Feld).
import { directive, Directive, PartType, type PartInfo, type PropertyPart } from "lit/directive.js";
import { setCommittedValue } from "lit/directive-helpers.js";
import { noChange } from "lit";
import { S } from "./store";

class Feldwert extends Directive {
  private feld?: HTMLInputElement;
  private getippt = false;
  private gehoertZu = "";

  constructor(teil: PartInfo) {
    super(teil);
    if (teil.type !== PartType.PROPERTY) throw new Error("feldwert() gehört an .value");
  }

  render(wert: number | string | null | undefined, _gehoertZu: string) {
    return wert === null || wert === undefined || Number.isNaN(wert) ? "" : String(wert);
  }

  override update(teil: PropertyPart, [wert, gehoertZu]: Parameters<this["render"]>) {
    if (!this.feld) {
      this.feld = teil.element as HTMLInputElement;
      this.feld.addEventListener("input", () => { this.getippt = true; });
      // bestaetigt (Enter, Tab, Klick daneben): ab jetzt gilt, was gespeichert ist - auch wenn der Server ablehnt
      this.feld.addEventListener("change", () => { this.getippt = false; }, { capture: true });
      // verlassen; nicht beim Wechsel zu einem anderen Fenster (dort steht vielleicht das Gutachten)
      this.feld.addEventListener("blur", () => { if (document.activeElement !== this.feld) this.getippt = false; });
    }
    const zu = `${S.sig}/${gehoertZu}`;
    const selbes = zu === this.gehoertZu;
    this.gehoertZu = zu;
    if (this.getippt && selbes) return noChange;
    this.getippt = false;
    const neu = this.render(wert, gehoertZu);
    if (neu === this.feld.value) return noChange;
    setCommittedValue(teil);                                                    // lit vergleicht sonst mit dem zuletzt gesetzten Wert
    return neu;
  }
}

/** Fuer .value: wert = gueltiger Stand; gehoertZu = was das Feld zeigt (z. B. "0:3/gok"). Zeigt dasselbe Feld danach
 *  etwas anderes (andere Bohrung, andere Zeile), wandert nichts Getipptes mit. */
export const feldwert = directive(Feldwert);

// Daten für den Abschnitt „Praxisbeispiel“ auf /wissen/iab-tiny-house.
// Nur echte, belegte Zahlen eines Hauses eintragen. Solange hier null steht, bleibt der Abschnitt unsichtbar.

export interface Praxisbeispiel {
  region: string;
  modell: string;
  zeitraum: string; // z. B. „Mai bis Oktober 2026“
  vermieteteNaechte: number;
  buchbareNaechte: number;
  einnahmen: number; // Mieteinnahmen im Zeitraum, €
  pacht: number; // Stellplatzpacht im Zeitraum, €
  auszahlung: number; // tatsächlich an den Investor ausgezahlt, €
  fotos: Array<{ src: string; alt: string }>;
  zitat?: { text: string; name: string };
  // Beides muss true sein, sonst wird nichts angezeigt.
  belegeGeprueft: boolean;
  zustimmungKaeufer: boolean;
}

export const PRAXISBEISPIEL: Praxisbeispiel | null = null;

/** Belegung in Prozent, gerundet. */
export function belegung(p: Pick<Praxisbeispiel, "vermieteteNaechte" | "buchbareNaechte">): number {
  return Math.round((p.vermieteteNaechte / p.buchbareNaechte) * 100);
}

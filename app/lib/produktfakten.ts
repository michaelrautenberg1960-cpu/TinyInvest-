// Zentrale Produktfakten mit Quelle und Prüfstatus.
// Seiten nur über nutzbareFakten() bedienen, nie direkt aus PRODUKTFAKTEN.
// Nicht hier pflegen: Maße, Trailer und Preise (konfigurator-data.ts), Steuerzahlen (iab-facts.ts).

export type FaktStatus = "bestaetigt" | "herstellerangabe" | "eigene_berechnung" | "unbestaetigt";

// "gezeigtes_haus": nur auf Aufnahmen gesehen, sagt nichts über die Serienausstattung.
export type FaktGeltung = "serie" | "gezeigtes_haus";

export interface ProduktFakt {
  id: string;
  bauteil: string;
  angabe: string;
  geltung: FaktGeltung;
  status: FaktStatus;
  quelle: string;
  offen?: string;
}

// Foto-Nummern: Reihenfolge der 20 Werkstattfotos vom 14.12.2026. Video: gleicher Tag, 36 s.
// Video und Foto 13 zeigen das Escape 840 (bestätigt 14.12.2026), nicht das Escape 660. Übrige Fotos: Modell offen.
export const PRODUKTFAKTEN: ProduktFakt[] = [
  // Auf den Aufnahmen eindeutig zu sehen
  { id: "rahmen", bauteil: "Konstruktion", angabe: "Holzrahmenbau mit Folienlage", geltung: "gezeigtes_haus", status: "bestaetigt", quelle: "Fotos 6, 7" },
  { id: "fassade", bauteil: "Fassade", angabe: "Schwarzes Profilblech mit Holzflächen", geltung: "gezeigtes_haus", status: "bestaetigt", quelle: "Fotos 7, 8, Video", offen: "Ist das sichtbare Holz Thermowood, wie auf der Website genannt?" },
  { id: "fahrgestell", bauteil: "Fahrgestell", angabe: "Trailer von Vlemmix", geltung: "gezeigtes_haus", status: "bestaetigt", quelle: "Fotos 12, 13", offen: "Foto 19 zeigt drei Achsen, Foto 13 offenbar zwei. Welches Modell zeigt Foto 19?" },
  { id: "fensterprofile", bauteil: "Fenster und Türen", angabe: "Profile von GEALAN", geltung: "gezeigtes_haus", status: "bestaetigt", quelle: "Fotos 2, 3, Video" },
  { id: "schliesszylinder", bauteil: "Türschloss", angabe: "Schließzylinder von dormakaba", geltung: "gezeigtes_haus", status: "bestaetigt", quelle: "Foto 5" },
  { id: "innenverkleidung", bauteil: "Innenraum", angabe: "Wände und Decke mit Holz verkleidet", geltung: "gezeigtes_haus", status: "bestaetigt", quelle: "Fotos 9, 16, 17, Video" },
  { id: "kueche", bauteil: "Küche", angabe: "Küchenzeile mit Spüle, Schränken und Arbeitsplatte", geltung: "gezeigtes_haus", status: "bestaetigt", quelle: "Foto 17, Video", offen: "Kochfeld und Kühlschrank sind nicht zu sehen. Was gehört zur „kompletten Küche“?" },
  { id: "bad", bauteil: "Bad", angabe: "Duschkabine, Waschbecken und Warmwasserspeicher", geltung: "gezeigtes_haus", status: "bestaetigt", quelle: "Foto 17, Video" },
  { id: "loft", bauteil: "Schlafbereich", angabe: "Schlafloft mit Seilgeländer", geltung: "gezeigtes_haus", status: "bestaetigt", quelle: "Foto 16, Video" },
  { id: "aufstieg", bauteil: "Aufstieg zum Loft", angabe: "Treppe mit Stauraum oder Leiter", geltung: "gezeigtes_haus", status: "bestaetigt", quelle: "Fotos 16, 17, Video", offen: "Welche Ausführung gehört zu welchem Modell?" },

  // Serienausstattung: Einträge mit "unbestaetigt" sind offen oder widersprüchlich
  { id: "toilette", bauteil: "Toilette", angabe: "Kassettentoilette", geltung: "serie", status: "bestaetigt", quelle: "Konfigurator, Preisliste ab 14.09.2026, bestätigt 14.12.2026" },
  { id: "toilette-option", bauteil: "Toilette, andere Ausführung", angabe: "Spültoilette möglich, empfohlen wird die Kassettentoilette", geltung: "serie", status: "bestaetigt", quelle: "Bestätigt 14.12.2026, Video", offen: "Aufpreis und nötige Anschlüsse?" },
  { id: "klima", bauteil: "Klimaanlage", angabe: "GREE 9000BTU Inverter", geltung: "serie", status: "unbestaetigt", quelle: "Konfigurator, Außengerät von GREE auf Foto 1", offen: "Leistung auf den Aufnahmen nicht ablesbar. Datenblatt nötig." },
  { id: "holzofen", bauteil: "Holzofen", angabe: "SG50", geltung: "serie", status: "unbestaetigt", quelle: "Seite „Tiny House kaufen“", offen: "Auf keiner Aufnahme zu sehen. Serienmäßig?" },
  { id: "wandheizung", bauteil: "Elektrischer Wandheizkörper", angabe: "Im gezeigten Haus montiert", geltung: "serie", status: "unbestaetigt", quelle: "Foto 9, Video", offen: "Serienmäßig? Steht bisher nicht auf der Website." },
  { id: "schlafsofa", bauteil: "Schlafsofa", angabe: "JSK Extendable", geltung: "serie", status: "unbestaetigt", quelle: "Konfigurator", offen: "Auf den Kartons in der Halle steht „Juvre“. Welches wird geliefert?" },
  { id: "verglasung", bauteil: "Verglasung", angabe: "Doppelt verglast, LOW-E", geltung: "serie", status: "unbestaetigt", quelle: "Seite „Tiny House kaufen“", offen: "Auf den Aufnahmen nicht prüfbar. Datenblatt nötig." },
  { id: "daemmung", bauteil: "Dämmung", angabe: "Material und Stärke unbekannt", geltung: "serie", status: "unbestaetigt", quelle: "Keine", offen: "Welches Material, welche Stärke, welcher U-Wert?" },
  { id: "solar", bauteil: "Solaranlage (Off-Grid)", angabe: "Victron-System", geltung: "serie", status: "unbestaetigt", quelle: "Seite „Tiny House kaufen“", offen: "Auf keiner Aufnahme zu sehen. Leistung und Speichergröße?" },
];

/** Fakten, die auf Seiten erscheinen dürfen. "gezeigtes_haus" nur zusammen mit den Aufnahmen verwenden. */
export function nutzbareFakten(geltung: FaktGeltung): ProduktFakt[] {
  return PRODUKTFAKTEN.filter((f) => f.geltung === geltung && f.status !== "unbestaetigt");
}

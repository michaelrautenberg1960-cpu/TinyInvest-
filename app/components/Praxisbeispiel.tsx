import Image from "next/image";
import { eur } from "@/app/lib/iab-facts";
import { PRAXISBEISPIEL, belegung, type Praxisbeispiel as Daten } from "@/app/lib/praxisbeispiel";

export default function Praxisbeispiel() {
  const daten = PRAXISBEISPIEL as Daten | null;
  const p = daten && daten.belegeGeprueft && daten.zustimmungKaeufer ? daten : null;

  // Platzhalter nur in der lokalen Entwicklung, nie im veröffentlichten Build.
  if (!p && process.env.NODE_ENV === "production") return null;

  const werte: Array<[string, string]> = [
    ["Region", p ? p.region : "[x]"],
    ["Modell", p ? p.modell : "[x]"],
    ["Zeitraum", p ? p.zeitraum : "[x]"],
    ["Belegung", p ? `${belegung(p)} % (${p.vermieteteNaechte} von ${p.buchbareNaechte} Nächten)` : "[x] %"],
    ["Mieteinnahmen", p ? eur(p.einnahmen) : "[x] €"],
    ["Stellplatzpacht", p ? eur(p.pacht) : "[x] €"],
  ];

  return (
    <div>
      <h2 className="text-2xl font-black text-gray-900 mb-4 tracking-tight">Praxisbeispiel: So lief die Vermietung bei einem Käufer</h2>
      <div className="border border-gray-100 rounded-2xl overflow-hidden">
        <dl className="divide-y divide-gray-100">
          {werte.map(([label, wert]) => (
            <div key={label} className="flex justify-between gap-6 px-5 py-3 text-sm">
              <dt className="text-gray-500">{label}</dt>
              <dd className="font-semibold text-gray-900 text-right">{wert}</dd>
            </div>
          ))}
          <div className="flex justify-between gap-6 px-5 py-4 text-sm bg-green-50">
            <dt className="text-green-800 font-semibold">Auszahlung an den Käufer</dt>
            <dd className="font-black text-green-800 text-right">{p ? eur(p.auszahlung) : "[x] €"}</dd>
          </div>
        </dl>
      </div>

      {p && p.fotos.length > 0 && (
        <div className="grid sm:grid-cols-2 gap-4 mt-4">
          {p.fotos.map((f) => (
            <div key={f.src} className="relative rounded-2xl overflow-hidden" style={{ aspectRatio: "4/3" }}>
              <Image src={f.src} alt={f.alt} fill className="object-cover" sizes="(max-width: 640px) 100vw, 384px" />
            </div>
          ))}
        </div>
      )}

      {p?.zitat && (
        <blockquote className="border-l-4 border-green-600 pl-5 mt-6">
          <p className="text-gray-700 text-base leading-relaxed">„{p.zitat.text}“</p>
          <footer className="text-gray-500 text-sm mt-2">{p.zitat.name}</footer>
        </blockquote>
      )}

      <p className="text-gray-500 text-[13px] leading-relaxed mt-4">
        Einzelfall, keine Garantie. Belegung und Einnahmen hängen von Standort, Saison und Preis ab. Alle Werte vor Steuern.
      </p>
    </div>
  );
}

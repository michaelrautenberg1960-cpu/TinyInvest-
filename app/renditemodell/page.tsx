import { BASE_OG } from "@/app/lib/og";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import SubPageHeader from "../components/SubPageHeader";
import RenditeRechner from "../components/RenditeRechner";
import ModalButton from "../components/ModalButton";
import Link from "next/link";
import Image from "next/image";
import { winWinModel } from "../components/data";
import { SEO_JAHR, STEUEREFFEKT_RUND } from "@/app/lib/iab-facts";

const AKTUALISIERT = "2026-12-06";

const faqItems = [
  {
    question: "Wie funktioniert das Tiny House Renditemodell?",
    answer: "Sie kaufen das Tiny House und erzielen als Eigentümer Mieteinnahmen im eigenen gewerblichen Betrieb. Ein lokaler Host-Partner übernimmt auf Wunsch Reinigung, Check-in und Pflege, TinyInvest Buchungsplattform und Marketing. Nach Abzug der Stellplatzpacht werden die Einnahmen aufgeteilt: 40 % Investor, 45 % Host, 15 % Plattform.",
  },
  {
    question: "Welche Rendite bringt ein Tiny House?",
    answer: "Im Rechenbeispiel (Escape 660 On-Grid, 74.700 € netto, 120 € pro Nacht, 60 % Belegung) bleiben nach Pacht und Aufteilung rund 793 € pro Monat bzw. rund 9.500 € pro Jahr für den Investor. Das entspricht etwa 12,7 % pro Jahr vor Steuern. Das ist eine Beispielrechnung auf Basis von Erfahrungswerten, keine Garantie – Belegung und Preis hängen vom Standort ab.",
  },
  {
    question: "Wie wirkt sich der §7g-Steuereffekt auf die Rendite aus?",
    answer: `Bei Betrieben mit Gewinneinkünften können IAB, Sonder-AfA und degressive AfA die Steuerlast in Vorjahr und Kaufjahr senken – im Beispiel mit 42 % Grenzsteuersatz um rund ${STEUEREFFEKT_RUND}. Der größte Teil davon ist eine Steuerstundung: Die Liquidität fließt früher zurück, später fällt entsprechend weniger Abschreibung an.`,
  },
  {
    question: "Welche Kosten werden von den Mieteinnahmen abgezogen?",
    answer: "Vor der Aufteilung wird die Stellplatzpacht abgezogen (im Beispiel 2.500 € pro Jahr). Reinigung und Gästebetreuung trägt der Host aus seinem Anteil, Buchungsplattform und Marketing TinyInvest aus seinem. Versicherung und Steuern auf Ihre Einnahmen sind im Beispiel nicht enthalten.",
  },
  {
    question: "Wie kann ich die Rendite für mein Tiny House selbst berechnen?",
    answer: "Mit dem Rendite-Rechner auf dieser Seite: Kaufpreis, Auslastung, Nachtpreis und Steuersatz anpassen und den monatlichen Cashflow sowie den Steuereffekt sofort sehen. Die Ergebnisse sind unverbindliche Beispielrechnungen.",
  },
];

export const metadata = {
  title: `Tiny House Rendite ${SEO_JAHR}: So rechnet sich das Modell`,
  description: "Tiny House Rendite im Beispiel: ~793 €/Monat Auszahlung, ~12,7 % p.a. vor Steuern plus §7g-Steuereffekt. Aufteilung, Rechner & Risiken transparent erklärt.",
  keywords: "tiny house rendite, tiny house IRR, §7g rendite berechnen, tiny house mieteinnahmen, ferienhausrendite 2026",
  alternates: {
    canonical: "https://tinyhouse.investments/renditemodell",
  },
  openGraph: {
    ...BASE_OG,
    type: "website",
    title: `Tiny House Rendite ${SEO_JAHR}: So rechnet sich das Modell`,
    description: "Tiny House Rendite im Beispiel: ~793 €/Monat Auszahlung, ~12,7 % p.a. vor Steuern plus §7g-Steuereffekt. Aufteilung, Rechner & Risiken transparent erklärt.",
    url: "https://tinyhouse.investments/renditemodell",
  },
};

const pageSchemas = [
  {
    "@context": "https://schema.org",
    "@type": "Article",
    "headline": `Tiny House Renditemodell ${SEO_JAHR}: Mieteinnahmen & §7g-Steuereffekt`,
    "description": "Wie Mieteinnahmen, Pacht und Aufteilung bei einem Tiny House Investment funktionieren – mit Rechner und Beispiel.",
    "url": "https://tinyhouse.investments/renditemodell",
    "inLanguage": "de-DE",
    "dateModified": AKTUALISIERT,
    "author": { "@type": "Organization", "name": "TinyInvest", "url": "https://tinyhouse.investments" },
    "publisher": {
      "@type": "Organization",
      "name": "TinyInvest",
      "logo": { "@type": "ImageObject", "url": "https://tinyhouse.investments/logo1.png" },
    },
    "image": "https://tinyhouse.investments/images/og-tinyinvest.jpg",
  },
  {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    "itemListElement": [
      { "@type": "ListItem", "position": 1, "name": "Home", "item": "https://tinyhouse.investments" },
      { "@type": "ListItem", "position": 2, "name": "Renditemodell", "item": "https://tinyhouse.investments/renditemodell" },
    ],
  },
  {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqItems.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: { "@type": "Answer", text: item.answer },
    })),
  },
];

export default function RenditeModellPage() {
  return (
    <main className="bg-white min-h-screen">
      <Navbar variant="sub" />
      {pageSchemas.map((schema, i) => (
        <script key={i} type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      ))}

      <SubPageHeader
        badge="Renditemodell · Win-Win-Win"
        title="Tiny House Renditemodell: Wie Ihr Kapital arbeitet"
        updated={AKTUALISIERT}
        subtitle="Als Eigentümer erzielen Sie Mieteinnahmen im eigenen gewerblichen Betrieb. Lokale Partner übernehmen auf Wunsch den Betrieb. Jeder hat einen klaren Anreiz."
        img="/images/outside/tiny-house-escape-hero.webp"
      />

      {/* KPI bar */}
      <section className="bg-gray-950 border-b border-gray-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {[
              { value: "40 %", label: "Investor-Anteil", sub: "der Einnahmen nach Stellplatzpacht" },
              { value: "~12,7 %", label: "Rendite p.a.*", sub: "*vor Steuern, Beispielrechnung, keine Garantie" },
              { value: "≈ 793 €", label: "Monatl. Auszahlung", sub: "Bei 60 % Belegung · 120 €/Nacht (Beispiel)" },
              { value: "≈ 26,7 K€", label: "§7g-Steuereffekt", sub: "Vorjahr + Kaufjahr bei 42 % (Einzelfall, abhängig von Steuersatz)" },
            ].map((s) => (
              <div key={s.label} className="text-center">
                <p className="font-data text-2xl font-black text-green-400">{s.value}</p>
                <p className="text-[11px] font-bold text-white mt-1">{s.label}</p>
                <p className="text-[10px] text-gray-500 mt-0.5">{s.sub}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Win-Win-Win Cards */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <span className="text-green-700 font-semibold text-xs uppercase tracking-widest">Das Modell</span>
            <h2 className="text-2xl sm:text-3xl font-black text-gray-900 mt-2 tracking-tight">
              Das Win-Win-Win Prinzip der Tiny House Rendite
            </h2>
            <p className="text-gray-500 text-sm mt-3 max-w-xl mx-auto">
              Drei Parteien profitieren — jede mit einem klaren Anreiz. Das macht das Modell nachhaltig und langfristig stabil.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-16">
            {winWinModel.map((party) => (
              <div key={party.party} className={`rounded-2xl p-7 border-2 ${party.color}`}>
                <div className="text-4xl mb-3">{party.icon}</div>
                <div className={`font-data text-3xl font-black mb-1 ${party.textColor}`}>{party.percent}</div>
                <h3 className="text-base font-black text-gray-900 mb-2">{party.party}</h3>
                <p className="text-gray-600 text-[13px] leading-relaxed mb-3">{party.role}</p>
                <div className="bg-white/60 rounded-xl p-3">
                  <p className="text-[11px] text-gray-500 italic">{party.motivation}</p>
                </div>
              </div>
            ))}
          </div>

          {/* Example calculation */}
          <div className="bg-gray-900 rounded-2xl p-8 md:p-10 text-white">
            <div className="text-center mb-8">
              <p className="text-[11px] text-gray-400 uppercase tracking-widest font-semibold mb-2">Beispielrechnung</p>
              <h3 className="text-xl font-black">Escape 660 On-Grid 74.700 € · 120 €/Nacht · 60 % Auslastung</h3>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-8">
              <div>
                <h4 className="text-green-400 font-bold mb-4 text-[11px] uppercase tracking-wider">Monatlicher Umsatz</h4>
                <div className="space-y-2.5">
                  {[
                    { label: "18 Nächte × 120 €",            value: "2.190 €",  bold: false },
                    { label: "Stellplatzpacht (2.500 €/Jahr)", value: "− 208 €",  bold: false },
                    { label: "Host (45 % vom Rest)",          value: "− 892 €",  bold: false },
                    { label: "Plattform (15 % vom Rest)",     value: "− 297 €",  bold: false },
                    { label: "Investor (40 % vom Rest)",      value: "= 793 €",  bold: true },
                  ].map((row) => (
                    <div key={row.label} className={`flex justify-between py-2 border-b border-white/10 ${row.bold ? "text-green-400 font-bold text-base" : "text-gray-300 text-[13px]"}`}>
                      <span>{row.label}</span>
                      <span className="font-data">{row.value}</span>
                    </div>
                  ))}
                </div>
              </div>
              <div>
                <h4 className="text-green-400 font-bold mb-4 text-[11px] uppercase tracking-wider">Vorjahr + Kaufjahr</h4>
                <div className="space-y-2.5">
                  {[
                    { label: "Mietauszahlung (p.a.)", value: "+ 9.512 €",  bold: false },
                    { label: "IAB (Vorjahr)",          value: "+ 15.700 €", bold: false },
                    { label: "Sonder-AfA + deg. AfA",  value: "+ 11.000 €", bold: false },
                    { label: "Gesamt Liquidität",      value: "≈ 36.200 €", bold: true },
                  ].map((row) => (
                    <div key={row.label} className={`flex justify-between py-2 border-b border-white/10 ${row.bold ? "text-green-400 font-bold text-base" : "text-gray-300 text-[13px]"}`}>
                      <span>{row.label}</span>
                      <span className="font-data">{row.value}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-center">
              <div className="bg-white/10 rounded-2xl p-5">
                <p className="text-gray-400 text-[10px] mb-1">Investiert</p>
                <p className="font-data text-2xl font-black text-white">74.700 €</p>
              </div>
              <div className="bg-white/10 rounded-2xl p-5">
                <p className="text-gray-400 text-[10px] mb-1">Effektiv nach Steuer</p>
                <p className="font-data text-2xl font-black text-green-400">≈ 48.000 €</p>
              </div>
              <div className="bg-green-600 rounded-2xl p-5">
                <p className="text-green-200 text-[10px] mb-1">Rendite vor Steuern</p>
                <p className="font-data text-2xl font-black text-white">~12,7 %</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* RenditeRechner */}
      <section className="py-20 bg-gray-50 border-t border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-10">
            <span className="text-green-700 font-semibold text-xs uppercase tracking-widest">Interaktiver Rechner</span>
            <h2 className="text-2xl font-black text-gray-900 mt-2 tracking-tight">Persönlichen Cashflow berechnen</h2>
            <p className="text-gray-500 text-sm mt-2">Passe Kaufpreis, Auslastung und Steuersatz an deine Situation an.</p>
          </div>
          <RenditeRechner />
        </div>
      </section>

      {/* Passives Einkommen */}
      <section className="py-16 bg-white border-t border-gray-100">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl font-black text-gray-900 mb-4 tracking-tight">Tiny House als Quelle für passives Einkommen</h2>
          <p className="text-gray-700 text-base leading-relaxed mb-5">
            Ein Tiny House ist eine der wenigen Sachwertanlagen, die echtes tiny house passive einkommen generieren – ohne operativen Aufwand. Durch das Betreibermodell lokaler Partner von lokale Partner übernimmt ein professioneller Betreiber alle Aufgaben: Standortvermittlung, Buchungsmanagement, Gästebetreuung und Instandhaltung. Von den Einnahmen wird zuerst die Stellplatzpacht (max. 2.500 €/Jahr) abgezogen, vom Rest erhält der Investor 40 % monatlich ausgezahlt.
          </p>
          <p className="text-gray-700 text-base leading-relaxed">
            Wer ein Tiny House vermieten und Geld verdienen möchte, profitiert dabei von zwei Hebeln gleichzeitig: dem laufenden Cashflow aus der Vermietung und dem §7g-Steuereffekt, der in Vorjahr und Kaufjahr das gebundene Kapital um rund 26.700 € reduziert (On-Grid, 42 % Steuersatz). Die laufende Rendite liegt in der Beispielrechnung bei rund 12,7 % p.a. vor Steuern – deutlich über dem, was klassische Immobilien oder REITs realistisch erzielen.
          </p>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-16 bg-white border-t border-gray-100">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl font-black text-gray-900 mb-8 tracking-tight">Häufige Fragen zur Tiny House Rendite</h2>
          <div className="space-y-3">
            {faqItems.map((item, i) => (
              <div key={i} className="bg-gray-50 border border-gray-100 rounded-2xl p-6">
                <h3 className="font-black text-gray-900 text-[14px] mb-2">{item.question}</h3>
                <p className="text-gray-500 text-[13px] leading-relaxed">{item.answer}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Risk disclosure */}
      <section className="py-12 bg-white border-t border-gray-100">
        <div className="max-w-3xl mx-auto px-4">
          <div className="bg-amber-50 border border-amber-100 rounded-2xl p-6">
            <p className="text-[10px] text-amber-700 font-bold uppercase tracking-widest mb-2">⚠ Risikohinweis</p>
            <p className="text-[12px] text-amber-800 leading-relaxed">
              Alle Rendite- und Cashflow-Angaben sind Projektionen auf Basis historischer Belegungsdaten und stellen keine Garantie zukünftiger Erträge dar.
              Investitionen in Sachwerte sind mit wirtschaftlichen Risiken verbunden. Bitte konsultieren Sie vor einer Investitionsentscheidung einen
              unabhängigen Finanz- und Steuerberater.
            </p>
          </div>
        </div>
      </section>

      {/* Bottom CTA */}
      <section className="py-16 bg-gray-50 border-t border-gray-100">
        <div className="max-w-2xl mx-auto px-4 text-center">
          <p className="text-[11px] text-gray-400 uppercase tracking-widest font-semibold mb-3">Bereit zum nächsten Schritt?</p>
          <h3 className="text-2xl font-black text-gray-900 mb-4 tracking-tight">Vollständiges Investor-Paket anfordern</h3>
          <p className="text-gray-500 text-sm mb-6">
            Produktunterlagen, Beispielrechnung und allgemeines §7g-Factsheet – für das Gespräch mit Ihrem Steuerberater.
          </p>
          <div className="flex flex-wrap gap-3 justify-center">
            <ModalButton className="bg-green-700 hover:bg-green-800 text-white font-bold px-8 py-3.5 rounded-full text-sm transition-all shadow-sm">
              🔐 Unterlagen anfordern →
            </ModalButton>
            <Link href="/steuervorteil" className="border border-gray-200 text-gray-600 hover:border-green-300 hover:text-green-700 font-semibold px-6 py-3.5 rounded-full text-sm transition-all">
              §7g-Analyse lesen →
            </Link>
          </div>
          <div className="mt-8 border-t border-gray-100 pt-8">
            <p className="text-[10px] text-gray-400 uppercase tracking-widest font-bold mb-4">Weiterführende Artikel</p>
            <Link href="/tiny-house-als-kapitalanlage" className="group flex items-center gap-4 bg-white border border-gray-100 rounded-2xl p-4 hover:border-green-200 hover:shadow-sm transition-all text-left mb-3">
              <div className="relative w-14 h-14 rounded-xl overflow-hidden flex-shrink-0">
                <Image src="/images/outside/tiny-house-escape-hero.webp" alt="Kapitalanlage" fill className="object-cover group-hover:scale-105 transition-transform duration-300" priority sizes="(max-width: 768px) 100vw, 896px" />
              </div>
              <div>
                <span className="text-[10px] bg-green-100 text-green-700 font-bold px-2 py-0.5 rounded-full">Flagship-Guide</span>
                <p className="font-black text-gray-900 text-[13px] mt-1 group-hover:text-green-700 transition-colors">Tiny House als Kapitalanlage 2026 →</p>
                <p className="text-gray-400 text-[11px]">Vergleich, 3 Renditesäulen, Risiken</p>
              </div>
            </Link>
            <Link href="/wissen/afa-abschreibung" className="group flex items-center gap-4 bg-white border border-gray-100 rounded-2xl p-4 hover:border-green-200 hover:shadow-sm transition-all text-left mb-3">
              <div className="relative w-14 h-14 rounded-xl overflow-hidden flex-shrink-0">
                <Image src="/images/outside/tiny-house-escape-sachwert.webp" alt="§7g AfA Abschreibung" fill className="object-cover group-hover:scale-105 transition-transform duration-300" priority sizes="(max-width: 768px) 100vw, 896px" />
              </div>
              <div>
                <span className="text-[10px] bg-green-100 text-green-700 font-bold px-2 py-0.5 rounded-full">Steuer-Guide</span>
                <p className="font-black text-gray-900 text-[13px] mt-1 group-hover:text-green-700 transition-colors">§7g AfA & Abschreibung erklärt →</p>
                <p className="text-gray-400 text-[11px]">IAB, Sonder-AfA, degressive AfA im Detail</p>
              </div>
            </Link>
            <Link href="/wissen/tiny-house-als-rendite" className="group flex items-center gap-4 bg-white border border-gray-100 rounded-2xl p-4 hover:border-green-200 hover:shadow-sm transition-all text-left">
              <div className="relative w-14 h-14 rounded-xl overflow-hidden flex-shrink-0">
                <Image src="/images/outside/tiny-house-renditeobjekt-aussen.webp" alt="Tiny House Rendite Cashflow" fill className="object-cover group-hover:scale-105 transition-transform duration-300" priority sizes="(max-width: 768px) 100vw, 896px" />
              </div>
              <div>
                <span className="text-[10px] bg-green-100 text-green-700 font-bold px-2 py-0.5 rounded-full">Cashflow-Guide</span>
                <p className="font-black text-gray-900 text-[13px] mt-1 group-hover:text-green-700 transition-colors">Tiny House Rendite & Cashflow →</p>
                <p className="text-gray-400 text-[11px]">5-Jahres-Modell, IRR, Mieteinnahmen</p>
              </div>
            </Link>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}

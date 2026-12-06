import { BASE_OG } from "@/app/lib/og";
import Navbar from "../../components/Navbar";
import Footer from "../../components/Footer";
import ModalButton from "../../components/ModalButton";
import Link from "next/link";
import Image from "next/image";
import { IAB_BEISPIEL as B, eur } from "@/app/lib/iab-facts";
import { DELIVERY_TERM } from "@/app/konfigurator/konfigurator-data";

const URL = "https://tinyhouse.investments/wissen/tiny-house-investment-einsteiger";
const STAND = "2026-12-06";

// Standard-Rechenbeispiel (Preisregeln ab 14.09.2026): On-Grid, 60 % Belegung, 120 €/Nacht,
// Pacht 2.500 €/Jahr vor Aufteilung, Investor 40 %.
const KAUFPREIS = 74_700;
const UMSATZ = Math.round(365 * 0.6 * 120);
const PACHT = 2_500;
const INVESTOR_JAHR = (UMSATZ - PACHT) * 0.4;
const INVESTOR_MONAT = INVESTOR_JAHR / 12;
const RENDITE = ((INVESTOR_JAHR / KAUFPREIS) * 100).toFixed(1).replace(".", ",");

const link = "text-green-700 font-semibold underline underline-offset-2";

const BRAUCHST = [
  {
    titel: "Kapital oder Finanzierung",
    text: "Ab 74.700 € netto (On-Grid) bzw. 83.400 € netto (Off-Grid), komplett ausgestattet, inklusive Transport und Aufstellung. Eigenkapital, Kredit oder Leasing sind möglich.",
    href: "/wissen/tiny-house-finanzierung",
    linkText: "Finanzierung",
  },
  {
    titel: "Das passende Modell",
    text: "On-Grid braucht einen vorhandenen Netzanschluss am Standort. Off-Grid-Modelle mit Solarbetrieb sind flexibler in der Standortwahl.",
    href: "/konfigurator",
    linkText: "Konfigurator",
  },
  {
    titel: "Einen Stellplatz",
    text: "Du brauchst kein eigenes Grundstück. Das Haus steht bei einem Host-Partner, der dafür eine Stellplatzpacht von maximal 2.500 € im Jahr erhält.",
    href: "/wissen/tiny-house-standorte",
    linkText: "Standorte",
  },
  {
    titel: "Die Genehmigung",
    text: "Genehmigt wird in der Regel nicht das Haus auf dem Trailer, sondern der Stellplatz und seine Nutzung. Zuständig ist die Gemeinde.",
    href: "/wissen/tiny-house-genehmigung",
    linkText: "Genehmigung",
  },
  {
    titel: "Jemanden für den Betrieb",
    text: "Vermietung, Reinigung und Gästekommunikation übernehmen lokale Partner. Du erhältst monatlich deinen Anteil und eine Abrechnung.",
    href: "/so-funktioniert-es",
    linkText: "So funktioniert es",
  },
  {
    titel: "Steuerberater und Versicherung",
    text: "Ob IAB und Sonder-AfA in deinem Fall greifen, klärt dein eigener Steuerberater. Dazu kommt eine Versicherung für das Haus.",
    href: "/wissen/steuerberater-finden",
    linkText: "Steuerberater finden",
  },
];

const SCHRITTE = [
  ["Ziel klären", "Willst du vor allem laufende Einnahmen, einen Steuereffekt oder beides? Davon hängt ab, wie du kaufst und finanzierst."],
  ["Mit dem Steuerberater sprechen", "Prüfen lassen, ob du einen Betrieb mit Gewinneinkünften hast und IAB und Sonder-AfA nutzen kannst."],
  ["Modell und Standort wählen", "On-Grid oder Off-Grid, dazu ein Host-Standort mit Nachfrage. Bei On-Grid wird der Netzanschluss vor der Bestellung geprüft."],
  ["Bestellen", `Angebot im Konfigurator erstellen. Zahlung: 50 % bei Auftragsbestätigung, 50 % bei Versand ab Werk. ${DELIVERY_TERM}.`],
  ["Vermieten lassen", "Aufstellung, Listing auf Buchungsplattformen, erste Gäste. Ab dann kommt monatlich dein Anteil."],
];

const faqItems = [
  {
    question: "Lohnt sich ein Tiny House als Investment?",
    answer: `Für Anleger, die laufende Einnahmen aus einem Sachwert wollen und einen Betrieb mit Gewinneinkünften haben, kann es sich lohnen. Im Beispiel (On-Grid, ${KAUFPREIS.toLocaleString("de-DE")} € netto, 60 % Belegung, 120 € pro Nacht) bleiben nach Stellplatzpacht rund ${eur(INVESTOR_MONAT)} im Monat, etwa ${RENDITE} % p. a. vor Steuern. Dazu kann der §7g-Steuereffekt kommen. Weniger geeignet ist es für alle, die eine garantierte Rendite oder eine klassische Wertsteigerung wie bei Grundstücken erwarten.`,
  },
  {
    question: "Warum buchen Gäste Tiny Houses?",
    answer: "Weil sie etwas Besonderes erleben wollen: Natur, Ruhe und ein kompaktes, gut ausgestattetes Haus statt Hotelzimmer. Tiny Houses sind auf Buchungsplattformen gefragt, besonders an Wochenenden und in Urlaubsregionen. Diese Nachfrage ist die Grundlage der Mieteinnahmen.",
  },
  {
    question: "Was ist der Unterschied zwischen Tiny House, Modulhaus und Minihaus?",
    answer: "Ein Tiny House im engeren Sinn steht auf einem zugelassenen Trailer und ist damit beweglich. Ein Modulhaus wird aus vorgefertigten Modulen auf einem Fundament errichtet und ist ein Gebäude. „Minihaus“ oder „Small House“ meint meist ein kleines, festes Haus mit Baugenehmigung. Für Anleger ist der Unterschied wichtig: Nur ein bewegliches Wirtschaftsgut kommt für IAB und Sonder-AfA nach §7g in Frage.",
  },
  {
    question: "Sollte ich ein Tiny House selbst bauen, um Geld zu sparen?",
    answer: "Für die eigene Nutzung kann Selbstbau günstiger sein. Als Kapitalanlage passt er meist nicht: Du brauchst viele Monate Arbeit, trägst das Risiko bei Statik, Strom, Wasser und Zulassung, und Gäste erwarten einen verlässlichen Standard. Ein fertiges Haus ist sofort vermietbar und hat eine Rechnung, die dein Steuerberater für die Abschreibung braucht.",
  },
  {
    question: "Welches Bundesland ist am Tiny-House-freundlichsten?",
    answer: "Ein klares bestes Bundesland gibt es nicht. Die Landesbauordnungen unterscheiden sich, entscheidend ist aber meist die Gemeinde: Bebauungsplan, Nutzung des Stellplatzes und Erschließung. Für Anleger zählt außerdem die Nachfrage. Gute Standorte liegen in touristischen Regionen mit Natur und Wochenendgästen.",
  },
  {
    question: "Wo stelle ich ein Tiny House auf, wenn ich kein Grundstück habe?",
    answer: "Bei einem Host-Partner. Hosts stellen ihr Grundstück zur Verfügung und erhalten dafür eine Stellplatzpacht von maximal 2.500 € im Jahr pro Haus. Die Pacht wird vor der Aufteilung von den Mieteinnahmen abgezogen. Vom Rest erhält der Host 45 %, die Plattform 15 % und du als Investor 40 %. Wer selbst ein passendes Grundstück hat, kann auch Host werden.",
  },
  {
    question: "Verliert ein Tiny House an Wert?",
    answer: "Weniger, als oft behauptet wird. Durch den Steuereffekt ist das Haus wirtschaftlich deutlich schneller abbezahlt. Danach hast du weiterhin ein vollständig ausgestattetes Haus: Du kannst es weiter vermieten, an einem neuen Standort aufstellen, etwa auf eigenem Grundstück, oder verkaufen. Wichtig: Ein Verkauf oder eine Entnahme ins Privatvermögen ist steuerpflichtig. Versteuert wird die Differenz zwischen Erlös bzw. Teilwert und Restbuchwert. Das klärst du vorher mit deinem Steuerberater.",
  },
  {
    question: "Wie erkenne ich einen seriösen Tiny-House-Anbieter?",
    answer: "Achte auf klare Netto- und Bruttopreise, einen festen Lieferumfang, eine Zahlung in Raten statt voller Vorkasse, einen Nachweis über den Versand (z. B. Frachtbrief), ein echtes Impressum und erreichbare Ansprechpartner. Renditen sollten als Beispiel mit offengelegten Annahmen dargestellt sein, nicht als Garantie. Steuerliche Vorteile darf ein Anbieter erklären, die Prüfung im Einzelfall gehört zum Steuerberater.",
  },
];

export const metadata = {
  title: "Tiny House Investment für Einsteiger: Was du brauchst | TinyInvest",
  description:
    "Tiny House als Investment starten: Was du brauchst, 5 Schritte zum Start, Rechenbeispiel, Risiken und ehrliche Antworten auf die häufigsten Fragen. Einfach erklärt für Deutschland.",
  keywords:
    "tiny house investment, tiny house investment einsteiger, tiny house investieren, lohnt sich tiny house, tiny house wertverlust, tiny house anfangen, tiny house kapitalanlage starten",
  authors: [{ name: "Noah Stein", url: "https://www.linkedin.com/in/noah-stein-a5b486182/" }],
  alternates: { canonical: URL },
  openGraph: {
    ...BASE_OG,
    type: "article",
    title: "Tiny House Investment für Einsteiger: Was du brauchst",
    description:
      "Kapital, Modell, Stellplatz, Genehmigung, Betrieb, Steuern: Der einfache Einstieg ins Tiny House Investment, mit Rechenbeispiel und FAQ.",
    url: URL,
  },
};

export default function EinsteigerPage() {
  const articleSchema = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: "Tiny House Investment für Einsteiger: Was du brauchst",
    description:
      "Der einfache Einstieg ins Tiny House Investment in Deutschland: Voraussetzungen, Schritte, Rechenbeispiel, Risiken und FAQ.",
    url: URL,
    datePublished: STAND,
    dateModified: STAND,
    inLanguage: "de-DE",
    author: { "@type": "Person", name: "Noah Stein", url: "https://www.linkedin.com/in/noah-stein-a5b486182/" },
    publisher: { "@type": "Organization", name: "TinyInvest", logo: { "@type": "ImageObject", url: "https://tinyhouse.investments/logo1.png" } },
    image: { "@type": "ImageObject", url: "https://tinyhouse.investments/images/outside/tiny-house-escape-hero.webp" },
  };

  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Startseite", item: "https://tinyhouse.investments" },
      { "@type": "ListItem", position: 2, name: "Wissen", item: "https://tinyhouse.investments/wissen" },
      { "@type": "ListItem", position: 3, name: "Einsteiger-Ratgeber", item: URL },
    ],
  };

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqItems.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: { "@type": "Answer", text: item.answer },
    })),
  };

  const jsonLd = [articleSchema, breadcrumbSchema, faqSchema];

  return (
    <main className="bg-white min-h-screen">
      <Navbar variant="sub" />
      {/* Plain <script> statt next/script: JSON-LD muss im Server-HTML stehen, KI-Crawler führen kein JS aus. */}
      {jsonLd.map((schema, i) => (
        <script key={i} type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      ))}

      <section className="pt-32 pb-10 bg-white">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-center gap-2 mb-4 text-[12px]">
            <Link href="/" className="text-gray-400 hover:text-green-700">Startseite</Link>
            <span className="text-gray-300">/</span>
            <Link href="/wissen" className="text-gray-400 hover:text-green-700">Wissen</Link>
            <span className="text-gray-300">/</span>
            <span className="text-green-700 font-semibold">Einsteiger-Ratgeber</span>
          </div>
          <span className="text-green-700 font-semibold text-xs uppercase tracking-widest">Ratgeber · Einstieg</span>
          <h1 className="text-3xl sm:text-4xl font-black text-gray-900 mt-2 mb-4 tracking-tight leading-tight">
            Tiny House Investment für Einsteiger: Was du wirklich brauchst
          </h1>
          <div className="flex items-center gap-3 mb-6">
            <div className="w-8 h-8 rounded-full bg-green-700 flex items-center justify-center text-white font-black text-xs shrink-0">NS</div>
            <div className="text-[12px] text-gray-400 flex items-center gap-2 flex-wrap">
              <a href="https://www.linkedin.com/in/noah-stein-a5b486182/" target="_blank" rel="noopener noreferrer" className="text-gray-600 font-semibold hover:text-green-700 transition-colors">Noah Stein</a>
              <span>·</span>
              <span>TinyInvest Redaktion</span>
              <span>·</span>
              <time dateTime={STAND}>6. Dezember 2026</time>
            </div>
          </div>

          <div className="bg-green-50 border border-green-200 rounded-2xl p-5 mb-6">
            <p className="text-green-700 font-bold text-xs uppercase tracking-widest mb-2">Kurz gesagt</p>
            <ul className="space-y-2 text-[15px] text-gray-800 leading-relaxed">
              <li>• Du brauchst <strong>kein eigenes Grundstück</strong> und musst das Haus nicht selbst vermieten.</li>
              <li>• Einstieg ab <strong>74.700 € netto</strong>, im Beispiel rund <strong>{eur(INVESTOR_MONAT)} im Monat</strong> (~{RENDITE} % p. a. vor Steuern).</li>
              <li>• Mit einem Betrieb mit Gewinneinkünften kann ein <strong>§7g-Steuereffekt</strong> dazukommen. Das prüft dein Steuerberater.</li>
            </ul>
          </div>

          <div className="relative rounded-2xl overflow-hidden" style={{ aspectRatio: "21/9" }}>
            <Image
              src="/images/outside/tiny-house-escape-hero.webp"
              alt="Tiny House Escape 660 als Kapitalanlage – Einstieg für Anleger"
              fill
              className="object-cover"
              priority
              sizes="(max-width: 768px) 100vw, 768px"
            />
          </div>
        </div>
      </section>

      <article className="pb-16 bg-white">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10 text-gray-700 text-[15px] leading-relaxed">
          <div>
            <h2 className="text-2xl font-black text-gray-900 mb-4 tracking-tight">Was ist ein Tiny House Investment?</h2>
            <p>
              Du kaufst ein fertig ausgestattetes Tiny House auf einem zugelassenen Trailer. Es steht bei einem Host auf dessen
              Grundstück und wird als Ferienunterkunft vermietet. Von den Mieteinnahmen erhältst du jeden Monat deinen Anteil.
              Das Haus gehört dir. Diese Seite ist der einfache Einstieg. Für die Details verlinken wir jeweils auf die
              passenden Ratgeber.
            </p>
          </div>

          <div>
            <h2 className="text-2xl font-black text-gray-900 mb-6 tracking-tight">Das brauchst du: 6 Punkte</h2>
            <div className="grid sm:grid-cols-2 gap-4">
              {BRAUCHST.map((b, i) => (
                <div key={b.titel} className="border border-gray-200 rounded-2xl p-5">
                  <p className="text-green-700 font-black text-xs mb-1">{i + 1}</p>
                  <h3 className="font-black text-gray-900 mb-2">{b.titel}</h3>
                  <p className="text-sm text-gray-600 mb-3">{b.text}</p>
                  <Link href={b.href} className="text-green-700 font-semibold text-sm">{b.linkText} →</Link>
                </div>
              ))}
            </div>
          </div>

          <div>
            <h2 className="text-2xl font-black text-gray-900 mb-4 tracking-tight">In 5 Schritten starten</h2>
            <ol className="space-y-3">
              {SCHRITTE.map(([k, v], i) => (
                <li key={k} className="flex gap-4">
                  <span className="w-7 h-7 rounded-full bg-green-700 text-white text-xs font-black flex items-center justify-center shrink-0 mt-0.5">{i + 1}</span>
                  <span><strong className="text-gray-900">{k}:</strong> {v}</span>
                </li>
              ))}
            </ol>
            <p className="mt-4">
              Wer jeden Schritt im Detail abhaken will, nutzt unsere{" "}
              <Link href="/wissen/tiny-house-kaufen-checkliste" className={link}>Checkliste für Investoren</Link>.
            </p>
          </div>

          <div>
            <h2 className="text-2xl font-black text-gray-900 mb-4 tracking-tight">Lohnt sich das? Ein Rechenbeispiel</h2>
            <div className="overflow-x-auto mb-4">
              <table className="w-full text-sm border border-gray-200">
                <tbody>
                  {[
                    ["Kaufpreis Escape 660 On-Grid", `${eur(KAUFPREIS)} netto`],
                    ["Belegung / Preis pro Nacht (Annahme)", "60 % / 120 €"],
                    ["Mieteinnahmen pro Jahr", eur(UMSATZ)],
                    ["minus Stellplatzpacht", `− ${eur(PACHT)}`],
                    ["dein Anteil (40 %) pro Jahr", eur(INVESTOR_JAHR)],
                    ["dein Anteil pro Monat", `ca. ${eur(INVESTOR_MONAT)}`],
                    ["Rendite vor Steuern und Versicherung", `ca. ${RENDITE} % p. a.`],
                  ].map(([k, v]) => (
                    <tr key={k} className="border-t border-gray-100 first:border-t-0">
                      <td className="px-4 py-2.5 text-gray-600">{k}</td>
                      <td className="px-4 py-2.5 text-right font-semibold text-gray-900">{v}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="mb-4">
              Dazu kann der Steuereffekt kommen: Mit IAB, Sonder-AfA und degressiver AfA sind im Beispiel bis Ende des
              Kaufjahres {eur(B.abzugBisKaufjahr)} abgezogen. Bei 42 % Grenzsteuersatz entspricht das rund{" "}
              {eur(B.steuereffektGesamt)} Steuereffekt, überwiegend als Steuerstundung. Das setzt einen Betrieb mit
              Gewinneinkünften voraus. Bei rein privater Vermietung greift der IAB nicht.
            </p>
            <p>
              Das ist eine Projektion, keine Zusage. Rechne mit eigenen Annahmen im{" "}
              <Link href="/rechner/rendite" className={link}>Rendite-Rechner</Link> oder im{" "}
              <Link href="/rechner/iab" className={link}>IAB-Rechner</Link>.
            </p>
          </div>

          <div>
            <h2 className="text-2xl font-black text-gray-900 mb-4 tracking-tight">Verliert ein Tiny House an Wert?</h2>
            <p className="mb-4">
              Der Wertverlust wird oft als sehr hoch dargestellt. Der Restwert wird dabei meist unterschätzt, aus drei Gründen:
            </p>
            <ul className="space-y-3 mb-4">
              {[
                ["Schneller abbezahlt", "Durch den Steuereffekt und die laufenden Einnahmen fließt ein großer Teil des Kaufpreises in den ersten Jahren zurück."],
                ["Weiter nutzbar", "Nach den ersten Jahren hast du weiterhin ein vollständig ausgestattetes Haus. Du kannst es weiter vermieten oder an einem neuen Standort aufstellen, zum Beispiel auf eigenem Grundstück, wo es weiter Einnahmen bringt."],
                ["Verkaufbar", "Gut erhaltene Tiny Houses finden Käufer. Einen festen Wiederverkaufswert kann niemand versprechen, aber das Haus ist ein echter Sachwert."],
              ].map(([k, v]) => (
                <li key={k} className="flex items-start gap-2">
                  <span className="text-green-600 font-bold shrink-0 mt-0.5">✓</span>
                  <span><strong className="text-gray-900">{k}:</strong> {v}</span>
                </li>
              ))}
            </ul>
            <div className="bg-gray-50 border border-gray-200 rounded-2xl p-5 text-sm text-gray-600">
              <strong className="text-gray-900">Steuerlich wichtig:</strong> Im Anschaffungsjahr und im Folgejahr muss das Haus
              zu mindestens 90 % betrieblich genutzt oder vermietet werden, sonst werden IAB und Sonder-AfA rückgängig gemacht.
              Ein späterer Verkauf oder eine Entnahme ins Privatvermögen ist steuerpflichtig: Versteuert wird die Differenz
              zwischen Erlös bzw. Teilwert und Restbuchwert. Plane das vorher mit deinem Steuerberater. Mehr dazu im Ratgeber{" "}
              <Link href="/wissen/afa-abschreibung" className={link}>AfA & Abschreibung</Link>.
            </div>
          </div>

          <div>
            <h2 className="text-2xl font-black text-gray-900 mb-4 tracking-tight">Nachteile und Risiken</h2>
            <ul className="space-y-2.5">
              {[
                ["Auslastung", "Die Einnahmen hängen an der Belegung. Bei 45 % Belegung sind es im Beispiel eher 574 € im Monat."],
                ["Standort", "Nicht jeder Ort hat genug Gäste. Der Host-Standort ist die wichtigste Entscheidung."],
                ["Genehmigung", "Der Stellplatz und seine Nutzung müssen zur Gemeinde passen. Das wird vor der Aufstellung geklärt."],
                ["Netzanschluss", "On-Grid funktioniert nur, wenn am Standort ein Netzanschluss vorhanden ist."],
                ["Steuer", "Der Steuereffekt ist zum großen Teil eine Stundung und setzt einen passenden Betrieb voraus."],
              ].map(([k, v]) => (
                <li key={k} className="flex items-start gap-2">
                  <span className="text-amber-500 font-bold shrink-0 mt-0.5">!</span>
                  <span><strong className="text-gray-900">{k}:</strong> {v}</span>
                </li>
              ))}
            </ul>
            <p className="mt-4">
              Was das Finanzamt genau prüft, steht im Ratgeber{" "}
              <Link href="/wissen/tiny-house-steuer-risiken" className={link}>steuerliche Risiken</Link>.
            </p>
          </div>

          <div className="bg-gray-950 rounded-3xl p-8 text-center">
            <p className="text-white font-black text-xl mb-2">Bereit für den ersten Schritt?</p>
            <p className="text-gray-400 text-sm mb-6 max-w-lg mx-auto">
              Erstelle im Konfigurator ein Angebot mit Preis, Variante und Liefertermin oder fordere unsere Produktunterlagen an.
            </p>
            <div className="flex flex-wrap justify-center gap-3">
              <Link href="/konfigurator" className="bg-green-600 hover:bg-green-500 text-white font-bold px-7 py-3.5 rounded-full text-sm transition-all">
                Angebot im Konfigurator erstellen →
              </Link>
              <ModalButton className="border border-gray-700 text-gray-200 hover:border-green-500 hover:text-white font-semibold px-7 py-3.5 rounded-full text-sm transition-all">
                Produktunterlagen anfordern
              </ModalButton>
            </div>
          </div>

          <div>
            <h2 className="text-2xl font-black text-gray-900 mb-6 tracking-tight">Häufige Fragen zum Einstieg</h2>
            <div className="divide-y divide-gray-200 border-y border-gray-200">
              {faqItems.map((f) => (
                <details key={f.question} className="group py-4">
                  <summary className="cursor-pointer list-none flex items-center justify-between font-semibold text-gray-900">
                    {f.question}
                    <span className="text-gray-400 group-open:rotate-45 transition-transform text-xl leading-none">+</span>
                  </summary>
                  <p className="mt-3 text-sm text-gray-600">{f.answer}</p>
                </details>
              ))}
            </div>
            <p className="text-gray-500 text-sm mt-6">
              Diese Seite ist eine allgemeine Information und keine Steuerberatung. Ob IAB und Sonder-AfA in deinem Fall
              greifen, klärt dein Steuerberater.
            </p>
          </div>

          <div className="flex flex-wrap gap-3 pt-4 border-t border-gray-100">
            <Link href="/tiny-house-als-kapitalanlage" className="border border-green-200 text-green-700 hover:bg-green-50 font-semibold px-5 py-2.5 rounded-full text-[13px] transition-all">Investment-Guide →</Link>
            <Link href="/wissen/tiny-house-kaufen" className="border border-gray-200 text-gray-600 hover:border-green-300 hover:text-green-700 font-semibold px-5 py-2.5 rounded-full text-[13px] transition-all">Tiny House kaufen →</Link>
            <Link href="/wissen/host-werden" className="border border-gray-200 text-gray-600 hover:border-green-300 hover:text-green-700 font-semibold px-5 py-2.5 rounded-full text-[13px] transition-all">Host werden →</Link>
            <Link href="/wissen/iab-tiny-house" className="border border-gray-200 text-gray-600 hover:border-green-300 hover:text-green-700 font-semibold px-5 py-2.5 rounded-full text-[13px] transition-all">IAB Tiny House →</Link>
            <Link href="/wissen" className="border border-gray-200 text-gray-600 hover:border-green-300 hover:text-green-700 font-semibold px-5 py-2.5 rounded-full text-[13px] transition-all">← Wissens-Hub</Link>
          </div>
        </div>
      </article>

      <Footer />
    </main>
  );
}

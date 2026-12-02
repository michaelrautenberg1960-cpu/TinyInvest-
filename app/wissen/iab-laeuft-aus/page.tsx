import { BASE_OG } from "@/app/lib/og";
import Navbar from "../../components/Navbar";
import Footer from "../../components/Footer";
import ModalButton from "../../components/ModalButton";
import Link from "next/link";
import Image from "next/image";
import { IAB_BEISPIEL as B, eur } from "@/app/lib/iab-facts";
import { DELIVERY_TERM } from "@/app/konfigurator/konfigurator-data";

const URL = "https://tinyhouse.investments/wissen/iab-laeuft-aus";
const STAND = "2026-12-02";

// Fristen bei kalendergleichem Wirtschaftsjahr: Bildungsjahr + 3
const FRISTEN = [
  { jahr: 2023, frist: "31.12.2026", hinweis: "läuft in wenigen Wochen aus" },
  { jahr: 2024, frist: "31.12.2027", hinweis: "letztes Jahr der degressiven AfA" },
  { jahr: 2025, frist: "31.12.2028", hinweis: "genug Vorlauf für die Planung" },
  { jahr: 2026, frist: "31.12.2029", hinweis: "wird in der Steuererklärung 2026 gebildet" },
];

// Illustrative Rückgängigmachung: IAB 30.000 €, 42 % Grenzsteuersatz
const BSP_IAB = 30_000;
const BSP_SATZ = 0.42;
const BSP_NACHZAHLUNG = BSP_IAB * BSP_SATZ;

const faqItems = [
  {
    question: "Bis wann muss ein IAB aus 2023 eingelöst werden?",
    answer:
      "Bei einem kalendergleichen Wirtschaftsjahr bis zum 31.12.2026. Die Investition muss bis zum Ende des dritten Wirtschaftsjahres nach dem Jahr der Bildung erfolgen (§ 7g Abs. 3 EStG). Maßgeblich ist die Anschaffung, also in der Regel die Lieferung – nicht die Bestellung oder die Anzahlung.",
  },
  {
    question: "Was passiert, wenn ich den IAB nicht rechtzeitig einlöse?",
    answer:
      "Der IAB wird im Jahr seiner Bildung rückgängig gemacht. Das Finanzamt ändert den Steuerbescheid für dieses Jahr, die Steuer ist nachzuzahlen und wird mit 0,15 % pro Monat (1,8 % pro Jahr) verzinst (§ 7g Abs. 3 EStG, § 233a AO). Die Zinsen laufen nicht erst ab der Rückgängigmachung, sondern rückwirkend für das Bildungsjahr.",
  },
  {
    question: "Muss ich genau das Wirtschaftsgut kaufen, für das ich den IAB gebildet habe?",
    answer:
      "Nein. Seit 2016 muss das Wirtschaftsgut bei der Bildung nicht mehr konkret benannt werden. Der IAB kann mit jeder begünstigten Investition eingelöst werden: einem beweglichen Wirtschaftsgut, das zum selben Betrieb gehört und im Anschaffungs- und Folgejahr zu mindestens 90 % betrieblich genutzt oder vermietet wird. Auch gebrauchte Wirtschaftsgüter sind begünstigt.",
  },
  {
    question: "Kann ich einen IAB aus 2023 noch mit einem Tiny House einlösen?",
    answer: `Mit einer Neubestellung bei TinyInvest im Dezember voraussichtlich nicht mehr. Beim Escape 660 gilt: ${DELIVERY_TERM}. Für einen IAB aus 2024 (Frist 31.12.2027) oder 2025 (Frist 31.12.2028) ist ein Tiny House dagegen gut planbar – vorausgesetzt, es gehört zum selben Betrieb, in dem der IAB gebildet wurde.`,
  },
  {
    question: "Was passiert, wenn ich weniger investiere als geplant?",
    answer:
      "Im Kaufjahr können höchstens 50 % der tatsächlichen Anschaffungskosten hinzugerechnet werden. Der darüber hinausgehende Teil des IAB wird im Bildungsjahr rückgängig gemacht – mit Nachzahlung und Zinsen für diesen Teil.",
  },
];

export const metadata = {
  title: "IAB läuft aus: Fristen, Folgen & Optionen 2026 | TinyInvest",
  description:
    "IAB aus 2023 läuft am 31.12.2026 aus: Was jetzt noch zählt, was eine Rückgängigmachung kostet und wie du IABs aus 2024 und 2025 rechtzeitig einlöst. Mit Fristen-Tabelle.",
  keywords:
    "iab läuft aus, iab frist, iab 2023 frist, investitionsabzugsbetrag frist, iab rückgängig machen, iab nicht investiert, iab einlösen",
  authors: [{ name: "Noah Stein", url: "https://www.linkedin.com/in/noah-stein-a5b486182/" }],
  alternates: { canonical: URL },
  openGraph: {
    ...BASE_OG,
    type: "article",
    title: "IAB läuft aus: Fristen, Folgen und Optionen",
    description:
      "IAB aus 2023 muss bis 31.12.2026 eingelöst sein. Was jetzt noch geht, was die Rückgängigmachung kostet und wie du 2024er und 2025er IABs planst.",
    url: URL,
  },
};

export default function IabLaeuftAusPage() {
  const articleSchema = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: "IAB läuft aus: Fristen, Folgen und Optionen",
    description:
      "Investitionsfrist des Investitionsabzugsbetrags (§ 7g EStG): IAB aus 2023 bis 31.12.2026 einlösen, Folgen der Rückgängigmachung und Planung für IABs aus 2024 und 2025.",
    url: URL,
    datePublished: STAND,
    dateModified: STAND,
    inLanguage: "de-DE",
    author: { "@type": "Person", name: "Noah Stein", url: "https://www.linkedin.com/in/noah-stein-a5b486182/" },
    publisher: { "@type": "Organization", name: "TinyInvest", logo: { "@type": "ImageObject", url: "https://tinyhouse.investments/logo1.png" } },
    image: { "@type": "ImageObject", url: "https://tinyhouse.investments/images/outside/tiny-house-steuermodell-finanzamt.webp" },
  };

  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Startseite", item: "https://tinyhouse.investments" },
      { "@type": "ListItem", position: 2, name: "Wissen", item: "https://tinyhouse.investments/wissen" },
      { "@type": "ListItem", position: 3, name: "IAB läuft aus", item: URL },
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
            <span className="text-green-700 font-semibold">IAB läuft aus</span>
          </div>
          <span className="text-green-700 font-semibold text-xs uppercase tracking-widest">§7g EStG · Investitionsfrist</span>
          <h1 className="text-3xl sm:text-4xl font-black text-gray-900 mt-2 mb-4 tracking-tight leading-tight">
            IAB läuft aus: Fristen, Folgen und Optionen
          </h1>
          <div className="flex items-center gap-3 mb-6">
            <div className="w-8 h-8 rounded-full bg-green-700 flex items-center justify-center text-white font-black text-xs shrink-0">NS</div>
            <div className="text-[12px] text-gray-400 flex items-center gap-2 flex-wrap">
              <a href="https://www.linkedin.com/in/noah-stein-a5b486182/" target="_blank" rel="noopener noreferrer" className="text-gray-600 font-semibold hover:text-green-700 transition-colors">Noah Stein</a>
              <span>·</span>
              <span>TinyInvest Redaktion</span>
              <span>·</span>
              <time dateTime={STAND}>2. Dezember 2026</time>
            </div>
          </div>

          <div className="bg-green-50 border border-green-200 rounded-2xl p-5 mb-6">
            <p className="text-green-700 font-bold text-xs uppercase tracking-widest mb-2">Kurz gesagt</p>
            <ul className="space-y-2 text-[15px] text-gray-800 leading-relaxed">
              <li>• Ein IAB aus <strong>2023</strong> muss bis zum <strong>31.12.2026</strong> durch eine Anschaffung eingelöst sein – maßgeblich ist die Lieferung.</li>
              <li>• Klappt das nicht, wird der IAB rückwirkend gestrichen: <strong>Steuernachzahlung plus 1,8 % Zinsen pro Jahr</strong>.</li>
              <li>• Für IABs aus <strong>2024 und 2025</strong> ist jetzt der richtige Zeitpunkt, die Investition zu planen.</li>
            </ul>
          </div>

          <div className="relative rounded-2xl overflow-hidden" style={{ aspectRatio: "21/9" }}>
            <Image
              src="/images/outside/tiny-house-steuermodell-finanzamt.webp"
              alt="Tiny House als Investition – Investitionsabzugsbetrag vor Ablauf der Frist einlösen"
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
            <h2 className="text-2xl font-black text-gray-900 mb-4 tracking-tight">Warum ein IAB überhaupt „ausläuft“</h2>
            <p className="mb-4">
              Mit dem Investitionsabzugsbetrag (IAB) nach § 7g EStG ziehen Betriebe bis zu 50 % der geplanten
              Anschaffungskosten eines beweglichen Wirtschaftsguts vom Gewinn ab – bis zu drei Jahre vor dem Kauf. Der
              Abzug ist aber an eine Bedingung geknüpft: Die Investition muss bis zum Ende des dritten Wirtschaftsjahres
              nach der Bildung tatsächlich stattfinden (§ 7g Abs. 3 EStG).
            </p>
            <p>
              Wer 2023 einen IAB gebildet hat, muss also bis zum <strong>31. Dezember 2026</strong> investiert haben. Sonst
              holt das Finanzamt die gestundete Steuer zurück – und zwar rückwirkend für 2023.
            </p>
          </div>

          <div>
            <h2 className="text-2xl font-black text-gray-900 mb-4 tracking-tight">Die Fristen im Überblick</h2>
            <div className="overflow-x-auto">
              <table className="w-full text-sm border border-gray-200">
                <thead className="bg-gray-50 text-gray-600">
                  <tr>
                    <th className="text-left px-4 py-2.5 font-semibold">IAB gebildet für</th>
                    <th className="text-left px-4 py-2.5 font-semibold">Anschaffung spätestens bis</th>
                    <th className="text-left px-4 py-2.5 font-semibold">Hinweis</th>
                  </tr>
                </thead>
                <tbody>
                  {FRISTEN.map((f) => (
                    <tr key={f.jahr} className="border-t border-gray-100">
                      <td className="px-4 py-2.5 font-semibold text-gray-900">{f.jahr}</td>
                      <td className="px-4 py-2.5 font-semibold text-green-700">{f.frist}</td>
                      <td className="px-4 py-2.5 text-gray-600">{f.hinweis}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="text-gray-500 text-sm mt-3">
              Gilt bei einem Wirtschaftsjahr, das dem Kalenderjahr entspricht. Bei abweichendem Wirtschaftsjahr verschieben
              sich die Daten entsprechend.
            </p>
          </div>

          <div>
            <h2 className="text-2xl font-black text-gray-900 mb-4 tracking-tight">Was „rechtzeitig investiert“ bedeutet</h2>
            <ul className="space-y-3">
              {[
                ["Lieferung zählt, nicht Bestellung", "Angeschafft ist ein Wirtschaftsgut, wenn du die Verfügungsmacht erhältst – in der Regel mit der Lieferung. Ein Kaufvertrag oder eine Anzahlung im Dezember reicht nicht."],
                ["Derselbe Betrieb", "Der IAB gehört zu dem Betrieb, in dem er gebildet wurde. Die Investition muss diesem Betrieb zugeordnet sein. Ein Kauf über eine andere Firma oder privat löst den IAB nicht ein."],
                ["Jedes begünstigte Wirtschaftsgut", "Seit 2016 muss das Wirtschaftsgut bei der Bildung nicht mehr konkret benannt werden. Jede Anschaffung eines beweglichen Wirtschaftsguts im selben Betrieb kommt in Frage – auch gebraucht."],
                ["90 % betriebliche Nutzung", "Im Anschaffungs- und im Folgejahr muss das Wirtschaftsgut zu mindestens 90 % betrieblich genutzt oder vermietet werden, in einer inländischen Betriebsstätte."],
                ["Höhe", "Hinzugerechnet werden höchstens 50 % der tatsächlichen Anschaffungskosten. Ist die Investition kleiner als geplant, wird der Rest des IAB rückgängig gemacht."],
              ].map(([k, v]) => (
                <li key={k} className="flex items-start gap-2">
                  <span className="text-green-600 font-bold shrink-0 mt-0.5">✓</span>
                  <span><strong className="text-gray-900">{k}:</strong> {v}</span>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h2 className="text-2xl font-black text-gray-900 mb-4 tracking-tight">Was kostet es, wenn der IAB verfällt?</h2>
            <p className="mb-4">
              Wird nicht rechtzeitig investiert, ändert das Finanzamt den Steuerbescheid für das Bildungsjahr. Die damals
              gestundete Steuer ist nachzuzahlen. Dazu kommen Zinsen von 0,15 % pro Monat, also 1,8 % pro Jahr (§ 233a AO).
              Wichtig: Die Zinsen laufen nicht erst ab der Rückgängigmachung, sondern rückwirkend für das Jahr der Bildung
              (§ 7g Abs. 3 S. 4 EStG).
            </p>
            <div className="overflow-x-auto mb-4">
              <table className="w-full text-sm border border-gray-200">
                <tbody>
                  {[
                    ["IAB aus 2023 (Beispiel)", eur(BSP_IAB)],
                    ["Grenzsteuersatz (Annahme)", "42 %"],
                    ["Nachzahlung Einkommensteuer", `ca. ${eur(BSP_NACHZAHLUNG)}`],
                    ["Zinsen bei rund 1,5 bis 2 Jahren Zinslauf", "ca. 340 € bis 450 €"],
                  ].map(([k, v]) => (
                    <tr key={k} className="border-t border-gray-100 first:border-t-0">
                      <td className="px-4 py-2.5 text-gray-600">{k}</td>
                      <td className="px-4 py-2.5 text-right font-semibold text-gray-900">{v}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p>
              Ohne Solidaritätszuschlag, Kirchensteuer und gegebenenfalls Gewerbesteuer. Der eigentliche Verlust ist
              meist nicht der Zins, sondern der Effekt, der wegfällt: Mit einer Investition hätten IAB, Sonder-AfA und
              degressive AfA zusammengewirkt. Die genaue Rechnung für deinen Fall macht dein Steuerberater.
            </p>
          </div>

          <div>
            <h2 className="text-2xl font-black text-gray-900 mb-4 tracking-tight">IAB aus 2023: Welche Optionen bleiben im Dezember?</h2>
            <ol className="space-y-3 mb-4">
              {[
                ["Investition mit kurzer Lieferzeit", "Ein bewegliches Wirtschaftsgut, das noch vor dem 31.12. geliefert wird und in deinen Betrieb passt – etwa Batteriespeicher, PV-Komponenten, Ladeinfrastruktur oder Container."],
                ["Teilweise einlösen", "Auch eine kleinere Investition löst den IAB anteilig ein. Rückgängig gemacht wird dann nur der Rest."],
                ["Rückgängigmachung akzeptieren", "Wenn keine passende Investition ansteht, ist die Nachzahlung oft die sauberere Lösung als ein Kauf, der betrieblich keinen Sinn ergibt."],
              ].map(([k, v], i) => (
                <li key={k} className="flex gap-4">
                  <span className="w-7 h-7 rounded-full bg-green-700 text-white text-xs font-black flex items-center justify-center shrink-0 mt-0.5">{i + 1}</span>
                  <span><strong className="text-gray-900">{k}:</strong> {v}</span>
                </li>
              ))}
            </ol>
            <p className="mb-4">
              Ehrlich gesagt: Ein neu bestelltes Tiny House von TinyInvest ist für einen IAB aus 2023 voraussichtlich zu
              spät. Beim Escape 660 gilt: {DELIVERY_TERM}. Bei einer Bestellung im Dezember fällt die Lieferung ins Jahr 2027.
            </p>
            <div className="bg-gray-50 border border-gray-200 rounded-2xl p-5">
              <p className="font-bold text-gray-900 mb-2">Investitionsgüter für auslaufende IABs vergleichen</p>
              <p className="text-sm text-gray-600">
                Einen Überblick über Investitionsgüter verschiedener Anbieter – von Batteriespeichern über PV-Direktinvestments
                bis zu Mietcontainern – bietet das Vergleichsportal{" "}
                <a href="https://iab.investments/" target="_blank" rel="noopener" className="text-green-700 font-semibold underline underline-offset-2">iab.investments</a>.
                Dort gibt es außerdem einen Frist-Check und einen IAB-Rechner. Ob ein Angebot steuerlich zu deinem Betrieb
                passt, klärst du mit deinem Steuerberater.
              </p>
            </div>
          </div>

          <div>
            <h2 className="text-2xl font-black text-gray-900 mb-4 tracking-tight">IAB aus 2024 oder 2025: Jetzt planen</h2>
            <p className="mb-4">
              Wer einen IAB aus 2024 hat, muss bis 31.12.2027 investieren. 2027 ist zugleich das letzte Jahr, in dem die
              degressive AfA von bis zu 30 % für bewegliche Wirtschaftsgüter gilt (Anschaffungen vom 01.07.2025 bis
              31.12.2027). Im Kaufjahr können dann IAB-Hinzurechnung, Sonder-AfA (bis 40 %) und degressive AfA zusammenkommen.
            </p>
            <p className="mb-4">
              Ein Tiny House auf zugelassenem Trailer kann ein solches Wirtschaftsgut sein, wenn es zum Betrieb gehört und
              vermietet wird. Im Beispiel des Escape 660 On-Grid ({eur(B.kaufpreis)} netto, Kauf im Januar) sind bis Ende des
              Kaufjahres {eur(B.abzugBisKaufjahr)} abgezogen – überwiegend eine Steuerstundung, denn insgesamt ist nur der
              Kaufpreis abschreibbar. Details zeigt unser Ratgeber{" "}
              <Link href="/wissen/iab-tiny-house" className="text-green-700 font-semibold underline underline-offset-2">IAB Tiny House</Link>{" "}
              und der{" "}
              <Link href="/rechner/iab" className="text-green-700 font-semibold underline underline-offset-2">IAB-Rechner</Link>.
            </p>
            <p>
              Plane mit Puffer: Lieferzeit, Stellplatz und bei On-Grid-Modellen ein vorhandener Netzanschluss am Standort
              müssen vor Fristende geklärt sein. Wer erst neu einen IAB bilden will, findet die Regeln unter{" "}
              <Link href="/wissen/iab-2026-jahresende" className="text-green-700 font-semibold underline underline-offset-2">IAB 2026 noch nutzen</Link>.
            </p>
          </div>

          <div>
            <h2 className="text-2xl font-black text-gray-900 mb-4 tracking-tight">Checkliste für auslaufende IABs</h2>
            <ul className="space-y-2.5">
              {[
                ["Bestand", "Welche IABs aus 2023, 2024 und 2025 sind noch offen und in welcher Höhe?"],
                ["Betrieb", "In welchem Betrieb wurde der jeweilige IAB gebildet? Nur dort kann er eingelöst werden."],
                ["Lieferzeit", "Kann die Investition vor Fristende geliefert werden – mit Puffer?"],
                ["Nutzung", "Wird das Wirtschaftsgut im Kauf- und Folgejahr zu mindestens 90 % betrieblich genutzt oder vermietet?"],
                ["Steuerberater", "Mit deinem Steuerberater klären, ob die Investition passt oder die Rückgängigmachung die bessere Wahl ist."],
              ].map(([k, v]) => (
                <li key={k} className="flex items-start gap-2">
                  <span className="text-green-600 font-bold shrink-0 mt-0.5">☐</span>
                  <span><strong className="text-gray-900">{k}:</strong> {v}</span>
                </li>
              ))}
            </ul>
            <p className="text-gray-500 text-sm mt-4">
              Diese Seite ist eine allgemeine Information und keine Steuerberatung. Ob und wie der IAB in deinem Fall
              eingelöst werden kann, klärt dein Steuerberater.
            </p>
          </div>

          <div className="bg-gray-950 rounded-3xl p-8 text-center">
            <p className="text-white font-black text-xl mb-2">IAB aus 2024 oder 2025 mit einem Tiny House einlösen?</p>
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
            <h2 className="text-2xl font-black text-gray-900 mb-6 tracking-tight">FAQ: Wenn der IAB ausläuft</h2>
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
          </div>
        </div>
      </article>

      <Footer />
    </main>
  );
}

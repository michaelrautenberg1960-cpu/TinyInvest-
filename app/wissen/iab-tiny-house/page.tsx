import { BASE_OG } from "@/app/lib/og";
import Navbar from "../../components/Navbar";
import Footer from "../../components/Footer";
import ModalButton from "../../components/ModalButton";
import Praxisbeispiel from "../../components/Praxisbeispiel";
import Link from "next/link";
import Image from "next/image";
import { IAB_BEISPIEL as B, STEUEREFFEKT_RUND, eur, pct } from "@/app/lib/iab-facts";

// Gerundeter Steuereffekt des IAB im Rechenbeispiel
const IAB_EFFEKT_RUND = eur(Math.round(B.steuereffektIab / 100) * 100);

export const metadata = {
  // Title und Aufbau vom 08.10.2026 (Position 1–2 für „iab tiny house“) – nicht ohne GSC-Daten ändern
  title: "IAB Tiny House: Investitionsabzugsbetrag §7g EStG – Voraussetzungen & Beispiel | TinyInvest",
  description: `IAB Tiny House: Mit §7g EStG rund ${IAB_EFFEKT_RUND} Steuererstattung erhalten – bevor du auch nur einen Euro ausgibst. Voraussetzungen, Fristen & Rechenbeispiel 2026.`,
  keywords:
    "IAB tiny house, iab tiny house 2026, investitionsabzugsbetrag tiny house, IAB beantragen anleitung, IAB erfahrungen, tiny house steuer vorziehen",
  authors: [{ name: "Noah Stein", url: "https://www.linkedin.com/in/noah-stein-a5b486182/" }],
  alternates: { canonical: "https://tinyhouse.investments/wissen/iab-tiny-house" },
  openGraph: {
    ...BASE_OG,
    type: "article",
    title: `IAB Tiny House: Investitionsabzugsbetrag §7g EStG – rund ${STEUEREFFEKT_RUND} Steuern sparen`,
    description:
      `Rund ${STEUEREFFEKT_RUND} Steuern sparen im Beispiel: IAB (50 % im Vorjahr) + Sonder-AfA (40 %) + degressive AfA (30 %). Voraussetzungen, Fristen & Rechenbeispiel für Tiny Houses.`,
    url: "https://tinyhouse.investments/wissen/iab-tiny-house",
  },
  twitter: {
    card: "summary_large_image",
    title: `IAB Tiny House: §7g EStG – rund ${STEUEREFFEKT_RUND} Steuern sparen`,
    description: `IAB (50 % im Vorjahr) + Sonder-AfA (40 %) + degressive AfA (30 %): rund ${STEUEREFFEKT_RUND} Steuereffekt im Beispiel. Voraussetzungen & Rechenbeispiel.`,
  },
};

const faqItems = [
  {
    question: "Was ist der Investitionsabzugsbetrag beim Tiny House genau?",
    answer: `Der Investitionsabzugsbetrag Tiny House ist ein Steuerinstrument nach §7g EStG, das es Betrieben erlaubt, bis zu 50 % des geplanten Kaufpreises bereits vor dem Kauf vom Gewinn abzuziehen. Bei einem Tiny House für ${eur(B.kaufpreis)} netto bedeutet das maximal ${eur(B.iab)} Investitionsabzugsbetrag – und bei ${pct(B.steuersatz)} Grenzsteuersatz rechnerisch rund ${IAB_EFFEKT_RUND} weniger Steuer. Der Investitionsabzugsbetrag wird im Kaufjahr aufgelöst und mit der Sonder-AfA (40 %) kombiniert.`,
  },
  {
    question: "Wer darf den IAB für ein Tiny House bilden?",
    answer: `Jeder Betrieb mit Gewinneinkünften: Selbstständige, Unternehmer und Freiberufler, z. B. auch über eine gewerbliche Ferienvermietung. Reine Arbeitnehmer und private Vermieter (§ 21 EStG) können den IAB nicht bilden. Voraussetzung: Der Gewinn darf im Jahr der IAB-Bildung 200.000 € nicht übersteigen.`,
  },
  {
    question: "Wie viele Jahre vor dem Kauf kann ich den IAB bilden?",
    answer: "Du kannst den IAB bis zu drei Jahre vor der tatsächlichen Anschaffung bilden. Das bedeutet: Planst du den Kauf für 2026, kannst du bereits in der Steuererklärung 2023, 2024 oder 2025 einen IAB bilden – und so Steuern in Jahren mit hohem Gewinn sparen.",
  },
  {
    question: "Was passiert, wenn ich das Tiny House nach dem IAB nicht kaufe?",
    answer: `Wird die Investition nicht innerhalb von drei Jahren durchgeführt, wird der IAB im Jahr seiner Bildung rückgängig gemacht. Das Finanzamt verzinst den nachzuzahlenden Betrag dann mit 1,8 % p.a. (§ 233a AO). Deshalb sollte der IAB nur gebildet werden, wenn der Kaufentschluss konkret ist.`,
  },
  {
    question: "Kann ich IAB und Sonder-AfA kombinieren?",
    answer: `Ja. Der IAB reduziert die Steuer vor dem Kauf, die Sonder-AfA (40 %) im Kaufjahr schreibt den Restwert ab. Für Anschaffungen vom 01.07.2025 bis 31.12.2027 kommt die degressive AfA (30 %) hinzu. Im Beispiel sind so bis Ende des Kaufjahres rund ${Math.round((B.abzugBisKaufjahr / B.kaufpreis) * 100)} % des ursprünglichen Kaufpreises abgezogen. Überwiegend ist das eine Steuerstundung, denn in den Folgejahren bleibt weniger Abschreibung übrig.`,
  },
  {
    question: "Muss das Tiny House nach dem IAB-Kauf sofort vermietet werden?",
    answer: `Das Wirtschaftsgut muss im Jahr der Anschaffung und im Folgejahr zu mindestens 90 % in einer inländischen Betriebsstätte betrieblich genutzt oder vermietet werden (§7g Abs. 4 EStG). Die Vermietung über lokale Partner an einem Standort in Deutschland ist darauf ausgelegt. Ob die Voraussetzung in deinem Fall erfüllt ist, prüft dein Steuerberater.`,
  },
  {
    question: "Wie hoch ist die maximale IAB-Summe?",
    answer: `Bis zu 50 % des voraussichtlichen Nettokaufpreises, maximal 200.000 € je Betrieb (§7g Abs. 1 EStG). Bei einem Tiny House für ${eur(B.kaufpreis)} netto sind das maximal ${eur(B.iab)} IAB – was bei ${pct(B.steuersatz)} Grenzsteuersatz rechnerisch rund ${IAB_EFFEKT_RUND} weniger Steuer bedeutet.`,
  },
  {
    question: "Kann ich den IAB für ein Tiny House auch 2026 noch nutzen?",
    answer: `Ja, §7g EStG ist 2026 unverändert in Kraft. Für Anschaffungen vom 01.07.2025 bis 31.12.2027 kann außerdem die degressive AfA (30 %) mit IAB und Sonder-AfA (40 %) kombiniert werden. Wer 2026 investiert, kann prüfen lassen, ob der IAB rückwirkend noch für 2025 möglich ist, sofern der Steuerbescheid 2025 noch geändert werden kann.`,
  },
];

export default function IabTinyHousePage() {
  const articleSchema = {
    "@context": "https://schema.org",
    "@type": "Article",
    "headline": `IAB Tiny House: Investitionsabzugsbetrag §7g EStG beantragen & rund ${STEUEREFFEKT_RUND} sparen`,
    "description": "Wie du den IAB für ein Tiny House nutzt: Voraussetzungen, Fristen, Beantragung beim Finanzamt und typische Erfahrungen.",
    "url": "https://tinyhouse.investments/wissen/iab-tiny-house",
    "datePublished": "2026-04-15",
    "dateModified": "2026-12-14",
    "author": { "@type": "Person", "name": "Noah Stein", "url": "https://www.linkedin.com/in/noah-stein-a5b486182/" },
    "publisher": { "@type": "Organization", "name": "TinyInvest", "logo": { "@type": "ImageObject", "url": "https://tinyhouse.investments/logo1.png" } },
    "image": { "@type": "ImageObject", "url": "https://tinyhouse.investments/images/outside/tiny-house-steuermodell-finanzamt.webp" },
  };

  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    "itemListElement": [
      { "@type": "ListItem", "position": 1, "name": "Startseite", "item": "https://tinyhouse.investments" },
      { "@type": "ListItem", "position": 2, "name": "Wissen", "item": "https://tinyhouse.investments/wissen" },
      { "@type": "ListItem", "position": 3, "name": "IAB Tiny House", "item": "https://tinyhouse.investments/wissen/iab-tiny-house" },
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

  const howToSchema = {
    "@context": "https://schema.org",
    "@type": "HowTo",
    "name": "IAB für Tiny House beantragen: Schritt für Schritt",
    "description": "So bildest du den Investitionsabzugsbetrag (§7g) für ein Tiny House, erhältst die Steuererstattung und setzt Sonder-AfA im Kaufjahr ab.",
    "totalTime": "P1Y",
    "step": [
      {
        "@type": "HowToStep",
        "position": 1,
        "name": "Steuererklärung einreichen & IAB bilden",
        "text": "Du oder dein Steuerberater trägt den IAB in der Anlage EÜR ein (Abschnitt Investitionsabzugsbeträge), bei Bilanzierern per elektronischer Übermittlung. Kein gesonderter Antrag beim Finanzamt nötig – der IAB wird automatisch bei der Steuerveranlagung berücksichtigt.",
      },
      {
        "@type": "HowToStep",
        "position": 2,
        "name": "Steuererstattung erhalten",
        "text": `Der IAB mindert den Gewinn des Bildungsjahres. Bei ${eur(B.iab)} IAB und ${pct(B.steuersatz)} Grenzsteuersatz sind das rechnerisch rund ${IAB_EFFEKT_RUND} weniger Steuer.`,
      },
      {
        "@type": "HowToStep",
        "position": 3,
        "name": "Tiny House kaufen (innerhalb 3 Jahre)",
        "text": "Du kaufst das Tiny House innerhalb von 3 Jahren nach IAB-Bildung. Im Kaufjahr wird der IAB aufgelöst und mit dem Kaufpreis verrechnet. Belege: Kaufvertrag im Direktkauf bei TinyInvest (Tiny House auf Vlemmix-Trailer).",
      },
      {
        "@type": "HowToStep",
        "position": 4,
        "name": "Sonder-AfA & degressive AfA im Kaufjahr absetzen",
        "text": "Im selben Steuerjahr greift die Sonder-AfA (40 %) auf den Restkaufpreis. Für Anschaffungen vom 01.07.2025 bis 31.12.2027 kann zusätzlich die degressive AfA (30 %) angewendet werden. In der Summe: bis zu 70 % des Restkaufpreises im Kaufjahr.",
      },
    ],
  };

  return (
    <main className="bg-white min-h-screen">
      <Navbar variant="sub" />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(howToSchema) }} />

      {/* Hero */}
      <section className="pt-32 pb-10 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-center gap-3 mb-5 text-[12px]">
            <Link href="/" className="text-gray-400 hover:text-green-700">Startseite</Link>
            <span className="text-gray-300">/</span>
            <Link href="/wissen" className="text-gray-400 hover:text-green-700">Wissen</Link>
            <span className="text-gray-300">/</span>
            <span className="text-green-700 font-semibold">IAB Tiny House</span>
          </div>
          <span className="text-green-700 font-semibold text-xs uppercase tracking-widest">Steuer-Guide · IAB · §7g EStG</span>
          <h1 className="text-3xl sm:text-4xl font-black text-gray-900 mt-3 mb-4 tracking-tight leading-tight">
            IAB Tiny House: rund {STEUEREFFEKT_RUND} Steuern sparen – IAB, Sonder-AfA & degressive AfA
          </h1>
          <div className="flex items-center gap-3 mt-3 mb-6">
            <div className="w-8 h-8 rounded-full bg-green-700 flex items-center justify-center text-white font-black text-xs shrink-0">NS</div>
            <div className="text-[12px] text-gray-400 flex items-center gap-2 flex-wrap">
              <a href="https://www.linkedin.com/in/noah-stein-a5b486182/" target="_blank" rel="noopener noreferrer" className="text-gray-600 font-semibold hover:text-green-700 transition-colors">Noah Stein</a>
              <span>·</span>
              <span>TinyInvest Redaktion</span>
              <span>·</span>
              <time dateTime="2026-04-15">15. April 2026</time>
            </div>
          </div>
          <p className="text-gray-500 text-base leading-relaxed max-w-2xl mb-6">
            Das IAB Tiny House Modell ist eines der wirksamsten Steuerinstrumente im deutschen Steuerrecht für Investoren –
            du sparst Steuern, bevor du auch nur einen Euro ausgegeben hast. 2026 ist die Kombination aus IAB, Sonder-AfA und degressiver AfA besonders effektiv.
          </p>
          <div className="bg-green-50 border border-green-200 rounded-2xl p-5 mb-5">
            <p className="text-green-700 font-bold text-xs uppercase tracking-widest mb-2">IAB Tiny House – kurz erklärt</p>
            <p className="text-gray-700 text-[14px] leading-relaxed">
              Mit dem <strong>IAB Tiny House</strong>-Modell (§7g EStG) setzt du als Betrieb bis zu 50 % des geplanten Kaufpreises schon im Vorjahr steuerlich ab –
              ohne das Haus bereits zu besitzen. Bei {eur(B.kaufpreis)} Kaufpreis und {pct(B.steuersatz)} Steuersatz bedeutet das rund <strong>{IAB_EFFEKT_RUND} weniger Steuer</strong>.
              Im Kaufjahr folgt die Sonder-AfA (40 %), für Käufe bis Ende 2027 kombinierbar mit degressiver AfA (30 %) – zusammen bis zu 70 % auf den Restkaufpreis.
            </p>
          </div>
          <div className="border border-gray-100 rounded-2xl overflow-hidden mb-8 text-[13px]">
            <div className="bg-gray-50 px-4 py-2 border-b border-gray-100">
              <p className="font-bold text-gray-500 text-[11px] uppercase tracking-widest">Rechenbeispiel: {eur(B.kaufpreis)} Kaufpreis netto · {pct(B.steuersatz)} Grenzsteuersatz</p>
            </div>
            <div className="divide-y divide-gray-100">
              <div className="flex justify-between px-4 py-3">
                <div>
                  <span className="font-semibold text-gray-800">IAB §7g Abs.1</span>
                  <span className="text-gray-400 ml-2">{eur(B.iab)} Abzug im Vorjahr</span>
                </div>
                <span className="font-bold text-green-700">≈ {eur(B.steuereffektIab)}</span>
              </div>
              <div className="flex justify-between px-4 py-3">
                <div>
                  <span className="font-semibold text-gray-800">Sonder-AfA (40 %)</span>
                  <span className="text-gray-400 ml-2">{eur(B.sonderAfa)} auf AfA-Basis {eur(B.afaBasis)} im Kaufjahr</span>
                </div>
                <span className="font-bold text-green-700">≈ {eur(B.steuereffektSonderAfa)}</span>
              </div>
              <div className="flex justify-between px-4 py-3">
                <div>
                  <span className="font-semibold text-gray-800">Degressive AfA (30 %)</span>
                  <span className="text-gray-400 ml-2">{eur(B.degressiveAfa)} auf AfA-Basis {eur(B.afaBasis)} im Kaufjahr</span>
                </div>
                <span className="font-bold text-green-700">≈ {eur(B.steuereffektDegressiv)}</span>
              </div>
              <div className="flex justify-between px-4 py-3 bg-green-50">
                <span className="font-black text-gray-900">Gesamter Steuereffekt</span>
                <span className="font-black text-green-700">≈ {eur(B.steuereffektGesamt)}</span>
              </div>
            </div>
            <div className="px-4 py-2 bg-gray-50 border-t border-gray-100">
              <p className="text-gray-400 text-[11px]">§7g Abs.2 EStG: IAB mindert die AfA-Bemessungsgrundlage im Kaufjahr ({eur(B.kaufpreis)} − {eur(B.iab)} = {eur(B.afaBasis)}). Annahme: Kauf im Januar. Überwiegend Steuerstundung, abhängig vom persönlichen Grenzsteuersatz. Keine Steuerberatung.</p>
            </div>
          </div>
        </div>
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="rounded-2xl overflow-hidden relative" style={{ aspectRatio: "16/9" }}>
            <Image src="/images/outside/tiny-house-steuermodell-finanzamt.webp" alt="IAB Tiny House 2026 – So sparst du Steuern vor dem Kauf" fill className="object-cover" priority sizes="(max-width: 768px) 100vw, 896px" />
          </div>
        </div>
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 mt-6">
          <div className="flex flex-wrap gap-2 text-[11px]">
            {["IAB 50 %", "Bis zu 37.350 € vorziehen", "3 Jahre vor Kauf", "§7g Abs. 1 EStG", "Bewegliches Wirtschaftsgut"].map((tag) => (
              <span key={tag} className="bg-green-50 border border-green-100 text-green-700 font-semibold px-3 py-1 rounded-full">{tag}</span>
            ))}
          </div>
        </div>
      </section>

      {/* Article */}
      <article className="py-12">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">

          {/* Was ist neu 2026 */}
          <div className="max-w-3xl mb-14">
            <h2 className="text-2xl font-black text-gray-900 mb-4 tracking-tight">IAB Tiny House 2026: Was ist neu?</h2>
            <p className="text-gray-700 text-base leading-relaxed mb-5">
              Seit 2024 beträgt die Sonder-AfA nach §7g Abs. 5 EStG 40 % statt zuvor 20 % (Wachstumschancengesetz). Für Anschaffungen vom 01.07.2025 bis 31.12.2027 ist zusätzlich die degressive AfA mit bis zu 30 % wieder zulässig (Investitionssofortprogramm). Zusammen mit dem IAB (50 % vorab) lassen sich damit bis Ende des Kaufjahres rund 85 % der Anschaffungskosten geltend machen. Das Zeitfenster für die degressive AfA endet mit Anschaffungen bis 31.12.2027.
            </p>
            <p className="text-gray-700 text-base leading-relaxed mb-6">
              Für Investoren, die 2026 planen: Die Lieferverfügbarkeit unserer Modelle auf Vlemmix-Trailer liegt aktuell bei 8–12 Wochen, was eine planbare Investition ermöglicht. Wer außerdem noch keinen IAB für 2025 gebildet hat, kann prüfen lassen ob das rückwirkend noch möglich ist – solange der Steuerbescheid 2025 noch änderbar ist.
            </p>
            <div className="grid grid-cols-3 gap-4">
              {[
                { label: "IAB §7g", pct: "50 %", desc: "bis zu 3 Jahre vorab" },
                { label: "Sonder-AfA", pct: "40 %", desc: "seit 2024 (vorher 20 %)" },
                { label: "Deg. AfA", pct: "30 %", desc: "Kauf 07/2025 – 12/2027" },
              ].map((h) => (
                <div key={h.label} className="bg-green-50 border border-green-100 rounded-2xl p-4 text-center">
                  <p className="text-[10px] font-bold text-green-700 uppercase tracking-widest mb-1">{h.label}</p>
                  <p className="text-2xl font-black text-green-800 mb-1">{h.pct}</p>
                  <p className="text-[11px] text-gray-500">{h.desc}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Fließtext */}
          <div className="max-w-3xl space-y-10 mb-14">

            <div>
              <h2 className="text-2xl font-black text-gray-900 mb-4 tracking-tight">Was ist der IAB beim Tiny House?</h2>
              <p className="text-gray-700 text-base leading-relaxed">
                Das IAB Tiny House ist ein Steuerinstrument nach § 7g des Einkommensteuergesetzes (EStG), das Betrieben erlaubt, bis zu 50 % des geplanten Kaufpreises im Vorjahr des Kaufs steuerlich abzuziehen – bevor das Haus auch nur existiert. Ursprünglich zur Förderung kleiner und mittlerer Unternehmen gedacht, entfaltet dieses Werkzeug in Kombination mit mobilen Tiny Houses eine große Hebelwirkung für Selbstständige und Unternehmer. Ein Tiny House auf einem zugelassenen Trailer ohne feste Bodenverbindung kann rechtlich als bewegliches Wirtschaftsgut gelten. Dann ist der IAB möglich, vorausgesetzt, das Haus gehört zu einem Betrieb mit Gewinneinkünften, etwa einer gewerblichen Ferienvermietung. Reine Arbeitnehmer oder private Vermieter nach § 21 EStG können ihn nicht nutzen.
              </p>
            </div>

            <div>
              <h2 className="text-2xl font-black text-gray-900 mb-4 tracking-tight">Funktionsweise: Steuern sparen, bevor das Haus gebaut ist</h2>
              <p className="text-gray-700 text-base leading-relaxed mb-4">
                Das Besondere am Investitionsabzugsbetrag ist der zeitliche Vorwegeffekt. Investoren müssen nicht warten, bis das Tiny House fertiggestellt oder geliefert ist, um von den steuerlichen Vorteilen zu profitieren. Der IAB erlaubt es, bis zu 50 Prozent der voraussichtlichen Anschaffungs- und Herstellungskosten bereits in der Steuererklärung des aktuellen oder sogar des vorangegangenen Jahres gewinnmindernd geltend zu machen.
              </p>
              <p className="text-gray-700 text-base leading-relaxed">
                Planen Sie beispielsweise den Kauf eines Escape 660 On-Grid für 74.700 Euro netto, können Sie über den IAB bis zu 37.350 Euro vom Gewinn abziehen. Bei einem hohen persönlichen Steuersatz führt dies sofort zu einer Steuererstattung oder einer massiven Senkung der Steuerschuld. Nach der Festsetzung des IAB verbleibt ein großzügiger gesetzlicher Zeitraum von bis zu drei Jahren, um die tatsächliche Investition zu tätigen und das Tiny House zu erwerben.
              </p>
            </div>

            <div>
              <h2 className="text-2xl font-black text-gray-900 mb-4 tracking-tight">Der Liquiditätseffekt: Staatliche Co-Finanzierung</h2>
              <p className="text-gray-700 text-base leading-relaxed">
                Aus wirtschaftlicher Sicht wirkt der IAB wie ein zinsloses Darlehen vom Finanzamt oder eine direkte staatliche Co-Finanzierung. Die Steuerentlastung aus dem Abzug (beim Escape 660 On-Grid {eur(B.iab)} IAB, bei {pct(B.steuersatz)} Grenzsteuersatz rund {eur(B.steuereffektIab)}) fließt dem Investor als liquide Mittel zu. Dieses Geld steht sofort zur Verfügung und kann direkt als Eigenkapital für den Kauf des Tiny Houses genutzt oder anderweitig wertsteigernd angelegt werden. Weil in den Folgejahren entsprechend weniger Abschreibung übrig bleibt, wird die Steuer überwiegend verschoben, nicht erlassen – der Vorteil liegt in der früheren Liquidität und gegebenenfalls in einem niedrigeren Steuersatz in späteren Jahren.
              </p>
            </div>

            <Praxisbeispiel />

            <div>
              <h2 className="text-2xl font-black text-gray-900 mb-4 tracking-tight">Voraussetzungen und Kombination mit der Sonder-AfA</h2>
              <p className="text-gray-700 text-base leading-relaxed mb-4">
                Um den IAB erfolgreich nutzen zu können, müssen bestimmte steuerliche Rahmenbedingungen erfüllt sein. Die wichtigste Grenze betrifft den Gewinn des Investors: Der steuerliche Gewinn darf im Jahr der IAB-Bildung die Grenze von 200.000 Euro nicht überschreiten. Zudem muss das Tiny House im Jahr der Anschaffung und im darauffolgenden Jahr nachweislich zu mindestens 90 Prozent betrieblich bzw. zur gewerblichen Vermietung genutzt werden. Eine private Eigennutzung ist in diesem Zeitraum nahezu vollständig ausgeschlossen.
              </p>
              <p className="text-gray-700 text-base leading-relaxed">
                Der Steuerhebel endet jedoch nicht mit dem IAB. Im Jahr der tatsächlichen Anschaffung wird der zuvor gebildete IAB gewinnerhöhend aufgelöst, während gleichzeitig die Anschaffungskosten des Tiny Houses um genau diesen Betrag gemindert werden. Auf Basis dieses reduzierten Restwertes kann der Investor sofort eine <strong className="text-gray-900">Sonderabschreibung (Sonder-AfA) von bis zu 40 Prozent</strong> geltend machen — durch das Wachstumschancengesetz für Anschaffungen ab 2024 von 20 % auf 40 % angehoben. Daneben läuft die reguläre AfA: für Anschaffungen vom 01.07.2025 bis 31.12.2027 wahlweise degressiv mit bis zu 30 %, sonst linear über die Nutzungsdauer.
              </p>
            </div>

          </div>

          {/* Image Break */}
          <div className="relative rounded-2xl overflow-hidden my-14" style={{ aspectRatio: "16/7" }}>
            <Image src="/images/outside/tiny-house-escape-sachwert.webp" alt="Tiny House Kapitalanlage Sachwert" fill className="object-cover" priority sizes="(max-width: 768px) 100vw, 896px" />
          </div>

          <div className="max-w-3xl mb-14">
            <h2 className="text-2xl font-black text-gray-900 mb-4 tracking-tight">Strategischer Einsatz zur Steueroptimierung</h2>
            <p className="text-gray-700 text-base leading-relaxed mb-4">
              Der IAB für Tiny Houses ist ein ideales Instrument, um außergewöhnliche steuerliche Belastungen gezielt abzufedern. Typische Anwendungsszenarien sind Jahre, in denen Investoren durch Sonderzahlungen, Abfindungen, Boni, erfolgreiche Krypto-Gewinne oder den Verkauf von Unternehmensanteilen und Immobilien in eine extrem hohe Steuerprogression rutschen. Durch den gezielten Einsatz des IAB lässt sich das zu versteuernde Einkommen in genau diesen Spitzenjahren drastisch senken.
            </p>
            <p className="text-gray-700 text-base leading-relaxed mb-6">
              Gepaart mit einem professionellen Betreibermodell, das die touristische Vermietung mit geringem Aufwand über lokale Partner übernehmen, wandeln Anleger so eine drohende Steuerlast in einen renditestarken, inflationsgeschützten Sachwert um.
            </p>
            <div className="bg-green-50 border border-green-100 rounded-2xl p-6">
              <p className="text-green-700 font-bold text-sm mb-1">Steuerlicher Hinweis</p>
              <p className="text-green-800 text-[13px] leading-relaxed">
                Alle Steuereffekte sind Beispielrechnungen. Die individuelle Steuerersparnis hängt von der persönlichen Einkommenssituation und dem Grenzsteuersatz ab. Eine Beratung durch einen §7g-erfahrenen Steuerberater ist vor der Investition empfohlen.
              </p>
            </div>
          </div>

          {/* Nav */}
          <div className="flex flex-wrap gap-3 pt-4 border-t border-gray-100">
            <Link href="/wissen/afa-abschreibung" className="border border-green-200 text-green-700 hover:bg-green-50 font-semibold px-5 py-2.5 rounded-full text-[13px] transition-all">AfA & Abschreibung →</Link>
            <Link href="/wissen/steuerberater-finden" className="border border-gray-200 text-gray-600 hover:border-green-300 hover:text-green-700 font-semibold px-5 py-2.5 rounded-full text-[13px] transition-all">Steuerberater finden →</Link>
            <Link href="/wissen/7g-tiny-house-investment" className="border border-green-200 text-green-700 hover:bg-green-50 font-semibold px-5 py-2.5 rounded-full text-[13px] transition-all">§7g Leitfaden →</Link>
            <Link href="/tiny-house-als-kapitalanlage" className="border border-gray-200 text-gray-600 hover:border-green-300 hover:text-green-700 font-semibold px-5 py-2.5 rounded-full text-[13px] transition-all">Tiny House als Kapitalanlage →</Link>
            <Link href="/wissen" className="border border-gray-200 text-gray-600 hover:border-green-300 hover:text-green-700 font-semibold px-5 py-2.5 rounded-full text-[13px] transition-all">← Wissens-Hub</Link>
          </div>
        </div>
      </article>

      {/* FAQ */}
      <section className="py-16 bg-gray-50 border-t border-gray-100">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-xl font-black text-gray-900 mb-8 tracking-tight">FAQ: IAB für Tiny Houses</h2>
          <div className="space-y-4 mb-10">
            {faqItems.map((item, i) => (
              <div key={i} className="bg-white border border-gray-100 rounded-2xl p-6">
                <h3 className="font-black text-gray-900 text-[14px] mb-2">{item.question}</h3>
                <p className="text-gray-500 text-[13px] leading-relaxed">{item.answer}</p>
              </div>
            ))}
          </div>
          <div className="bg-gray-900 rounded-2xl p-8 text-white text-center">
            <h3 className="text-xl font-black mb-3">Tiny House mit IAB kaufen: Unterlagen & Liefertermin</h3>
            <p className="text-gray-400 text-sm mb-6 max-w-lg mx-auto">Wir senden dir Produktunterlagen, Preise und unser allgemeines Steuer-Factsheet zum Escape 660, das du mit deinem Steuerberater besprechen kannst – kostenlos und unverbindlich. Ob und wie der IAB in deinem Fall greift, prüft dein Steuerberater.</p>
            <div className="flex flex-wrap gap-3 justify-center">
              <ModalButton className="bg-green-600 hover:bg-green-500 text-white font-bold px-8 py-3.5 rounded-full text-sm transition-all">Unterlagen anfordern →</ModalButton>
              <Link href="/rechner/iab" className="border border-white/20 text-white hover:border-green-400 hover:text-green-400 font-semibold px-6 py-3.5 rounded-full text-sm transition-all">IAB-Rechner →</Link>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}

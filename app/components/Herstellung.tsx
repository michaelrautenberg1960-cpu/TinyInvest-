import Image from "next/image";

// Werkstattabschnitt auf /wissen/tiny-house-kaufen.
// Bilder sind freigegeben (14.12.2026). Nur das Trailer-Foto ist sicher einem Modell zugeordnet.
// Alt-Text: was auf dem Foto zu sehen ist. Text: Bildunterschrift mit Zusammenhang, nicht den Alt-Text wiederholen.
const SCHRITTE = [
  {
    bild: "tiny-house-rohbau-holzrahmen-werkstatt.webp",
    titel: "Rahmen und Folie",
    text: "Am Anfang steht ein Rahmen aus Holz. Er wird mit Folie geschlossen, danach folgen Leitungen und Fassade.",
    alt: "Holzrahmen mit heller Folie im Rohbau, daneben ein Haus mit schwarzer Fassade",
  },
  {
    bild: "tiny-house-fassade-profilblech-holz.webp",
    titel: "Fassade",
    text: "Außen kommen schwarzes Profilblech und Holzflächen auf den Rahmen. Die Fenster sind hier schon eingebaut.",
    alt: "Tiny House mit schwarzem Profilblech, rotbraunem Holz und Fenstern in einer Werkstatthalle",
  },
  {
    bild: "tiny-house-innenausbau-kueche.webp",
    titel: "Innenausbau",
    text: "Innen werden die Wände mit Holz verkleidet, dann folgt die Küchenzeile. Rechts geht es ins Bad.",
    alt: "Küchenzeile mit schwarzen Fronten, Spüle und Fenster vor einer hellen Holzwand",
  },
  {
    bild: "tiny-house-escape-840-vlemmix-trailer.webp",
    titel: "Auf dem Trailer",
    text: "Das Haus steht auf einem Vlemmix-Trailer und bleibt dadurch beweglich. Das Foto zeigt das Escape 840, das Escape 660 ist kürzer.",
    alt: "Escape 840 mit Holzgiebel und großem Fenster auf einem Vlemmix-Trailer",
  },
];

export default function Herstellung() {
  return (
    <div className="mb-12">
      <h2 className="text-2xl font-black text-gray-900 mb-4 tracking-tight">So entsteht ein Tiny House: Einblick in die Herstellerwerkstatt</h2>
      <p className="text-gray-700 text-base leading-relaxed mb-6 max-w-3xl">
        Die Aufnahmen stammen aus der Werkstatt unseres Herstellers und zeigen verschiedene Häuser im Bau. Die genaue Ausstattung deines Modells findest du im Konfigurator.
      </p>
      <figure className="mb-8">
        <video
          controls
          playsInline
          preload="none"
          poster="/video/tiny-house-escape-660-rundgang-werkstatt.webp"
          aria-label="Rundgang durch ein Escape 660 in der Herstellerwerkstatt"
          className="w-full rounded-2xl bg-black"
          style={{ aspectRatio: "848/392" }}
        >
          <source src="/video/tiny-house-escape-660-rundgang-werkstatt.mp4" type="video/mp4" />
        </video>
        <figcaption className="text-gray-700 text-sm leading-relaxed mt-3">
          Unser Besuch beim Hersteller: Wir gehen durch ein Escape 660 im Bau (36 Sekunden). Einzelne Ausstattung im Video, etwa die Toilette, kann vom Serienmodell abweichen.
        </figcaption>
      </figure>
      <ol className="grid sm:grid-cols-2 gap-6">
        {SCHRITTE.map((s, i) => (
          <li key={s.bild}>
            <figure>
              <div className="relative rounded-2xl overflow-hidden mb-3" style={{ aspectRatio: "1/1" }}>
                <Image src={`/images/werkstatt/${s.bild}`} alt={s.alt} fill className="object-cover" sizes="(max-width: 640px) 100vw, 432px" />
              </div>
              <figcaption>
                <h3 className="font-black text-gray-900 text-base mb-1">{i + 1}. {s.titel}</h3>
                <p className="text-gray-700 text-sm leading-relaxed">{s.text}</p>
              </figcaption>
            </figure>
          </li>
        ))}
      </ol>
    </div>
  );
}

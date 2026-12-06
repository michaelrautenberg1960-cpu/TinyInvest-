import { MetadataRoute } from "next";
import { supabase } from "@/app/lib/supabase";

const BASE_URL = "https://tinyhouse.investments";

// Regenerate hourly so new marketplace listings show up without a redeploy.
export const revalidate = 3600;

async function listingEntries(): Promise<MetadataRoute.Sitemap> {
  try {
    const { data, error } = await supabase.from("listings").select("id");
    if (error) throw error;
    return (data ?? []).map((l) => ({
      url: `${BASE_URL}/marktplatz/${l.id}`,
      changeFrequency: "weekly",
      priority: 0.7,
    }));
  } catch (err) {
    console.error("[sitemap] listings", err);
    return [];
  }
}

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  return [
    {
      url: BASE_URL,
      lastModified: "2026-11-03",
      changeFrequency: "weekly",
      priority: 1.0,
    },
    {
      url: `${BASE_URL}/marktplatz`,
      lastModified: "2026-11-03",
      changeFrequency: "weekly",
      priority: 0.9,
    },
    {
      url: `${BASE_URL}/so-funktioniert-es`,
      lastModified: "2026-11-03",
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: `${BASE_URL}/renditemodell`,
      lastModified: "2026-11-03",
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: `${BASE_URL}/steuervorteil`,
      lastModified: "2026-11-03",
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: `${BASE_URL}/galerie`,
      lastModified: "2026-11-03",
      changeFrequency: "monthly",
      priority: 0.6,
    },
    {
      url: `${BASE_URL}/partner`,
      lastModified: "2026-11-03",
      changeFrequency: "monthly",
      priority: 0.6,
    },
    {
      url: `${BASE_URL}/impressum`,
      lastModified: "2026-10-30",
      changeFrequency: "yearly",
      priority: 0.2,
    },
    {
      url: `${BASE_URL}/datenschutz`,
      lastModified: "2026-11-14",
      changeFrequency: "yearly",
      priority: 0.2,
    },
    {
      url: `${BASE_URL}/agb`,
      lastModified: "2026-07-05",
      changeFrequency: "yearly",
      priority: 0.2,
    },
    {
      url: `${BASE_URL}/wissen`,
      lastModified: "2026-11-25",
      changeFrequency: "weekly",
      priority: 0.8,
    },
    {
      url: `${BASE_URL}/tiny-house-als-kapitalanlage`,
      lastModified: "2026-11-11",
      changeFrequency: "monthly",
      priority: 1.0,
    },
    {
      url: `${BASE_URL}/wissen/afa-abschreibung`,
      lastModified: "2026-11-03",
      changeFrequency: "monthly",
      priority: 0.9,
    },
    {
      url: `${BASE_URL}/wissen/direktinvestment`,
      lastModified: "2026-11-03",
      changeFrequency: "monthly",
      priority: 0.9,
    },
    {
      url: `${BASE_URL}/wissen/tiny-house-als-rendite`,
      lastModified: "2026-11-03",
      changeFrequency: "monthly",
      priority: 0.9,
    },
    {
      url: `${BASE_URL}/wissen/steuerberater-finden`,
      lastModified: "2026-10-06",
      changeFrequency: "monthly",
      priority: 0.85,
    },
    {
      url: `${BASE_URL}/wissen/host-werden`,
      lastModified: "2026-10-06",
      changeFrequency: "monthly",
      priority: 0.85,
    },
    {
      url: `${BASE_URL}/hosts`,
      lastModified: "2026-11-03",
      changeFrequency: "monthly",
      priority: 0.85,
    },
    {
      url: `${BASE_URL}/konfigurator`,
      lastModified: "2026-11-03",
      changeFrequency: "monthly",
      priority: 0.7,
    },
    {
      url: `${BASE_URL}/rechner/iab`,
      lastModified: "2026-11-03",
      changeFrequency: "monthly",
      priority: 0.9,
    },
    {
      url: `${BASE_URL}/rechner/rendite`,
      lastModified: "2026-11-03",
      changeFrequency: "monthly",
      priority: 0.9,
    },
    {
      url: `${BASE_URL}/wissen/tiny-house-genehmigung`,
      lastModified: "2026-10-06",
      changeFrequency: "monthly",
      priority: 0.9,
    },
    {
      url: `${BASE_URL}/wissen/ferienimmobilie-steuer`,
      lastModified: "2026-11-03",
      changeFrequency: "monthly",
      priority: 0.9,
    },
    {
      url: `${BASE_URL}/wissen/tiny-house-airbnb`,
      lastModified: "2026-10-06",
      changeFrequency: "monthly",
      priority: 0.9,
    },
    {
      url: `${BASE_URL}/wissen/tiny-house-standorte`,
      lastModified: "2026-10-06",
      changeFrequency: "monthly",
      priority: 0.9,
    },
    {
      url: `${BASE_URL}/wissen/passive-einnahmen-immobilien`,
      lastModified: "2026-11-03",
      changeFrequency: "monthly",
      priority: 0.9,
    },
    {
      url: `${BASE_URL}/wissen/tiny-house-kaufen-checkliste`,
      lastModified: "2026-11-03",
      changeFrequency: "monthly",
      priority: 0.9,
    },
    {
      url: `${BASE_URL}/wissen/7g-tiny-house-investment`,
      lastModified: "2026-11-03",
      changeFrequency: "monthly",
      priority: 1.0,
    },
    {
      url: `${BASE_URL}/wissen/tiny-house-vs-eigentumswohnung`,
      lastModified: "2026-11-11",
      changeFrequency: "monthly",
      priority: 0.9,
    },
    {
      url: `${BASE_URL}/wissen/tiny-house-vs-festgeld`,
      lastModified: "2026-11-25",
      changeFrequency: "monthly",
      priority: 0.85,
    },
    {
      url: `${BASE_URL}/wissen/tiny-house-vs-ferienwohnung`,
      lastModified: "2026-11-25",
      changeFrequency: "monthly",
      priority: 0.85,
    },
    {
      url: `${BASE_URL}/wissen/container-direktinvestment-alternative`,
      lastModified: "2026-11-25",
      changeFrequency: "monthly",
      priority: 0.85,
    },
    {
      url: `${BASE_URL}/wissen/wohnmobil-vermieten-kapitalanlage`,
      lastModified: "2026-11-25",
      changeFrequency: "monthly",
      priority: 0.85,
    },
    {
      url: `${BASE_URL}/wissen/tiny-house-investment-einsteiger`,
      lastModified: "2026-12-06",
      changeFrequency: "monthly",
      priority: 0.9,
    },
    {
      url: `${BASE_URL}/wissen/iab-laeuft-aus`,
      lastModified: "2026-12-02",
      changeFrequency: "monthly",
      priority: 0.9,
    },
    {
      url: `${BASE_URL}/wissen/iab-2026-jahresende`,
      lastModified: "2026-11-03",
      changeFrequency: "monthly",
      priority: 0.9,
    },
    {
      url: `${BASE_URL}/wissen/iab-tiny-house`,
      lastModified: "2026-11-14",
      changeFrequency: "monthly",
      priority: 0.9,
    },
    {
      url: `${BASE_URL}/wissen/tiny-house-steuern-sparen`,
      lastModified: "2026-11-03",
      changeFrequency: "monthly",
      priority: 0.9,
    },
    {
      url: `${BASE_URL}/wissen/tiny-house-rendite-rechner`,
      lastModified: "2026-10-06",
      changeFrequency: "monthly",
      priority: 0.9,
    },
    {
      url: `${BASE_URL}/wissen/solaranlage-alternative`,
      lastModified: "2026-11-03",
      changeFrequency: "monthly",
      priority: 0.9,
    },
    {
      url: `${BASE_URL}/wissen/pv-anlage-als-kapitalanlage`,
      lastModified: "2026-11-03",
      changeFrequency: "monthly",
      priority: 0.9,
    },
    {
      url: `${BASE_URL}/wissen/pv-direktinvestment-alternative`,
      lastModified: "2026-11-03",
      changeFrequency: "monthly",
      priority: 0.9,
    },
    {
      url: `${BASE_URL}/wissen/tiny-house-kaufen`,
      lastModified: "2026-11-03",
      changeFrequency: "monthly",
      priority: 0.9,
    },
    {
      url: `${BASE_URL}/wissen/tiny-house-kaufen-mit-grundstueck`,
      lastModified: "2026-11-03",
      changeFrequency: "monthly",
      priority: 0.9,
    },
    {
      url: `${BASE_URL}/wissen/tiny-house-steuer-risiken`,
      lastModified: "2026-10-06",
      changeFrequency: "monthly",
      priority: 0.85,
    },
    {
      url: `${BASE_URL}/wissen/senioren`,
      lastModified: "2026-11-03",
      changeFrequency: "monthly",
      priority: 0.9,
    },
    {
      url: `${BASE_URL}/wissen/aerzte`,
      lastModified: "2026-11-03",
      changeFrequency: "monthly",
      priority: 0.9,
    },
    {
      url: `${BASE_URL}/wissen/freiberufler`,
      lastModified: "2026-11-03",
      changeFrequency: "monthly",
      priority: 0.9,
    },
    {
      url: `${BASE_URL}/wissen/it-freelancer`,
      lastModified: "2026-11-03",
      changeFrequency: "monthly",
      priority: 0.9,
    },
    {
      url: `${BASE_URL}/wissen/unternehmer`,
      lastModified: "2026-11-03",
      changeFrequency: "monthly",
      priority: 0.9,
    },
    {
      url: `${BASE_URL}/wissen/zielgruppen`,
      lastModified: "2026-11-12",
      changeFrequency: "monthly",
      priority: 0.85,
    },
    {
      url: `${BASE_URL}/wissen/investitionsabzugsbetrag-immobilien`,
      lastModified: "2026-11-12",
      changeFrequency: "monthly",
      priority: 0.85,
    },
    {
      url: `${BASE_URL}/wissen/tiny-house-altersvorsorge`,
      lastModified: "2026-11-03",
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: `${BASE_URL}/wissen/rentenlucke-schliessen`,
      lastModified: "2026-11-03",
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: `${BASE_URL}/wissen/tiny-house-vs-etf-altersvorsorge`,
      lastModified: "2026-11-03",
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: `${BASE_URL}/wissen/tiny-house-finanzierung`,
      lastModified: "2026-11-03",
      changeFrequency: "monthly",
      priority: 0.85,
    },
    ...(await listingEntries()),
  ];
}

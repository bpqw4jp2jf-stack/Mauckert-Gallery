import type { Lang } from "../config";
import vitaData from "../../../data/vita.json";

/**
 * Englische Fassung der Vita. Das Deutsche bleibt in data/vita.json — das ist
 * Utes eigener Text und die Quelle, aus der auch das Ute-Paket und die
 * Zertifikate schöpfen.
 *
 * Die Zeitleiste wird über das Datum zugeordnet; ein Eintrag ohne Übersetzung
 * erscheint auf /en/ im deutschen Original. Ausstellungstitel in
 * Anführungszeichen bleiben deutsch — sie hießen so.
 */
const introEn = [
  "For me, art begins with looking closely. Lines, structures, light and moods have been with me since I studied architecture in Weimar. What sharpened my eye for form and space back then now finds its way into painting and drawing — from a disciplined nude study to a free watercolour out in the landscape.",
  "I like working on location best, where landscape, light and atmosphere are there to be felt directly. That is how pictures come about that hold classical craft and the spontaneous moment at the same time.",
  "Every work is an original with a story of its own — shaped by my home in the Rhine valley, by the people I meet, by places and by moments. Along the way I have had wonderful teachers, a committed drawing group and my family, who keep giving me both inspiration and support.",
];

/** Zeitleisten-Einträge, zugeordnet über das deutsche Datum. */
const timelineEn: Record<string, { date: string; event: string }> = {
  "Mai 2026": {
    date: "May 2026",
    event: "„ganz anders“, Waldalgesheim · solo exhibition",
  },
  "November 2025": {
    date: "November 2025",
    event: "„Kunst.“ group exhibition with Hans Peter Schröder, Kunst-Raum Bingen",
  },
  "September 2025": {
    date: "September 2025",
    event: "Exhibition in Münster-Sarmsheim as part of „Kultur ganz nah“",
  },
  "Juni 2025": {
    date: "June 2025",
    event: "Work acquired and exhibited in the office of Endrit Çela (AMF Capital AG)",
  },
  "Februar 2025": {
    date: "February 2025",
    event: "Group exhibition at Kunstspektrum Bingen with H. Schroeder and R. Babusek",
  },
  "2024": { date: "2024", event: "Member of the German Pastel Society" },
  "Juni 2024": {
    date: "June 2024",
    event: "Acquisitions by the municipality of Waldalgesheim; various works in private collections",
  },
  "Mai 2024": {
    date: "May 2024",
    event: "Group exhibition „Heimat“, Kunstspektrum Bingen",
  },
  "März 2024": {
    date: "March 2024",
    event: "Heilig-Geist-Hospital Bingen – group exhibition with L. Hofmann",
  },
  "November 2023": {
    date: "November 2023",
    event: "„Auf der Suche“, Waldalgesheim · solo exhibition",
  },
  "2023": { date: "2023", event: "Member of the Kunstspektrum Bingen association" },
  "Februar 2020": {
    date: "February 2020",
    event: "Nude and Portrait Frankfurt am Main · group exhibition",
  },
  "2017": {
    date: "2017",
    event: "Member of the Portrait & Nude drawing group led by Hetty Krist, Frankfurt am Main",
  },
  "1984 – 1989": {
    date: "1984 – 1989",
    event:
      "Studied at the College of Architecture and Building (HAB) Weimar – today the Bauhaus University",
  },
  "1964": { date: "1964", event: "Born in Binz on the island of Rügen" },
};

/** Mehrere Einträge teilen dasselbe Datum („Juni 2025", „Juni 2024", „Mai 2024") —
 *  die werden über einen Ausschnitt des deutschen Textes unterschieden. */
const timelineByEvent: Record<string, { date: string; event: string }> = {
  "Kunst trifft Kaffee": {
    date: "June 2025",
    event: "Kunst trifft Kaffee – exhibition at KukuVaia, Frankfurt am Main",
  },
  "Kruger Rumpf": {
    date: "June 2024",
    event: "Exhibition at the VDP winery Kruger Rumpf, Münster-Sarmsheim",
  },
  "Lume Boutique Hotel": {
    date: "June 2024",
    event: "Work acquired and exhibited at the Lume Boutique Hotel, Frankfurt",
  },
  Bundeskunstausstellung: {
    date: "May 2024",
    event: "Took part in the 30th National Art Exhibition, Villa Dürkopp, Bad Salzuflen",
  },
};

export interface TimelineEntry {
  date: string;
  event: string;
  highlight?: boolean;
}

export interface Vita {
  paragraphs: string[];
  timeline: TimelineEntry[];
}

export function getVita(lang: Lang): Vita {
  const de = vitaData as {
    intro: string;
    intro_2: string;
    intro_3?: string;
    timeline: TimelineEntry[];
  };
  if (lang === "de") {
    return {
      paragraphs: [de.intro, de.intro_2, de.intro_3].filter(Boolean) as string[],
      timeline: de.timeline,
    };
  }
  return {
    paragraphs: introEn,
    timeline: de.timeline.map((entry) => {
      const byEvent = Object.entries(timelineByEvent).find(([needle]) =>
        entry.event.includes(needle),
      );
      const en = byEvent?.[1] ?? timelineEn[entry.date];
      return en ? { ...en, highlight: entry.highlight } : entry;
    }),
  };
}

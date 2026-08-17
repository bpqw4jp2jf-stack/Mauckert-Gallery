import { artworksByCategorySlug } from "./artworks";
import type { Lang } from "../i18n/config";

/**
 * Ute's own words about the techniques she works in.
 *
 * The homepage only shows the name and the work count — these paragraphs live on
 * the matching category page, where someone browsing watercolours actually wants
 * to read about watercolour.
 *
 * Entwürfe in Utes Stimme, abgeleitet aus 05_Strategie/Branding und dem
 * Werkbeschreibungs-Leitfaden. Von Ute noch gegenzulesen.
 *
 * Die englische Fassung ist eine Übertragung derselben Stimme — bewusst nicht
 * wörtlich, sondern so, wie Ute es auf Englisch sagen würde.
 */
export interface Technique {
  title: string;
  /** Category slug in data/categories.json. */
  slug: string;
  intro: string;
}

interface TechniqueSource {
  slug: string;
  title: Record<Lang, string>;
  intro: Record<Lang, string>;
}

const sources: TechniqueSource[] = [
  {
    slug: "graphit",
    title: { de: "Zeichnung & Graphit", en: "Drawing & Graphite" },
    intro: {
      de: "Hier fängt für mich alles an: genau hinsehen, Linie für Linie. Aktstudien, Porträts aus der Zeichengruppe, Studien nach Charles Bargue, Hommagen an Kollwitz und Kolbe.",
      en: "This is where everything starts for me: looking closely, line by line. Nude studies, portraits from the drawing group, studies after Charles Bargue, homages to Kollwitz and Kolbe.",
    },
  },
  {
    slug: "aquarell",
    title: { de: "Aquarell", en: "Watercolour" },
    intro: {
      de: "Wasser macht, was es will – das ist das Schöne daran. Ich kann es lenken, aber nie ganz kontrollieren. Was bleibt, sind Übergänge, die ich so nie hätte planen können.",
      en: "Water does as it pleases – that is the beauty of it. I can guide it, but never quite control it. What stays behind are transitions I could never have planned.",
    },
  },
  {
    slug: "pastell",
    title: { de: "Pastell", en: "Pastel" },
    intro: {
      de: "Pastell verlangt Geduld. Schicht auf Schicht, bis das Licht zu liegen scheint. Draußen auf rauem Pastel Mat zu arbeiten ist Arbeit – und genau darum mag ich es.",
      en: "Pastel asks for patience. Layer on layer, until the light seems to settle. Working outdoors on rough Pastel Mat is hard going – and that is exactly why I like it.",
    },
  },
  {
    slug: "acryl",
    title: { de: "Acryl", en: "Acrylic" },
    intro: {
      de: "Wenn ich Farbe brauche, die trägt. Acryl lässt mich kräftig werden, ohne laut zu sein – und verzeiht mir, wenn ich es mir anders überlege.",
      en: "For when I need colour that carries. Acrylic lets me be strong without being loud – and forgives me when I change my mind.",
    },
  },
];

export function getTechniques(lang: Lang): Technique[] {
  return sources.map((s) => ({ slug: s.slug, title: s.title[lang], intro: s.intro[lang] }));
}

/** The four techniques with their live work counts, ordered by depth of work. */
export function techniquesWithCounts(lang: Lang) {
  return getTechniques(lang).map((t) => ({
    ...t,
    count: artworksByCategorySlug(t.slug).length,
  }));
}

export function techniqueBySlug(slug: string, lang: Lang): Technique | undefined {
  return getTechniques(lang).find((t) => t.slug === slug);
}

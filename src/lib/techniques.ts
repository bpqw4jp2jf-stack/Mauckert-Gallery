import { artworksByCategorySlug } from "./artworks";

/**
 * Ute's own words about the techniques she works in.
 *
 * The homepage only shows the name and the work count — these paragraphs live on
 * the matching category page, where someone browsing watercolours actually wants
 * to read about watercolour.
 *
 * Entwürfe in Utes Stimme, abgeleitet aus 05_Strategie/Branding und dem
 * Werkbeschreibungs-Leitfaden. Von Ute noch gegenzulesen.
 */
export interface Technique {
  title: string;
  /** Category slug in data/categories.json. */
  slug: string;
  intro: string;
}

export const techniques: Technique[] = [
  {
    title: "Zeichnung & Graphit",
    slug: "graphit",
    intro:
      "Hier fängt für mich alles an: genau hinsehen, Linie für Linie. Aktstudien, Porträts aus der Zeichengruppe, Studien nach Charles Bargue, Hommagen an Kollwitz und Kolbe.",
  },
  {
    title: "Aquarell",
    slug: "aquarell",
    intro:
      "Wasser macht, was es will – das ist das Schöne daran. Ich kann es lenken, aber nie ganz kontrollieren. Was bleibt, sind Übergänge, die ich so nie hätte planen können.",
  },
  {
    title: "Pastell",
    slug: "pastell",
    intro:
      "Pastell verlangt Geduld. Schicht auf Schicht, bis das Licht zu liegen scheint. Draußen auf rauem Pastel Mat zu arbeiten ist Arbeit – und genau darum mag ich es.",
  },
  {
    title: "Acryl",
    slug: "acryl",
    intro:
      "Wenn ich Farbe brauche, die trägt. Acryl lässt mich kräftig werden, ohne laut zu sein – und verzeiht mir, wenn ich es mir anders überlege.",
  },
];

/** The four techniques with their live work counts, ordered by depth of work. */
export function techniquesWithCounts() {
  return techniques.map((t) => ({ ...t, count: artworksByCategorySlug(t.slug).length }));
}

export function techniqueBySlug(slug: string): Technique | undefined {
  return techniques.find((t) => t.slug === slug);
}

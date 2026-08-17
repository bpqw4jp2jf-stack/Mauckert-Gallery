import type { Lang } from "../config";
import type { Exhibition } from "../../lib/exhibitions";

/**
 * Englische Fassung der Ausstellungstexte, zugeordnet über den Slug.
 *
 * Was nicht übersetzt wird:
 * · **Titel** („ganz anders", „Auf der Suche") — so hießen die Ausstellungen.
 *   Wo eine englische Lesehilfe hilft, steht sie in Klammern im Untertitel.
 * · **Orte** — Eigennamen.
 * · **Presseartikel** — die Beiträge sind wörtliche Zeitungstexte. Eine
 *   Übersetzung als Zitat auszugeben, wäre ein anderer Text als der gedruckte.
 *   Auf /en/ bleibt der Artikel deutsch, mit Hinweis darüber.
 */
interface ExhibitionEn {
  subtitle: string;
  date_label: string;
  description: string;
}

const en: Record<string, ExhibitionEn> = {
  "ganz-anders": {
    subtitle: "Solo exhibition („ganz anders“ – completely different)",
    date_label: "May 2026",
    description:
      "Second solo exhibition in Waldalgesheim. New work by Ute Mauckert – drawings, watercolours, pastels, urban sketches and acrylic pieces.",
  },
  "kunst-punkt": {
    subtitle: "Group exhibition with Hans Peter Schröder",
    date_label: "November 2025",
    description:
      "Joint exhibition by Ute Mauckert and Hans Peter Schröder at the Kunst-Raum Bingen. Two members of the Binger Kunstspektrum and keen urban sketchers show Bingen and its surroundings from their own points of view – „a way of seeing with different eyes“. Alongside them, homages to the Old Masters.",
  },
  "kunst-trifft-kaffee": {
    subtitle: "KukuVaia × Mauckert Gallery",
    date_label: "June 2025",
    description:
      "Exhibition at KukuVaia in Frankfurt am Main. Selected works in a café-gallery format, with poster, list of exhibits and a private view.",
  },
  "alles-kann-nix-muss": {
    subtitle: "Group exhibition with Rudolf Babusek & Hans Schröder",
    date_label: "1 – 27 February 2025",
    description:
      "Three members of the Kunstspektrum Bingen show work from their own repertoires, each with a distinct hand. One theme runs through it: a critical look at artificial intelligence in art. Taking a Japanese-style garden as their starting point, the three artists turned to the koi in the pond and to a Japanese pine, each in a different technique.",
  },
  "auf-der-suche": {
    subtitle: "Drawings and paintings · solo exhibition („Auf der Suche“ – searching)",
    date_label: "November 2023",
    description:
      "Ute Mauckert's first solo exhibition. Drawings, watercolours, pastels, urban sketches and acrylic works – a range that makes the breadth of the journey visible. Several of the watercolours and pastels come from the countryside around Waldalgesheim itself.",
  },
};

/** Ausstellung in der gewünschten Sprache. Fehlt eine Übersetzung, bleibt der
 *  deutsche Text stehen — besser als eine leere Seite. */
export function localizeExhibition(e: Exhibition, lang: Lang): Exhibition {
  if (lang === "de") return e;
  const t = en[e.slug];
  if (!t) return e;
  return { ...e, subtitle: t.subtitle, date_label: t.date_label, description: t.description };
}

export function localizeExhibitions(list: Exhibition[], lang: Lang): Exhibition[] {
  return list.map((e) => localizeExhibition(e, lang));
}

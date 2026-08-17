import artworksData from "../../data/artworks.json";
import categoriesData from "../../data/categories.json";
import type { Lang } from "../i18n/config";
import { intlLocale } from "../i18n/config";
import { artworkDescription, categoryName } from "../i18n/artwork-text";
import { useTranslations } from "../i18n/ui";

export interface ArtworkMedia {
  id: string;
  title: string | null;
  width: number | null;
  height: number | null;
  original_url: string;
  display_url: string;
  local_path?: string;
}

export interface Artwork {
  slug: string;
  name: string;
  description: string;
  price: number | null;
  currency: string;
  formatted_price: string | null;
  category_ids: string[];
  categories: string[];
  category_slugs: string[];
  in_stock: boolean;
  /** Privatbesitz (Familie/Simon): nicht verkäuflich, aber auch nicht verkauft. */
  not_for_sale?: boolean;
  media: ArtworkMedia[];
  source_url: string;
}

export interface Category {
  id: string;
  name: string;
  slug: string;
}

export const artworks: Artwork[] = artworksData as Artwork[];
export const categories: Category[] = categoriesData as Category[];

export function artworksByCategorySlug(slug: string): Artwork[] {
  return artworks.filter((a) => a.category_slugs.includes(slug));
}

export function getArtworkBySlug(slug: string): Artwork | undefined {
  return artworks.find((a) => a.slug === slug);
}

export function primaryImage(a: Artwork): string {
  const m = a.media[0];
  if (!m) return "";
  return m.local_path || m.display_url;
}

/**
 * Grid-sized copy of the primary image, produced by scripts/build-artwork-thumbs.mjs
 * (foo__0.jpg -> foo__0-thumb.jpg). Gallery pages show up to 132 cards at once,
 * where the full 1600px files cost ~69 MB per view.
 *
 * Falls back to the full image for anything not served from our own
 * /images/artworks folder (e.g. a remote display_url), so a missing thumb shows
 * a heavy picture rather than a broken one.
 */
export function thumbImage(a: Artwork): string {
  const src = primaryImage(a);
  if (!src.startsWith("/images/artworks/")) return src;
  return src.replace(/\.(jpe?g|png)$/i, "-thumb.jpg");
}

/**
 * True width/height ratio of the primary image. Cards use this instead of a
 * fixed 3/4 box — the works run from 0.65 to 3.08, so a forced portrait crop
 * cut into more than half of them.
 */
export function aspectRatio(a: Artwork): number | null {
  const m = a.media[0];
  if (!m?.width || !m?.height) return null;
  return m.width / m.height;
}

/** Pixel dimensions of the primary image, for width/height on <img>. */
export function imageSize(a: Artwork): { width: number; height: number } | null {
  const m = a.media[0];
  if (!m?.width || !m?.height) return null;
  return { width: m.width, height: m.height };
}

export function formatPrice(a: Artwork, lang: Lang = "de"): string {
  // formatted_price kommt aus dem Wix-Export und ist deutsch formatiert
  // („650,00€") — im Englischen deshalb immer selbst formatieren.
  if (lang === "de" && a.formatted_price) return a.formatted_price;
  if (a.price == null) return useTranslations(lang)("artwork.priceOnRequest");
  return new Intl.NumberFormat(intlLocale[lang], {
    style: "currency",
    currency: a.currency || "EUR",
    maximumFractionDigits: 0,
  }).format(a.price);
}

/**
 * Beschreibung ohne HTML. In artworks.json steckt Wix-Markup (<p>…</p>, &nbsp;),
 * das für Meta-Beschreibung, Alt-Text und Anzeige wegmuss.
 */
export function plainDescription(a: Artwork): string {
  return (a.description || "")
    .replace(/<[^>]*>/g, " ")
    .replace(/&nbsp;/gi, " ")
    .replace(/&amp;/gi, "&")
    .replace(/&quot;/gi, '"')
    .replace(/&#39;/g, "'")
    .replace(/&lt;/gi, "<")
    .replace(/&gt;/gi, ">")
    .replace(/\s+/g, " ")
    .trim();
}

/** Beschreibung in der Seitensprache (Übersetzungen in i18n/artwork-text.ts). */
export function describe(a: Artwork, lang: Lang): string {
  return artworkDescription(plainDescription(a), lang);
}

/** Kategorienamen eines Werks in der Seitensprache. */
export function artworkCategories(a: Artwork, lang: Lang): string[] {
  return a.category_slugs.map((slug, i) => categoryName(slug, a.categories[i] ?? slug, lang));
}

/** Kategorien für Filterleiste und Kategorieseiten, in der Seitensprache. */
export function localizedCategories(lang: Lang): Category[] {
  return categories.map((c) => ({ ...c, name: categoryName(c.slug, c.name, lang) }));
}

/** Verkaufsstatus als Text: „Verkauft" bzw. „Privatbesitz" — Privatbesitz ist
 *  nicht kaufbar, aber auch nicht verkauft. */
export function statusLabel(a: Artwork, lang: Lang): string {
  const t = useTranslations(lang);
  return a.not_for_sale ? t("artwork.notForSale") : t("artwork.sold");
}

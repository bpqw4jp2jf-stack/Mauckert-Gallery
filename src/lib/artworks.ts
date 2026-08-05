import artworksData from "../../data/artworks.json";
import categoriesData from "../../data/categories.json";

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

export function formatPrice(a: Artwork): string {
  if (a.formatted_price) return a.formatted_price;
  if (a.price == null) return "Preis auf Anfrage";
  return new Intl.NumberFormat("de-DE", {
    style: "currency",
    currency: a.currency || "EUR",
    maximumFractionDigits: 0,
  }).format(a.price);
}

import type { Lang } from "./config";

/**
 * Die einzige Stelle, an der URLs stehen. Jede Seite kennt ihren Schlüssel und
 * holt sich den Pfad für ihre Sprache — dadurch kann der Sprachumschalter
 * zwischen den beiden Fassungen springen, ohne Pfade zu erraten.
 *
 * ⚠️ Die deutschen Pfade sind seit Mai 2026 live und indexiert — nicht ändern.
 * Englische Pfade sind übersetzt (nicht /en/galerie/), damit sie sich für
 * englische Besucher und Suchmaschinen richtig lesen.
 */
export type RouteKey =
  | "home"
  | "gallery"
  | "sketchbook"
  | "about"
  | "exhibitions"
  | "business"
  | "contact"
  | "imprint"
  | "privacy";

const routes: Record<RouteKey, Record<Lang, string>> = {
  home: { de: "/", en: "/en/" },
  gallery: { de: "/galerie/", en: "/en/gallery/" },
  sketchbook: { de: "/skizzenbuch/", en: "/en/sketchbook/" },
  about: { de: "/vita/", en: "/en/about/" },
  exhibitions: { de: "/ausstellungen/", en: "/en/exhibitions/" },
  business: { de: "/unternehmen/", en: "/en/business/" },
  contact: { de: "/kontakt/", en: "/en/contact/" },
  imprint: { de: "/impressum/", en: "/en/imprint/" },
  privacy: { de: "/datenschutz/", en: "/en/privacy/" },
};

export function path(key: RouteKey, lang: Lang): string {
  return routes[key][lang];
}

/** Werk-Detailseite. Der Slug bleibt in beiden Sprachen gleich — Werktitel sind
 *  Eigennamen, und ein zweiter Slug-Satz müsste ewig mitgepflegt werden. */
export function artworkPath(slug: string, lang: Lang): string {
  return `${routes.gallery[lang]}${slug}/`;
}

export function categoryPath(slug: string, lang: Lang): string {
  return lang === "de" ? `/galerie/kategorie/${slug}/` : `/en/gallery/category/${slug}/`;
}

export function exhibitionPath(slug: string, lang: Lang): string {
  return `${routes.exhibitions[lang]}${slug}/`;
}

/**
 * Gegenstück eines Pfades in der anderen Sprache — für die Sitemap, die aus
 * dem fertigen Build nur URLs kennt und keine Seiten-Props.
 *
 * Die Sitemap-Integration paart Sprachfassungen über gleiche Pfade; weil die
 * englischen Pfade übersetzt sind (/en/gallery/ statt /en/galerie/), erkennt
 * sie die Paare nicht selbst. Gibt null zurück, wo es kein Gegenstück gibt
 * (z. B. /werk-erfassen).
 */
export function alternatePathFor(pathname: string): { de: string; en: string } | null {
  const p = pathname.endsWith("/") ? pathname : pathname + "/";

  for (const pair of Object.values(routes)) {
    if (p === pair.de) return pair;
    if (p === pair.en) return pair;
  }

  // Dynamische Routen: Präfix tauschen, Slug beibehalten.
  const dynamic: [string, string][] = [
    [`/galerie/kategorie/`, `/en/gallery/category/`],
    [routes.gallery.de, routes.gallery.en],
    [routes.exhibitions.de, routes.exhibitions.en],
  ];
  for (const [dePrefix, enPrefix] of dynamic) {
    if (p.startsWith(dePrefix) && p !== dePrefix) {
      const slug = p.slice(dePrefix.length);
      return { de: p, en: enPrefix + slug };
    }
    if (p.startsWith(enPrefix) && p !== enPrefix) {
      const slug = p.slice(enPrefix.length);
      return { de: dePrefix + slug, en: p };
    }
  }
  return null;
}

/** Navigation im Header — Reihenfolge gilt für beide Sprachen. */
export const navKeys: RouteKey[] = [
  "home",
  "gallery",
  "sketchbook",
  "about",
  "exhibitions",
  "business",
  "contact",
];

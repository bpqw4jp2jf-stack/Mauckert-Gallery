import type { Artwork } from "./artworks";
import { artworks, getArtworkBySlug } from "./artworks";
import { heroArtwork } from "./hero";
import featuredData from "../../data/featured.json";

interface FeaturedEntry {
  slug: string;
  tag: string;
  sold?: boolean;
}

/**
 * Alle Werke, die ein Besucher heute wirklich kaufen kann und die ein Bild
 * haben. Dieselbe Messlatte wie im Schaufenster oben (`sellableMasterpieces` in
 * hero.ts), nur über den ganzen Bestand statt über die neun Masterpieces:
 * verfügbar, nicht in Privatbesitz, mit Preis, mit Bild.
 *
 * Stand 01.09.2026: 42 von 130 Werken.
 */
function showable(): Artwork[] {
  return artworks.filter(
    (a) =>
      a.in_stock !== false &&
      !a.not_for_sale &&
      a.price != null &&
      !!a.media?.[0]?.local_path,
  );
}

/**
 * Der Vorrat, aus dem die drei Rahmen schöpfen — und die Reihenfolge, die ohne
 * JavaScript stehen bleibt.
 *
 * Zwei Dinge entscheiden sie:
 *
 * 1. **Die Masterpieces zuerst.** Wer die Seite ohne JavaScript öffnet, sieht
 *    drei der stärksten Werke — je eines pro Rahmen. Erst danach kommt der
 *    übrige Bestand.
 * 2. **Reihum verteilt.** Werk 1 in Rahmen 1, Werk 2 in Rahmen 2, Werk 3 in
 *    Rahmen 3, Werk 4 wieder in Rahmen 1. So zeigt kein Rahmen dasselbe Werk wie
 *    ein anderer, auch nicht zu einem späteren Zeitpunkt.
 *
 * **Was der Browser daraus macht.** Seit dem 02.09.2026 mischt
 * `ShowcaseFrames.astro` diese Werke pro Besuchssitzung neu und verteilt sie
 * wieder reihum — der Seed liegt in `sessionStorage`. Was hier entsteht, ist
 * also der Vorrat und der Fallback, nicht mehr die Abfolge, die ein Besucher
 * sieht. Bis dahin stand alles zur Bauzeit fest; das war ausdrücklich so gebaut
 * und wurde auf Simons Wunsch umgekehrt, damit nicht jeder Aufruf dieselben
 * drei Werke zeigt.
 *
 * Die Sortierung hier bleibt trotzdem deterministisch: sie ist die Grundlage
 * für beide Sprachfassungen und für den Fall ohne JavaScript.
 *
 * Das Werk aus dem Hero fällt raus: es steht schon groß über den Rahmen, und
 * doppelt auf einer Seite war genau der Fehler, der am 01.09.2026 behoben wurde.
 * Dieser Ausschluss gilt weiter, weil das Hero-Werk gar nicht erst in die Daten
 * gelangt, die der Browser mischt.
 */
export function showcaseSequences(frames = 3): Artwork[][] {
  const hero = heroArtwork();
  const pool = showable().filter((a) => a.slug !== hero.slug);

  const masterpieceOrder = (featuredData as FeaturedEntry[])
    .filter((f) => f.tag === "Masterpiece" && !f.sold)
    .map((f) => getArtworkBySlug(f.slug))
    .filter((a): a is Artwork => !!a && pool.some((p) => p.slug === a.slug));

  const seen = new Set(masterpieceOrder.map((a) => a.slug));
  // Der Rest nach Slug sortiert — nicht schön, aber verlässlich gleich bei
  // jedem Build und in beiden Sprachen.
  const rest = pool
    .filter((a) => !seen.has(a.slug))
    .sort((a, b) => a.slug.localeCompare(b.slug, "de"));

  const ordered = [...masterpieceOrder, ...rest];
  const buckets: Artwork[][] = Array.from({ length: frames }, () => []);
  ordered.forEach((a, i) => buckets[i % frames].push(a));
  return buckets;
}

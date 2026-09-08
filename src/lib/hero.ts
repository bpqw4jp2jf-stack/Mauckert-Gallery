import type { Artwork } from "./artworks";
import { getArtworkBySlug, aspectRatio } from "./artworks";
import featuredData from "../../data/featured.json";

interface FeaturedEntry {
  slug: string;
  tag: string;
  sold?: boolean;
}

/**
 * Die Masterpieces, die ein Besucher heute wirklich kaufen kann.
 *
 * Der Hero hatte diese Regel schon (nichts Verkauftes als Aushängeschild), das
 * Werkraster darunter nicht — dort stand am 01.09.2026 „Abgewandt" als zweite
 * von drei Karten mit dem Preisfeld „Verkauft". Ein Drittel des Schaufensters
 * war nicht zu haben. Beide holen ihre Liste jetzt hier.
 *
 * „Kaufbar" schließt einen Preis ein. `Isabell` hat in artworks.json keinen —
 * das ist eine Datenlücke, kein bewusstes „auf Anfrage", und die Karte las sich
 * mit „Preis noch offen" neben zwei bepreisten Werken unfertig. Sobald Ute eine
 * Zahl nennt, rutscht das Werk von allein wieder ins Schaufenster. In der
 * Galerie und auf der Werkseite bleibt es sichtbar wie bisher.
 */
export function sellableMasterpieces(): Artwork[] {
  return (featuredData as FeaturedEntry[])
    .filter((f) => f.tag === "Masterpiece" && !f.sold)
    .map((f) => getArtworkBySlug(f.slug))
    .filter(
      (a): a is Artwork =>
        !!a && a.in_stock !== false && !a.not_for_sale && a.price != null,
    );
}

/**
 * Das Werk, das heute im Hero steht — einmal berechnet, von HeroMasterpieces
 * *und* von der Startseite benutzt.
 *
 * Vorher rechnete der Hero für sich und das Raster nahm einfach die ersten drei
 * Masterpieces. Live stand am 01.09.2026 „Herzen im Wald" oben groß im Hero und
 * eine Bildschirmhöhe tiefer noch einmal als erste Karte. Das passierte an rund
 * der Hälfte aller Tage, weil beide aus derselben Liste schöpften.
 *
 * Querformate tragen die breite Bühne am besten; Hochformate ließen tiefe
 * Ränder. Gewechselt wird von Build zu Build, nicht von Seitenaufruf zu
 * Seitenaufruf.
 */
export function heroArtwork(): Artwork {
  const pool = sellableMasterpieces();
  const landscape = pool.filter((a) => (aspectRatio(a) ?? 0) > 1.05);
  const stage = landscape.length ? landscape : pool;
  return stage[new Date().getUTCDate() % stage.length];
}

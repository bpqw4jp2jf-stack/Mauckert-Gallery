// Die zwei Sprachen der Seite. Deutsch ist die Ausgangssprache: Utes eigene
// Stimme, und alle bereits indexierten URLs liegen ohne Präfix.
//
// Englisch liegt komplett unter /en/ mit übersetzten Pfaden (/en/gallery/ …) —
// die Zuordnung steht in paths.ts, die Texte in ui.ts und content/.
export const langs = ["de", "en"] as const;
export type Lang = (typeof langs)[number];

export const defaultLang: Lang = "de";

/** Kürzel im Sprachumschalter. */
export const langLabel: Record<Lang, string> = { de: "DE", en: "EN" };

/** Eigenname der Sprache — immer in der Sprache selbst. */
export const langName: Record<Lang, string> = { de: "Deutsch", en: "English" };

/** <html lang> und hreflang. */
export const htmlLang: Record<Lang, string> = { de: "de", en: "en" };

/** og:locale. Britisches Englisch, weil die Käuferschaft in Europa sitzt. */
export const ogLocale: Record<Lang, string> = { de: "de_DE", en: "en_GB" };

/** Intl-Locale für Preise und Sortierung. */
export const intlLocale: Record<Lang, string> = { de: "de-DE", en: "en-GB" };

/** Die jeweils andere Sprache — für den Umschalter im Header. */
export function otherLang(lang: Lang): Lang {
  return lang === "de" ? "en" : "de";
}

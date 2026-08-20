import type { Lang } from "./config";

/**
 * Alle kurzen Oberflächentexte der Seite, deutsch und englisch nebeneinander.
 * Längere Inhalte (Vita, Ausstellungen, /unternehmen) liegen in content/,
 * Rechtstexte direkt in ihren Views.
 *
 * Ton: Utes Stimme — warm, handwerklich, bodenständig. Im Englischen britische
 * Schreibweise (watercolour, colour), weil die Käuferschaft in Europa sitzt.
 * Kein Marketing-Sprech, keine Ausrufezeichen.
 */
export const ui = {
  // ---------- Navigation & Layout ----------
  "nav.home": { de: "Home", en: "Home" },
  "nav.gallery": { de: "Galerie", en: "Gallery" },
  "nav.sketchbook": { de: "Skizzenbuch", en: "Sketchbook" },
  "nav.about": { de: "Vita", en: "About" },
  "nav.exhibitions": { de: "Ausstellungen", en: "Exhibitions" },
  "nav.business": { de: "Für Unternehmen", en: "For Business" },
  "nav.contact": { de: "Kontakt", en: "Contact" },
  "nav.menuOpen": { de: "Menü öffnen", en: "Open menu" },
  "nav.menuClose": { de: "Menü schließen", en: "Close menu" },
  "nav.homeAria": { de: "Mauckert Gallery – Startseite", en: "Mauckert Gallery – home page" },

  // Sprachumschalter. Jedes Label steht in seiner eigenen Sprache, damit es
  // auch versteht, wer die aktuelle Sprache nicht liest.
  "lang.groupAria": { de: "Sprache", en: "Language" },
  "lang.viewAria": { de: "Diese Seite auf Deutsch ansehen", en: "View this page in English" },
  "lang.current": { de: "Aktuelle Sprache: Deutsch", en: "Current language: English" },

  "meta.description": {
    de: "Mauckert Gallery – Malerei und Zeichnung von Ute Mauckert. Klassisch geschult, vor Ort gemalt, aus dem Rheintal.",
    en: "Mauckert Gallery – paintings and drawings by Ute Mauckert. Classically trained, painted on location, from Germany's Rhine valley.",
  },
  "footer.imprint": { de: "Impressum", en: "Imprint" },
  "footer.privacy": { de: "Datenschutz", en: "Privacy" },

  "claim": { de: "Klassisch geschult, vor Ort gemalt", en: "Classically trained, painted on location" },

  // ---------- Strukturierte Daten ----------
  "ld.jobTitle": { de: "Malerin und Zeichnerin", en: "Painter and draughtswoman" },
  "ld.personDescription": {
    de: "Malerin und Zeichnerin aus dem Rheintal – klassisch geschult (Architektur an der Bauhaus-Universität Weimar), mit Schwerpunkt auf Zeichnung, Aquarell, Pastell und Acryl.",
    en: "Painter and draughtswoman from Germany's Rhine valley – classically trained (architecture at the Bauhaus University Weimar), working mainly in drawing, watercolour, pastel and acrylic.",
  },

  // ---------- Zählwörter ----------
  "count.work": { de: "Werk", en: "work" },
  "count.works": { de: "Werke", en: "works" },
  "count.sheets": { de: "{count} Blätter", en: "{count} sheets" },

  // ---------- Startseite ----------
  "home.title": { de: "Mauckert Gallery – Kunst und mehr", en: "Mauckert Gallery – Art and more" },
  "home.exhibitionCurrent": { de: "Aktuelle Ausstellung", en: "Current exhibition" },
  "home.exhibitionLatest": { de: "Zuletzt gezeigt", en: "Most recently shown" },
  "home.exhibitionCta": { de: "Zur Ausstellung", en: "See the exhibition" },
  "home.featuredTitle": { de: "Ausgewählte Werke", en: "Selected works" },
  "home.featuredAll": { de: "Alle Werke →", en: "All works →" },
  "home.techniquesTitle": { de: "Techniken", en: "Techniques" },
  "home.trustLabel": { de: "Hängt bei", en: "On the walls of" },
  "home.b2bEyebrow": { de: "Für Unternehmen & Gastgewerbe", en: "For business & hospitality" },
  "home.b2bTitle": { de: "Kunst, die Räume veredelt", en: "Art that gives a room its character" },
  "home.b2bBody": {
    de: "Ein Druck aus dem Katalog hängt in tausend anderen Häusern. Ein Original hängt nur bei Ihnen. Wenn Sie mögen, bringe ich ein paar Werke vorbei und hänge sie auf – vier Wochen, kostenlos, ohne Vertrag. Was bleiben darf, entscheiden Sie danach.",
    en: "A print from a catalogue hangs in a thousand other buildings. An original hangs only in yours. If you like, I will bring a few works over and hang them – four weeks, free of charge, no contract. What stays is your decision afterwards.",
  },
  "home.b2bCta": { de: "Kunst für Ihre Räume", en: "Art for your rooms" },
  "home.b2bCtaDirect": { de: "Direkt anfragen", en: "Enquire directly" },

  // ---------- Hero ----------
  "hero.intro": {
    de: "Ich bin Ute Mauckert, Malerin und Zeichnerin aus dem Rheintal. Am liebsten arbeite ich draußen – dort, wo Licht und Wetter mitreden. Jedes Bild ein Original, keins zweimal.",
    en: "I am Ute Mauckert, a painter and draughtswoman from Germany's Rhine valley. I like working outdoors best – where the light and the weather have a say. Every picture is an original, none of them twice.",
  },
  "hero.cta": { de: "Galerie ansehen", en: "View the gallery" },

  // ---------- Galerie ----------
  "gallery.title": { de: "Galerie – Mauckert Gallery", en: "Gallery – Mauckert Gallery" },
  "gallery.h1": { de: "Galerie", en: "Gallery" },
  "gallery.description": {
    de: "Alle Werke von Ute Mauckert – Zeichnung, Aquarell, Pastell und Acryl. Jedes Werk ein Original, handsigniert und mit Echtheitszertifikat.",
    en: "All works by Ute Mauckert – drawing, watercolour, pastel and acrylic. Every work an original, hand-signed and with a certificate of authenticity.",
  },
  "gallery.all": { de: "Alle", en: "All" },

  // ---------- Filter & Sortierung ----------
  "controls.availableOnly": { de: "Nur verfügbare", en: "Available only" },
  "controls.sort": { de: "Sortieren", en: "Sort" },
  "controls.sortDefault": { de: "Standard", en: "Default" },
  "controls.sortPriceAsc": { de: "Preis: aufsteigend", en: "Price: low to high" },
  "controls.sortPriceDesc": { de: "Preis: absteigend", en: "Price: high to low" },
  "controls.sortTitle": { de: "Titel: A–Z", en: "Title: A–Z" },

  // ---------- Werk ----------
  "artwork.sold": { de: "Verkauft", en: "Sold" },
  "artwork.notForSale": { de: "Privatbesitz", en: "Private collection" },
  /**
   * Statt „Preis auf Anfrage".
   *
   * Ein Sammler hat uns gesagt: „Preis auf Anfrage" liest sich wie „wenn Sie
   * fragen müssen, können Sie es sich nicht leisten" — es schreckt ab, statt
   * einzuladen. Der wahre Grund ist ein anderer: viele Werke sind schlicht noch
   * nicht ausgemessen und bepreist. Genau das sagen wir jetzt.
   */
  "artwork.priceOpen": { de: "Preis noch offen", en: "Price not set yet" },
  "artwork.priceOpenLead": { de: "Interesse?", en: "Interested?" },
  "artwork.priceOpenBody": {
    de: "Dieses Werk habe ich noch nicht ausgemessen und bepreist. Rufen Sie gern an – meistens kann ich Ihnen den Preis gleich am Telefon nennen.",
    en: "I have not measured and priced this work yet. Do give me a call – I can usually tell you the price right there on the phone.",
  },
  "artwork.enquire": { de: "Anfragen", en: "Enquire" },
  "artwork.enquireSimilar": { de: "Ähnliches Werk anfragen", en: "Ask about a similar work" },
  "artwork.trust": {
    de: "Original · handsigniert · mit Echtheitszertifikat",
    en: "Original · hand-signed · with certificate of authenticity",
  },
  "artwork.trustAvailable": {
    de: "Original · handsigniert · mit Echtheitszertifikat · Versand nach Absprache",
    en: "Original · hand-signed · with certificate of authenticity · shipping by arrangement",
  },
  "artwork.back": { de: "← Zurück zur Galerie", en: "← Back to the gallery" },
  "artwork.related": { de: "Ähnliche Werke", en: "Related works" },
  /** Alt-Text und Meta-Zeile. {name}, {cat} (kann leer sein). */
  "artwork.alt": { de: "{name}{cat} von Ute Mauckert", en: "{name}{cat} by Ute Mauckert" },
  "artwork.metaLead": {
    de: "{name} – {cat}Original von Ute Mauckert.",
    en: "{name} – {cat}original by Ute Mauckert.",
  },

  // ---------- Skizzenbuch ----------
  "sketchbook.title": { de: "Skizzenbuch – Mauckert Gallery", en: "Sketchbook – Mauckert Gallery" },
  "sketchbook.h1": { de: "Aus dem Skizzenbuch", en: "From the sketchbook" },
  "sketchbook.description": {
    de: "{count} Blätter aus dem Skizzenbuch von Ute Mauckert – Aktstudien, Porträts und Studien nach Charles Bargue.",
    en: "{count} sheets from Ute Mauckert's sketchbook – nude studies, portraits and studies after Charles Bargue.",
  },
  "sketchbook.sub": {
    de: "Blätter, die nicht für die Wand entstanden sind, sondern fürs Üben. Aktstudien, Porträts, Studien nach Charles Bargue – das, was hinter den fertigen Bildern liegt.",
    en: "Sheets made not for the wall but for the practice. Nude studies, portraits, studies after Charles Bargue – the work that sits behind the finished pictures.",
  },
  "sketchbook.quote": {
    de: "„Die Zeichnung ist die Ehrlichkeit der Kunst.“",
    en: "“Drawing is the honesty of art.”",
  },
  "sketchbook.quoteBy": { de: "— Hetty Krist", en: "— Hetty Krist" },
  "sketchbook.eyebrow": { de: "Sketchbook II", en: "Sketchbook II" },

  // ---------- Bildergalerien / Lightbox ----------
  "media.prev": { de: "Vorheriges Bild", en: "Previous image" },
  "media.next": { de: "Nächstes Bild", en: "Next image" },
  "media.enlarge": { de: "Bild vergrößern", en: "Enlarge image" },
  "media.close": { de: "Schließen", en: "Close" },
  "media.gallery": { de: "Bildergalerie", en: "Image gallery" },

  // ---------- Vita ----------
  "about.title": { de: "Vita – Ute Mauckert", en: "About – Ute Mauckert" },
  "about.description": {
    de: "Ute Mauckert – Malerin und Zeichnerin aus dem Rheintal. Werdegang, Ausstellungen und Mitgliedschaften.",
    en: "Ute Mauckert – painter and draughtswoman from Germany's Rhine valley. Background, exhibitions and memberships.",
  },
  "about.eyebrow": { de: "Über mich", en: "About me" },
  "about.timelineTitle": { de: "Vita", en: "Curriculum vitae" },

  // ---------- Ausstellungen ----------
  "exhibitions.title": { de: "Ausstellungen – Mauckert Gallery", en: "Exhibitions – Mauckert Gallery" },
  "exhibitions.h1": { de: "Ausstellungen", en: "Exhibitions" },
  "exhibitions.description": {
    de: "Ausstellungen von Ute Mauckert – Einzel- und Gemeinschaftsausstellungen im Rheintal, in Bingen und Frankfurt am Main.",
    en: "Exhibitions by Ute Mauckert – solo and group shows in Germany's Rhine valley, in Bingen and Frankfurt am Main.",
  },
  "exhibitions.current": { de: "Aktuell", en: "Current" },
  "exhibitions.archive": { de: "Archiv", en: "Archive" },
  "exhibitions.more": { de: "Mehr erfahren →", en: "Read more →" },
  "exhibition.press": { de: "Presse", en: "Press" },
  /** Nur im Englischen sichtbar: der Presseartikel bleibt im Original stehen,
   *  statt ein Zeitungszitat zu übersetzen und als Zitat auszugeben. */
  "exhibition.pressOriginal": {
    de: "",
    en: "The press article is reproduced in the original German.",
  },
  "exhibition.impressions": { de: "Impressionen", en: "Impressions" },
  "exhibition.impression": { de: "Impression", en: "Impression" },
  "exhibition.impressionEnlarge": { de: "{title} – Impression {n} vergrößern", en: "Enlarge {title} – impression {n}" },
  "exhibition.all": { de: "← Alle Ausstellungen", en: "← All exhibitions" },

  // ---------- Kontakt ----------
  "contact.title": { de: "Kontakt – Mauckert Gallery", en: "Contact – Mauckert Gallery" },
  "contact.description": {
    de: "Kontakt zu Ute Mauckert – Anfragen zu Werken, Ausstellungen und Kunst für Unternehmen & Gastgewerbe.",
    en: "Get in touch with Ute Mauckert – enquiries about works, exhibitions and art for business & hospitality.",
  },
  "contact.eyebrow": { de: "Kontakt", en: "Contact" },
  "contact.h1": { de: "Schreiben Sie mir", en: "Write to me" },
  "contact.sub": {
    de: "Ob ein einzelnes Werk, eine Ausstellung oder Kunst für Ihre Räume – ich melde mich persönlich, meist innerhalb weniger Tage.",
    en: "Whether it is a single work, an exhibition or art for your rooms – I answer personally, usually within a few days.",
  },
  "contact.callLabel": { de: "Anrufen", en: "Call" },
  "contact.callNote": { de: "immer erreichbar", en: "always reachable" },
  "contact.mailLabel": { de: "E-Mail", en: "E-mail" },
  "contact.followLabel": { de: "Neues aus dem Atelier", en: "News from the studio" },
  "contact.workCta": { de: "Werk anfragen", en: "Enquire about a work" },
  "contact.businessCta": { de: "Für Unternehmen anfragen", en: "Business enquiry" },

  // ---------- 404 ----------
  "nf.title": { de: "Seite nicht gefunden – Mauckert Gallery", en: "Page not found – Mauckert Gallery" },
  "nf.description": { de: "Diese Seite gibt es leider nicht.", en: "This page does not exist." },
  "nf.h1": { de: "Diese Seite gibt es leider nicht", en: "This page does not exist" },
  "nf.text": {
    de: "Vielleicht wurde sie verschoben oder das Werk ist nicht mehr verfügbar. Schauen Sie sich gern in der Galerie um.",
    en: "It may have moved, or the work is no longer available. You are welcome to look around the gallery.",
  },
  "nf.gallery": { de: "Zur Galerie", en: "To the gallery" },
  "nf.home": { de: "Zur Startseite", en: "To the home page" },

  // ---------- Rechtstexte ----------
  "legal.imprintTitle": { de: "Impressum – Mauckert Gallery", en: "Imprint – Mauckert Gallery" },
  "legal.imprintH1": { de: "Impressum", en: "Imprint" },
  "legal.privacyTitle": { de: "Datenschutzerklärung – Mauckert Gallery", en: "Privacy policy – Mauckert Gallery" },
  "legal.privacyH1": { de: "Datenschutzerklärung", en: "Privacy policy" },
  /** Nur englisch sichtbar: die deutsche Fassung ist die verbindliche. */
  "legal.bindingNote": {
    de: "",
    en: "This is a translation for convenience. The German version is the legally binding one.",
  },
  "legal.bindingLink": { de: "", en: "German original" },
} as const;

export type UiKey = keyof typeof ui;

/**
 * Übersetzer für eine Sprache. `{platzhalter}` werden aus `vars` gefüllt.
 *
 *   const s = t("de");
 *   s("count.sheets", { count: 23 })  // "23 Blätter"
 */
export function useTranslations(lang: Lang) {
  return function t(key: UiKey, vars?: Record<string, string | number>): string {
    const entry = ui[key] as Record<Lang, string>;
    let out = entry[lang] ?? entry.de;
    if (vars) {
      for (const [k, v] of Object.entries(vars)) {
        out = out.replaceAll(`{${k}}`, String(v));
      }
    }
    return out;
  };
}

/** Werk / Werke bzw. work / works, passend zur Zahl. */
export function workCount(n: number, lang: Lang): string {
  const t = useTranslations(lang);
  return `${n} ${n === 1 ? t("count.work") : t("count.works")}`;
}

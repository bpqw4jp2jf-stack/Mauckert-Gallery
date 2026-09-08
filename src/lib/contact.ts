// Central place for the inquiry email address and the prefilled mailto templates,
// so the wording stays consistent across the homepage, the contact page and
// anywhere else we link an inquiry. Edit the plain strings here — they get
// URL-encoded automatically.
//
// Die englischen Vorlagen tragen einen zweisprachigen Betreff („Enquiry /
// Anfrage: …"). Der Text kommt auf Englisch bei Ute an, aber sie erkennt im
// Posteingang sofort, worum es geht.
import type { Lang } from "../i18n/config";

/**
 * Die einzige Adresse der Website. Seit dem 01.09.2026 läuft alles über die
 * eigene Domain statt über `s.mauckert@web.de` — eine private Freemail-Adresse
 * auf einer Galerieseite kostet Vertrauen, und die Domain-Adresse lässt sich
 * später umleiten, ohne die Seite anzufassen.
 *
 * ⚠️ Vor dem Deploy prüfen, dass info@mauckertgallery.com wirklich zugestellt
 * wird und Ute den Posteingang sieht. Die MX-Records der Domain zeigen auf
 * IONOS (mx00/mx01.ionos.de) — dort muss das Postfach oder eine Weiterleitung
 * eingerichtet sein. Ist sie es nicht, laufen ab dem Deploy alle Anfragen ins
 * Leere, ohne dass es jemand merkt.
 */
export const INQUIRY_EMAIL = "info@mauckertgallery.com";

/**
 * Zwei Wege ans Telefon, bewusst getrennt:
 * · **Anrufen** — die portugiesische Nummer, immer erreichbar.
 * · **WhatsApp** — die deutsche Mobilnummer, unverändert.
 * Beide stehen überall dort, wo jemand Kontakt aufnehmen will.
 */
export const PHONE_DISPLAY: Record<Lang, string> = {
  de: "+351 910 118 281",
  en: "+351 910 118 281",
};
export const PHONE_HREF = "+351910118281";

export const WHATSAPP_DISPLAY: Record<Lang, string> = {
  de: "+49 172 6128239",
  en: "+49 172 6128239",
};
/** wa.me erwartet die Nummer ohne + und ohne Leerzeichen. */
export const WHATSAPP_HREF = "https://wa.me/491726128239";

/**
 * Instagram. Der Link kam als QR-Code-Adresse mit Tracking-Parametern
 * (?igsh=…&utm_source=qr) — die gehören zu genau einem Scan und haben auf einer
 * Website nichts verloren. Hier steht die saubere Profiladresse.
 */
export const INSTAGRAM_URL = "https://www.instagram.com/mauckertgallery/";
export const INSTAGRAM_HANDLE = "@mauckertgallery";

function mailto(subject: string, body: string): string {
  return `mailto:${INQUIRY_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}

/** "Für Unternehmen anfragen" — business / hospitality (B2B) inquiry. */
const businessInquiry: Record<Lang, string> = {
  de: mailto(
    "Anfrage: Kunst für unsere Räume",
    `Guten Tag Frau Mauckert,

wir interessieren uns für Originale von Ihnen für unsere Räume.

Damit Sie uns gut beraten können, ein paar Eckdaten (gern ergänzen oder weglassen):

· Unternehmen / Haus:
· Art der Räume (z. B. Büro, Empfang, Hotel, Restaurant, Weingut):
· Etwa wie viele Werke / welche Wandflächen:
· Stil oder Motive, die zu uns passen:
· Zeitlicher Rahmen:
· Interesse an: Probehängung / Miete / Kauf / Serie fürs Haus

Über ein persönliches Gespräch freuen wir uns.

Mit freundlichen Grüßen
`,
  ),
  en: mailto(
    "Enquiry / Anfrage: art for our rooms",
    `Dear Ms Mauckert,

we are interested in original works of yours for our rooms.

So that you can advise us properly, a few details (please add or leave out as you like):

· Company / building:
· Type of rooms (e.g. office, reception, hotel, restaurant, winery):
· Roughly how many works / which wall areas:
· Style or motifs that would suit us:
· Timeframe:
· Interested in: trial hanging / rental / purchase / a series for the building

We would be glad to talk in person.

Kind regards
`,
  ),
};

/** "Werk anfragen" — general inquiry about an artwork (not a specific one). */
const workInquiry: Record<Lang, string> = {
  de: mailto(
    "Anfrage zu einem Werk",
    `Guten Tag Frau Mauckert,

ich interessiere mich für ein Werk aus Ihrer Galerie und habe folgende Frage:


Mit freundlichen Grüßen
`,
  ),
  en: mailto(
    "Enquiry / Anfrage: a work from the gallery",
    `Dear Ms Mauckert,

I am interested in a work from your gallery and would like to ask:


Kind regards
`,
  ),
};

export function businessInquiryMailto(lang: Lang = "de"): string {
  return businessInquiry[lang];
}

export function workInquiryMailto(lang: Lang = "de"): string {
  return workInquiry[lang];
}

/** "Anfragen" on a specific, available artwork detail page. */
export function artworkInquiryMailto(opts: {
  name: string;
  price: string;
  url: string;
  lang: Lang;
}): string {
  if (opts.lang === "en") {
    return mailto(
      `Enquiry / Anfrage: ${opts.name}`,
      `Dear Ms Mauckert,

I am interested in the work “${opts.name}” (${opts.price}) and would like to buy or reserve it.

Could you tell me the next steps (reservation, viewing, shipping or collection)?

Work: ${opts.url}

Kind regards
`,
    );
  }
  return mailto(
    `Anfrage: ${opts.name}`,
    `Guten Tag Frau Mauckert,

ich interessiere mich für das Werk „${opts.name}" (${opts.price}) und würde es gern erwerben oder reservieren.

Könnten Sie mir die nächsten Schritte nennen (Reservierung, Besichtigung, Versand oder Abholung)?

Werk: ${opts.url}

Mit freundlichen Grüßen
`,
  );
}

/** "Ähnliches Werk anfragen" on a sold artwork detail page. */
export function similarWorkMailto(opts: { name: string; url: string; lang: Lang }): string {
  if (opts.lang === "en") {
    return mailto(
      `Enquiry / Anfrage: a work similar to ${opts.name}`,
      `Dear Ms Mauckert,

the work “${opts.name}” is already sold. Is there a similar work available – or would a commission be possible?

Work: ${opts.url}

Kind regards
`,
    );
  }
  return mailto(
    `Ähnliches Werk gesucht: ${opts.name}`,
    `Guten Tag Frau Mauckert,

das Werk „${opts.name}" ist bereits verkauft. Gibt es ein ähnliches verfügbares Werk – oder die Möglichkeit einer Arbeit auf Anfrage?

Werk: ${opts.url}

Mit freundlichen Grüßen
`,
  );
}

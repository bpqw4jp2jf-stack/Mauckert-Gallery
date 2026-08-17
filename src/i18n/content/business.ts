import type { Lang } from "../config";
import { intlLocale } from "../config";

/**
 * Inhalte der Seite „Für Unternehmen" / „For Business" in beiden Sprachen.
 *
 * Die deutsche Fassung ist die Vorlage aus 05_Strategie/B2B — Änderungen am
 * Angebot gehören zuerst dort hinein, dann hier in beide Sprachen. Die Preise
 * stehen nur einmal (sie sind sprachunabhängig); der Steuerhinweis gilt für
 * deutsche Betriebe und ist im Englischen entsprechend eingeordnet.
 */
export interface BusinessCopy {
  metaTitle: string;
  metaDescription: string;
  eyebrow: string;
  h1: string;
  lede: string;
  ctaTrial: string;
  refsLabel: string;
  reasonsTitle: string;
  reasons: { titel: string; text: string }[];
  processEyebrow: string;
  processTitle: string;
  steps: { titel: string; text: string }[];
  stepsNote: string;
  pricesTitle: string;
  pricesSubShown: string;
  pricesSubHidden: string;
  perMonth: string;
  setup: string;
  onRequest: string;
  packages: { name: string; werke: string; zeilen: string[] }[];
  includedLabel: string;
  included: string;
  vatNote: string;
  taxTitle: string;
  taxBody: string;
  waysTitle: string;
  ways: { titel: string; text: string; linkLabel?: string }[];
  faqTitle: string;
  faq: { frage: string; antwort: string }[];
  closingTitle: string;
  closingBody: string;
  signature: string;
  /** Schema.org-Service — nur für die jeweilige Sprachfassung. */
  ld: { name: string; serviceType: string; description: string; audienceType: string };
}

const de: BusinessCopy = {
  metaTitle: "Kunst für Unternehmen & Gastgewerbe – Mauckert Gallery",
  metaDescription:
    "Originale von Ute Mauckert für Büros, Hotels, Kanzleien und Weingüter. Vier Wochen kostenlos zur Probe, danach mieten mit Kaufoption oder direkt kaufen. Rheintal-Motive aus dem Atelier in Weiler bei Bingen.",
  eyebrow: "Für Unternehmen & Gastgewerbe",
  h1: "Kunst, die Räume veredelt",
  lede: "Wände sagen etwas über ein Haus, bevor das erste Wort gefallen ist. Ich male Originale mit echter Handschrift und Rheintal-Bezug – und bringe sie zu Ihnen: ausgesucht für Ihre Räume, gerahmt, gehängt, beschildert.",
  ctaTrial: "Probehängung anfragen",
  refsLabel: "Bereits ausgewählt von",
  reasonsTitle: "Drei Gründe, die bleiben",
  reasons: [
    {
      titel: "Ein Raum, den man wiedererkennt",
      text: "Ein Druck aus dem Katalog hängt in tausend anderen Häusern. Ein Original hängt nur bei Ihnen – mit Pinselstrich, Papierstruktur und einer Geschichte, die man erzählen kann.",
    },
    {
      titel: "Heimat, die Ihre Gäste kennen",
      text: "Der Rhein, die Burgen, die Weinberge, das Licht über dem Tal. Wer aus der Region kommt, erkennt den Ort. Wer zu Besuch ist, nimmt ihn mit.",
    },
    {
      titel: "Ein Gesprächsanlass an der Wand",
      text: "Kunst nimmt Anspannung aus einem Raum – im Empfang, im Wartezimmer, im Besprechungsraum. Und sie eröffnet Gespräche, die sonst nicht stattfinden.",
    },
  ],
  processEyebrow: "Kunst auf Zeit",
  processTitle: "Erst ansehen. Dann entscheiden.",
  steps: [
    {
      titel: "Wir schauen uns Ihre Räume an",
      text: "Ein halbstündiger Termin bei Ihnen: Wandflächen, Licht, Farben, Blickachsen. Danach schlage ich Ihnen eine Auswahl vor – passend zum Haus, nicht aus dem Regal.",
    },
    {
      titel: "Vier Wochen kostenlos zur Probe",
      text: "Ich bringe die Werke vorbei und hänge sie auf. Vier Wochen lang leben Sie damit. Kein Vertrag, keine Kosten, keine Verpflichtung.",
    },
    {
      titel: "Gefällt es, bleibt es",
      text: "Dann vereinbaren wir eine monatliche Miete – in aller Regel als Betriebsausgabe absetzbar. Oder Sie kaufen die Werke direkt.",
    },
    {
      titel: "Neue Wände, wenn Sie mögen",
      text: "Ein- bis zweimal im Jahr tausche ich die Werke gegen andere. Dieselbe Wand, ein neuer Eindruck.",
    },
  ],
  stepsNote:
    "Gefällt es nicht, hole ich alles wieder ab – ohne Diskussion. Das gehört dazu.",
  pricesTitle: "Was es kostet",
  pricesSubShown:
    "Die Miete richtet sich nach dem Wert der hängenden Werke. Mindestlaufzeit sechs Monate, danach monatlich kündbar.",
  pricesSubHidden:
    "Die Miete richtet sich nach dem Wert der hängenden Werke. Mindestlaufzeit sechs Monate, danach monatlich kündbar. Ihr Angebot bekommen Sie nach dem Termin vor Ort.",
  perMonth: " / Monat",
  setup: "Einrichtung",
  onRequest: "auf Anfrage",
  packages: [
    {
      name: "Wand",
      werke: "3 – 5 Werke",
      zeilen: ["Beratung vor Ort", "Werkwechsel auf Wunsch", "Werkschilder inklusive"],
    },
    {
      name: "Raum",
      werke: "6 – 12 Werke",
      zeilen: ["Beratung vor Ort", "1 × Werkwechsel im Jahr", "Werkschilder inklusive"],
    },
    {
      name: "Haus",
      werke: "13 – 25 Werke",
      zeilen: [
        "Wandkonzept für das ganze Haus",
        "2 × Werkwechsel im Jahr",
        "1 × Vernissage im Haus",
      ],
    },
  ],
  includedLabel: "Immer enthalten:",
  included:
    "Auswahl für Ihre Räume, Rahmung, Lieferung und Hängung, Werkschilder mit QR-Code zur Werkseite, Kaufoption jederzeit. Größere Häuser hänge ich nach Absprache – sprechen Sie mich an.",
  vatNote: "Alle Preise netto, zzgl. gesetzlicher Umsatzsteuer.",
  taxTitle: "Mieten statt kaufen – auch steuerlich",
  taxBody:
    "Angekaufte Kunst anerkannter Künstlerinnen und Künstler gilt als nicht abnutzbares Wirtschaftsgut und lässt sich in der Regel nicht abschreiben. Die Monatsmiete dagegen ist üblicherweise sofort als Betriebsausgabe abzugsfähig. Ihre Steuerberatung bestätigt Ihnen das in zwei Minuten.",
  waysTitle: "Drei weitere Wege",
  ways: [
    {
      titel: "Kaufen",
      text: "Sie wissen schon, was Sie möchten? Jedes Werk in der Galerie ist einzeln erhältlich – mit Echtheitszertifikat.",
      linkLabel: "Zur Galerie",
    },
    {
      titel: "Eine Serie für Ihr Haus",
      text: "Ich male Ihr Haus, Ihre Weinberge, Ihren Blick auf den Rhein. Eine Serie, die es nur bei Ihnen gibt – für Hotels, Weingüter und Häuser mit eigener Geschichte.",
    },
    {
      titel: "Ein Original als Firmengeschenk",
      text: "Statt der zwölften Flasche Wein: ein kleines gerahmtes Original mit Zertifikat für Ihre wichtigsten Kunden. Ab etwa zehn Stück plane ich das gern mit Ihnen – für Weihnachten idealerweise ab September.",
    },
  ],
  faqTitle: "Fragen, die häufig kommen",
  faq: [
    {
      frage: "Was passiert, wenn ein Werk beschädigt wird?",
      antwort:
        "Die Werke bleiben mein Eigentum und werden über Ihre Betriebsversicherung mitversichert – das ist meist mit einer kurzen Nachmeldung erledigt und kostet Sie in der Regel nichts. Bei der Übergabe halten wir den Zustand jedes Werks gemeinsam fest.",
    },
    {
      frage: "Müssen wir bohren?",
      antwort:
        "An vorhandenen Haken oder Schienen hänge ich ohne Eingriff. Wo nichts vorhanden ist, spreche ich vorher mit Ihnen ab, was für Ihre Wand richtig ist.",
    },
    {
      frage: "Können Mitarbeitende oder Gäste ein Werk kaufen?",
      antwort:
        "Ja, gern. Neben jedem Werk hängt ein Schild mit QR-Code, der direkt auf die Werkseite führt. Sie als Mieter haben immer das erste Zugriffsrecht.",
    },
    {
      frage: "Wie schnell geht das?",
      antwort:
        "Vom ersten Anruf bis zu den Werken an der Wand vergehen meist zwei bis drei Wochen.",
    },
    {
      frage: "Wie weit fahren Sie?",
      antwort:
        "Mein Atelier ist in Weiler bei Bingen. Bingen, Mainz, Bad Kreuznach, den Rheingau und Frankfurt fahre ich regelmäßig. Weiter weg? Fragen Sie einfach.",
    },
  ],
  closingTitle: "Sollen wir uns Ihre Wände einmal ansehen?",
  closingBody:
    "Ein halbstündiger Termin, ein unverbindlicher Vorschlag, vier Wochen zur Probe. Mehr ist es nicht.",
  signature: "Ute Mauckert · Mauckert Gallery · Schillerstraße 26 · 55413 Weiler bei Bingen",
  ld: {
    name: "Kunst auf Zeit – Originale für Unternehmen und Gastgewerbe",
    serviceType: "Kunstvermietung und Kunstverkauf an Unternehmen",
    description:
      "Originale von Ute Mauckert für Büros, Hotels, Kanzleien, Praxen und Weingüter: vier Wochen kostenlos zur Probe, danach monatlich mieten mit Kaufoption oder direkt kaufen. Inklusive Auswahl vor Ort, Rahmung, Hängung und Werkschildern.",
    audienceType: "Unternehmen und Gastgewerbe",
  },
};

const en: BusinessCopy = {
  metaTitle: "Art for business & hospitality – Mauckert Gallery",
  metaDescription:
    "Originals by Ute Mauckert for offices, hotels, law firms and wineries. Four weeks on trial free of charge, then rent with an option to buy, or buy outright. Rhine valley motifs from the studio in Weiler bei Bingen.",
  eyebrow: "For business & hospitality",
  h1: "Art that gives a room its character",
  lede: "Walls say something about a building before anyone has spoken a word. I paint originals in my own hand, rooted in the Rhine valley – and I bring them to you: chosen for your rooms, framed, hung and labelled.",
  ctaTrial: "Request a trial hanging",
  refsLabel: "Already chosen by",
  reasonsTitle: "Three reasons that last",
  reasons: [
    {
      titel: "A room people remember",
      text: "A print from a catalogue hangs in a thousand other buildings. An original hangs only in yours – with brushwork, the grain of the paper, and a story someone can tell.",
    },
    {
      titel: "A landscape your guests know",
      text: "The Rhine, the castles, the vineyards, the light over the valley. People from the region recognise the place. People visiting take it home with them.",
    },
    {
      titel: "Something to talk about on the wall",
      text: "Art takes the tension out of a room – at reception, in a waiting room, in a meeting room. And it opens conversations that would not otherwise happen.",
    },
  ],
  processEyebrow: "Art for a while",
  processTitle: "Look first. Then decide.",
  steps: [
    {
      titel: "We look at your rooms together",
      text: "Half an hour at your place: wall space, light, colours, sight lines. Then I put a selection to you – chosen for the building, not taken off a shelf.",
    },
    {
      titel: "Four weeks on trial, free of charge",
      text: "I bring the works over and hang them. For four weeks you live with them. No contract, no cost, no obligation.",
    },
    {
      titel: "If you like them, they stay",
      text: "Then we agree a monthly rent – as a rule deductible as a business expense. Or you buy the works outright.",
    },
    {
      titel: "New walls whenever you like",
      text: "Once or twice a year I swap the works for others. The same wall, a different impression.",
    },
  ],
  stepsNote:
    "If they are not right for you, I collect everything again – no discussion. That is part of the offer.",
  pricesTitle: "What it costs",
  pricesSubShown:
    "The rent follows the value of the works on the wall. Minimum term six months, then cancellable monthly.",
  pricesSubHidden:
    "The rent follows the value of the works on the wall. Minimum term six months, then cancellable monthly. You will have your quote after the visit.",
  perMonth: " / month",
  setup: "Set-up",
  onRequest: "on request",
  packages: [
    {
      name: "Wall",
      werke: "3 – 5 works",
      zeilen: ["Consultation on site", "Works swapped on request", "Labels included"],
    },
    {
      name: "Room",
      werke: "6 – 12 works",
      zeilen: ["Consultation on site", "Works swapped once a year", "Labels included"],
    },
    {
      name: "Building",
      werke: "13 – 25 works",
      zeilen: [
        "A hanging concept for the whole building",
        "Works swapped twice a year",
        "One private view on your premises",
      ],
    },
  ],
  includedLabel: "Always included:",
  included:
    "A selection made for your rooms, framing, delivery and hanging, labels with a QR code to the work's page, an option to buy at any time. Larger buildings by arrangement – just ask.",
  vatNote: "All prices net, plus VAT at the statutory rate.",
  taxTitle: "Renting rather than buying – the tax side too",
  taxBody:
    "Under German tax law, art bought from recognised artists counts as a non-depreciating asset and generally cannot be written down. Monthly rent, by contrast, is usually deductible as a business expense straight away. Your tax adviser can confirm this in two minutes.",
  waysTitle: "Three other ways",
  ways: [
    {
      titel: "Buy",
      text: "You already know what you want? Every work in the gallery is available individually – with a certificate of authenticity.",
      linkLabel: "To the gallery",
    },
    {
      titel: "A series for your building",
      text: "I paint your building, your vineyards, your view of the Rhine. A series that exists only in your rooms – for hotels, wineries and houses with a story of their own.",
    },
    {
      titel: "An original as a corporate gift",
      text: "Instead of the twelfth bottle of wine: a small framed original with a certificate for your most important clients. From around ten pieces upwards I plan this with you – for Christmas, ideally from September.",
    },
  ],
  faqTitle: "Questions that come up often",
  faq: [
    {
      frage: "What happens if a work is damaged?",
      antwort:
        "The works remain my property and are covered by your business insurance – usually a short notification is all it takes, and as a rule it costs you nothing. When the works are handed over we record the condition of each one together.",
    },
    {
      frage: "Do we have to drill into the wall?",
      antwort:
        "Where hooks or rails are already there, I hang without touching the wall. Where there is nothing, I agree with you beforehand what is right for your wall.",
    },
    {
      frage: "Can staff or guests buy a work?",
      antwort:
        "Yes, gladly. Beside each work there is a label with a QR code leading straight to the work's page. As the tenant you always have first refusal.",
    },
    {
      frage: "How quickly can this happen?",
      antwort:
        "From the first call to works on the wall usually takes two to three weeks.",
    },
    {
      frage: "How far do you travel?",
      antwort:
        "My studio is in Weiler bei Bingen. I travel regularly to Bingen, Mainz, Bad Kreuznach, the Rheingau and Frankfurt. Further afield? Just ask.",
    },
  ],
  closingTitle: "Shall we take a look at your walls?",
  closingBody:
    "Half an hour, a proposal with no strings attached, four weeks on trial. That is all it is.",
  signature: "Ute Mauckert · Mauckert Gallery · Schillerstraße 26 · 55413 Weiler bei Bingen, Germany",
  ld: {
    name: "Art for a while – originals for business and hospitality",
    serviceType: "Art rental and art sales to businesses",
    description:
      "Originals by Ute Mauckert for offices, hotels, law firms, practices and wineries: four weeks on trial free of charge, then monthly rental with an option to buy, or buy outright. Includes selection on site, framing, hanging and labels.",
    audienceType: "Businesses and hospitality",
  },
};

export function getBusinessCopy(lang: Lang): BusinessCopy {
  return lang === "de" ? de : en;
}

/** Die Beträge gelten sprachunabhängig — sie stehen nur einmal, damit sie nicht
 *  zwischen den Fassungen auseinanderlaufen. Formatiert wird pro Sprache
 *  (deutsch „75 €", englisch „€75"), wie bei den Werkpreisen. */
export const packagePrices = [
  { miete: 75, einrichtung: 90, hervorgehoben: false },
  { miete: 180, einrichtung: 150, hervorgehoben: true },
  { miete: 375, einrichtung: 250, hervorgehoben: false },
];

export function formatEuro(amount: number, lang: Lang): string {
  return new Intl.NumberFormat(intlLocale[lang], {
    style: "currency",
    currency: "EUR",
    maximumFractionDigits: 0,
  }).format(amount);
}

/** Einmalige Einrichtungspauschale — Zusatz hinter dem Betrag. */
export const setupOnceLabel: Record<Lang, string> = { de: "einmalig", en: "one-off" };

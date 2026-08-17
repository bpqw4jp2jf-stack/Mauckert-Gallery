import type { Lang } from "./config";

/**
 * Englische Fassung der Werkbeschreibungen aus data/artworks.json.
 *
 * Warum hier und nicht in der JSON: artworks.json wird von den Skripten in
 * scripts/ neu geschrieben (scrape-wix, merge-new-works, sync-website-prices).
 * Ein Feld „description_en" wäre beim nächsten Lauf weg. Die Übersetzungen
 * hängen deshalb am deutschen Text, nicht am Werk — mehrfach verwendete
 * Beschreibungen („Aquarell und Fineliner") brauchen so nur einen Eintrag.
 *
 * Werk*titel* bleiben in beiden Sprachen deutsch: sie stehen so auf Signatur,
 * Werkverzeichnis und Echtheitszertifikat.
 *
 * Neues Werk mit neuer Beschreibung? Erscheint auf /en/ zunächst in der
 * Kurzfassung von translateFallback() (Materialangaben und Maße) oder, wenn das
 * nicht greift, im deutschen Original. Dann hier einen Eintrag ergänzen.
 */
const descriptions: Record<string, string> = {
  "- Verkauft - (Der Käfer oben links wurde von Prof. A. Rissler gezeichnet)":
    "- Sold - (the beetle at the top left was drawn by Prof. A. Rissler)",
  "0,41 x 0,51": "0.41 × 0.51 m",
  "0,42 x 0,43": "0.42 × 0.43 m",
  "0,50 x 0,40": "0.50 × 0.40 m",
  "0,82 x 0,61": "0.82 × 0.61 m",
  Abstrakt: "Abstract",
  "Abstrakt, Acryl auf Leinwand 0,50 x 0,50 Aktuell ausgestell im Büro von AMF Capital":
    "Abstract, acrylic on canvas, 0.50 × 0.50 m. Currently on show in the offices of AMF Capital.",
  "Abstraktes Acrylbild , 0,50 x 0,50 m Aktuell ausgestell im Büro von AMF Capital":
    "Abstract acrylic painting, 0.50 × 0.50 m. Currently on show in the offices of AMF Capital.",
  "Abstraktes Bild auf Leinwand, weisser Schattenfugenrahmen. 0,33x0,33x0,035":
    "Abstract painting on canvas, white floater frame. 0.33 × 0.33 × 0.035 m",
  "Acryl 0,30 x 0,30": "Acrylic, 0.30 × 0.30 m",
  "Acryl 0,70 x 0,50": "Acrylic, 0.70 × 0.50 m",
  "Acryl auf Holz": "Acrylic on wood",
  "Acryl auf Leinwand": "Acrylic on canvas",
  "Acryl auf Leinwand 0,50 x 0,50": "Acrylic on canvas, 0.50 × 0.50 m",
  "Acryl auf Steinpapier": "Acrylic on stone paper",
  "Acryl auf Steinpapier 0,72 x 0,51": "Acrylic on stone paper, 0.72 × 0.51 m",
  "Acryl und Fineliner auf Leinwand": "Acrylic and fineliner on canvas",
  "Acryl, Holzleim auf Leinwand, im schwarzen Schattenfugenrahmen 0,33 x 0,33":
    "Acrylic and wood glue on canvas, in a black floater frame, 0.33 × 0.33 m",
  "Aktuell ausgestell im Büro von AMF Capital":
    "Currently on show in the offices of AMF Capital.",
  Aquarell: "Watercolour",
  "Aquarell Maße: 30 x 42 cm": "Watercolour · 30 × 42 cm",
  "Aquarell und Acryl": "Watercolour and acrylic",
  "Aquarell und Bleistift": "Watercolour and pencil",
  "Aquarell und Bleistift Maße: 20 x 28 cm": "Watercolour and pencil · 20 × 28 cm",
  "Aquarell und Buntstift": "Watercolour and coloured pencil",
  "Aquarell und Buntstift Maße: 37 x 37 x 6":
    "Watercolour and coloured pencil · 37 × 37 × 6 cm",
  "Aquarell und Fineliner": "Watercolour and fineliner",
  "Aquarell und Fineliner Maße: 32 x 24 cm": "Watercolour and fineliner · 32 × 24 cm",
  "Aquarell und Graphit": "Watercolour and graphite",
  "Aquarell und Graphitstift": "Watercolour and graphite pencil",
  "Aquarell und Graphitstift 0,31 x 0,41": "Watercolour and graphite pencil, 0.31 × 0.41 m",
  "Blei auf Steinpapier Maße: 30 x 42 cm": "Pencil on stone paper · 30 × 42 cm",
  "Blei und Gaphitstift Maße: 21 x 30 cm": "Pencil and graphite pencil · 21 × 30 cm",
  Bleistift: "Pencil",
  "Bleistift und Pastell": "Pencil and pastel",
  "Die Schwarze Hagebutte ist nach einem Spaziergang im Rheingau enstanden und spiegelt die Vergänglichkeit der Natur wieder.":
    "The Black Rosehip came out of a walk through the Rheingau and reflects how quickly nature passes.",
  "Ein Originalgemälde, das die Essenz einer üppigen Landschaft mit leuchtenden Farben einfängt. Gerahmt, Schattenfugenrahmen schwarz. 0,40 x 0,50":
    "An original painting that catches the essence of a lush landscape in luminous colour. Framed, black floater frame. 0.40 × 0.50 m",
  'Ein abstraktes Kunstwerk mit dem Namen "Rheingold". Diese kreative Arbeit ist ein echtes Meisterwerk und fängt die Schönheit der abstrakten Kunst auf besondere Weise ein. Die Textur des Gemäldes verleiht eine einzigartige Dimension und macht es zu einem auffälligen und faszinierenden Stück für jede Wand. "Rheingold" wird sicherlich einen bleibenden Eindruck hinterlassen und jedem Raum eine besondere Atmosphäre verleihen.':
    'An abstract work titled “Rheingold”. Its texture gives the painting a dimension of its own and makes it a striking piece for any wall. “Rheingold” leaves a lasting impression and gives a room an atmosphere of its own.',
  "Ein besonderes Set aus zwei abstrakten Werken in Pink auf schwarzem Grund. 0,30 x 0,30 Aktuell ausgestell im Büro von AMF Capital":
    "A set of two abstract works in pink on a black ground. 0.30 × 0.30 m each. Currently on show in the offices of AMF Capital.",
  "Ein originelles abstraktes Kunstwerk, das durch kräftige Farben und Kontraste tiefe Gefühle ausdrückt.":
    "An original abstract work that speaks through strong colour and contrast.",
  "Eine abstrakte Darstellung der Kreidefelsen Königsstuhl Sassnitz auf Rügen.":
    "An abstract rendering of the Königsstuhl chalk cliffs at Sassnitz on Rügen.",
  "Entdecken Sie die abstrakte Schönheit der Rhapsodie in Rot, einem beeindruckenden Kunstwerk, das die Kraft dieser lebendigen Farbe einfängt. Diese farbenfrohe und kontrastreiche Komposition wird garantiert zum Blickfang in Ihrer Sammlung. Die verschiedenen Schattierungen von Magenta und Rot verschmelzen zu einer dynamischen Darstellung, die jeden Betrachter in ihren Bann zieht.":
    "Rhapsody in Red catches the force of that one vivid colour. A composition of strong contrasts in which shades of magenta and red run into one another.",
  "Farbenfrohes Rheinland II, ein abstraktes Gemälde, das die Kontraste und die Schönheit des Rheinlands einfängt. Die inspirierenden Farben und Formen erwecken die Sinne und laden die Betrachter ein, in die deutsche Sprache der Kunst einzutauchen. Von lebendigen Grüntönen bis hin zu kräftigen Gelbtönen fängt dieses Gemälde die Vielfalt und Schönheit der rheinischen Landschaft ein.":
    "Colourful Rhineland II, an abstract painting that catches the contrasts of the Rhineland. From vivid greens to strong yellows, it holds the range of the Rhine landscape.",
  Graphit: "Graphite",
  "Graphit Maße: 31 x 41 cm": "Graphite · 31 × 41 cm",
  "Graphit gehöht mit Weiß auf getöntem Papier":
    "Graphite heightened with white on toned paper",
  "Graphitstift und Buntstift": "Graphite pencil and coloured pencil",
  "Graphitstift undBuntstift": "Graphite pencil and coloured pencil",
  "Hommage Charles Bargue": "Homage to Charles Bargue",
  "Hommage an Charles Bargue": "Homage to Charles Bargue",
  "Hommage an H. Jansan": "Homage to H. Jansan",
  "Hommage an Käthe Kollwitz ist eine Zeichnungen, die von der berühmten deutschen Künstlerin und Zeichnerin Käthe Kollwitz inspiriert ist. Das Werke strahlt eine triste Stimmung aus und zeigen die emotionale Tiefe, für die Kollwitz bekannt ist. Diese Hommage ist eine perfekte Ergänzung für alle Kunstliebhaber, die Zeichnungen lieben.":
    "Homage to Käthe Kollwitz is a drawing after the great German artist and draughtswoman. It carries a sombre mood and something of the emotional depth Kollwitz is known for.",
  "Im Park des Anlagen Ring im Frankfurter Zentrum findet man die Skulptur der Medusa":
    "The Medusa sculpture stands in the park along the Anlagenring in central Frankfurt.",
  "Kreide und Graphit 0,86 x 0,60": "Chalk and graphite, 0.86 × 0.60 m",
  "Kreide und Graphitstift": "Chalk and graphite pencil",
  "Mixed Media Maße: 30 x 24 cm": "Mixed media · 30 × 24 cm",
  "Mixed Media Maße: 33 x 33 x 3 cm": "Mixed media · 33 × 33 × 3 cm",
  "Mixed Media Maße: 40 x 50 cm": "Mixed media · 40 × 50 cm",
  "Mixed Media Maße: 56 x 38 cm": "Mixed media · 56 × 38 cm",
  "Mixed Media auf Büttenpapier Maße: 55 x 38 cm":
    "Mixed media on handmade paper · 55 × 38 cm",
  Pastell: "Pastel",
  "Pastell 0,32 x 0,26": "Pastel, 0.32 × 0.26 m",
  "Pastell 0,50 x 0,40": "Pastel, 0.50 × 0.40 m",
  "Pastellkreide 0,50 x 0,40": "Pastel chalk, 0.50 × 0.40 m",
  "Rheingold mal anders": "Rheingold, seen differently",
  "Rheinlandschaft bei der Loreley I": "Rhine landscape near the Loreley I",
  "Rheinlandschaft bei der Loreley II": "Rhine landscape near the Loreley II",
  "Rötelstift": "Sanguine (red chalk)",
  Sepiakreide: "Sepia chalk",
  "Taunusanlage Frankfurt am Main": "Taunusanlage, Frankfurt am Main",
  "Taunusanlage Frankfurt am Main 0,50 x 0,60":
    "Taunusanlage, Frankfurt am Main, 0.50 × 0.60 m",
  "Zu finden in Frankfurt am Main Kuku Vaia - The Bean Inspector Oederweg 23, 60318":
    "To be seen at Kuku Vaia – The Bean Inspector, Oederweg 23, 60318 Frankfurt am Main.",
  "Öl auf Leinwand": "Oil on canvas",
  "Öl auf Leinwand Maße: 41 x 30 cm": "Oil on canvas · 41 × 30 cm",
  "Ölstift, Kreide, Aquarell 0,68 x 0,58": "Oil stick, chalk and watercolour, 0.68 × 0.58 m",
};

/** Materialbegriffe für Beschreibungen, die noch keinen Eintrag oben haben.
 *  Längere Begriffe stehen vor kürzeren, sonst frisst „Acryl" das „Acrylbild". */
const terms: [RegExp, string][] = [
  [/\bMaße:\s*/gi, "· "],
  [/\bAquarell\b/g, "Watercolour"],
  [/\bGraphitstift\b/g, "graphite pencil"],
  [/\bGraphit\b/g, "Graphite"],
  [/\bBleistift\b/g, "Pencil"],
  [/\bPastellkreide\b/g, "Pastel chalk"],
  [/\bPastell\b/g, "Pastel"],
  [/\bAcryl\b/g, "Acrylic"],
  [/\bSepiakreide\b/g, "Sepia chalk"],
  [/\bRötelstift\b/g, "Sanguine (red chalk)"],
  [/\bBuntstift\b/g, "coloured pencil"],
  [/\bKohle\b/g, "Charcoal"],
  [/\bKreide\b/g, "Chalk"],
  [/\bÖlstift\b/g, "Oil stick"],
  [/\bÖl\b/g, "Oil"],
  [/\bauf Leinwand\b/g, "on canvas"],
  [/\bauf Holz\b/g, "on wood"],
  [/\bauf Steinpapier\b/g, "on stone paper"],
  [/\bauf Büttenpapier\b/g, "on handmade paper"],
  [/\bauf getöntem Papier\b/g, "on toned paper"],
  [/\bgehöht mit Weiß\b/g, "heightened with white"],
  [/\bSchattenfugenrahmen\b/g, "floater frame"],
  [/\bHommage an\b/g, "Homage to"],
  [/\bHommage\b/g, "Homage to"],
  [/\bund\b/g, "and"],
];

/**
 * Notfassung für unbekannte Beschreibungen. Greift nur bei kurzen Material- und
 * Maßangaben — bei allem, was wie ein Satz aussieht, bleibt der deutsche Text
 * stehen, statt ihn halb übersetzt auszugeben.
 */
function translateFallback(de: string): string {
  const looksLikeProse = de.length > 90 || /[.!?]\s+\p{Lu}/u.test(de);
  if (looksLikeProse) return de;
  let out = de;
  for (const [re, to] of terms) out = out.replace(re, to);
  // Deutsche Dezimalkommas in Maßen (0,50 x 0,40) auf Punkt und ×.
  out = out.replace(/(\d),(\d)/g, "$1.$2").replace(/(\d)\s*[x×]\s*(\d)/g, "$1 × $2");
  return out.replace(/\s+/g, " ").trim();
}

/** Beschreibung eines Werks in der gewünschten Sprache (Klartext, ohne HTML). */
export function artworkDescription(plainGerman: string, lang: Lang): string {
  if (lang === "de" || !plainGerman) return plainGerman;
  return descriptions[plainGerman] ?? translateFallback(plainGerman);
}

/** Kategorienamen aus data/categories.json. Slugs bleiben unverändert. */
const categoryNames: Record<string, string> = {
  abstrakt: "Abstract",
  acryl: "Acrylic",
  aquarell: "Watercolour",
  graphit: "Graphite",
  kohle: "Charcoal",
  kreide: "Chalk",
  pastell: "Pastel",
  "rötelstift": "Sanguine",
  "urban-sketching": "Urban Sketching",
  zeichnung: "Drawing",
  "untitled-öl": "Oil",
};

export function categoryName(slug: string, germanName: string, lang: Lang): string {
  if (lang === "de") return germanName;
  return categoryNames[slug] ?? germanName;
}

# Mauckert Gallery — Website

Static site for **www.mauckertgallery.com**, built with [Astro](https://astro.build/).

## Run locally

```bash
npm install         # only the first time
npm run dev         # http://localhost:4321
```

## Build

```bash
npm run build       # outputs to ./dist/
npm run preview     # serves the built site
```

## Project layout

```
data/                 JSON content (artworks, exhibitions, vita, featured, sketchbook)
public/images/        artworks, sketchbook, exhibition photos, logo
src/
  components/         Astro components (ArtworkCard, HeroMasterpieces, SketchbookSlideshow)
  layouts/            BaseLayout
  lib/                helpers
  views/              the actual page bodies — one per page, shared by both languages
  pages/              routes only; each file passes a language into a view
  i18n/               languages, URL table, all translated strings
  styles/global.css   palette + all styles
scripts/              Python helpers (scraping, image resize, Excel export)
```

## Zwei Sprachen (deutsch + englisch)

Deutsch ist die Ausgangssprache und liegt **ohne Präfix** — die URLs sind seit
Mai 2026 indexiert und dürfen sich nicht ändern. Englisch liegt komplett unter
`/en/` mit **übersetzten Pfaden**:

| Deutsch | Englisch |
|---|---|
| `/` · `/galerie/` · `/galerie/<werk>/` | `/en/` · `/en/gallery/` · `/en/gallery/<werk>/` |
| `/galerie/kategorie/<technik>/` | `/en/gallery/category/<technik>/` |
| `/skizzenbuch/` · `/vita/` | `/en/sketchbook/` · `/en/about/` |
| `/ausstellungen/` · `/unternehmen/` | `/en/exhibitions/` · `/en/business/` |
| `/kontakt/` · `/impressum/` · `/datenschutz/` | `/en/contact/` · `/en/imprint/` · `/en/privacy/` |

**Wie es gebaut ist:** `src/pages/` enthält nur noch Routen. Der Seitenkörper
steht einmal in `src/views/` und bekommt die Sprache als Prop — dadurch können
die beiden Fassungen im Aufbau nicht auseinanderlaufen. Die URL-Tabelle liegt in
`src/i18n/paths.ts` (Quelle für Navigation, Sprachumschalter, hreflang **und**
Sitemap-Alternativen).

**Bewusst nicht übersetzt:**
- **Werktitel** und Skizzenbuch-Blätter — sie stehen so auf Signatur,
  Werkverzeichnis und Echtheitszertifikat.
- **Presseartikel** auf Ausstellungsseiten — wörtliche Zeitungstexte. Auf `/en/`
  stehen sie im Original, mit Hinweis darüber.
- **Rechtstexte inhaltlich verbindlich:** Impressum und Datenschutz gibt es auf
  Englisch als Lesehilfe, mit Hinweis „the German version is legally binding"
  und Link auf das Original.

Kein automatischer Redirect nach Browsersprache — nur der Umschalter DE/EN im
Header. `/` bleibt immer deutsch.

## Editing content

Beide Sprachen liegen jeweils **nebeneinander in derselben Datei** — wer einen
Text ändert, sieht sofort die andere Fassung und kann sie mitziehen.

| What to change | Where |
|---|---|
| Kurze Oberflächentexte (Navigation, Buttons, Labels, SEO) | `src/i18n/ui.ts` |
| Seite „Für Unternehmen" / „For Business" (inkl. Preise, FAQ) | `src/i18n/content/business.ts` |
| Vita-Text und Zeitleiste englisch | `src/i18n/content/vita.ts` (deutsch: `data/vita.json`) |
| Ausstellungstexte englisch | `src/i18n/content/exhibitions.ts` (deutsch: `data/exhibitions.json`) |
| Werkbeschreibungen und Kategorienamen englisch | `src/i18n/artwork-text.ts` |
| Technik-Texte (Zeichnung, Aquarell, Pastell, Acryl) | `src/lib/techniques.ts` |
| Anfrage-Mailvorlagen | `src/lib/contact.ts` |
| Rechtstexte | `src/views/Imprint.astro`, `src/views/Privacy.astro` |
| Eine neue URL / einen neuen Pfad | `src/i18n/paths.ts` |
| Home techniques copy / hero | `src/views/Home.astro` |
| Which 3 masterpieces show by default + the 3 sold | `data/featured.json` (first 3 are visible; rest unlock via "Mehr anzeigen") |
| Exhibitions list, descriptions, images | `data/exhibitions.json` + `public/images/ausstellungen/` |
| Vita timeline & "Über mich" intro | `data/vita.json` |
| Sketchbook slideshow images | re-run `python3 scripts/build-sketchbook.py` |
| Inventory Excel export | `python3 scripts/export-inventory.py` → writes `data/Mauckert_Gallery_Inventar.xlsx` |
| Brand colors | `src/styles/global.css` `:root` block |
| Inquiry email address | global search-replace `s.mauckert@web.de` |

## Deploying

See [`DEPLOY.md`](./DEPLOY.md).

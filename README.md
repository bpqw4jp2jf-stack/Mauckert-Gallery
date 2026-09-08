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

### Nach jedem Website-Schritt: Momentaufnahme ablegen

```bash
python3 scripts/snapshot-build.py
```

Legt zwei datierte Stände an — beide sind Ergebnis, nicht Quelle, und stehen
deshalb in `.gitignore`:

| Ordner | Was drin liegt |
|---|---|
| `00_Build/YYYYMMDD_HHMM_build/` | der gebaute Stand, ~6 MB, **ohne `images/`** (103 MB, ändert sich beim Bauen nicht) |
| `01_Index_html/YYYYMMDD_HHMM_index.html` | die Startseite zum Doppelklicken: CSS eingebettet, Bilder von der Live-Domain |

Die zehn jüngsten Stände bleiben liegen, ältere räumt das Skript beim nächsten
Lauf weg.

⚠️ In der Index-Datei zeigen die Navigationslinks auf die Live-Domain. Die Seite
selbst ist der **neue** Stand, jeder Klick führt auf den **alten** live
stehenden. Zum Durchklicken stattdessen `npm run dev`.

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

## Hell und Dunkel

Seit dem 23.08.2026 sind die Inhaltsflächen **hell**. Grund: Utes Schwerpunkt
ist Aquarell und Graphit auf Papier — beides lebt vom Papierweiß und verliert
auf Navy genau das, was es ausmacht. Dazu kommt, dass Preise und
Werkbeschreibungen auf hellem Grund messbar besser gelesen werden.

Dunkel bleibt, wo Atmosphäre statt Betrachtung zählt:

| Hell (Standard) | Dunkel (`theme="dark"`) |
| --- | --- |
| Galerie + Kategorien, Werkdetail | Startseite |
| Vita, Kontakt, Skizzenbuch | Ausstellungen (Liste + Detail) |
| Impressum, Datenschutz | Für Unternehmen, 404 |

**Kopf- und Fußzeile sind auf jeder Seite navy** — sie rahmen die helle Fläche,
wie die Wand einen Ausstellungsraum begrenzt. Deshalb bleibt auch
`<meta name="theme-color">` fest auf `#121920`.

### Wie man es richtig erweitert

In `src/styles/global.css` stehen oben die **semantischen Tokens**; `.theme-dark`
kippt nur deren Werte. Neue Regeln benutzen die Tokens, **nicht** die
Markenfarben direkt:

| statt | benutzen |
| --- | --- |
| `var(--cream)` als Schrift | `var(--fg)` |
| `var(--stone)` als Nebentext | `var(--muted)` |
| `var(--clay)` als Schrift | `var(--accent)` — auf hell automatisch `--clay-ink` |
| `var(--navy)` als Fläche | `var(--bg)` bzw. `var(--surface)` |
| gefüllter Button | `var(--btn-bg)` / `var(--btn-fg)` |
| Umriss eines Bedienelements | `var(--line-strong)`, Trennlinie `var(--line)` |

Fest kodierte Marken­farben gehören nur noch in die Zonen, die in **beiden**
Themes gleich aussehen: Kopf-/Fußzeile, Startseiten-Hero, Intro-Vorhang,
Lightbox — und in die cremefarbenen Bänder (`.section-light`,
`.section-highlight`, `.upcoming`, `.b2b`), die auf dunklen Seiten einen
Abschnitt hervorheben.

⚠️ `--clay` auf Creme kommt nur auf 3:1 — zu wenig für Text. Auf hellen Flächen
immer `--accent` / `--clay-ink` nehmen.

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
| Inquiry email address | `INQUIRY_EMAIL` in `src/lib/contact.ts` (eine Stelle, alles andere importiert von dort) |

## Deploying

See [`DEPLOY.md`](./DEPLOY.md).

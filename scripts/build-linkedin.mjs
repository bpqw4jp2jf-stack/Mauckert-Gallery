// Builds LinkedIn assets (profile picture + banner) from the Mauckert Gallery
// brand logo + colors. Run: node scripts/build-linkedin.mjs
import sharp from "sharp";
import { fileURLToPath } from "node:url";
import { dirname, join } from "node:path";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const out = join(root, "brand", "linkedin");

// Brand palette
const navy = "#121920";
const cream = "#FCF9E4";
const clay = "#B98272";
const stone = "#C7BFA8";

// Cream mountain "M" mark (same path as the site logo/favicon).
const mark = (fill) =>
  `<g transform="translate(0,212) scale(0.1,-0.1)" fill="${fill}" stroke="none"><path d="M2059 1966 c-2 -3 -441 -6 -974 -7 l-970 -2 2 -926 c2 -509 5 -925 8 -923 3 1 445 2 984 2 l978 0 2 483 1 482 -202 -3 c-157 -3 -203 0 -209 10 -5 7 -9 115 -9 241 0 125 -4 227 -8 227 -4 0 -30 -23 -57 -51 -28 -28 -106 -98 -175 -156 -69 -57 -169 -147 -222 -199 -53 -52 -100 -94 -105 -94 -5 0 -58 50 -118 111 -61 61 -159 153 -220 204 -60 51 -123 107 -140 125 -16 17 -41 40 -55 50 l-25 18 0 -127 c1 -69 2 -296 3 -503 l2 -377 105 -3 105 -3 0 283 c0 155 4 282 8 282 4 0 79 -70 167 -155 88 -85 167 -154 175 -155 9 0 24 16 35 36 22 40 85 108 160 171 102 86 150 123 156 123 15 0 21 -87 13 -189 -8 -104 -7 -342 2 -371 3 -11 23 -16 81 -18 43 -2 86 -5 96 -8 16 -5 17 7 17 160 l0 166 100 0 100 0 0 -270 0 -270 -770 0 -770 0 0 703 0 703 770 3 770 3 0 -251 0 -251 105 3 104 2 7 28 c3 15 4 178 2 362 -3 314 -6 353 -29 331z"/></g>`;

/* ---------- 1) Profile picture (circle-cropped by LinkedIn) ---------- */
// Full-bleed navy so the circle crop reads cleanly; logo centered with a
// subtle clay ring inside the safe area.
const PP = 800;
const profile = `<svg xmlns="http://www.w3.org/2000/svg" width="${PP}" height="${PP}" viewBox="0 0 ${PP} ${PP}">
  <rect width="${PP}" height="${PP}" fill="${navy}"/>
  <circle cx="${PP / 2}" cy="${PP / 2}" r="352" fill="none" stroke="${clay}" stroke-width="3" opacity="0.55"/>
  <svg x="232" y="222" width="336" height="326" viewBox="0 0 218 212">${mark(cream)}</svg>
</svg>`;
await sharp(Buffer.from(profile)).png().toFile(join(out, "linkedin-profilbild.png"));
console.log("wrote linkedin-profilbild.png (800x800)");

/* ---------- 2) Banner / cover (1584 x 396) ---------- */
// LinkedIn crops the banner top/bottom on some layouts and overlaps the
// bottom-left with the avatar. Keep text right-of-center and vertically safe.
const BW = 1584;
const BH = 396;
const banner = `<svg xmlns="http://www.w3.org/2000/svg" width="${BW}" height="${BH}" viewBox="0 0 ${BW} ${BH}">
  <rect width="${BW}" height="${BH}" fill="${navy}"/>
  <!-- thin gallery frame -->
  <rect x="24" y="24" width="${BW - 48}" height="${BH - 48}" fill="none" stroke="${clay}" stroke-width="2" opacity="0.45"/>
  <!-- logo mark, left, clear of the avatar overlap zone -->
  <svg x="150" y="118" width="168" height="163" viewBox="0 0 218 212">${mark(cream)}</svg>
  <!-- wordmark + tagline, right of the mark -->
  <text x="384" y="176" font-family="Cormorant Garamond, Georgia, 'Times New Roman', serif" font-size="72" fill="${cream}" letter-spacing="3">Mauckert Gallery</text>
  <text x="386" y="228" font-family="Inter, Helvetica, Arial, sans-serif" font-size="26" fill="${stone}" letter-spacing="4">UTE MAUCKERT &#183; MALEREI &amp; ZEICHNUNG</text>
  <text x="386" y="272" font-family="Inter, Helvetica, Arial, sans-serif" font-size="22" fill="${clay}" letter-spacing="2">Klassisch geschult, vor Ort gemalt &#8212; aus dem Rheintal</text>
</svg>`;
await sharp(Buffer.from(banner)).png().toFile(join(out, "linkedin-banner.png"));
console.log("wrote linkedin-banner.png (1584x396)");

/* ---------- 3) Plain square logo tile (for posts / company page) ------ */
const TILE = 1200;
const tile = `<svg xmlns="http://www.w3.org/2000/svg" width="${TILE}" height="${TILE}" viewBox="0 0 ${TILE} ${TILE}">
  <rect width="${TILE}" height="${TILE}" fill="${navy}"/>
  <rect x="60" y="60" width="${TILE - 120}" height="${TILE - 120}" fill="none" stroke="${clay}" stroke-width="3" opacity="0.5"/>
  <svg x="330" y="300" width="540" height="524" viewBox="0 0 218 212">${mark(cream)}</svg>
  <text x="600" y="960" text-anchor="middle" font-family="Cormorant Garamond, Georgia, serif" font-size="90" fill="${cream}" letter-spacing="3">Mauckert Gallery</text>
</svg>`;
await sharp(Buffer.from(tile)).png().toFile(join(out, "linkedin-logo-kachel.png"));
console.log("wrote linkedin-logo-kachel.png (1200x1200)");

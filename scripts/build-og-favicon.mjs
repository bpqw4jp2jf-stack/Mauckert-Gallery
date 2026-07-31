// Builds the social share image (og-image.jpg) and PNG favicons from the brand
// logo + colors. Run: node scripts/build-og-favicon.mjs
import sharp from "sharp";
import { fileURLToPath } from "node:url";
import { dirname, join } from "node:path";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const pub = join(root, "public");

const navy = "#121920";
const cream = "#FCF9E4";
const clay = "#B98272";
const stone = "#C7BFA8";

// Purely typographic — the wordmark carries the identity, there is no mark.
// Keep in step with .brand-name / .hw-name in global.css: tracked capitals in
// the sans. sharp renders this through the system font stack, so Inter itself is
// not available here — Helvetica Neue stands in and sits very close.
const sans = "Inter, 'Helvetica Neue', Helvetica, Arial, sans-serif";
const serif = "Cormorant Garamond, Georgia, 'Times New Roman', serif";

const og = `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 1200 630">
  <rect width="1200" height="630" fill="${navy}"/>
  <rect x="32" y="32" width="1136" height="566" fill="none" stroke="${clay}" stroke-width="2" opacity="0.55"/>
  <!-- letter-spacing also trails the last glyph, which drags centred text left;
       the +half-a-space nudge on x puts the lockup back on the optical centre. -->
  <text x="611" y="292" text-anchor="middle" font-family="${sans}" font-size="88" font-weight="500" fill="${cream}" letter-spacing="21">MAUCKERT</text>
  <text x="617" y="350" text-anchor="middle" font-family="${sans}" font-size="34" font-weight="500" fill="${stone}" letter-spacing="17">GALLERY</text>
  <line x1="520" y1="408" x2="680" y2="408" stroke="${clay}" stroke-width="1.5"/>
  <text x="600" y="466" text-anchor="middle" font-family="${serif}" font-style="italic" font-size="32" fill="${clay}">Klassisch geschult, vor Ort gemalt</text>
  <text x="600" y="520" text-anchor="middle" font-family="${sans}" font-size="24" fill="${stone}" letter-spacing="3">UTE MAUCKERT &#183; MALEREI UND ZEICHNUNG &#183; RHEINTAL</text>
</svg>`;

await sharp(Buffer.from(og)).jpeg({ quality: 88 }).toFile(join(pub, "og-image.jpg"));
console.log("wrote og-image.jpg (1200x630)");

const favSvg = await sharp(join(pub, "favicon.svg"));
await favSvg.clone().resize(180, 180).png().toFile(join(pub, "apple-touch-icon.png"));
await sharp(join(pub, "favicon.svg")).resize(32, 32).png().toFile(join(pub, "favicon-32.png"));
console.log("wrote apple-touch-icon.png (180x180) + favicon-32.png");

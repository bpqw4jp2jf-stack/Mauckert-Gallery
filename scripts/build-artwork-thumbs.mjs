// Builds grid-sized thumbnails for the artwork images. The gallery pages show up
// to 132 cards at once; serving the full 1600px files there costs ~69 MB per page
// view. Run: node scripts/build-artwork-thumbs.mjs
//
// Naming follows the sketchbook convention (scripts/build-sketchbook.py):
// foo__0.jpg -> foo__0-thumb.jpg, written next to the original. Idempotent —
// existing thumbs are skipped unless --force is passed.
import sharp from 'sharp';
import { readdir, stat, unlink } from 'node:fs/promises';
import { join, extname, basename, dirname } from 'node:path';

const DIR = 'public/images/artworks';
const THUMB_LONG = 700;
const QUALITY = 80;
const THUMB_SUFFIX = '-thumb';
const force = process.argv.includes('--force');

function isImage(p) {
  return ['.jpg', '.jpeg', '.png'].includes(extname(p).toLowerCase());
}

function isThumb(p) {
  return basename(p, extname(p)).endsWith(THUMB_SUFFIX);
}

function thumbPathFor(p) {
  const ext = extname(p);
  // Thumbs are always JPEG — a PNG original still gets a .jpg thumb.
  return join(dirname(p), basename(p, ext) + THUMB_SUFFIX + '.jpg');
}

async function exists(p) {
  try {
    await stat(p);
    return true;
  } catch {
    return false;
  }
}

const fmt = (b) => (b / 1024).toFixed(0).padStart(5) + ' KB';

const entries = (await readdir(DIR)).map((n) => join(DIR, n));
const originals = entries.filter((p) => isImage(p) && !isThumb(p));

let written = 0, skipped = 0, failed = 0, srcBytes = 0, thumbBytes = 0;

for (const src of originals) {
  const out = thumbPathFor(src);
  try {
    if (!force && (await exists(out))) {
      skipped++;
      continue;
    }
    // Fit inside a THUMB_LONG box so the longest edge decides — portrait and
    // landscape works both come out at a comparable pixel budget.
    await sharp(src)
      .rotate()
      .resize({ width: THUMB_LONG, height: THUMB_LONG, fit: 'inside', withoutEnlargement: true })
      .jpeg({ quality: QUALITY, mozjpeg: true })
      .toFile(out);

    const [a, b] = [await stat(src), await stat(out)];
    srcBytes += a.size;
    thumbBytes += b.size;
    written++;
    console.log(`${fmt(a.size)} -> ${fmt(b.size)}   ${basename(out)}`);
  } catch (e) {
    failed++;
    console.error(`ERROR  ${src}: ${e.message}`);
    // A half-written thumb would be served as a broken image — remove it.
    if (await exists(out)) await unlink(out).catch(() => {});
  }
}

console.log('---');
console.log(`Originals: ${originals.length}  written: ${written}  skipped: ${skipped}  failed: ${failed}`);
if (written) {
  console.log(
    `Thumbs: ${fmt(srcBytes)} -> ${fmt(thumbBytes)}  (${((1 - thumbBytes / srcBytes) * 100).toFixed(1)}% smaller)`,
  );
}
if (failed) process.exitCode = 1;

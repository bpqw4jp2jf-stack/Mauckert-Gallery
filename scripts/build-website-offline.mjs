// Baut „~/Mauckert_Offline/" — die komplette Website als Ordner, der ohne
// Internet und ohne Server funktioniert. index.html doppelklicken, fertig.
//
// Wofür: Ute kann ihr Portfolio bei einer Ausstellung oder beim Kundentermin am
// Laptop zeigen, auch wenn das WLAN nicht mitspielt. Und wir haben einen
// Stand zum Vorzeigen, der sich nicht ändert, wenn wir deployen.
//
// Warum ein Skript und kein Kopieren: der Astro-Build verweist überall absolut
// (/galerie/, /_astro/…). Über file:// zeigen diese Pfade auf die Festplatten-
// wurzel, dann bleibt die Seite weiß. Hier werden sie relativ umgeschrieben und
// Verzeichnis-Links auf die index.html darin gelegt.
//
// Warum außerhalb des Projektordners: der liegt unter ~/Desktop und wird von
// iCloud synchronisiert. 92 MB erzeugte Dateien lösen dort Konfliktkopien
// („… 2") aus und belegen dauerhaft iCloud-Speicher. Über ZIEL überschreibbar.
//
// Benutzung:
//   npm run build
//   node scripts/build-website-offline.mjs
import { readdir, readFile, writeFile, mkdir, copyFile, rm, stat } from "node:fs/promises";
import { existsSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { homedir } from "node:os";
import { dirname, join, relative, extname, sep } from "node:path";

const ROOT = join(dirname(fileURLToPath(import.meta.url)), "..");
const DIST = join(ROOT, "dist");
const OUT = process.env.ZIEL || join(homedir(), "Mauckert_Offline");

// Cloudflare-Laufzeitkram, der offline nur Verwirrung stiftet.
const SKIP = new Set(["_worker.js", "_routes.json", "_headers", "_redirects", ".assetsignore"]);

async function* walk(dir) {
  for (const e of await readdir(dir, { withFileTypes: true })) {
    const p = join(dir, e.name);
    if (SKIP.has(e.name)) continue;
    if (e.isDirectory()) yield* walk(p);
    else yield p;
  }
}

/** Präfix aus der Tiefe der Datei: dist/a/b/index.html -> "../../" */
function prefixFor(relPath) {
  const tiefe = relPath.split(sep).length - 1;
  return tiefe === 0 ? "" : "../".repeat(tiefe);
}

/** Einen absoluten Website-Pfad in einen dateisystem-relativen übersetzen. */
function toRelative(url, prefix) {
  const [pfad, rest = ""] = url.split(/(?=[?#])/);
  const anhang = rest;
  if (pfad === "/") return (prefix || "./") + "index.html" + anhang;
  const ohneSlash = pfad.replace(/^\//, "");
  // Verzeichnis-Link -> die index.html darin, sonst öffnet der Browser nichts.
  if (pfad.endsWith("/")) return prefix + ohneSlash + "index.html" + anhang;
  // Extensionslos, aber kein Verzeichnis-Slash: Astro schreibt trailing slashes,
  // daher behandeln wir das als Datei.
  return prefix + ohneSlash + anhang;
}

function rewriteHtml(html, prefix) {
  // src="/…" und href="/…" (nicht //cdn, nicht /\ )
  let out = html.replace(/((?:src|href)=")(\/(?!\/)[^"]*)"/g, (_, attr, url) => {
    return attr + toRelative(url, prefix) + '"';
  });
  // CSS-url(/…) in Inline-Styles
  out = out.replace(/url\((\/(?!\/)[^)"']*)\)/g, (_, url) => `url(${toRelative(url, prefix)})`);
  return out;
}

function rewriteCss(css, prefix) {
  return css.replace(/url\((["']?)(\/(?!\/)[^)"']*)\1\)/g, (_, q, url) => {
    return `url(${q}${toRelative(url, prefix)}${q})`;
  });
}

async function main() {
  if (!existsSync(DIST)) {
    console.error("\ndist/ fehlt. Bitte zuerst 'npm run build' ausführen.\n");
    process.exit(1);
  }
  // Der Zielordner wird vollständig ersetzt — er ist reines Build-Ergebnis.
  if (existsSync(OUT)) await rm(OUT, { recursive: true });
  await mkdir(OUT, { recursive: true });

  let html = 0, css = 0, kopiert = 0, bytes = 0;
  for await (const datei of walk(DIST)) {
    const rel = relative(DIST, datei);
    const ziel = join(OUT, rel);
    await mkdir(dirname(ziel), { recursive: true });
    const ext = extname(rel).toLowerCase();
    const prefix = prefixFor(rel);

    if (ext === ".html") {
      await writeFile(ziel, rewriteHtml(await readFile(datei, "utf-8"), prefix), "utf-8");
      html++;
    } else if (ext === ".css") {
      await writeFile(ziel, rewriteCss(await readFile(datei, "utf-8"), prefix), "utf-8");
      css++;
    } else {
      await copyFile(datei, ziel);
      kopiert++;
    }
    bytes += (await stat(ziel)).size;
  }

  // Kontrolle: es darf kein absoluter Verweis übrig bleiben.
  let uebrig = 0;
  for await (const datei of walk(OUT)) {
    if (![".html", ".css"].includes(extname(datei).toLowerCase())) continue;
    const t = await readFile(datei, "utf-8");
    const treffer = [
      ...t.matchAll(/(?:src|href)="\/(?!\/)[^"]*"/g),
      ...t.matchAll(/url\(\/(?!\/)[^)]*\)/g),
    ];
    if (treffer.length) {
      uebrig += treffer.length;
      console.warn(`  ! ${relative(OUT, datei)}: ${treffer.length} absolute Verweise übrig`);
    }
  }

  console.log(`\n→ ${OUT}`);
  console.log(`   ${html} Seiten umgeschrieben, ${css} CSS, ${kopiert} Dateien kopiert`);
  console.log(`   ${(bytes / 1024 / 1024).toFixed(0)} MB`);
  console.log(uebrig === 0 ? "   keine absoluten Verweise übrig ✓" : `   ${uebrig} absolute Verweise übrig ⚠️`);
  console.log(`\nÖffnen: „${join(OUT, "index.html")}" doppelklicken.`);
  if (uebrig) process.exitCode = 1;
}

main();

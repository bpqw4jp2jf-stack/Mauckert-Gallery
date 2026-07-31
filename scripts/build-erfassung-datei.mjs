// Baut „99_Für_Ute/Werke erfassen/index.html" — das Werk-Erfassen-Tool als EINE
// selbst-enthaltene Datei, die Ute per Doppelklick öffnet.
//
// Warum eine Datei statt der Website: /werk-erfassen läuft nur auf localhost und
// speichert über eine API ins Dateisystem — auf Cloudflare gibt es beides nicht,
// und Ute kann keinen Dev-Server starten. Diese Datei braucht keinen Server:
// Bilder und Schriften stecken drin, ihr Stand liegt im localStorage ihres
// Browsers, und über „Stand sichern" lädt sie eine JSON-Datei herunter, die sie
// zurückschickt.
//
// Die Werkdaten kommen aus der laufenden Dev-API (/api/erfassung), damit Seed,
// Zusammenführung und Nummerierung exakt dieselbe Logik nutzen wie das Tool
// hier — es gibt keine zweite Wahrheit.
//
// Benutzung:
//   npm run dev          (in einem zweiten Terminal laufen lassen)
//   node scripts/build-erfassung-datei.mjs
import sharp from "sharp";
import { readFile, writeFile, mkdir } from "node:fs/promises";
import { existsSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { dirname, join } from "node:path";

const ROOT = join(dirname(fileURLToPath(import.meta.url)), "..");
const PUBLIC = join(ROOT, "public");
const FONTS = join(ROOT, "node_modules", "@fontsource");
const OUT_DIR = join(ROOT, "..", "99_Für_Ute", "Werke erfassen");
const OUT = join(OUT_DIR, "index.html");
const API = process.env.ERFASSUNG_API || "http://localhost:4321/api/erfassung";

const NAVY = "#121920", CREAM = "#FCF9E4", CLAY = "#B98272", STONE = "#C7BFA8", GREY = "#33414e";

// Klein genug, dass die Datei mailbar bleibt — Ute muss das Werk wiedererkennen,
// nicht begutachten.
const VORSCHAU_PX = 260;
const VORSCHAU_Q = 68;

async function ladeDatensaetze() {
  let res;
  try {
    res = await fetch(API);
  } catch {
    console.error(
      `\nDev-Server nicht erreichbar (${API}).\n` +
        `Bitte in einem zweiten Terminal 'npm run dev' starten und erneut ausführen.\n`,
    );
    process.exit(1);
  }
  if (!res.ok) {
    console.error(`\nAPI antwortete mit ${res.status}. Läuft der Dev-Server im Dev-Modus?\n`);
    process.exit(1);
  }
  const data = await res.json();
  if (!Array.isArray(data.order) || data.order.length === 0) {
    console.error("\nAPI lieferte keine Datensätze.\n");
    process.exit(1);
  }
  return data.order;
}

async function bildDataUri(pfad) {
  if (!pfad || !pfad.startsWith("/")) return "";
  const datei = join(PUBLIC, pfad.replace(/^\//, ""));
  if (!existsSync(datei)) return "";
  try {
    const buf = await sharp(datei)
      .rotate()
      .resize({ width: VORSCHAU_PX, height: VORSCHAU_PX, fit: "inside", withoutEnlargement: true })
      .jpeg({ quality: VORSCHAU_Q, mozjpeg: true })
      .toBuffer();
    return `data:image/jpeg;base64,${buf.toString("base64")}`;
  } catch {
    return "";
  }
}

async function fontFace(family, relPfad, weight) {
  const datei = join(FONTS, relPfad);
  if (!existsSync(datei)) return "";
  const b64 = (await readFile(datei)).toString("base64");
  return (
    `@font-face{font-family:'${family}';font-style:normal;font-weight:${weight};` +
    `font-display:swap;src:url(data:font/woff2;base64,${b64}) format('woff2');}`
  );
}

async function fontsCss() {
  const teile = await Promise.all([
    fontFace("Inter", "inter/files/inter-latin-400-normal.woff2", 400),
    fontFace("Inter", "inter/files/inter-latin-500-normal.woff2", 500),
    fontFace(
      "Cormorant Garamond",
      "cormorant-garamond/files/cormorant-garamond-latin-500-normal.woff2",
      500,
    ),
  ]);
  return teile.join("");
}

const esc = (s) =>
  String(s ?? "").replace(/[&<>"']/g, (c) =>
    ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c],
  );

async function main() {
  const order = await ladeDatensaetze();
  console.log(`${order.length} Werke von der API geholt — Vorschaubilder werden gebaut …`);

  const werke = [];
  let mitBild = 0;
  for (const eintrag of order) {
    const r = eintrag.record;
    const bild = await bildDataUri(r.bild);
    if (bild) mitBild++;
    werke.push({
      id: r.id,
      titel: r.titel,
      jahr: r.jahr,
      technik: r.technik,
      masse: r.masse,
      preis: r.preis,
      status: r.status,
      notiz: r.notiz,
      bild,
      fehlt: eintrag.fehlt ?? [],
    });
  }
  console.log(`${mitBild} Vorschaubilder eingebettet.`);

  const html = seite(werke, await fontsCss());
  await mkdir(OUT_DIR, { recursive: true });
  await writeFile(OUT, html, "utf-8");

  const mb = (Buffer.byteLength(html, "utf8") / 1024 / 1024).toFixed(1);
  const offen = werke.filter((w) => w.fehlt.length > 0).length;
  console.log(`\n→ ${OUT}`);
  console.log(`   ${mb} MB · ${werke.length} Werke · ${offen} noch unvollständig`);
  console.log(`\nVersenden: Ordner „Werke erfassen" zippen und mailen.`);
}

function seite(werke, fonts) {
  const FELDER = [
    { key: "titel", label: "Titel", art: "text" },
    { key: "jahr", label: "Jahr", art: "text" },
    { key: "technik", label: "Technik / Medium", art: "text" },
    { key: "masse", label: "Maße (B × H in cm)", art: "text" },
    { key: "preis", label: "Preis (€)", art: "text" },
    { key: "status", label: "Status", art: "status" },
    { key: "notiz", label: "Notiz", art: "textarea" },
  ];
  const STATUS = ["verfügbar", "verkauft", "reserviert", "nicht verkäuflich"];

  return `<!doctype html>
<html lang="de">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Werke erfassen — Mauckert Gallery</title>
<style>
${fonts}
*{box-sizing:border-box}
body{margin:0;background:${CREAM};color:${NAVY};font-size:17px;line-height:1.6;
     font-family:Inter,-apple-system,Helvetica,Arial,sans-serif}
.wrap{max-width:940px;margin:0 auto;padding:40px 22px 120px}
.zurueck{display:inline-block;margin-bottom:22px;font-size:14.5px;color:${CLAY};text-decoration:none}
.zurueck:hover{text-decoration:underline}
header{display:flex;flex-direction:column;line-height:1;padding-bottom:22px;
       border-bottom:1px solid ${STONE};margin-bottom:26px}
header b{font-size:24px;font-weight:500;letter-spacing:.24em;margin-right:-.24em;text-transform:uppercase}
header i{font-style:normal;font-size:11px;font-weight:500;letter-spacing:.5em;margin-right:-.5em;
         margin-top:.7em;text-transform:uppercase;color:${CLAY}}
h1{font-family:'Cormorant Garamond',Georgia,serif;font-weight:500;font-size:34px;margin:26px 0 10px}
.lead{color:${GREY};margin:0 0 8px}
.hinweis{background:#fff;border:1px solid ${STONE};border-radius:14px;padding:18px 20px;margin:22px 0 10px}
.hinweis h2{font-family:'Cormorant Garamond',Georgia,serif;font-weight:500;font-size:20px;margin:0 0 8px}
.hinweis ol{margin:0;padding-left:20px}
.hinweis li{margin-bottom:6px}

.leiste{position:sticky;top:0;z-index:10;background:${CREAM};padding:14px 0 12px;
        border-bottom:1px solid ${STONE};display:flex;align-items:center;gap:14px;flex-wrap:wrap}
.fortschritt{font-size:14.5px;color:${GREY}}
.fortschritt b{color:${NAVY}}
.balken{flex:1;min-width:120px;height:6px;border-radius:99px;background:rgba(199,191,168,.5);overflow:hidden}
.balken i{display:block;height:100%;background:${CLAY};width:0;transition:width .3s}
label.filter{display:inline-flex;align-items:center;gap:8px;font-size:14.5px;color:${GREY};cursor:pointer}
button{font:inherit;cursor:pointer;border-radius:99px;padding:9px 18px;font-size:14.5px;
       border:1px solid ${NAVY};background:${NAVY};color:${CREAM};transition:.2s}
button:hover{background:${CLAY};border-color:${CLAY}}
button.ghost{background:transparent;color:${NAVY}}
button.ghost:hover{background:${NAVY};color:${CREAM}}
.gesichert{font-size:13.5px;color:${GREY};margin-left:auto}

.werk{display:grid;grid-template-columns:150px 1fr;gap:20px;padding:22px 0;
      border-bottom:1px solid rgba(199,191,168,.55)}
.werk.fertig{opacity:.55}
.bild{width:150px;height:150px;background:#fff;border:1px solid ${STONE};
      display:flex;align-items:center;justify-content:center;overflow:hidden}
.bild img{max-width:100%;max-height:100%;object-fit:contain;display:block}
.bild.leer{color:${STONE};font-size:12px;text-align:center;padding:8px}
.kopf{display:flex;align-items:baseline;gap:10px;flex-wrap:wrap;margin-bottom:12px}
.kopf .t{font-family:'Cormorant Garamond',Georgia,serif;font-size:21px}
.marke{font-size:11px;letter-spacing:.1em;text-transform:uppercase;padding:3px 9px;border-radius:99px}
.marke.offen{background:#fdeeee;color:#a8443c;border:1px solid #efc9c5}
.marke.ok{background:#e8f3ec;color:#1e7a4d;border:1px solid #c2e2ce}
.felder{display:grid;grid-template-columns:repeat(auto-fit,minmax(190px,1fr));gap:12px 16px}
.feld{display:flex;flex-direction:column;gap:5px}
.feld.weit{grid-column:1/-1}
.feld span{font-size:12.5px;letter-spacing:.08em;text-transform:uppercase;color:${CLAY}}
.feld input,.feld select,.feld textarea{font:inherit;font-size:16px;padding:9px 11px;
      border:1px solid ${STONE};border-radius:9px;background:#fff;color:${NAVY};width:100%}
.feld textarea{min-height:64px;resize:vertical}
.feld input:focus,.feld select:focus,.feld textarea:focus{outline:2px solid ${CLAY};outline-offset:1px;border-color:${CLAY}}
.feld.mangelt input,.feld.mangelt select{border-color:#d8a49e;background:#fffafa}

.fuss{position:fixed;left:0;right:0;bottom:0;background:${NAVY};color:${CREAM};
      padding:13px 22px;display:flex;align-items:center;gap:14px;flex-wrap:wrap;
      box-shadow:0 -6px 24px rgba(0,0,0,.18)}
.fuss .txt{font-size:14.5px;flex:1;min-width:180px}
.fuss button{border-color:${CREAM};background:${CREAM};color:${NAVY}}
.fuss button:hover{background:${CLAY};border-color:${CLAY};color:${CREAM}}
.fuss button.ghost{background:transparent;color:${CREAM}}
.fuss button.ghost:hover{background:${CREAM};color:${NAVY}}
@media(max-width:640px){
  .werk{grid-template-columns:1fr}
  .bild{width:100%;height:200px}
  .wrap{padding:26px 16px 140px}
}
</style>
</head>
<body>
<div class="wrap">
  <header><b>Mauckert</b><i>Gallery</i></header>

  <a class="zurueck" href="../START%20HIER.html">← Zurück zur Übersicht</a>

  <h1>Werke erfassen</h1>
  <p class="lead">Hallo Mama — hier kannst du die fehlenden Angaben zu deinen Werken eintragen.</p>

  <div class="hinweis">
    <h2>So geht's</h2>
    <ol>
      <li>Trag ein, was du weißt. <b>Alles wird automatisch gespeichert</b>, während du tippst.</li>
      <li>Du kannst die Datei jederzeit schließen und später weitermachen — dein Stand bleibt erhalten.</li>
      <li>Wenn du fertig bist (oder zwischendurch): unten auf <b>„Stand sichern"</b> klicken.
          Es wird eine Datei heruntergeladen — die schick mir bitte per Mail.</li>
    </ol>
    <p style="margin:10px 0 0;color:${GREY};font-size:15px">
      Wichtig sind Titel, Jahr, Technik, Maße, Preis und Status. Die Notiz ist freiwillig —
      aber gerade die Geschichte zu einem Bild hilft beim Verkaufen am meisten.
    </p>
  </div>

  <div class="leiste">
    <span class="fortschritt"><b id="fertig">0</b> von <b id="gesamt">0</b> vollständig</span>
    <span class="balken"><i id="balken"></i></span>
    <label class="filter"><input type="checkbox" id="nurOffene"> nur unvollständige zeigen</label>
    <span class="gesichert" id="gesichert"></span>
  </div>

  <div id="liste"></div>
</div>

<div class="fuss">
  <span class="txt" id="fussText">Dein Stand wird automatisch im Browser gespeichert.</span>
  <button id="sichern">Stand sichern</button>
  <button class="ghost" id="laden">Stand einlesen</button>
  <input type="file" id="datei" accept="application/json" hidden>
</div>

<script>
const FELDER = ${JSON.stringify(FELDER)};
const STATUS = ${JSON.stringify(STATUS)};
const PFLICHT = ["titel","jahr","technik","masse","preis","status"];
const WERKE = ${JSON.stringify(werke)};
const SCHLUESSEL = "mauckert_erfassung";

// Gespeicherten Stand über die eingebauten Daten legen
let stand = {};
try { stand = JSON.parse(localStorage.getItem(SCHLUESSEL) || "{}"); } catch(e) { stand = {}; }
WERKE.forEach(w => { const s = stand[w.id]; if (s) Object.assign(w, s); });

const esc = s => String(s ?? "").replace(/[&<>"']/g, c =>
  ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));

const fehlt = w => PFLICHT.filter(f => !String(w[f] ?? "").trim());

function zeichne() {
  const nurOffene = document.getElementById("nurOffene").checked;
  const liste = document.getElementById("liste");
  liste.innerHTML = "";
  WERKE.forEach((w, i) => {
    const offen = fehlt(w);
    if (nurOffene && offen.length === 0) return;
    const div = document.createElement("div");
    div.className = "werk" + (offen.length === 0 ? " fertig" : "");
    div.innerHTML =
      '<div class="bild' + (w.bild ? '' : ' leer') + '">' +
        (w.bild ? '<img src="' + w.bild + '" alt="" loading="lazy">' : 'kein Bild') +
      '</div>' +
      '<div>' +
        '<div class="kopf"><span class="t">' + esc(w.titel || "Ohne Titel") + '</span>' +
          (offen.length
            ? '<span class="marke offen">' + offen.length + ' Angabe' + (offen.length > 1 ? 'n' : '') + ' fehlt' + (offen.length > 1 ? 'en' : '') + '</span>'
            : '<span class="marke ok">vollständig</span>') +
        '</div>' +
        '<div class="felder">' +
          FELDER.map(f => {
            const wert = w[f.key] ?? "";
            const mangelt = PFLICHT.includes(f.key) && !String(wert).trim();
            const cls = "feld" + (f.art === "textarea" ? " weit" : "") + (mangelt ? " mangelt" : "");
            let eingabe;
            if (f.art === "status") {
              eingabe = '<select data-i="' + i + '" data-f="' + f.key + '">' +
                '<option value=""></option>' +
                STATUS.map(s => '<option' + (s === wert ? ' selected' : '') + '>' + s + '</option>').join("") +
                '</select>';
            } else if (f.art === "textarea") {
              eingabe = '<textarea data-i="' + i + '" data-f="' + f.key + '">' + esc(wert) + '</textarea>';
            } else {
              eingabe = '<input type="text" data-i="' + i + '" data-f="' + f.key + '" value="' + esc(wert) + '">';
            }
            return '<label class="' + cls + '"><span>' + f.label + '</span>' + eingabe + '</label>';
          }).join("") +
        '</div>' +
      '</div>';
    liste.appendChild(div);
  });
  zaehle();
}

function zaehle() {
  const fertig = WERKE.filter(w => fehlt(w).length === 0).length;
  document.getElementById("fertig").textContent = fertig;
  document.getElementById("gesamt").textContent = WERKE.length;
  document.getElementById("balken").style.width = (fertig / WERKE.length * 100) + "%";
}

let merkTimer = null;
function merke() {
  const daten = {};
  WERKE.forEach(w => {
    daten[w.id] = { titel: w.titel, jahr: w.jahr, technik: w.technik, masse: w.masse,
                    preis: w.preis, status: w.status, notiz: w.notiz };
  });
  try {
    localStorage.setItem(SCHLUESSEL, JSON.stringify(daten));
    const t = new Date();
    document.getElementById("gesichert").textContent =
      "gespeichert " + String(t.getHours()).padStart(2,"0") + ":" + String(t.getMinutes()).padStart(2,"0");
  } catch(e) {
    document.getElementById("gesichert").textContent = "Speichern fehlgeschlagen";
  }
}

// Tippen: Wert übernehmen, Zähler sofort, Speichern gebündelt
document.getElementById("liste").addEventListener("input", e => {
  const el = e.target;
  const i = el.dataset.i, f = el.dataset.f;
  if (i === undefined || !f) return;
  WERKE[i][f] = el.value;
  const feld = el.closest(".feld");
  if (feld) feld.classList.toggle("mangelt", PFLICHT.includes(f) && !el.value.trim());
  const karte = el.closest(".werk");
  if (karte) {
    const offen = fehlt(WERKE[i]);
    karte.classList.toggle("fertig", offen.length === 0);
    const marke = karte.querySelector(".marke");
    if (marke) {
      marke.className = "marke " + (offen.length ? "offen" : "ok");
      marke.textContent = offen.length
        ? offen.length + " Angabe" + (offen.length > 1 ? "n" : "") + " fehlt" + (offen.length > 1 ? "en" : "")
        : "vollständig";
    }
  }
  zaehle();
  clearTimeout(merkTimer);
  merkTimer = setTimeout(merke, 400);
});

document.getElementById("nurOffene").addEventListener("change", zeichne);

// Stand als Datei herunterladen — das ist, was Ute zurückschickt
document.getElementById("sichern").addEventListener("click", () => {
  merke();
  const daten = WERKE.map(w => ({ id: w.id, titel: w.titel, jahr: w.jahr, technik: w.technik,
                                  masse: w.masse, preis: w.preis, status: w.status, notiz: w.notiz }));
  const d = new Date();
  const stempel = d.getFullYear() + String(d.getMonth()+1).padStart(2,"0") + String(d.getDate()).padStart(2,"0");
  const blob = new Blob([JSON.stringify(daten, null, 2)], { type: "application/json" });
  const a = document.createElement("a");
  a.href = URL.createObjectURL(blob);
  a.download = stempel + "_Werke_erfasst.json";
  a.click();
  URL.revokeObjectURL(a.href);
  document.getElementById("fussText").textContent =
    "Datei heruntergeladen — bitte an Simon mailen. Dein Stand bleibt hier gespeichert.";
});

// Zurückspielen eines früheren Stands (falls sie den Browser wechselt)
document.getElementById("laden").addEventListener("click", () => document.getElementById("datei").click());
document.getElementById("datei").addEventListener("change", e => {
  const f = e.target.files[0];
  if (!f) return;
  const leser = new FileReader();
  leser.onload = () => {
    try {
      const daten = JSON.parse(leser.result);
      const proId = new Map(daten.map(r => [r.id, r]));
      WERKE.forEach(w => { const r = proId.get(w.id); if (r) Object.assign(w, r); });
      merke();
      zeichne();
      document.getElementById("fussText").textContent = "Stand eingelesen.";
    } catch(err) {
      document.getElementById("fussText").textContent = "Die Datei konnte nicht gelesen werden.";
    }
  };
  leser.readAsText(f);
});

zeichne();
</script>
</body>
</html>`;
}

main();

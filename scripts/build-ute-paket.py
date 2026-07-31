#!/usr/bin/env python3
"""Baut „99_Für_Ute/" — das Info-Paket, das Simon seiner Mutter per Mail schickt.

Zweck: **Ute soll informiert sein und eingreifen können, nicht umsetzen.** Simon
macht die Umsetzung. Deshalb enthält das Paket keine Tabellen zum Pflegen, keine
Skripte und keine Ordnerstruktur — nur lesbare Seiten.

Alles ist HTML, weil sie damit nichts installieren oder öffnen muss außer einem
Doppelklick. Keine Word- oder Excel-Dateien, keine externen Aufrufe: Schriften,
Schriften und Bilder stecken in den Dateien. Das Paket funktioniert nach dem Entpacken
aus einer Mail auch offline.

Der einzige Punkt, an dem Ute wirklich handeln muss, ist das Nachmessen — das kann
niemand sonst tun, die Bilder hängen bei ihr.

Inhalt:
  START HIER.html            Überblick: was passiert ist, was ansteht
  Preisliste.html            alle verfügbaren Werke mit den neuen Preisen
  Warum die Preise steigen.html
  Maße nachtragen.html       die 75 Werke ohne Maße (Kopie der Maßliste)
  Angebot für Firmen.html    was Simon gerade aufbaut (Kopie des One-Pagers)

Benutzung:
    python3 scripts/build-ute-paket.py
Danach: Ordner „99_Für_Ute" im Finder rechtsklicken → „Komprimieren" → mailen.
"""

import base64
import csv
import html
import re
import shutil
import statistics
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
GALLERY = ROOT.parent
MASTER = GALLERY / "05_Strategie" / "Inventar" / "Mauckert_Inventar_master.csv"
MAMA_MD = GALLERY / "05_Strategie" / "Preisstrategie" / "Für Mama – Warum wir die Preise erhöhen.md"
MASSLISTE = GALLERY / "05_Strategie" / "Inventar" / "Maßliste_offen.html"
ONEPAGER = GALLERY / "05_Strategie" / "B2B" / "Onepager_Kunst_auf_Zeit.html"
FONTS = ROOT / "node_modules" / "@fontsource"
OUT = GALLERY / "99_Für_Ute"

NAVY, CREAM, CLAY, STONE, GREY = "#121920", "#FCF9E4", "#B98272", "#C7BFA8", "#33414e"


def font_face(fam, p, w):
    if not p.exists():
        return ""
    return (f"@font-face{{font-family:'{fam}';font-style:normal;font-weight:{w};"
            f"font-display:swap;src:url(data:font/woff2;base64,"
            f"{base64.b64encode(p.read_bytes()).decode()}) format('woff2');}}")


def fonts_css():
    cg = FONTS / "cormorant-garamond" / "files"
    it = FONTS / "inter" / "files"
    return "".join([
        font_face("Cormorant Garamond", cg / "cormorant-garamond-latin-400-normal.woff2", 400),
        font_face("Inter", it / "inter-latin-400-normal.woff2", 400),
        font_face("Inter", it / "inter-latin-500-normal.woff2", 500),
    ])


BASIS_CSS = f"""
* {{ box-sizing: border-box; }}
body {{ margin: 0; background: {CREAM}; color: {NAVY}; font-size: 16px; line-height: 1.65;
        font-family: Inter, -apple-system, Helvetica, Arial, sans-serif; }}
.wrap {{ max-width: 820px; margin: 0 auto; padding: 44px 26px 70px; }}
header {{ display: flex; align-items: center; gap: 15px; padding-bottom: 20px;
          border-bottom: 1px solid {STONE}; margin-bottom: 32px; }}
/* Zweizeilige Wortmarke, gleiche Sperrung wie auf der Website. */
header .t {{ display: flex; flex-direction: column; line-height: 1;
             font-family: 'Cormorant Garamond', Georgia, serif; }}
header .t b {{ font-size: 27px; font-weight: 500; letter-spacing: .18em;
               margin-right: -.18em; text-transform: uppercase; }}
header .t i {{ font-style: normal; font-size: 12px; font-weight: 500;
               letter-spacing: .44em; margin-right: -.44em; margin-top: .6em;
               text-transform: uppercase; color: {CLAY}; }}
header .s {{ font-size: 12.5px; color: {GREY}; margin-top: 10px; }}
h1 {{ font-family: 'Cormorant Garamond', Georgia, serif; font-weight: 400;
      font-size: 34px; margin: 0 0 10px; }}
h2 {{ font-family: 'Cormorant Garamond', Georgia, serif; font-weight: 400;
      font-size: 24px; margin: 38px 0 10px; }}
h3 {{ font-size: 16px; margin: 26px 0 6px; }}
p {{ margin: 0 0 15px; }}
a {{ color: {CLAY}; }}
blockquote {{ margin: 18px 0; padding: 2px 0 2px 18px; border-left: 3px solid {CLAY};
              color: {GREY}; font-style: italic; }}
table {{ width: 100%; border-collapse: collapse; margin: 18px 0; font-size: 15px; }}
th {{ text-align: left; font-size: 11.5px; text-transform: uppercase; letter-spacing: .1em;
      color: {CLAY}; font-weight: 500; padding-bottom: 8px; border-bottom: 1px solid {STONE}; }}
td {{ padding: 9px 0; border-bottom: 1px solid rgba(199,191,168,.45); vertical-align: top; }}
th + th, td + td {{ padding-left: 14px; }}
.num {{ text-align: right; white-space: nowrap; }}
hr {{ border: 0; border-top: 1px solid {STONE}; margin: 32px 0; }}
.zurueck {{ display: inline-block; margin-bottom: 26px; font-size: 14px; text-decoration: none; }}
footer {{ margin-top: 46px; padding-top: 20px; border-top: 1px solid {STONE};
          font-size: 13.5px; color: {GREY}; }}
@media (max-width: 620px) {{ .wrap {{ padding: 26px 16px 50px; }} h1 {{ font-size: 27px; }} }}
"""


def seite(titel, inhalt, zurueck=True):
    nav = '<a class="zurueck" href="START%20HIER.html">← Zurück zur Übersicht</a>' if zurueck else ""
    return f"""<!doctype html>
<html lang="de"><head><meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>{html.escape(titel)} — Mauckert Gallery</title>
<style>{fonts_css()}{BASIS_CSS}</style></head>
<body><div class="wrap">
  <header><div><div class="t"><b>Mauckert</b><i>Gallery</i></div>
  <div class="s">Ute Mauckert · Malerei und Zeichnung aus dem Rheintal</div></div></header>
  {nav}
  {inhalt}
  <footer>Zusammengestellt von Simon · Stand 28. Juli 2026</footer>
</div></body></html>"""


def md_zu_html(text):
    """Kleiner Markdown-Wandler — reicht für dieses eine Dokument."""
    text = re.sub(r"^# .*$", "", text, count=1, flags=re.M)      # H1 kommt separat
    out, in_tab = [], False
    for zeile in text.split("\n"):
        z = zeile.rstrip()
        if re.match(r"^\|.*\|$", z):
            zellen = [c.strip() for c in z.strip("|").split("|")]
            if all(re.fullmatch(r":?-{2,}:?", c) for c in zellen):
                continue
            tag = "th" if not in_tab else "td"
            if not in_tab:
                out.append("<table><tr>")
                in_tab = True
            else:
                out.append("<tr>")
            for c in zellen:
                cls = ' class="num"' if re.match(r"^\*?\*?[\d.,]+ ?€", c) else ""
                out.append(f"<{tag}{cls}>{inline(c)}</{tag}>")
            out.append("</tr>")
            continue
        if in_tab:
            out.append("</table>")
            in_tab = False
        if not z.strip():
            continue
        if z.startswith("---"):
            out.append("<hr>")
        elif z.startswith("### "):
            out.append(f"<h3>{inline(z[4:])}</h3>")
        elif z.startswith("## "):
            out.append(f"<h2>{inline(z[3:])}</h2>")
        elif z.startswith("> "):
            out.append(f"<blockquote>{inline(z[2:])}</blockquote>")
        elif z.startswith("- "):
            out.append(f"<p>· {inline(z[2:])}</p>")
        else:
            out.append(f"<p>{inline(z)}</p>")
    if in_tab:
        out.append("</table>")
    return "\n".join(out)


def inline(s):
    s = html.escape(s)
    s = re.sub(r"\*\*(.+?)\*\*", r"<strong>\1</strong>", s)
    s = re.sub(r"(?<!\*)\*([^*]+)\*(?!\*)", r"<em>\1</em>", s)
    s = re.sub(r"`([^`]+)`", r"\1", s)                 # Dateinamen interessieren Ute nicht
    s = re.sub(r"\[([^\]]+)\]\([^)]+\)", r"\1", s)
    return s


def main():
    rows = list(csv.DictReader(MASTER.open(encoding="utf-8")))
    verf = [r for r in rows if r["Status"].strip() != "Verkauft"]
    verk = [r for r in rows if r["Status"].strip() == "Verkauft"]

    def preis(r):
        s = str(r["Preis (€)"]).strip().replace(",", ".")
        return int(float(s)) if s else None

    def hat_masse(r):
        return len(re.findall(r"\d+", r["Maße (cm)"] or "")) >= 2

    mit = [r for r in verf if hat_masse(r)]
    ohne = [r for r in verf if not hat_masse(r)]
    summe = sum(preis(r) or 0 for r in verf)
    med = statistics.median([preis(r) for r in verf if preis(r)])

    OUT.mkdir(exist_ok=True)

    # ---------- Preisliste ----------
    zeilen = []
    for r in sorted(verf, key=lambda r: r["Titel"].lower()):
        p = preis(r)
        pt = (f"{p} €" if hat_masse(r)
              else '<span style="color:#8a8578">auf Anfrage</span>')
        zeilen.append(
            f"<tr><td>{html.escape(r['Titel'])}</td>"
            f"<td>{html.escape(r['Technik'] or '—')}</td>"
            f"<td>{html.escape(r['Maße (cm)'] or '—')}</td>"
            f"<td class='num'>{pt}</td></tr>")
    verkauft_zeilen = "".join(
        f"<tr><td>{html.escape(r['Titel'])}</td><td>{html.escape(r['Technik'] or '—')}</td>"
        f"<td>{html.escape(r['Käufer / Notiz'] or '—')}</td></tr>"
        for r in sorted(verk, key=lambda r: r["Titel"].lower()))

    (OUT / "Preisliste.html").write_text(seite("Preisliste", f"""
  <h1>Deine Preisliste</h1>
  <p>{len(verf)} Werke sind verfügbar. Der mittlere Preis liegt bei
     <strong>{med:.0f} €</strong>, zusammen sind das <strong>{summe:,.0f} €</strong>.</p>
  <p>Bei {len(ohne)} Werken steht „auf Anfrage“, weil dort noch die Maße fehlen —
     ohne Maße lässt sich der Preis nicht ausrechnen. Sobald du sie nachträgst,
     bekommen auch sie ihren Preis.</p>
  <table><tr><th>Werk</th><th>Technik</th><th>Maße</th><th class="num">Preis</th></tr>
  {''.join(zeilen)}</table>
  <h2>Bereits verkauft</h2>
  <p>{len(verk)} Werke. Sie stehen auf der Website jetzt als „Verkauft“ —
     vorher waren sie dort versehentlich noch bestellbar.</p>
  <table><tr><th>Werk</th><th>Technik</th><th>Käufer</th></tr>{verkauft_zeilen}</table>
""".replace(",", ".")), encoding="utf-8")

    # ---------- Warum die Preise steigen ----------
    (OUT / "Warum die Preise steigen.html").write_text(
        seite("Warum die Preise steigen",
              "<h1>Warum wir die Preise erhöhen</h1>" + md_zu_html(
                  MAMA_MD.read_text(encoding="utf-8"))),
        encoding="utf-8")

    # ---------- Kopien ----------
    shutil.copy2(MASSLISTE, OUT / "Maße nachtragen.html")
    shutil.copy2(ONEPAGER, OUT / "Angebot für Firmen.html")

    # ---------- Übersicht ----------
    (OUT / "START HIER.html").write_text(seite("Übersicht", f"""
  <h1>Hallo Mama,</h1>
  <p>hier ist zusammengefasst, was sich gerade bei deiner Galerie getan hat.
     Du musst nichts installieren und nichts pflegen — alles unten ist zum Lesen.
     Klick einfach auf die Links.</p>
  <p><strong>Wenn dir etwas nicht passt, sag es mir.</strong> Nichts davon ist in
     Stein gemeißelt, ich ändere es gern wieder.</p>

  <h2>Was passiert ist</h2>
  <p><strong>Deine Website ist auf dem neuen Stand.</strong>
     <a href="https://www.mauckertgallery.com">www.mauckertgallery.com</a> —
     mit den neuen Preisen und einer neuen Seite für Firmenkunden.</p>
  <p><strong>Die Preise sind gestiegen</strong>, im Mittel von 285 € auf {med:.0f} €.
     Das ist ungefähr das Doppelte — und liegt trotzdem noch unter dem, was für
     Künstlerinnen mit deiner Ausbildung üblich ist.
     <a href="Warum%20die%20Preise%20steigen.html">Warum, steht hier.</a></p>
  <p><strong>{len(verk)} verkaufte Werke</strong> waren auf der Website noch als
     bestellbar gelistet — darunter fünf, die längst bei der AMF Capital hängen.
     Das ist korrigiert.</p>

  <h2>Was ich von dir bräuchte</h2>
  <p>Nur eines, und es kann sonst niemand: <strong>die Maße von {len(ohne)} Bildern</strong>.
     Ohne Höhe und Breite rechnet die Preisformel nicht, deshalb steht bei diesen
     Werken „Preis auf Anfrage“ statt einer Zahl.</p>
  <p>Die Liste hat zu jedem Bild ein Foto, du trägst nur Höhe × Breite ein.
     <strong>Fang mit den Hommagen und Bargue-Studien ganz oben an</strong> — dort
     ist die Lücke am größten, und es sind ausgerechnet die Bilder, die dein Können
     am besten zeigen.</p>
  <p>→ <a href="Ma%C3%9Fe%20nachtragen.html">Die Liste öffnen und ausdrucken</a></p>

  <h2>Oder alles auf einmal, direkt am Rechner</h2>
  <p>Wenn du lieber tippst als schreibst: Im Ordner <strong>„Werke erfassen“</strong>
     liegt eine Seite, auf der du zu jedem Bild <strong>alle</strong> Angaben eintragen
     kannst — Titel, Jahr, Technik, Maße, Preis, Status und gern auch eine Notiz zum Bild.
     Zu jedem Werk siehst du das Foto, damit du weißt, welches gemeint ist.</p>
  <p>Alles speichert sich automatisch, während du tippst. Du kannst jederzeit aufhören
     und später weitermachen. Wenn du fertig bist, klickst du unten auf
     <strong>„Stand sichern“</strong> und mailst mir die Datei, die dabei herunterkommt.</p>
  <p>→ <a href="Werke%20erfassen/index.html">Werke erfassen öffnen</a></p>

  <h2>Zum Nachlesen</h2>
  <p>→ <a href="Preisliste.html">Deine Preisliste</a> — alle {len(verf)} verfügbaren
     Werke mit den neuen Preisen ({len(mit)} davon mit Preis, {len(ohne)} auf Anfrage)</p>
  <p>→ <a href="Warum%20die%20Preise%20steigen.html">Warum die Preise steigen</a> —
     kurz und ohne Fachbegriffe</p>
  <p>→ <a href="Angebot%20f%C3%BCr%20Firmen.html">Das Angebot für Firmen</a> — das Blatt,
     das Büros, Hotels und Weingüter bekommen. Idee: Sie hängen deine Bilder erst
     vier Wochen kostenlos zur Probe auf und mieten sie danach monatlich, mit der
     Möglichkeit zu kaufen.</p>

  <hr>
  <p style="color:{GREY};font-size:14.5px">Um alles Technische kümmere ich mich —
     Website, Preise, Briefe. Du sollst nur wissen, was läuft, und mitreden können.</p>
""", zurueck=False), encoding="utf-8")

    groesse = sum(f.stat().st_size for f in OUT.iterdir() if f.is_file()) / 1024 / 1024
    print(f"→ {OUT.name}/  ({groesse:.1f} MB, {len(list(OUT.iterdir()))} Seiten)")
    for f in sorted(OUT.iterdir()):
        print(f"   {f.name}  ({f.stat().st_size/1024:.0f} KB)")
    print("\nVersenden: Ordner im Finder rechtsklicken → „Komprimieren“ → ZIP mailen.")


if __name__ == "__main__":
    main()

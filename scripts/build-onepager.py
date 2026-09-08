#!/usr/bin/env python3
"""One-Pager „Kunst auf Zeit" — ein A4-Blatt für Unternehmen und Gastgewerbe.

Zwei Verwendungen, ein Artefakt: ausgedruckt zum Aufmaß-Termin mitnehmen, oder als
PDF per Mail nachschicken. Getrennte Fassungen würden nur auseinanderdriften.

Folgt dem Muster von `build-certificate.py`: selbst-enthaltenes Druck-HTML, das PDF
entsteht im Browser (Cmd/Strg+P → „Als PDF sichern"). Einen automatisierten
HTML→PDF-Weg gibt es im Projekt nicht.

Zwei Dinge macht dieses Skript besser als die Zertifikate:
  - **Schriften eingebettet.** Die Zertifikate laden Cormorant und Inter per
    @import von Google Fonts; im Mail-Anhang ohne Netz greifen dort nur die
    Fallbacks. Hier liegen beide als base64-woff2 in der Datei (~48 KB).
  - **Trägt auch ohne Hintergrundgrafiken.** Ist die Option im Druckdialog aus,
    fehlt sonst der cremefarbene Grund. Das Layout funktioniert auch auf Weiß.

Inhaltliche Quelle: `05_Strategie/B2B/01_Kunst_als_Service.md`. Wenn sich dort
Pakete oder Preise ändern, hier nachziehen (Konstante PAKETE unten).

Benutzung:
    python3 scripts/build-onepager.py
Ausgabe: 05_Strategie/B2B/Onepager_Kunst_auf_Zeit.html
"""

import base64
import csv
import re
from io import BytesIO
from pathlib import Path

from PIL import Image

ROOT = Path(__file__).resolve().parents[1]
MASTER = ROOT.parent / "05_Strategie" / "Inventar" / "Mauckert_Inventar_master.csv"
PUBLIC = ROOT / "public"
FONTS = ROOT / "node_modules" / "@fontsource"
OUT = ROOT.parent / "05_Strategie" / "B2B" / "Onepager_Kunst_auf_Zeit.html"

NAVY, CREAM, CLAY, STONE, GREY = "#121920", "#FCF9E4", "#B98272", "#C7BFA8", "#33414e"

# Drei Werke als Beleg — Rheintal, Porträt, Landschaft. Aus featured.json kuratiert.
WERKE = ["MG-065", "MG-103", "MG-130"]

REFERENZEN = [
    ("AMF Capital AG", "Frankfurt"),
    ("Lume Boutique Hotel", "Frankfurt"),
    ("Weingut Kruger Rumpf", "Münster-Sarmsheim"),
    ("Gemeinde Waldalgesheim", "Waldalgesheim"),
]

SCHRITTE = [
    ("Wir sehen uns Ihre Räume an",
     "Ein halbstündiger Termin: Wandflächen, Licht, Blickachsen. Danach ein Vorschlag, "
     "der zu Ihrem Haus passt."),
    ("Vier Wochen kostenlos zur Probe",
     "Ich bringe die Werke und hänge sie auf. Kein Vertrag, keine Kosten, keine "
     "Verpflichtung."),
    ("Gefällt es, bleibt es",
     "Monatliche Miete – in aller Regel als Betriebsausgabe absetzbar. Oder Sie kaufen "
     "die Werke direkt."),
    ("Neue Wände, wenn Sie mögen",
     "Ein- bis zweimal im Jahr tausche ich die Werke. Dieselbe Wand, ein neuer "
     "Eindruck."),
]

PAKETE = [
    ("Wand", "3 – 5 Werke", "75 €", "90 €", "auf Wunsch"),
    ("Raum", "6 – 12 Werke", "180 €", "150 €", "1 × im Jahr"),
    ("Haus", "13 – 25 Werke", "375 €", "250 €", "2 × im Jahr"),
]


def font_face(family, path, weight):
    """woff2 als data-URI einbetten, damit die Datei offline trägt."""
    if not path.exists():
        return ""
    b64 = base64.b64encode(path.read_bytes()).decode()
    return (f"@font-face{{font-family:'{family}';font-style:normal;"
            f"font-weight:{weight};font-display:swap;"
            f"src:url(data:font/woff2;base64,{b64}) format('woff2');}}")


def fonts_css():
    cg = FONTS / "cormorant-garamond" / "files"
    it = FONTS / "inter" / "files"
    return "".join([
        font_face("Cormorant Garamond", cg / "cormorant-garamond-latin-400-normal.woff2", 400),
        font_face("Cormorant Garamond", cg / "cormorant-garamond-latin-500-normal.woff2", 500),
        font_face("Inter", it / "inter-latin-400-normal.woff2", 400),
        font_face("Inter", it / "inter-latin-500-normal.woff2", 500),
    ])


def werk_bild(row, breite=420):
    p = PUBLIC / row["Bild"].lstrip("/")
    if not p.exists():
        return None
    im = Image.open(p)
    if im.mode not in ("RGB", "L"):
        im = im.convert("RGB")
    im.thumbnail((breite, breite))
    buf = BytesIO()
    im.save(buf, "JPEG", quality=78, optimize=True)
    return "data:image/jpeg;base64," + base64.b64encode(buf.getvalue()).decode()


def main():
    rows = {r["Nr"]: r for r in csv.DictReader(MASTER.open(encoding="utf-8"))}

    bilder = []
    for nr in WERKE:
        r = rows.get(nr)
        if not r:
            continue
        uri = werk_bild(r)
        if uri:
            bilder.append((uri, r["Titel"], r["Technik"]))

    refs = "".join(
        f'<li><span class="rn">{n}</span><span class="ro">{o}</span></li>'
        for n, o in REFERENZEN
    )
    schritte = "".join(
        f'<li><span class="sn">{i}</span><div><strong>{t}</strong><p>{b}</p></div></li>'
        for i, (t, b) in enumerate(SCHRITTE, 1)
    )
    pakete = "".join(
        f"<tr><td class='pn'>{n}</td><td>{w}</td><td class='pp'>{m}</td>"
        f"<td>{e}</td><td>{r}</td></tr>"
        for n, w, m, e, r in PAKETE
    )
    werke_html = "".join(
        f'<figure><img src="{u}" alt=""><figcaption>{t}<span>{k}</span></figcaption></figure>'
        for u, t, k in bilder
    )

    html = f"""<!doctype html>
<html lang="de"><head><meta charset="utf-8">
<title>Kunst auf Zeit — Mauckert Gallery</title>
<style>
{fonts_css()}
@page {{ size: A4 portrait; margin: 0; }}
* {{ box-sizing: border-box; }}
body {{ margin: 0; background: #e9e7df; }}
.page {{
  width: 210mm; height: 297mm; margin: 0 auto; padding: 14mm 15mm 12mm;
  background: {CREAM}; color: {NAVY};
  font-family: Inter, Helvetica, Arial, sans-serif; font-size: 9.2pt; line-height: 1.45;
  display: flex; flex-direction: column;
}}
h1, h2, .serif {{ font-family: 'Cormorant Garamond', Georgia, serif; font-weight: 400; }}

.head {{ display: flex; align-items: center; gap: 5mm; border-bottom: 0.4mm solid {STONE};
         padding-bottom: 4mm; }}
/* Zweizeilige Wortmarke, gleiche Sperrung wie auf der Website. */
.head .wordmark {{ display: flex; flex-direction: column; line-height: 1;
                   font-family: 'Cormorant Garamond', Georgia, serif; color: {NAVY}; }}
.head .wordmark b {{ font-size: 18pt; font-weight: 500; letter-spacing: .18em;
                     margin-right: -.18em; text-transform: uppercase; }}
.head .wordmark i {{ font-style: normal; font-size: 8.5pt; font-weight: 500;
                     letter-spacing: .44em; margin-right: -.44em; margin-top: .55em;
                     text-transform: uppercase; color: {CLAY}; }}
.head .tag {{ margin-left: auto; text-align: right; font-size: 7pt; color: {GREY};
              text-transform: uppercase; letter-spacing: .16em; line-height: 1.7; }}

h1 {{ font-size: 27pt; margin: 6mm 0 2mm; letter-spacing: .01em; }}
.lede {{ font-size: 10.5pt; color: {GREY}; max-width: 150mm; margin: 0 0 5mm; }}

.refs {{ display: flex; gap: 6mm; padding: 3mm 0; border-top: 0.3mm solid {STONE};
         border-bottom: 0.3mm solid {STONE}; margin-bottom: 5mm; }}
.refs .lbl {{ font-size: 6.8pt; text-transform: uppercase; letter-spacing: .16em;
              color: {CLAY}; writing-mode: horizontal-tb; align-self: center;
              flex: 0 0 22mm; line-height: 1.4; }}
.refs ul {{ list-style: none; margin: 0; padding: 0; display: flex; gap: 8mm; flex: 1; }}
.refs .rn {{ display: block; font-family: 'Cormorant Garamond', Georgia, serif;
             font-size: 11.5pt; }}
.refs .ro {{ display: block; font-size: 6.8pt; color: {GREY}; letter-spacing: .06em; }}

.cols {{ display: flex; gap: 8mm; flex: 1; }}
.left {{ flex: 1.15; }}
.right {{ flex: 1; }}

h2 {{ font-size: 13pt; margin: 0 0 3mm; }}
.steps {{ list-style: none; margin: 0 0 6mm; padding: 0; }}
.steps li {{ display: flex; gap: 3.5mm; margin-bottom: 3.2mm; }}
.sn {{ flex: 0 0 6mm; height: 6mm; border: 0.3mm solid {CLAY}; border-radius: 50%;
       display: flex; align-items: center; justify-content: center;
       font-family: 'Cormorant Garamond', Georgia, serif; font-size: 10pt; color: {CLAY}; }}
.steps strong {{ font-weight: 500; }}
.steps p {{ margin: 0.4mm 0 0; color: {GREY}; font-size: 8.6pt; }}

table {{ width: 100%; border-collapse: collapse; font-size: 8.6pt; }}
thead th {{ font-size: 6.8pt; text-transform: uppercase; letter-spacing: .12em;
            color: {CLAY}; text-align: left; font-weight: 500; padding-bottom: 1.5mm;
            border-bottom: 0.3mm solid {STONE}; }}
tbody td {{ padding: 2.2mm 0; border-bottom: 0.2mm solid rgba(199,191,168,.5); }}
.pn {{ font-family: 'Cormorant Garamond', Georgia, serif; font-size: 12pt; }}
.pp {{ font-weight: 500; white-space: nowrap; }}
thead th + th, tbody td + td {{ padding-left: 3mm; }}
.tabnote {{ font-size: 7.4pt; color: {GREY}; margin: 2mm 0 5mm; }}

.tax {{ border-left: 0.8mm solid {CLAY}; padding: 2.5mm 0 2.5mm 4mm; margin-bottom: 5mm; }}
.tax strong {{ font-weight: 500; }}
.tax p {{ margin: 0.8mm 0 0; font-size: 8.4pt; color: {GREY}; }}

.werke {{ display: flex; gap: 3mm; margin-bottom: 5mm; }}
.werke figure {{ margin: 0; flex: 1; }}
.werke img {{ width: 100%; height: 42mm; object-fit: cover; display: block; }}
.werke figcaption {{ font-size: 7pt; margin-top: 1.2mm; line-height: 1.35; }}
.werke figcaption span {{ display: block; color: {GREY}; font-size: 6.5pt; }}

.foot {{ margin-top: auto; border-top: 0.4mm solid {STONE}; padding-top: 3.5mm;
         display: flex; align-items: flex-end; gap: 6mm; }}
.foot .cta {{ flex: 1; }}
.foot .cta .serif {{ font-size: 12.5pt; display: block; margin-bottom: 1mm; }}
.foot .cta p {{ margin: 0; font-size: 8.4pt; color: {GREY}; }}
.foot .kontakt {{ text-align: right; font-size: 8.4pt; line-height: 1.6; }}
.foot .kontakt .name {{ font-family: 'Cormorant Garamond', Georgia, serif;
                        font-size: 11.5pt; }}

@media print {{ body {{ background: none; }} .page {{ margin: 0; }} }}
</style></head>
<body><div class="page">

  <div class="head">
    <span class="wordmark"><b>Mauckert</b><i>Gallery</i></span>
    <span class="tag">Ute Mauckert · Malerin<br>Rheintal</span>
  </div>

  <h1>Kunst, die Räume veredelt</h1>
  <p class="lede">
    Wände sagen etwas über ein Haus, bevor das erste Wort gefallen ist. Ich male
    Originale mit echter Handschrift und Rheintal-Bezug — und bringe sie zu Ihnen:
    ausgesucht für Ihre Räume, gerahmt, gehängt, beschildert.
  </p>

  <div class="refs">
    <span class="lbl">Bereits ausgewählt von</span>
    <ul>{refs}</ul>
  </div>

  <div class="cols">
    <div class="left">
      <h2>Erst ansehen. Dann entscheiden.</h2>
      <ol class="steps">{schritte}</ol>
      <div class="werke">{werke_html}</div>
    </div>

    <div class="right">
      <h2>Was es kostet</h2>
      <table>
        <thead><tr><th>Paket</th><th>Umfang</th><th>pro Monat</th><th>Einrichtung</th><th>Wechsel</th></tr></thead>
        <tbody>{pakete}</tbody>
      </table>
      <p class="tabnote">
        Alle Preise netto, zzgl. gesetzlicher Umsatzsteuer. Mindestlaufzeit sechs
        Monate, danach monatlich kündbar. Enthalten: Auswahl für Ihre Räume, Rahmung,
        Lieferung und Hängung, Werkschilder, Kaufoption jederzeit.
      </p>

      <div class="tax">
        <strong>Mieten statt kaufen — auch steuerlich.</strong>
        <p>
          Angekaufte Kunst anerkannter Künstlerinnen und Künstler gilt als nicht
          abnutzbares Wirtschaftsgut und lässt sich in der Regel nicht abschreiben.
          Die Monatsmiete dagegen ist üblicherweise sofort als Betriebsausgabe
          abzugsfähig. Ihre Steuerberatung bestätigt Ihnen das in zwei Minuten.
        </p>
      </div>
    </div>
  </div>

  <div class="foot">
    <div class="cta">
      <span class="serif">Sollen wir uns Ihre Wände einmal ansehen?</span>
      <p>Ein halbstündiger Termin, ein unverbindlicher Vorschlag, vier Wochen zur
         Probe. Gefällt es nicht, hole ich alles wieder ab.</p>
    </div>
    <div class="kontakt">
      <span class="name">Ute Mauckert</span><br>
      0172 6128239 · info@mauckertgallery.com<br>
      Schillerstraße 26 · 55413 Weiler bei Bingen<br>
      www.mauckertgallery.com
    </div>
  </div>

</div></body></html>"""

    OUT.parent.mkdir(parents=True, exist_ok=True)
    OUT.write_text(html, encoding="utf-8")
    kb = OUT.stat().st_size / 1024
    print(f"{OUT.relative_to(ROOT.parent.parent)} ({kb:.0f} KB, {len(bilder)} Werkfotos)")
    print("Drucken: im Browser öffnen → Cmd/Strg+P → A4, Ränder „Keine\", "
          "Hintergrundgrafiken an → „Als PDF sichern\".")


if __name__ == "__main__":
    main()

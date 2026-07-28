#!/usr/bin/env python3
"""Druckbare Maßliste für alle verfügbaren Werke, denen die Maße fehlen.

Ohne Maße rechnet die Index-Methode nicht (siehe Preisstrategie), darum stehen
diese Werke noch auf Altpreisen, während der Rest schon auf Stufe 1 ist. Diese
Liste ist der Zettel, mit dem Ute die Lücke in einem Durchgang schließt.

Erzeugt zwei Dateien in 05_Strategie/Inventar/:
  Maßliste_offen.html — zum Ausdrucken; Bild, Nr, Titel, Technik + Kästchen für H × B
  Maßliste_offen.csv  — zum Abtippen; Spalte "Maße (cm)" leer, Rest vorbefüllt

Bilder werden als data:-URI eingebettet, damit die HTML-Datei allein
funktioniert (weiterleitbar, druckbar, kein Server nötig).
"""

import base64
import csv
import re
from html import escape
from io import BytesIO
from pathlib import Path

from PIL import Image

ROOT = Path(__file__).resolve().parents[1]
MASTER = ROOT.parent / "05_Strategie" / "Inventar" / "Mauckert_Inventar_master.csv"
PUBLIC = ROOT / "public"
OUT_DIR = ROOT.parent / "05_Strategie" / "Inventar"
OUT_HTML = OUT_DIR / "Maßliste_offen.html"
OUT_CSV = OUT_DIR / "Maßliste_offen.csv"

THUMB_W = 150  # px im Druck


def has_masse(s: str) -> bool:
    return len(re.findall(r"\d+(?:[.,]\d+)?", s or "")) >= 2


def thumb(bild: str) -> str:
    """Verkleinertes Bild als data:-URI, damit die Datei eigenständig bleibt.

    Volle Auflösung würde die HTML-Datei auf ~60 MB aufblasen; für eine
    Druckliste reichen ein paar hundert Pixel.
    """
    p = PUBLIC / bild.lstrip("/")
    if not p.exists():
        return ""
    im = Image.open(p)
    if im.mode not in ("RGB", "L"):
        im = im.convert("RGB")
    im.thumbnail((THUMB_W * 2, 190 * 2))  # 2× für scharfen Druck
    buf = BytesIO()
    im.save(buf, "JPEG", quality=72, optimize=True)
    return "data:image/jpeg;base64," + base64.b64encode(buf.getvalue()).decode()


def main():
    rows = list(csv.DictReader(MASTER.open(encoding="utf-8")))
    offen = [
        r for r in rows
        if r["Status"] != "Verkauft" and not has_masse(r["Maße (cm)"])
    ]
    # Masterpieces zuerst: sie tragen den 1,15-Aufschlag und stehen aktuell bei
    # 185–295 €, während gemessene Vergleichswerke bei 850–1.395 € liegen. Wer
    # heute zugreift, kauft sie zum Bruchteil — die messen wir also zuerst.
    def is_mp(r):
        return r["Masterpiece"].strip().lower() in ("ja", "x", "true")

    offen.sort(key=lambda r: (not is_mp(r), (r["Technik"] or "zzz").lower(), r["Nr"]))

    # --- CSV zum Abtippen ---
    with OUT_CSV.open("w", newline="", encoding="utf-8") as f:
        w = csv.writer(f)
        w.writerow(["Nr", "Titel", "Technik", "Maße (cm)", "Preis heute (€)"])
        for r in offen:
            w.writerow([r["Nr"], r["Titel"], r["Technik"], "", r["Preis (€)"]])

    # --- HTML zum Ausdrucken ---
    cards = []
    letzte_gruppe = None
    for r in offen:
        gruppe = ("★ Zuerst messen — Hommagen & Bargue-Studien" if is_mp(r)
                  else (r["Technik"] or "Ohne Technik-Angabe"))
        if gruppe != letzte_gruppe:
            cls = "tech mp" if is_mp(r) else "tech"
            cards.append(f'<h2 class="{cls}">{escape(gruppe)}</h2>')
            letzte_gruppe = gruppe
        src = thumb(r["Bild"])
        img = f'<img src="{src}" alt="">' if src else '<div class="noimg">kein Bild</div>'
        cards.append(f"""
        <div class="werk">
          {img}
          <div class="meta">
            <span class="nr">{escape(r['Nr'])}</span>
            <span class="titel">{escape(r['Titel'])}</span>
            <span class="preis">heute {escape(r['Preis (€)'])} €</span>
          </div>
          <div class="masse">
            <span class="lbl">Höhe</span><span class="feld"></span>
            <span class="mal">×</span>
            <span class="lbl">Breite</span><span class="feld"></span>
            <span class="cm">cm</span>
          </div>
        </div>""")

    html = f"""<!doctype html>
<html lang="de"><head><meta charset="utf-8">
<title>Maßliste – offene Werke</title>
<style>
  body {{ font-family: -apple-system, Segoe UI, Helvetica, Arial, sans-serif;
         color: #121920; margin: 0; padding: 28px 32px; }}
  h1 {{ font-size: 22px; margin: 0 0 4px; }}
  .intro {{ color: #555; font-size: 13px; max-width: 62ch; line-height: 1.55;
            margin-bottom: 22px; }}
  h2.tech {{ font-size: 14px; text-transform: uppercase; letter-spacing: .1em;
             color: #B98272; border-bottom: 1px solid #ddd; padding-bottom: 5px;
             margin: 26px 0 10px; page-break-after: avoid; }}
  h2.tech.mp {{ color: #121920; border-bottom: 2px solid #B98272; margin-top: 8px; }}
  .werk {{ display: flex; align-items: center; gap: 16px; padding: 9px 0;
           border-bottom: 1px solid #eee; page-break-inside: avoid; }}
  .werk img {{ width: {THUMB_W}px; height: 95px; object-fit: contain;
               background: #f6f6f4; flex: 0 0 {THUMB_W}px; }}
  .noimg {{ width: {THUMB_W}px; height: 95px; background: #f6f6f4; color: #aaa;
            font-size: 11px; display: flex; align-items: center;
            justify-content: center; flex: 0 0 {THUMB_W}px; }}
  .meta {{ flex: 1; display: flex; flex-direction: column; gap: 3px; min-width: 0; }}
  .nr {{ font-size: 11px; color: #888; letter-spacing: .06em; }}
  .titel {{ font-size: 15px; }}
  .preis {{ font-size: 11px; color: #888; }}
  .masse {{ display: flex; align-items: center; gap: 7px; flex: 0 0 auto; }}
  .lbl {{ font-size: 10px; color: #999; }}
  .feld {{ display: inline-block; width: 62px; border-bottom: 1.5px solid #333;
           height: 21px; }}
  .mal, .cm {{ color: #999; font-size: 13px; }}
  @media print {{ body {{ padding: 12px; }} .intro {{ display: none; }} }}
</style></head><body>
<h1>Maßliste — {len(offen)} Werke ohne Maße</h1>
<p class="intro">
  Diese Werke stehen noch auf den alten Preisen, weil ohne Höhe und Breite die
  Preisformel nicht rechnet. Bitte bei jedem Werk <strong>Höhe × Breite in cm</strong>
  eintragen (bei gerahmten Werken das Bild ohne Rahmen messen). Danach zurück an
  Simon, dann laufen die neuen Preise automatisch durch.
  <br><br>
  <strong>Die Hommagen und Bargue-Studien stehen bewusst ganz oben.</strong> Sie
  liegen aktuell bei 185–295 €, während vergleichbare bereits gemessene Werke
  850–1.395 € kosten. Wenn du nur eine Mappe schaffst: diese.
</p>
{''.join(cards)}
</body></html>"""

    OUT_HTML.write_text(html, encoding="utf-8")
    mb = OUT_HTML.stat().st_size / 1e6
    print(f"{len(offen)} Werke ohne Maße → {OUT_HTML.name} ({mb:.1f} MB) + {OUT_CSV.name}")


if __name__ == "__main__":
    main()

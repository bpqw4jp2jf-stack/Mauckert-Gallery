#!/usr/bin/env python3
"""Setzt das Preisniveau des gesamten Katalogs — von einer definierten Baseline aus.

Ersetzt `apply-stage1-prices.py` und `apply-flat-uplift.py`, die beide dieselbe
Mechanik in eigener Kopie enthielten (Backup → xlsx in place → csv rewrite →
Verkauft-Guard).

## Zwei Zweige, weil nur ein Teil der Werke Maße hat

- **Mit Maßen** → Index-Methode aus der Preisstrategie:
  `Preis = (Höhe + Breite) × Index × 1,15 (falls Masterpiece)`
  Das ist der richtige Weg: er korrigiert die alte Schieflage, statt sie
  mitzunehmen.
- **Ohne Maße** → pauschaler Faktor auf den Baseline-Preis. Notlösung, bis Ute
  nachgemessen hat (`05_Strategie/Inventar/Maßliste_offen.html`). Sobald Maße im
  Inventar stehen, wandert ein Werk beim nächsten Lauf automatisch in den
  Index-Zweig.

## Warum --baseline statt „Faktor auf den aktuellen Preis"

Faktoren auf bereits angehobene Preise stapeln sich. Genau das ist am 27.07.2026
passiert: `price-calculator.py` las die schon erhöhten Masterpreise als „Aktuell"
und meldete daraufhin eine Anhebung von ×1,0. Mit einer festen Baseline ist das
Ergebnis reproduzierbar — zweimal laufen ändert nichts.

Die Baseline ist standardmäßig der Urzustand vor der ersten Erhöhung:
`Inventar/Backup/Mauckert_Inventar_master_20260611-021844.csv`. **Diese Datei ist
die einzige verbliebene Quelle der Altpreise** (die Spalte „Aktuell (€)" in
Preisliste_neu.csv enthält sie längst nicht mehr) — nicht löschen.

## Zwei Untergrenzen

1. **Nie unter die Baseline.** Der Baseline-Preis ist der zuletzt öffentlich
   sichtbare — den unterschreitet kein Ergebnis, egal was die Formel sagt. Das ist
   die harte Umsetzung von „Preise werden nie gesenkt".
2. **`--allow-lower`** betrifft nur den Vergleich zum *aktuellen* Masterwert. Beim
   Rebase können interne Zwischenstände sinken, die nie deployt waren; ohne das
   Flag bricht das Skript in dem Fall ab, statt es still zu tun.

Benutzung:
    python3 scripts/set-price-level.py                          # Trockenlauf
    python3 scripts/set-price-level.py --apply                  # schreibt
    python3 scripts/set-price-level.py --index-paper 12 --index-canvas 14 --apply
"""

import argparse
import csv
import re
import shutil
import statistics
from datetime import datetime
from pathlib import Path

import openpyxl

ROOT = Path(__file__).resolve().parents[1]
INV = ROOT.parent / "05_Strategie" / "Inventar"
XLSX = INV / "Mauckert_Inventar_master.xlsx"
CSV_PATH = INV / "Mauckert_Inventar_master.csv"
BACKUP = INV / "Backup"
URZUSTAND = BACKUP / "Mauckert_Inventar_master_20260611-021844.csv"

MIN_PRICE = 120       # kein Original darunter
MP_FACTOR = 1.15      # Aufschlag für Hommagen / Bargue-Studien
CANVAS_KW = ("acryl", "öl", "oel", "leinwand")


def num(v):
    if v is None:
        return None
    s = str(v).strip().replace("€", "").replace(",", ".")
    try:
        return float(s)
    except ValueError:
        return None


def hw_sum(size):
    """Höhe + Breite in cm, oder None wenn keine zwei Zahlen drinstehen."""
    m = re.findall(r"\d+(?:\.\d+)?", (size or "").replace(",", "."))
    return float(m[0]) + float(m[1]) if len(m) >= 2 else None


def is_canvas(row):
    t = ((row.get("Technik") or "") + " " + (row.get("Kategorie") or "")).lower()
    return any(k in t for k in CANVAS_KW)


def price_point(x):
    """Auf einen sauberen Kunst-Preispunkt aufrunden (10/25/50er Schritte)."""
    if x <= 0:
        return 0
    if x < 300:
        return int(-(-x // 10) * 10)
    if x < 1000:
        return int(-(-x // 25) * 25)
    return int(-(-x // 50) * 50)


def main():
    ap = argparse.ArgumentParser(description=__doc__.split("\n")[0])
    ap.add_argument("--baseline", type=Path, default=URZUSTAND,
                    help="CSV, aus der die Ausgangspreise gelesen werden")
    ap.add_argument("--index-paper", type=float, default=7.0)
    ap.add_argument("--index-canvas", type=float, default=8.0)
    ap.add_argument("--faktor", type=float, default=1.75,
                    help="Pauschalfaktor für Werke ohne Maße")
    ap.add_argument("--allow-lower", action="store_true",
                    help="Preissenkungen zulassen (nur beim Rebase)")
    ap.add_argument("--apply", action="store_true", help="schreiben statt nur zeigen")
    args = ap.parse_args()

    if not args.baseline.exists():
        raise SystemExit(f"Baseline nicht gefunden: {args.baseline}")

    base = {r["Nr"]: r for r in csv.DictReader(args.baseline.open(encoding="utf-8"))}
    heute = list(csv.DictReader(CSV_PATH.open(encoding="utf-8")))

    plan, gesenkt, ohne_basis = {}, [], []
    for r in heute:
        nr = r["Nr"]
        if r["Status"].strip() == "Verkauft":
            continue                      # historischer Verkaufspreis bleibt

        basis = num(base.get(nr, {}).get("Preis (€)"))
        if basis is None:
            basis = num(r["Preis (€)"])   # Werk kam nach der Baseline dazu
            if basis is None:
                continue
            ohne_basis.append(nr)

        hw = hw_sum(r["Maße (cm)"])
        if hw:
            idx = args.index_canvas if is_canvas(r) else args.index_paper
            mp = r["Masterpiece"].strip().lower() in ("ja", "x", "true")
            neu = price_point(hw * idx * (MP_FACTOR if mp else 1.0))
            zweig = "index"
        else:
            neu = price_point(basis * args.faktor)
            zweig = "pauschal"

        # Nie unter die Baseline: die ist der Preis, den Kundschaft bisher gesehen
        # hat. Ein Rebase darf interne Zwischenstände senken, aber niemals einen
        # öffentlich sichtbaren Preis (Preisstrategie, Abschnitt 4).
        neu = max(MIN_PRICE, neu, int(basis))
        alt = num(r["Preis (€)"]) or 0
        if neu < alt:
            gesenkt.append((nr, r["Titel"], int(alt), neu))
        if neu != alt:
            plan[nr] = (r["Titel"], int(alt), neu, zweig)

    idx_p = [v for v in plan.values() if v[3] == "index"]
    pau_p = [v for v in plan.values() if v[3] == "pauschal"]

    print(f"Baseline: {args.baseline.name}")
    print(f"Index Papier {args.index_paper:g} / Leinwand {args.index_canvas:g} · "
          f"Pauschalfaktor {args.faktor:g} · Mindestpreis {MIN_PRICE} €\n")
    print(f"{'Nr':<8}{'Titel':<44}{'alt':>8}{'neu':>8}  Zweig")
    print("-" * 78)
    for nr, (titel, alt, neu, zweig) in sorted(plan.items()):
        print(f"{nr:<8}{titel[:42]:<44}{alt:>6d} €{neu:>6d} €  {zweig}")
    print("-" * 78)

    # Gesamtbild über ALLE verfügbaren Werke, nicht nur die geänderten
    alle = {}
    for r in heute:
        if r["Status"].strip() == "Verkauft":
            continue
        alle[r["Nr"]] = plan[r["Nr"]][2] if r["Nr"] in plan else (num(r["Preis (€)"]) or 0)
    werte = list(alle.values())
    print(f"{len(plan)} Preise ändern sich "
          f"({len(idx_p)} per Index, {len(pau_p)} pauschal)")
    print(f"Katalog verfügbar: {len(werte)} Werke · "
          f"Summe {sum(werte):,.0f} € · Median {statistics.median(werte):,.0f} €"
          .replace(",", "."))
    if ohne_basis:
        print(f"\n{len(ohne_basis)} Werke ohne Baseline-Eintrag — heutiger Preis "
              f"als Ausgangswert genutzt: {', '.join(ohne_basis)}")

    if gesenkt:
        print(f"\n⚠️  {len(gesenkt)} Preise würden SINKEN:")
        for nr, titel, alt, neu in gesenkt[:10]:
            print(f"     {nr}  {titel[:40]:<42}{alt:>6d} € → {neu:>6d} €")
        if len(gesenkt) > 10:
            print(f"     … und {len(gesenkt) - 10} weitere")
        if not args.allow_lower:
            raise SystemExit(
                "\nAbbruch: Die Preisstrategie verbietet Senkungen. Wenn das ein "
                "bewusstes Rebase auf ein neues Niveau ist (und die alten Werte nie "
                "öffentlich waren), noch einmal mit --allow-lower aufrufen."
            )

    if not args.apply:
        print("\nTrockenlauf — nichts geschrieben. Zum Übernehmen: --apply")
        return

    BACKUP.mkdir(exist_ok=True)
    ts = datetime.now().strftime("%Y%m%d-%H%M%S")
    shutil.copy2(XLSX, BACKUP / f"Mauckert_Inventar_master_{ts}.xlsx")
    shutil.copy2(CSV_PATH, BACKUP / f"Mauckert_Inventar_master_{ts}.csv")

    wb = openpyxl.load_workbook(XLSX)
    ws = wb.active
    headers = [c.value for c in ws[1]]
    nr_col = headers.index("Nr") + 1
    preis_col = headers.index("Preis (€)") + 1

    changed = 0
    for row in range(2, ws.max_row + 1):
        nr = ws.cell(row=row, column=nr_col).value
        if nr in plan:
            ws.cell(row=row, column=preis_col).value = plan[nr][2]
            changed += 1
    wb.save(XLSX)

    # CSV aus der aktualisierten xlsx neu schreiben, damit beide identisch sind
    ws2 = openpyxl.load_workbook(XLSX, data_only=True).active
    with CSV_PATH.open("w", newline="", encoding="utf-8") as f:
        w = csv.writer(f)
        for r in ws2.iter_rows(values_only=True):
            w.writerow(["" if v is None else v for v in r])

    print(f"\nBackup → Inventar/Backup/…_{ts}.xlsx/.csv")
    print(f"{changed} Preise geschrieben. Jetzt noch: "
          f"python3 scripts/sync-website-prices.py")


if __name__ == "__main__":
    main()

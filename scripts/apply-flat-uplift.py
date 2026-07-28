#!/usr/bin/env python3
"""ABGELÖST am 28.07.2026 → benutze `set-price-level.py`.

Der Pauschalfaktor für Werke ohne Maße steckt jetzt dort im Zweig `--faktor`,
gerechnet gegen eine feste `--baseline` statt gegen den aktuellen Preis. Damit
stapeln sich Faktoren nicht mehr bei mehrfachen Läufen.

Bewusst nicht gelöscht, aber gesperrt.

--- ursprüngliche Beschreibung ---

Übergangs-Anhebung für die Werke OHNE Maße (Faktor auf den Altpreis).

Warum es das gibt: Stufe 1 (Index-Methode) konnte am 11.06.2026 nur die 44 Werke
mit Maßen erfassen. Die übrigen 75 blieben auf Altpreisen, wodurch der Katalog
mit zwei Preisniveaus läuft. Bis Ute nachgemessen hat (→ Maßliste_offen.html),
hebt dieses Skript sie pauschal an.

  ⚠️  Bewusst in Kauf genommene Schwäche: Ein Faktor auf einen erratischen
  Altpreis bleibt erratisch. Ein Werk, das früher zu billig ausgezeichnet war,
  bleibt relativ zu billig — die Index-Methode korrigiert das erst nach dem
  Messen. Diese Preise sind eine Zwischenstufe, kein Endzustand.

Sobald Maße vorliegen, überschreibt der reguläre Weg diese Werte:
  price-calculator.py → apply-stage1-prices.py → sync-website-prices.py

Regeln (aus 00_Preisstrategie.md):
  - verkaufte Werke bleiben unberührt (historischer Verkaufspreis)
  - Werke MIT Maßen bleiben unberührt (die stehen korrekt auf Stufe 1)
  - Preise werden nie gesenkt, Mindestpreis 120 €
  - kaufmännisch gerundet auf saubere Preispunkte (10/25/50 er)

Benutzung:
    python3 scripts/apply-flat-uplift.py              # Trockenlauf, zeigt nur
    python3 scripts/apply-flat-uplift.py --apply      # schreibt (mit Backup)
"""

import argparse
import csv
import re
import shutil
from datetime import datetime
from pathlib import Path

import openpyxl

ROOT = Path(__file__).resolve().parents[1]
INV = ROOT.parent / "05_Strategie" / "Inventar"
XLSX = INV / "Mauckert_Inventar_master.xlsx"
CSV_PATH = INV / "Mauckert_Inventar_master.csv"
BACKUP = INV / "Backup"

FACTOR = 2.1      # aus dem Verhältnis der geschätzten Stufe-1-Summe zum Altbestand
MIN_PRICE = 120


def price_point(x):
    """Auf einen sauberen Kunst-Preispunkt aufrunden (wie price-calculator.py)."""
    if x <= 0:
        return 0
    if x < 300:
        base = -(-x // 10) * 10
    elif x < 1000:
        base = -(-x // 25) * 25
    else:
        base = -(-x // 50) * 50
    return int(base)


def has_masse(s):
    return len(re.findall(r"\d+(?:[.,]\d+)?", s or "")) >= 2


def num(s):
    try:
        return float(str(s).replace(",", ".").replace("€", "").strip())
    except (ValueError, AttributeError):
        return None


def main():
    raise SystemExit(
        "Abgelöst. Benutze stattdessen:\n"
        "    python3 scripts/set-price-level.py --help\n"
        "Grund: Der Faktor lief gegen den aktuellen Preis und stapelte sich."
    )

    ap = argparse.ArgumentParser()
    ap.add_argument("--apply", action="store_true", help="schreiben statt nur zeigen")
    args = ap.parse_args()

    rows = list(csv.DictReader(CSV_PATH.open(encoding="utf-8")))

    plan = {}
    for r in rows:
        if r["Status"] == "Verkauft" or has_masse(r["Maße (cm)"]):
            continue
        cur = num(r["Preis (€)"])
        if cur is None:
            continue
        new = max(MIN_PRICE, price_point(cur * FACTOR), int(cur))
        if new != int(cur):
            plan[r["Nr"]] = (r["Titel"], int(cur), new,
                             r["Masterpiece"].strip().lower() in ("ja", "x", "true"))

    alt = sum(v[1] for v in plan.values())
    neu = sum(v[2] for v in plan.values())
    print(f"{len(plan)} Werke ohne Maße · Faktor {FACTOR} · gerundet auf Preispunkte\n")
    print(f"{'Nr':<8}{'Titel':<46}{'alt':>7}{'neu':>8}")
    print("-" * 69)
    for nr, (titel, a, b, mp) in sorted(plan.items()):
        mark = " ★" if mp else ""
        print(f"{nr:<8}{(titel[:42] + mark):<46}{a:>6d} €{b:>7d} €")
    print("-" * 69)
    print(f"{'Summe':<54}{alt:>6,d} €{neu:>7,d} €".replace(",", "."))
    print(f"\n★ = Hommage / Bargue-Studie ({sum(1 for v in plan.values() if v[3])} Stück). "
          f"Sie landen bei rund 390–620 € und bleiben damit weiterhin unter den\n"
          f"  850–1.395 €, die vergleichbare bereits gemessene Werke kosten. "
          f"Das korrigiert erst das Nachmessen.")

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

    # CSV aus der aktualisierten xlsx neu schreiben, damit beide gleich sind
    ws2 = openpyxl.load_workbook(XLSX, data_only=True).active
    with CSV_PATH.open("w", newline="", encoding="utf-8") as f:
        w = csv.writer(f)
        for r in ws2.iter_rows(values_only=True):
            w.writerow(["" if v is None else v for v in r])

    print(f"\nBackup → Inventar/Backup/…_{ts}.xlsx/.csv")
    print(f"{changed} Preise angehoben. Jetzt noch: python3 scripts/sync-website-prices.py")


if __name__ == "__main__":
    main()

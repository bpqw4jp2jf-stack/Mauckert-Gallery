#!/usr/bin/env python3
"""Sync website artwork prices to the master inventory (today's Stufe-1 prices).

For each artwork in data/artworks.json, look up the matching master row by slug
and copy its price into `price` + `formatted_price`. Available works get the new
Stufe-1 price; sold works keep their historical price (already so in the master),
so this is safe. Backs up artworks.json first.
"""

import json
import csv
import re
import shutil
from datetime import datetime
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
ART = ROOT / "data" / "artworks.json"
MASTER = ROOT.parent / "05_Strategie" / "Inventar" / "Mauckert_Inventar_master.csv"


def has_masse(s):
    return len(re.findall(r"\d+(?:[.,]\d+)?", s or "")) >= 2


def de_money(v):
    s = f"{v:,.2f}"                       # 1,350.00
    s = s.replace(",", "§").replace(".", ",").replace("§", ".")  # -> 1.350,00
    return s + "€"


def main():
    artworks = json.loads(ART.read_text(encoding="utf-8"))
    master = {r["Slug"]: r for r in csv.DictReader(MASTER.open(encoding="utf-8")) if r["Slug"]}

    changed, sold, anfrage = [], [], []
    for a in artworks:
        r = master.get(a.get("slug"))
        if not r:
            continue

        # Verfügbarkeit: der Master entscheidet. Verkaufte Werke dürfen nicht
        # weiter als kaufbar auf der Seite stehen — die Karte zeigt dann
        # "Verkauft" statt eines Preises (siehe ArtworkCard.astro).
        ist_verkauft = r["Status"].strip() == "Verkauft"
        if ist_verkauft and a.get("in_stock"):
            sold.append(a["name"])
            a["in_stock"] = False

        # Ohne Maße kein belastbarer Preis: die Index-Formel kann nicht rechnen,
        # und ein geschätzter Preis wäre zu niedrig (siehe 00_Preisstrategie.md).
        # Solche Werke stehen auf "Preis auf Anfrage" — der Preis im Master
        # bleibt als interner Richtwert erhalten. Sobald Ute die Maße einträgt,
        # bekommt das Werk beim nächsten Lauf automatisch wieder einen Preis.
        if not ist_verkauft and not has_masse(r["Maße (cm)"]):
            if a.get("price") is not None:
                anfrage.append(a["name"])
                a["price"] = None
                a["formatted_price"] = None
            continue

        if not r["Preis (€)"].strip():
            continue
        try:
            new = int(float(r["Preis (€)"].replace(",", ".")))
        except ValueError:
            continue
        if a.get("price") != new:
            changed.append((a["name"], a.get("price"), new))
            a["price"] = new
            a["formatted_price"] = de_money(new)

    if changed or sold or anfrage:
        ts = datetime.now().strftime("%Y%m%d-%H%M%S")
        shutil.copy2(ART, ART.with_name(f"artworks.backup-{ts}.json"))
        ART.write_text(json.dumps(artworks, ensure_ascii=False, indent=2), encoding="utf-8")

    print(f"{len(changed)} Preise auf der Website aktualisiert (Backup: artworks.backup-*.json)")
    for n, old, new in changed[:8]:
        print(f"  {n[:34]:34} {old}€ -> {new}€")
    if sold:
        print(f"\n{len(sold)} verkaufte Werke auf 'nicht mehr verfügbar' gesetzt:")
        for n in sold:
            print(f"  {n[:44]}")
    if anfrage:
        print(f"\n{len(anfrage)} Werke ohne Maße auf 'Preis auf Anfrage' gesetzt "
              f"(Richtpreis bleibt im Master).")


if __name__ == "__main__":
    main()

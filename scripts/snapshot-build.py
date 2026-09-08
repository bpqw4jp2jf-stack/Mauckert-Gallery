#!/usr/bin/env python3
"""Legt nach einem Build zwei Momentaufnahmen ab — für Simon zum Nachsehen.

    python3 scripts/snapshot-build.py

Zwei Ziele, zwei Zwecke:

  00_Build/YYYYMMDD_HHMM_build/       Der gebaute Stand zum Nachschlagen.
  01_Index_html/YYYYMMDD_HHMM_index.html   Die Startseite zum Doppelklicken.

**Warum ohne Bilder.** `dist/` wiegt 111 MB, davon 103 MB `images/`. Die Bilder
ändern sich beim Bauen nicht — sie werden aus `public/images/` unverändert
durchgereicht. Eine vollständige Kopie pro Website-Schritt hieße 111 MB, und das
nächtliche Backup hält 14 Stände. Der Schnappschuss enthält deshalb alles außer
`images/` (~7,5 MB) und einen README, der sagt, wie man daraus wieder einen
vollständigen Build macht.

**Warum die Startseite umgeschrieben wird.** `dist/index.html` verweist auf
`/_astro/…css` und `/images/…`. Per Doppelklick geöffnet (`file://`) findet der
Browser davon nichts und zeigt unformatierten Text. Diese Fassung trägt das CSS
inline und holt die Bilder von der Live-Domain — sie sieht also aus wie die
echte Seite, egal wo die Datei liegt.

⚠️ Die Navigationslinks darin zeigen ebenfalls auf die Live-Domain. Die Seite
selbst ist der **neue** Stand, jeder Klick führt aber auf den **alten** live
stehenden. Zum Prüfen der Startseite ist das richtig, zum Durchklicken nicht —
dafür `npm run dev`.
"""

from __future__ import annotations

import re
import shutil
import sys
from datetime import datetime
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
DIST = ROOT / "dist"
BUILD_DIR = ROOT / "00_Build"
INDEX_DIR = ROOT / "01_Index_html"
LIVE = "https://www.mauckertgallery.com"

# So viele Stände bleiben liegen, ältere werden gelöscht. Ohne das wächst der
# Ordner mit jedem Website-Schritt um 7,5 MB weiter.
KEEP = 10


def standalone_index(html: str) -> str:
    """CSS einbetten, alle absoluten Pfade auf die Live-Domain zeigen lassen."""
    # 1. Jedes verlinkte Stylesheet durch seinen Inhalt ersetzen.
    def inline(match: re.Match[str]) -> str:
        href = match.group(1)
        css_file = DIST / href.lstrip("/")
        if not css_file.exists():
            return match.group(0)
        return f"<style>\n{css_file.read_text(encoding='utf-8')}\n</style>"

    html = re.sub(
        r'<link rel="stylesheet" href="(/[^"]+\.css)"\s*/?>',
        inline,
        html,
    )

    # 2. Alles, was noch mit / beginnt (Bilder, Favicons, Links), auf die
    #    Live-Domain umbiegen. `//` ausnehmen — das sind protokollrelative URLs.
    html = re.sub(r'(href|src)="/(?!/)', rf'\1="{LIVE}/', html)
    html = re.sub(r'(content)="/(?!/)', rf'\1="{LIVE}/', html)

    banner = (
        "<!--\n"
        f"  Momentaufnahme der Startseite, {datetime.now():%d.%m.%Y %H:%M}.\n"
        "  Erzeugt von scripts/snapshot-build.py aus dist/index.html.\n"
        "  CSS ist eingebettet, Bilder und Links kommen von der Live-Domain —\n"
        "  die Seite selbst ist der neue Stand, jeder Klick fuehrt auf den alten.\n"
        "-->\n"
    )
    return banner + html


def prune(folder: Path, pattern: str) -> list[str]:
    """Alte Stände wegräumen, die jüngsten KEEP bleiben."""
    entries = sorted(folder.glob(pattern), key=lambda p: p.name, reverse=True)
    removed = []
    for old in entries[KEEP:]:
        if old.is_dir():
            shutil.rmtree(old)
        else:
            old.unlink()
        removed.append(old.name)
    return removed


def main() -> int:
    if not (DIST / "index.html").exists():
        print("dist/index.html fehlt — erst `npm run build` laufen lassen.")
        return 1

    stamp = datetime.now().strftime("%Y%m%d_%H%M")
    BUILD_DIR.mkdir(exist_ok=True)
    INDEX_DIR.mkdir(exist_ok=True)

    # ---- 00_Build ----
    target = BUILD_DIR / f"{stamp}_build"
    if target.exists():
        shutil.rmtree(target)
    shutil.copytree(DIST, target, ignore=shutil.ignore_patterns("images"))
    files = sum(1 for _ in target.rglob("*") if _.is_file())
    size = sum(f.stat().st_size for f in target.rglob("*") if f.is_file())
    (target / "README.md").write_text(
        f"""# Build vom {datetime.now():%d.%m.%Y, %H:%M} Uhr

Kopie von `website/dist/` **ohne den Ordner `images/`**.

Die Bilder wiegen 103 MB und ändern sich beim Bauen nicht — sie werden aus
`website/public/images/` unverändert durchgereicht. Eine vollständige Kopie pro
Website-Schritt hätte den Workspace und das nächtliche Backup geflutet.

Vollständigen Build wiederherstellen:

```bash
cd "03_Projects/1_Mauckert_Gallery/website"
npm run build            # schreibt dist/ komplett, mit Bildern
```

Erzeugt von `scripts/snapshot-build.py`. Es bleiben die {KEEP} jüngsten Stände
liegen, ältere werden beim nächsten Lauf gelöscht.
""",
        encoding="utf-8",
    )
    print(f"00_Build/       {target.name}  ({files} Dateien, {size / 1_048_576:.1f} MB)")

    # ---- 01_Index_html ----
    index = INDEX_DIR / f"{stamp}_index.html"
    index.write_text(
        standalone_index((DIST / "index.html").read_text(encoding="utf-8")),
        encoding="utf-8",
    )
    print(
        f"01_Index_html/  {index.name}  "
        f"({index.stat().st_size / 1024:.0f} KB, per Doppelklick zu öffnen)"
    )

    for folder, pattern in ((BUILD_DIR, "*_build"), (INDEX_DIR, "*_index.html")):
        for name in prune(folder, pattern):
            print(f"  weggeräumt: {folder.name}/{name}")

    return 0


if __name__ == "__main__":
    sys.exit(main())

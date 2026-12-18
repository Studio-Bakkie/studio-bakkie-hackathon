#!/usr/bin/env python3
"""Zet de Shareable-site in een merk uit thema/merken.json.

Gebruik:
  python3 merk.py <merk-id> <uitmap>     schrijft een complete kopie van de site in dat merk naar <uitmap>
  python3 merk.py --lijst                toont de beschikbare merken

Wat er per pagina verandert: het themabestand (kleuren, lettertypes, knoppen), het logo in navigatie en
footer, en de naam in <title>, de navigatie en de footer. De inhoud blijft gelijk; per klant andere
inhoud volgt in stap 3 van de white-label-opzet. Zie thema/README.md.
"""
import json
import re
import shutil
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent
THEMA = ROOT / "thema"
STANDAARD_NAAM = "Shareable Research"
PAGINAS = ["index.html", "research.html", "skills.html", "starter.html", "roadmap.html"]
KOPIEER = PAGINAS + ["roadmap-data.js", "posts.json", "themas.json", "tools.json", "thumb.png",
                     "posts", "slides", "instructies", "starter", "thema"]


def merken() -> dict:
    data = json.loads((THEMA / "merken.json").read_text(encoding="utf-8"))
    return {m["id"]: m for m in data["merken"]}


def logo_svg(merk: dict, maat: list) -> str:
    svg = (THEMA / merk["logo"]).read_text(encoding="utf-8").strip()
    return svg.replace("<svg ", f'<svg width="{maat[0]}" height="{maat[1]}" ', 1)


def toepassen(html: str, merk: dict) -> str:
    """Past één pagina aan op het merk. Veilig om op een al aangepaste pagina opnieuw te draaien."""
    html = re.sub(r'href="thema/[a-z0-9-]+\.css"', f'href="thema/{merk["css"]}"', html)

    def logo(m: re.Match) -> str:
        blok = m.group(0)
        maat = merk["logoNav"] if "logo-text" in blok else merk["logoFooter"]
        return re.sub(r"<svg\b.*?</svg>", lambda _: logo_svg(merk, maat), blok, count=1, flags=re.S)

    html = re.sub(r'<a [^>]*class="logo"[^>]*>.*?</a>', logo, html, flags=re.S)
    naam = merk["naam"]
    for oud in {STANDAARD_NAAM, *(m["naam"] for m in merken().values())} - {naam}:
        html = html.replace(oud, naam)
    html = re.sub(r'aria-label="[^"]*, naar het overzicht"', f'aria-label="{naam}, naar het overzicht"', html)
    return html


def schrijf(merk_id: str, uit: Path) -> None:
    alle = merken()
    if merk_id not in alle:
        sys.exit(f"Onbekend merk '{merk_id}'. Kies uit: {', '.join(alle)}")
    merk = alle[merk_id]
    uit.mkdir(parents=True, exist_ok=True)
    for naam in KOPIEER:
        bron = ROOT / naam
        doel = uit / naam
        if bron.is_dir():
            shutil.copytree(bron, doel, dirs_exist_ok=True)
        elif bron.exists():
            shutil.copy2(bron, doel)
    for pagina in PAGINAS:
        p = uit / pagina
        p.write_text(toepassen(p.read_text(encoding="utf-8"), merk), encoding="utf-8")
    print(f"{merk['naam']}: site geschreven naar {uit}")


if __name__ == "__main__":
    if len(sys.argv) == 2 and sys.argv[1] == "--lijst":
        for m in merken().values():
            print(f"{m['id']:<18} {m['naam']}")
    elif len(sys.argv) == 3:
        schrijf(sys.argv[1], Path(sys.argv[2]).resolve())
    else:
        sys.exit(__doc__)

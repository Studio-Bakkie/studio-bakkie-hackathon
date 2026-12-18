#!/usr/bin/env python3
"""White-label Shared: een kennisbank per bedrijf, met eigen merk.

Gebruik (vanuit de hackathonrepo):
  python3 shared/merk.py --lijst
      toont de merken uit shared/thema/merken.json
  python3 shared/merk.py nieuw <merk-id> --van <bestaand-merk-id>
      maakt shared/<merk-id>/ als kopie van een bestaande klantmap, met het thema, logo en de naam van het
      nieuwe merk. Zet het merk eerst in merken.json (met css en logo). Daarna pas je de inhoud aan.
  python3 shared/merk.py nav
      zet alle klantmappen als keuze in de Shared-dropdown van de hackathonpagina's (blok SHARED:START/END)
  python3 shared/merk.py export <merk-id> <uitmap>
      schrijft shared/<merk-id>/ als zelfstandige site naar <uitmap> (bijvoorbeeld de kennisbankrepo van de klant):
      het thema gaat mee naar thema/, .nojekyll komt erbij. CLAUDE.md gaat niet mee: de klantrepo houdt zijn eigen.

Elke pagina krijgt het themabestand van het merk, het logo in navigatie en footer, de naam in <title>,
navigatie en footer, en <meta name="robots" content="noindex, nofollow">. Zie shared/thema/README.md.
"""
import json
import re
import shutil
import sys
from pathlib import Path

SHARED = Path(__file__).resolve().parent
THEMA = SHARED / "thema"
NOINDEX = '<meta name="robots" content="noindex, nofollow">'
NIET_EXPORTEREN = {"CLAUDE.md"}


def merken() -> dict:
    data = json.loads((THEMA / "merken.json").read_text(encoding="utf-8"))
    return {m["id"]: m for m in data["merken"]}


def logo_svg(merk: dict, maat: list) -> str:
    svg = (THEMA / merk["logo"]).read_text(encoding="utf-8").strip()
    return svg.replace("<svg ", f'<svg width="{maat[0]}" height="{maat[1]}" ', 1)


def noindex(html: str) -> str:
    if 'name="robots"' in html:
        return html
    return re.sub(r'(<meta name="viewport"[^>]*>)', r"\1\n" + NOINDEX, html, count=1)


def toepassen(html: str, merk: dict, thema_pad: str = "../thema/") -> str:
    """Past één pagina aan op het merk. Veilig om op een al aangepaste pagina opnieuw te draaien."""
    html = re.sub(r'href="(?:\.\./)?thema/[a-z0-9-]+\.css"', f'href="{thema_pad}{merk["css"]}"', html)

    def logo(m: re.Match) -> str:
        blok = m.group(0)
        maat = merk["logoNav"] if "logo-text" in blok else merk["logoFooter"]
        return re.sub(r"<svg\b.*?</svg>", lambda _: logo_svg(merk, maat), blok, count=1, flags=re.S)

    html = re.sub(r'<a [^>]*class="logo"[^>]*>.*?</a>', logo, html, flags=re.S)
    naam = merk["naam"]
    for oud in {m["naam"] for m in merken().values()} - {naam}:
        html = html.replace(oud, naam)
    html = re.sub(r'aria-label="[^"]*, naar het overzicht"', f'aria-label="{naam}, naar het overzicht"', html)
    return noindex(html)


def paginas(map_: Path) -> list:
    return sorted(map_.glob("*.html"))


REPO = SHARED.parent
PAGES_URL = "https://studio-bakkie.github.io/studio-bakkie-hackathon/"
NAV_PAGINAS = ["index.html", "research/index.html", "skills/index.html", "samenvatting/index.html", "ai-roadmap/index.html"]
PIJL = ('<svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" '
        'stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m6 9 6 6 6-6"/></svg>')


def nav() -> None:
    """Schrijft de Shared-dropdown (alle merken met een klantmap) in de navigatie van de hackathonpagina's."""
    klanten = [m for m in merken().values() if (SHARED / m["id"]).is_dir()]
    for pad in NAV_PAGINAS:
        p = REPO / pad
        voor = "" if "/" not in pad else "../"
        links = "".join(
            f'<a href="{PAGES_URL}shared/{m["id"]}/" data-local="{voor}shared/{m["id"]}/" target="_blank" rel="noopener">{m["label"]}</a>'
            for m in klanten)
        blok = ('<!-- SHARED:START (python3 shared/merk.py nav) -->'
                f'<span class="sw-shared"><button type="button" class="sw-shared-btn" aria-expanded="false" aria-haspopup="true">Shared {PIJL}</button>'
                f'<span class="sw-shared-menu" role="menu">{links}</span></span>'
                '<!-- SHARED:END -->')
        t = p.read_text(encoding="utf-8")
        t2 = re.sub(r"<!-- SHARED:START.*?<!-- SHARED:END -->", lambda _: blok, t, flags=re.S)
        if t2 == t and "SHARED:START" not in t:
            sys.exit(f"Geen SHARED-blok in {pad}")
        p.write_text(t2, encoding="utf-8")
    print(f"Shared-dropdown bijgewerkt op {len(NAV_PAGINAS)} pagina's: {', '.join(m['label'] for m in klanten)}")


def nieuw(merk_id: str, van: str) -> None:
    alle = merken()
    for i in (merk_id, van):
        if i not in alle:
            sys.exit(f"Onbekend merk '{i}'. Zet het eerst in shared/thema/merken.json. Bekend: {', '.join(alle)}")
    bron, doel = SHARED / van, SHARED / merk_id
    if not bron.is_dir():
        sys.exit(f"Geen klantmap shared/{van}/")
    if doel.exists():
        sys.exit(f"shared/{merk_id}/ bestaat al")
    shutil.copytree(bron, doel)
    for p in paginas(doel):
        p.write_text(toepassen(p.read_text(encoding="utf-8"), alle[merk_id]), encoding="utf-8")
    print(f"shared/{merk_id}/ gemaakt als kopie van shared/{van}/ in het merk {alle[merk_id]['naam']}.")
    nav()
    print("Pas nu de inhoud, CLAUDE.md en de URL's naar de repo van de klant aan.")


def export(merk_id: str, uit: Path) -> None:
    alle = merken()
    if merk_id not in alle:
        sys.exit(f"Onbekend merk '{merk_id}'. Bekend: {', '.join(alle)}")
    bron = SHARED / merk_id
    if not bron.is_dir():
        sys.exit(f"Geen klantmap shared/{merk_id}/")
    merk = alle[merk_id]
    uit.mkdir(parents=True, exist_ok=True)
    for item in bron.iterdir():
        if item.name in NIET_EXPORTEREN:
            continue
        doel = uit / item.name
        if item.is_dir():
            shutil.copytree(item, doel, dirs_exist_ok=True)
        else:
            shutil.copy2(item, doel)
    (uit / "thema").mkdir(exist_ok=True)
    for naam in (merk["css"], merk["logo"]):
        shutil.copy2(THEMA / naam, uit / "thema" / naam)
    for p in paginas(uit):
        p.write_text(toepassen(p.read_text(encoding="utf-8"), merk, thema_pad="thema/"), encoding="utf-8")
    (uit / ".nojekyll").touch()
    print(f"{merk['naam']}: shared/{merk_id}/ geëxporteerd naar {uit} (CLAUDE.md niet overschreven).")


if __name__ == "__main__":
    a = sys.argv[1:]
    if a == ["--lijst"]:
        for m in merken().values():
            heeft = "klantmap" if (SHARED / m["id"]).is_dir() else "alleen thema"
            print(f"{m['id']:<18} {m['naam']:<32} {heeft}")
    elif len(a) == 4 and a[0] == "nieuw" and a[2] == "--van":
        nieuw(a[1], a[3])
    elif a == ["nav"]:
        nav()
    elif len(a) == 3 and a[0] == "export":
        export(a[1], Path(a[2]).resolve())
    else:
        sys.exit(__doc__)

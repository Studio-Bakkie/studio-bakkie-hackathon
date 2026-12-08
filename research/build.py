#!/usr/bin/env python3
"""Bouwt posts.json uit de markdown-bestanden in posts/.

Gebruik: python3 build.py
Leest de frontmatter van elk posts/*.md bestand, controleert de thema's
tegen themas.json en schrijft posts.json (nieuwste eerst).
Werkt daarna de artikelenlijst in de thema-modals van de hackathon-pagina
(../index.html) bij, tussen de ARTICLES:START- en ARTICLES:END-markers.
"""
import json
import re
import subprocess
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent
HACKATHON = ROOT.parent / "index.html"
MAANDEN = ["januari", "februari", "maart", "april", "mei", "juni", "juli",
           "augustus", "september", "oktober", "november", "december"]
POSTS = ROOT / "posts"
SLIDES = ROOT / "slides"
STIJLEN = {"titel", "licht", "donker", "foam", "oranje", "cijfer", "hoofdstuk", "overzicht", "bord"}
REQUIRED = ["titel", "datum", "themas", "samenvatting"]
DAGEN = {"2026-12-08": "Dag 1", "2026-12-09": "Dag 2"}


def toegevoegd(path: Path, meta: dict) -> str:
    """Tijd van toevoegen (HH:MM): uit de frontmatter (tijd:), anders de eerste commit van het bestand."""
    if meta.get("tijd"):
        return meta["tijd"]
    try:
        out = subprocess.run(["git", "log", "--diff-filter=A", "--follow", "--format=%ad",
                              "--date=format:%Y-%m-%d %H:%M", "--", path.name],
                             cwd=path.parent, capture_output=True, text=True).stdout.split("\n")
        dag, _, tijd = [l for l in out if l.strip()][-1].partition(" ")
        return tijd if dag == meta["datum"] else ""
    except (IndexError, OSError):
        return ""


def parse(path: Path) -> dict:
    text = path.read_text(encoding="utf-8")
    m = re.match(r"^---\n(.*?)\n---\n(.*)$", text, re.S)
    if not m:
        sys.exit(f"{path.name}: geen frontmatter gevonden")
    meta = {}
    for line in m.group(1).splitlines():
        if ":" in line:
            key, val = line.split(":", 1)
            meta[key.strip()] = val.strip()
    for key in REQUIRED:
        if not meta.get(key):
            sys.exit(f"{path.name}: veld '{key}' ontbreekt")
    body = m.group(2)
    words = len(re.findall(r"\w+", body))
    return {
        "slug": path.stem,
        "titel": meta["titel"],
        "datum": meta["datum"],
        "tijd": toegevoegd(path, meta),
        "bijgewerkt": meta.get("bijgewerkt", meta["datum"]),
        "themas": [t.strip() for t in meta["themas"].split(",") if t.strip()],
        "samenvatting": meta["samenvatting"],
        "bron": meta.get("bron", ""),
        "status": meta.get("status", ""),
        "leestijd": max(1, round(words / 220)),
    }


def split_slides(body: str) -> list:
    """Splitst op regels met alleen ---, maar niet binnen een codeblok."""
    slides, cur, fence = [], [], False
    for line in body.splitlines():
        if line.startswith("```"):
            fence = not fence
        if not fence and line.strip() == "---":
            slides.append("\n".join(cur).strip())
            cur = []
        else:
            cur.append(line)
    slides.append("\n".join(cur).strip())
    return [s for s in slides if s]


def parse_deck(path: Path, post_slugs: set) -> dict:
    """Een deck: frontmatter plus slides, gescheiden door een regel met alleen ---."""
    text = path.read_text(encoding="utf-8")
    m = re.match(r"^---\n(.*?)\n---\n(.*)$", text, re.S)
    if not m:
        sys.exit(f"slides/{path.name}: geen frontmatter gevonden")
    meta = {}
    for line in m.group(1).splitlines():
        if ":" in line:
            key, val = line.split(":", 1)
            meta[key.strip()] = val.strip()
    for key in ["titel", "datum", "themas", "samenvatting"]:
        if not meta.get(key):
            sys.exit(f"slides/{path.name}: veld '{key}' ontbreekt")
    slides = split_slides(m.group(2))
    for i, sl in enumerate(slides, 1):
        st = re.match(r"<!--\s*stijl:\s*([\w-]+)", sl)
        if st and st.group(1) not in STIJLEN:
            sys.exit(f"slides/{path.name}, slide {i}: onbekende stijl '{st.group(1)}'. Kies uit {sorted(STIJLEN)}")
    artikel = meta.get("artikel", "")
    if artikel and artikel not in post_slugs:
        sys.exit(f"slides/{path.name}: artikel '{artikel}' bestaat niet in posts/")
    return {
        "slug": path.stem,
        "titel": meta["titel"],
        "datum": meta["datum"],
        "tijd": toegevoegd(path, meta),
        "bijgewerkt": meta.get("bijgewerkt", meta["datum"]),
        "themas": [t.strip() for t in meta["themas"].split(",") if t.strip()],
        "samenvatting": meta["samenvatting"],
        "artikel": artikel,
        "slides": len(slides),
    }


def slugify(text: str) -> str:
    """Zelfde regel als slugify() in index.html."""
    import unicodedata
    t = unicodedata.normalize("NFD", text.lower())
    t = "".join(c for c in t if unicodedata.category(c) != "Mn")
    return re.sub(r"[^a-z0-9]+", "-", t).strip("-")


def check_refs(posts: list, decks: list) -> int:
    """Meldt interne links naar artikelen, secties of slides die niet bestaan."""
    sections = {}
    for p in posts:
        body = (POSTS / f"{p['slug']}.md").read_text(encoding="utf-8")
        sections[p["slug"]] = {slugify(h) for h in re.findall(r"^## (.+)$", body, re.M)}
    counts = {d["slug"]: d["slides"] for d in decks}
    files = list(POSTS.glob("*.md")) + (list(SLIDES.glob("*.md")) if SLIDES.exists() else [])
    bad = 0
    for f in files:
        for ref in re.findall(r"\]\(#([^)\s]+)\)", f.read_text(encoding="utf-8")):
            if ref in ("overzicht",) or ref.startswith("thema-") or ref.startswith("ga-"):
                continue
            fout = None
            if ref.startswith("slides-"):
                deck, _, nr = ref[7:].partition("/")
                if deck not in counts:
                    fout = "deck bestaat niet"
                elif nr and not (nr.isdigit() and 1 <= int(nr) <= counts[deck]):
                    fout = f"deck heeft {counts[deck]} slides"
            else:
                slug, _, sec = ref.partition("/")
                if slug not in sections:
                    fout = "artikel bestaat niet"
                elif sec and sec not in sections[slug]:
                    fout = "sectie bestaat niet"
            if fout:
                bad += 1
                print(f"Let op: {f.relative_to(ROOT)} linkt naar #{ref}: {fout}")
    return bad


def nl_datum(iso: str) -> str:
    j, m, d = (int(x) for x in iso.split("-"))
    return f"{d} {MAANDEN[m - 1]} {j}"


def wanneer(iso: str, tijd: str) -> str:
    """Dag 1 of Dag 2 met tijd, Vooraf voor alles daarvoor, anders de datum."""
    if iso in DAGEN:
        return f"{DAGEN[iso]} · {tijd}" if tijd else DAGEN[iso]
    if iso < min(DAGEN):
        return "Vooraf"
    return nl_datum(iso)


def write_hackathon(posts: list) -> None:
    """Zet de artikelen in de thema-modals van de hackathon-pagina."""
    if not HACKATHON.exists():
        print("Hackathon-pagina niet gevonden, modals niet bijgewerkt")
        return
    items = [{
        "titel": p["titel"],
        "datum": wanneer(p["datum"], p["tijd"]),
        "leestijd": p["leestijd"],
        "status": p["status"],
        "samenvatting": p["samenvatting"],
        "themas": p["themas"],
    } for p in posts]
    data = json.dumps(items, ensure_ascii=False, indent=2).replace("</", "<\\/")
    data = "\n".join("  " + line if i else line for i, line in enumerate(data.splitlines()))
    html = HACKATHON.read_text(encoding="utf-8")
    pattern = re.compile(r"(// ARTICLES:START[^\n]*\n).*?(\n\s*// ARTICLES:END)", re.S)
    if not pattern.search(html):
        sys.exit("index.html: ARTICLES-markers niet gevonden")
    html = pattern.sub(lambda m: f"{m.group(1)}  const ARTICLES = {data};{m.group(2)}", html, count=1)
    HACKATHON.write_text(html, encoding="utf-8")
    print(f"Hackathon-modals bijgewerkt: {len(items)} artikel(en)")


def main():
    themas = json.loads((ROOT / "themas.json").read_text(encoding="utf-8"))
    known = {t["slug"] for t in themas}
    posts = [parse(p) for p in sorted(POSTS.glob("*.md"))]
    for p in posts:
        unknown = [t for t in p["themas"] if t not in known]
        if unknown:
            sys.exit(f"{p['slug']}: onbekend thema {unknown}. Voeg het toe aan themas.json.")
    posts.sort(key=lambda p: (p["datum"], p["tijd"]), reverse=True)
    slugs = {p["slug"] for p in posts}
    decks = [parse_deck(d, slugs) for d in sorted(SLIDES.glob("*.md"))] if SLIDES.exists() else []
    for d in decks:
        unknown = [t for t in d["themas"] if t not in known]
        if unknown:
            sys.exit(f"slides/{d['slug']}: onbekend thema {unknown}. Voeg het toe aan themas.json.")
        if d["slug"] in slugs:
            sys.exit(f"slides/{d['slug']}: zelfde slug als een artikel, kies een andere naam")
    decks.sort(key=lambda d: (d["datum"], d["tijd"]), reverse=True)
    out = {"themas": themas, "posts": posts, "decks": decks}
    (ROOT / "posts.json").write_text(json.dumps(out, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")
    print(f"posts.json geschreven: {len(posts)} artikel(en), {len(decks)} slide-deck(s)")
    bad = check_refs(posts, decks)
    print(f"Verwijzingen gecontroleerd: {'alles klopt' if not bad else f'{bad} kapot'}")
    write_hackathon(posts)


if __name__ == "__main__":
    main()

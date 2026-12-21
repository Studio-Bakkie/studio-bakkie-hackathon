#!/usr/bin/env python3
"""Bouwt posts.json uit de markdown-bestanden in posts/, slides/ en instructies/.

Gebruik: python3 build.py
Leest de frontmatter van elk posts/*.md bestand, controleert de thema's
tegen themas.json en schrijft posts.json (nieuwste eerst).
Deze kopie hoort bij de Shareable Research-pagina en raakt de hackathon-pagina niet aan.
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
INSTRUCTIES = ROOT / "instructies"
AFSLUITERS = {"klaar als"}
STIJLEN = {"titel", "licht", "donker", "foam", "oranje", "cijfer", "hoofdstuk", "overzicht", "bord", "kanban"}
REQUIRED = ["titel", "datum", "themas", "samenvatting"]
DAGEN = {"2026-12-08": "Dag 1", "2026-12-09": "Dag 2"}


def eerdere_tijden() -> dict:
    """Tijden uit de bestaande posts.json, per (map, slug). Deze repo is een kopie zonder de oorspronkelijke
    git-geschiedenis; zo blijven de tijden uit de bronrepo staan."""
    try:
        data = json.loads((ROOT / "posts.json").read_text(encoding="utf-8"))
    except (OSError, ValueError):
        return {}
    mappen = {"posts": "posts", "decks": "slides", "instructies": "instructies"}
    return {(mappen[k], it["slug"]): it.get("tijd", "") for k in mappen for it in data.get(k, [])}


EERDER = eerdere_tijden()


def toegevoegd(path: Path, meta: dict) -> str:
    """Tijd van toevoegen (HH:MM): uit de frontmatter (tijd:), anders de tijd uit de bestaande posts.json,
    anders de eerste commit van het bestand."""
    if meta.get("tijd"):
        return meta["tijd"]
    if EERDER.get((path.parent.name, path.stem)):
        return EERDER[(path.parent.name, path.stem)]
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
        "outdated": meta.get("outdated", ""),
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
        "outdated": meta.get("outdated", ""),
        "slides": len(slides),
    }


def parse_instructie(path: Path, post_slugs: set) -> dict:
    """Een instructie: frontmatter plus stappen. Elke ##-kop is een stap, behalve ## Klaar als."""
    text = path.read_text(encoding="utf-8")
    m = re.match(r"^---\n(.*?)\n---\n(.*)$", text, re.S)
    if not m:
        sys.exit(f"instructies/{path.name}: geen frontmatter gevonden")
    meta = {}
    for line in m.group(1).splitlines():
        if ":" in line:
            key, val = line.split(":", 1)
            meta[key.strip()] = val.strip()
    for key in ["titel", "datum", "themas", "samenvatting"]:
        if not meta.get(key):
            sys.exit(f"instructies/{path.name}: veld '{key}' ontbreekt")
    koppen = re.findall(r"^## (.+)$", m.group(2), re.M)
    stappen = [k for k in koppen if k.strip().lower() not in AFSLUITERS]
    if not stappen:
        sys.exit(f"instructies/{path.name}: geen stappen gevonden (elke stap is een ##-kop)")
    artikel = meta.get("artikel", "")
    if artikel and artikel not in post_slugs:
        sys.exit(f"instructies/{path.name}: artikel '{artikel}' bestaat niet in posts/")
    return {
        "slug": path.stem,
        "titel": meta["titel"],
        "datum": meta["datum"],
        "tijd": toegevoegd(path, meta),
        "bijgewerkt": meta.get("bijgewerkt", meta["datum"]),
        "themas": [t.strip() for t in meta["themas"].split(",") if t.strip()],
        "samenvatting": meta["samenvatting"],
        "artikel": artikel,
        "outdated": meta.get("outdated", ""),
        "duur": meta.get("duur", ""),
        "nodig": [n.strip() for n in meta.get("nodig", "").split(",") if n.strip()],
        "stappen": len(stappen),
    }


def koppel_tools(items: list, folder: Path, tools: list, prefix: str = "") -> None:
    """Zet per item de tools die erin voorkomen: in titel of samenvatting, of minstens twee keer in de tekst.
    Een veld tools: in de frontmatter (komma-gescheiden slugs) gaat voor."""
    known = {t["slug"] for t in tools}
    for it in items:
        text = (folder / f"{it['slug']}.md").read_text(encoding="utf-8")
        m = re.match(r"^---\n(.*?)\n---\n(.*)$", text, re.S)
        handmatig = re.search(r"^tools:\s*(.+)$", m.group(1), re.M) if m else None
        if handmatig:
            gekozen = [t.strip() for t in handmatig.group(1).split(",") if t.strip()]
            onbekend = [t for t in gekozen if t not in known]
            if onbekend:
                sys.exit(f"{prefix}{it['slug']}: onbekende tool {onbekend}. Kies uit {sorted(known)}")
            it["tools"] = gekozen
            continue
        kop = f"{it['titel']} {it['samenvatting']}"
        body = m.group(2) if m else text
        it["tools"] = []
        for t in tools:
            pat = re.compile(r"(?<![\w-])(" + "|".join(re.escape(w) for w in t["termen"]) + r")(?![\w-])", re.I)
            if pat.search(kop) or len(pat.findall(body)) >= 2:
                it["tools"].append(t["slug"])


def slugify(text: str) -> str:
    """Zelfde regel als slugify() in index.html."""
    import unicodedata
    t = unicodedata.normalize("NFD", text.lower())
    t = "".join(c for c in t if unicodedata.category(c) != "Mn")
    return re.sub(r"[^a-z0-9]+", "-", t).strip("-")


def check_refs(posts: list, decks: list, instructies: list) -> int:
    """Meldt interne links naar artikelen, secties of slides die niet bestaan."""
    sections = {}
    for p in posts:
        body = (POSTS / f"{p['slug']}.md").read_text(encoding="utf-8")
        sections[p["slug"]] = {slugify(h) for h in re.findall(r"^## (.+)$", body, re.M)}
    counts = {d["slug"]: d["slides"] for d in decks}
    stappen = {i["slug"]: i["stappen"] for i in instructies}
    files = list(POSTS.glob("*.md"))
    for folder in (SLIDES, INSTRUCTIES):
        if folder.exists():
            files += list(folder.glob("*.md"))
    bad = 0
    for f in files:
        for ref in re.findall(r"\]\(#([^)\s]+)\)", f.read_text(encoding="utf-8")):
            if ref in ("overzicht",) or ref.startswith("thema-") or ref.startswith("ga-"):
                continue
            fout = None
            if ref.startswith("instructie-"):
                ins, _, nr = ref[11:].partition("/")
                if ins not in stappen:
                    fout = "instructie bestaat niet"
                elif nr and not (nr.isdigit() and 1 <= int(nr) <= stappen[ins]):
                    fout = f"instructie heeft {stappen[ins]} stappen"
            elif ref.startswith("slides-"):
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


def write_starter() -> None:
    """Stelt de startersets samen en schrijft per variant bestanden.txt en een JSON (pad, inhoud) voor starter.html.

    Algemeen: starter/multi-mind/. Learning Heroes: starter/multi-mind/ met daaroverheen
    starter/aanvulling-learning-heroes/ (zonder de paden in _verwijder.txt), geschreven naar
    starter/learning-heroes/multi-mind/. Bewerk de aanvulling, niet de samengestelde map.
    """
    import shutil
    st = ROOT / "starter"
    base = st / "multi-mind"
    if not base.exists():
        return
    extra = st / "aanvulling-learning-heroes"
    if extra.exists():
        doel = st / "learning-heroes" / "multi-mind"
        if doel.exists():
            shutil.rmtree(doel)
        shutil.copytree(base, doel)
        weg = (extra / "_verwijder.txt").read_text(encoding="utf-8").split() if (extra / "_verwijder.txt").exists() else []
        for w in weg:
            (doel / w).unlink(missing_ok=True)
        for f in sorted(extra.rglob("*")):
            if f.is_file() and not f.name.startswith("_"):
                t = doel / f.relative_to(extra)
                t.parent.mkdir(parents=True, exist_ok=True)
                shutil.copy2(f, t)
    varianten = [(base, st / "bestanden.txt", st / "starter.json")]
    if extra.exists():
        lh = st / "learning-heroes"
        varianten.append((lh / "multi-mind", lh / "bestanden.txt", st / "learning-heroes.json"))
    for bron, txt, js in varianten:
        files = sorted(f for f in bron.rglob("*") if f.is_file())
        paden = [f.relative_to(bron).as_posix() for f in files]
        txt.write_text("\n".join(paden) + "\n", encoding="utf-8")
        data = [{"pad": p, "inhoud": f.read_text(encoding="utf-8")} for p, f in zip(paden, files)]
        js.write_text(json.dumps(data, ensure_ascii=False, indent=1) + "\n", encoding="utf-8")
        print(f"{js.name} geschreven: {len(data)} bestand(en)")


THEMA_KLEUREN = {
    "#2A1D17": "var(--esp)", "#E4572E": "var(--accent)", "#C99A4B": "var(--label-goud)",
    "#7A8F5A": "var(--label-groen)", "#8A7262": "var(--esp-shadow)",
}
# Waar de prompts van de roadmap de instructies ophalen: de ruwe bestanden in deze openbare repo, zodat Claude ze kan lezen,
# ook als de site zelf achter een login staat (Cloudflare Access). De oude openbare kennisbank gaat uit.
PROMPT_BRON = "https://raw.githubusercontent.com/Studio-Bakkie/studio-bakkie-hackathon/main/shared/learning-heroes/"


def write_roadmap() -> None:
    """Leidt roadmap-data.js (alleen Learning Heroes: klein team, gemiddelde toegang) af van ai-roadmap/roadmap-data.js
    in de hackathonrepo (../../ai-roadmap vanuit shared/learning-heroes).

    Bewerk de inhoud daar, niet hier. Links naar de interne research vallen weg. In de export naar de
    kennisbankrepo ontbreekt die map; dan blijft de bestaande roadmap-data.js staan.
    """
    bron = ROOT.parent.parent / "ai-roadmap" / "roadmap-data.js"
    if not bron.exists():
        return
    s = bron.read_text(encoding="utf-8")
    start = s.index("window.ROADMAP = ") + len("window.ROADMAP = ")
    d = json.loads(s[start:s.rstrip().rindex(";")])
    G, T = "klein", "gemiddeld"
    combo = f"{G}-{T}"
    fits = lambda o: not o or ((not o.get("grootte") or G in o["grootte"]) and (not o.get("toegang") or T in o["toegang"]))
    houd = lambda o: {k: {kk: vv for kk, vv in v.items() if kk == (G if k == "grootte" else T)} for k, v in o.items()} if o else o
    d["grootte"] = {G: d["grootte"][G]}
    d["toegang"] = {T: d["toegang"][T]}
    d["snelkeuzes"] = [p for p in d.get("snelkeuzes", []) if p.get("grootte") == G and p.get("toegang") == T]
    d["ongebruikelijk"] = []
    d["rollen"] = houd(d["rollen"])
    stappen = []
    for x in d["stappen"]:
        if not fits(x.get("alleenVoor")):
            continue
        for k in ("links", "verdieping"):
            if k in x:
                x[k] = [l for l in x[k] if l.get("soort") != "research" and fits(l.get("alleenVoor"))]
                for l in x[k]:
                    l.pop("alleenVoor", None)
        x.pop("alleenVoor", None)
        for k in ("tips", "extraNodig"):
            if k in x:
                x[k] = houd(x[k])
        if isinstance(x.get("afgerondAls"), dict):
            a = x["afgerondAls"]
            x["afgerondAls"] = a.get(combo) or a.get(T) or a.get(G) or ""
        if "afgerondAlsExtra" in x:
            x["afgerondAlsExtra"] = {G: x["afgerondAlsExtra"][G]} if G in x["afgerondAlsExtra"] else {}
        if "rollenVoorProfiel" in x:
            x["rollenVoorProfiel"] = {k: v for k, v in x["rollenVoorProfiel"].items() if k == combo}
        stappen.append(x)
    zichtbaar = {x["id"] for x in stappen}
    for x in stappen:
        x["nodig"] = [n for n in x.get("nodig", []) if n in zichtbaar]
    d["stappen"] = stappen
    d["voorbeeldVoortgang"] = {k: v for k, v in d.get("voorbeeldVoortgang", {}).items() if k == combo}
    d["promptBron"] = PROMPT_BRON
    for t in d.get("thema", {}).values():
        t["kleur"] = THEMA_KLEUREN.get(t.get("kleur", "").upper(), t.get("kleur", ""))
    kop = "/* Afgeleid van ai-roadmap/roadmap-data.js door build.py: alleen Learning Heroes (klein team, gemiddelde toegang). Niet met de hand bewerken. */\n"
    (ROOT / "roadmap-data.js").write_text(kop + "window.ROADMAP = " + json.dumps(d, ensure_ascii=False, indent=2) + ";\n", encoding="utf-8")
    print(f"roadmap-data.js geschreven: {len(stappen)} stap(pen) voor Learning Heroes")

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
    deck_slugs = {d["slug"] for d in decks}
    instructies = [parse_instructie(i, slugs) for i in sorted(INSTRUCTIES.glob("*.md"))] if INSTRUCTIES.exists() else []
    for i in instructies:
        unknown = [t for t in i["themas"] if t not in known]
        if unknown:
            sys.exit(f"instructies/{i['slug']}: onbekend thema {unknown}. Voeg het toe aan themas.json.")
        if i["slug"] in slugs or i["slug"] in deck_slugs:
            sys.exit(f"instructies/{i['slug']}: zelfde slug als een artikel of deck, kies een andere naam")
    instructies.sort(key=lambda i: (i["datum"], i["tijd"]), reverse=True)
    tools = json.loads((ROOT / "tools.json").read_text(encoding="utf-8"))
    koppel_tools(posts, POSTS, tools)
    koppel_tools(decks, SLIDES, tools, "slides/")
    koppel_tools(instructies, INSTRUCTIES, tools, "instructies/")
    out = {"themas": themas, "tools": tools, "posts": posts, "decks": decks, "instructies": instructies}
    (ROOT / "posts.json").write_text(json.dumps(out, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")
    print(f"posts.json geschreven: {len(posts)} artikel(en), {len(decks)} slide-deck(s), {len(instructies)} instructie(s)")
    write_starter()
    write_roadmap()
    bad = check_refs(posts, decks, instructies)
    print(f"Verwijzingen gecontroleerd: {'alles klopt' if not bad else f'{bad} kapot'}")


if __name__ == "__main__":
    main()

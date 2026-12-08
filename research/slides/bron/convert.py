#!/usr/bin/env python3
"""Zet het AI Exploration-document om naar een deck in research/slides/.

Gebruik: python3 slides/bron/convert.py   (vanuit research/)
Bron:    slides/bron/studio-bakkie-ai-exploration.md
Uitvoer: slides/ai-exploration.md

Pas bij voorkeur de bron aan en draai dit script opnieuw, daarna build.py.
"""
import re
from pathlib import Path

HERE = Path(__file__).resolve().parent
SRC = HERE / "studio-bakkie-ai-exploration.md"
OUT = HERE.parent / "ai-exploration.md"

FIELDS = {
    "Slidecontent": "content",
    "Praatplaat": "praatplaat",
    "Extra context": "verdieping",
    "Extra context / stappen": "verdieping",
    "Succescriteria": "succes",
    "Bron": "bronnen",
    "Bronnen": "bronnen",
    "Discussie": "discussie",
}

text = SRC.read_text(encoding="utf-8")
body, _, appendix = text.partition("\n# Appendix")
lines = body.splitlines()

chapters, slides, cur = [], [], None
field = None
fence = False
for line in lines:
    if line.startswith("```"):
        fence = not fence
    if not fence:
        m = re.match(r"^# (\d\d) — (.+)$", line)
        if m:
            chapters.append({"nr": m.group(1), "titel": m.group(2).strip(), "slides": []})
            cur = None
            continue
        m = re.match(r"^## Slide (\d\d) — (.+)$", line)
        if m and chapters:
            cur = {"nr": m.group(1), "titel": m.group(2).strip(), "ch": chapters[-1], "content": [], "praatplaat": [],
                   "verdieping": [], "succes": [], "bronnen": [], "discussie": []}
            chapters[-1]["slides"].append(cur)
            slides.append(cur)
            field = None
            continue
        if cur is None:
            continue
        if line.strip() == "---":
            continue
        m = re.match(r"^\*\*([^*]+?):\*\*\s*(.*)$", line)
        if m and m.group(1) in FIELDS:
            field = FIELDS[m.group(1)]
            if m.group(2):
                cur[field].append(m.group(2))
            continue
    if cur is not None and field:
        cur[field].append(line)

def block(ls):
    t = "\n".join(ls).strip()
    return t[:1].upper() + t[1:] if t[:1].islower() else t

# Navigatietabel en dagindeling uit de kop van het document
nav_rows = re.findall(r"^\| ([^|]+?) \| (\d\d–\d\d) \| (\d) \|$", text, re.M)
day1 = re.search(r"\*\*Dag 1:\*\* (.+?)\. \*\*Dag 2:\*\*", text).group(1)
day2 = re.search(r"\*\*Dag 2:\*\* (.+?)\. Tijden", text).group(1)

out = []
out.append("""---
titel: AI Exploration: praatplaten voor de hackathon
datum: 2026-12-08
themas: agentic-tools, mcp-skills-hooks, design-naar-code, stackkeuze, context-engineering, samenwerken
samenvatting: 48 praatplaten om de hackathon mee te openen: van AI-landschap en Skills tot collectief geheugen, infrastructuur en een roadmap. Elke plaat heeft een visualisatie-idee, verdieping en een discussievraag.
---""")

slide_no = 0
def add(md):
    global slide_no
    slide_no += 1
    out.append(md.strip())
    return slide_no

add("""<!-- stijl: titel -->
# Building an AI-powered organization

Van individuele productiviteit naar collectieve intelligentie. Zelfstandig leesbare praatplaten voor Lars en Mike: bij elke plaat staat een visualisatie-idee, verdieping en een discussievraag.

De architecturen zijn voorstellen, geen geteste implementaties. Productfuncties en abonnementen kunnen wijzigen; controleer de gekoppelde documentatie voor aanschaf of implementatie.""")

# Overzicht: index wordt pas na de hoofdstukken bekend, dus placeholder
overview_idx = len(out)
add("OVERVIEW")
OVERVIEW_NO = slide_no

ch_slide = {}
nr_idx = {}
for ch in chapters:
    rng = f"{ch['slides'][0]['nr']} tot {ch['slides'][-1]['nr']}"
    day = next((d for n, r, d in nav_rows if r.startswith(ch['slides'][0]['nr'])), "")
    first = slide_no + 2
    items = "\n".join(f"- [{s['nr']} {s['titel']}](#ga-{first + i})" for i, s in enumerate(ch["slides"]))
    n = add(f"""<!-- stijl: hoofdstuk; nr: {ch['nr']} -->
# {ch['titel']}

Slides {rng}{f' · dag {day}' if day else ''}

{items}""")
    ch_slide[ch["nr"]] = n
    for s in ch["slides"]:
        parts = [f"<!-- stijl: licht; hoofdstuk: {ch['nr']} {ch['titel']}; nr: {s['nr']} -->", f"## {s['titel']}", "", block(s["content"])]
        if s["praatplaat"]:
            parts += ["", "### Praatplaat", "", block(s["praatplaat"])]
        if s["verdieping"] or s["succes"]:
            parts += ["", "### Verdieping", "", block(s["verdieping"])]
            if s["succes"]:
                parts += ["", "**Succescriteria:** " + block(s["succes"])]
        if s["bronnen"]:
            parts += ["", "### Bronnen", "", block(s["bronnen"])]
        if s["discussie"]:
            parts += ["", "### Discussie", "", block(s["discussie"])]
        nr_idx[s["nr"]] = add("\n".join(parts))

rows = "\n".join(f"| [{ch['nr']} {ch['titel']}](#ga-{ch_slide[ch['nr']]}) | {ch['slides'][0]['nr']} tot {ch['slides'][-1]['nr']} | {next((d for n, r, d in nav_rows if r.startswith(ch['slides'][0]['nr'])), '')} |" for ch in chapters)
d1 = "\n".join(f"- {x.strip()}" for x in day1.split(";"))
d2 = "\n".join(f"- {x.strip()}" for x in day2.split(";"))
OVERVIEW_TPL = f"""<!-- stijl: overzicht -->
## Overzicht

| Thema | Slides | Dag |
| --- | --- | --- |
{rows}

### Dag 1

{d1}

### Dag 2

{d2}

Tijden zijn indicatief; kies de platen die je nodig hebt. De uitkomsten van de exploratiemap staan op [slide BORDNO](#ga-BORDNO)."""

# Uitkomsten van de exploratiemap (post-its van dag 1), met foto in slides/img/
g = lambda nr: f"#ga-{nr_idx[nr]}"
BORD_NO = add(f"""<!-- stijl: bord -->
## Uitkomsten exploratiemap

Wat halen we uit deze hackathon dat ons als ontwerpers in onze huidige banen meerwaarde geeft? Het doel: deze onderdelen samenbrengen in een landingspagina voor Studio Bakkie, inclusief het brein.

![De exploratiemap met post-its](slides/img/exploratiemap.jpg)

#### Workflow en tools

- Beste workflow voor het developen van sites of apps
- Per product: de meest efficiënte workflow en toolbase, en de goedkoopste aanpak
- Zelf bouwen of tools gebruiken?
- Inspirational concepting workflow
- Een MCP-stack voor designinspiratie, zoals Mobbin

#### Van design naar live

- Figma MCP naar AI naar live, en weer terug
- Figma en Claude voor design, GitHub en Copilot naar live
- Figma en website lopen uit elkaar: updates zijn niet consistent
- Van CMS naar een (visuele) builder

#### Stack en techniek

- Stacki (Astro) als basis
- GitHub Actions naar MCP, met oog op budget
- skills.md en instructions.md inzetten
- Tokenoptimalisatie
- Veiligheid: testen op een preview of op live

#### Organisatie

- Shared organisational memory: structuren
- White label: design system, CRM en datadashboard

### Toelichting

#### Het doel

De post-its beantwoorden één vraag: wat levert dit ons als ontwerpers op in ons huidige werk? Het tastbare eindproduct is een landingspagina voor Studio Bakkie waarin alle onderdelen samenkomen, inclusief het brein: het gedeelde geheugen uit [hoofdstuk 05](#ga-{ch_slide['05']}).

#### Workflow en tools

De rode draad is kiezen per product in plaats van één stack voor alles. Leg per type product vast welke workflow het snelst is, welke tools erbij horen en wat het per maand kost. Zelf bouwen of tools gebruiken is daarmee geen principekeuze maar een rekensom: bouwtijd en onderhoud tegenover abonnementen.

Concepting en inspiratie verdienen een eigen stap vóór het bouwen. Open vraag: kunnen we een inspiratiebron als Mobbin via MCP aansluiten, of blijft dat handwerk? Zie [Choosing the right intelligence]({g('07')}) en [Astro vs. Webflow vs. Next.js]({g('23')}).

#### Van design naar live

Twee routes kwamen op tafel: Figma MCP naar AI naar live, en Figma met Claude voor het ontwerp en GitHub met Copilot naar productie. Het knelpunt zit in de terugweg: verandert de website, dan loopt Figma achter en zijn updates niet meer consistent.

Spreek af wat de bron is, bijvoorbeeld design tokens in code als waarheid die terug naar Figma gaan. Een CMS of visuele builder laat klanten zelf wijzigen zonder die keten te breken. Zie [Figma to Astro]({g('24')}) en [CMS, rendering & content management]({g('25')}).

#### Stack en techniek

Stacki (Astro) is de voorlopige basis; het onderzoek staat in het [Stacki-artikel](#stacki-astro-claude). GitHub Actions kunnen checks en deploys automatiseren. De vraag is welke stappen een agent via MCP mag aansturen en wat dat aan runtime en tokens kost.

Een skills.md en instructions.md leggen vast hoe wij werken, zodat de agent minder hoeft te raden en minder tokens verbruikt. Veiligheid: eerst testen op een preview-omgeving, nooit direct op live. Zie [Teach AI how we work]({g('08')}) en [Local to production]({g('26')}).

#### Organisatie

Een gedeeld geheugen voorkomt dat kennis in losse chats verdwijnt. De structuur (mappen, eigenaarschap, review) is belangrijker dan de tool. White label is het model daarachter: een herbruikbaar design system, CRM en datadashboard die we per klant opnieuw inzetten. Zie [Single Source of Truth]({g('28')}) en [Reusable Organization Starter Kit]({g('44')}).""")
out[overview_idx] = OVERVIEW_TPL.replace("BORDNO", str(BORD_NO))
print("bord-slide:", BORD_NO)

templates = re.findall(r"^## ([A-G])\. (.+)$", appendix, re.M)
items = "\n".join(f"- **{k}.** {t}" for k, t in templates)
add(f"""<!-- stijl: donker -->
## Appendix: praktische templates

Geen extra slides, wel bruikbaar tijdens de sessies. De volledige templates staan in het [bronbestand](slides/bron/studio-bakkie-ai-exploration.md).

{items}""")

OUT.write_text(out[0] + "\n\n" + "\n\n---\n\n".join(out[1:]) + "\n", encoding="utf-8")
print(f"{OUT.name}: {slide_no} slides, {len(chapters)} hoofdstukken, {len(slides)} praatplaten")

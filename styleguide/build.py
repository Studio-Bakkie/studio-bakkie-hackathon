#!/usr/bin/env python3
"""Haalt alle iconen uit de hackathon- en research-pagina en zet ze in de styleguide.

Draai na elke wijziging aan een icoon: python3 styleguide/build.py
Het schrijft het blok tussen // ICONS:START en // ICONS:END in styleguide/index.html.
"""
import json
import re
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
HACK = (ROOT / "index.html").read_text()
RES = (ROOT / "research" / "index.html").read_text()
SG_PATH = ROOT / "styleguide" / "index.html"

# Research: const ICONS = {...json...};
m = re.search(r"const ICONS = (\{.*?\});\n", RES)
assert m, "ICONS niet gevonden in research/index.html"
themes = json.loads(m.group(1))

# Hackathon: const ICONS = { key: '<svg-inhoud>', ... };
m = re.search(r"const ICONS = \{\n(.*?)\n  \};", HACK, re.S)
assert m, "ICONS niet gevonden in index.html"
hack = dict(re.findall(r"^\s+([\w-]+): '(.*)',?$", m.group(1), re.M))
assert hack, "geen iconen gelezen uit index.html"

m = re.search(r"const BLOCK_ICON = \[(.*?)\];", HACK)
blocks = re.findall(r"'([\w-]+)'", m.group(1)) if m else []

THEME_NAMES = {
    "gedeeld-geheugen": "Eén gedeeld geheugen",
    "drie-lagen": "Drie lagen kennis",
    "kennisflow": "Kennis die vanzelf stroomt",
    "reviewen-github": "Samen reviewen via GitHub",
    "ai-zoals-wij": "AI die werkt zoals wij",
    "idee-naar-live": "Van idee naar live",
    "ontwerpen-met-ai": "Ontwerpen met AI",
    "kennis-delen": "Kennis delen en leesbaar maken",
}

seen = set()
def group(items):
    out = []
    for key, paths in items:
        if paths in seen:
            continue
        seen.add(paths)
        out.append([key, paths])
    return out

sets = [
    {"naam": "Thema's", "waar": "Themakaarten, research-tags, tegels", "icons": group((k, v) for k, v in themes.items())},
    {"naam": "Programmablokken", "waar": "Dag 1-tijdlijn en blok-modal", "icons": group((k, hack[k]) for k in blocks if k in hack)},
    {"naam": "Onderdelen en agenda", "waar": "Thema-modals, agendatabel, chips", "icons": group((k, v) for k, v in hack.items())},
]
payload = {"names": THEME_NAMES, "sets": sets}
js = "const ICON_SETS = " + json.dumps(payload, ensure_ascii=False).replace("</", "<\\/") + ";"

sg = SG_PATH.read_text()
new, n = re.subn(r"(// ICONS:START).*?(\n\s*// ICONS:END)", lambda mm: mm.group(1) + "\n  " + js + mm.group(2), sg, flags=re.S)
assert n == 1, "markers ICONS:START/END niet gevonden in styleguide/index.html"
SG_PATH.write_text(new)
total = sum(len(s["icons"]) for s in sets)
print(f"Styleguide bijgewerkt: {total} iconen in {len(sets)} groepen.")

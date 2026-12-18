# Studio Bakkie hackathon

Statische pagina's voor de tweedaagse hackathon van Studio Bakkie. Geen build-stap nodig, behalve voor de research-artikelen.

| Map | Pagina | Artifact |
| --- | --- | --- |
| `/` | Hackathon: doel, thema's, dag 1, dag 2, vooraf | https://claude.ai/artifact/Um3tXNYQaHBYX9oRaWoWUX |
| `research/` | Research findings per thema, kennis in slides en instructies | https://claude.ai/artifact/6j82HC6PqmxUWoZMYu9mha |
| `styleguide/` | Kleuren, typografie, componenten, iconen en patronen | https://claude.ai/artifact/TVDWCUwzG6T22Yj8qubJ27 |
| `skills/` | Alle Claude-skills voor de Multi-Mind per categorie, met installatieprompt | (alleen op GitHub Pages) |
| `samenvatting/` | De acht thema's van de hackathon: wat we deden, waar we staan en wat openstaat | (alleen op GitHub Pages) |
| `ai-roadmap/` | Klikbare routekaart van pilot tot opschalen, per profiel (grootte x toegangseisen). Alle inhoud staat in `ai-roadmap/roadmap-data.js`, uitleg in `ai-roadmap/README.md` | (alleen op GitHub Pages) |
| `shared/` | Shared: een kennisbank per bedrijf (white-label), te kiezen in de dropdown Shared. Nu: `shared/learning-heroes/` (AI Harnas). Thema's in `shared/thema/`, uitleg in `shared/README.md`. `shareable/` verwijst alleen nog door | (alleen op GitHub Pages) |

De skills-data staan in `skills/index.html` in de arrays `CATS` en `PLUGINS`. Pas daar een skill, label (kern, handig, optioneel) of installatieregel aan, en werk de prompt onderaan dezelfde pagina mee bij.

Overige mappen:

- `icons/`: de acht thema-iconen als losse SVG's
- `og/`: bron van de preview-afbeelding `thumb.png`

## Lokaal bekijken

```bash
python3 -m http.server 8768
```

Open daarna http://localhost:8768.

## Research-artikel toevoegen

Zie `research/CLAUDE.md`. Kort: zet een markdown-bestand in `research/posts/` en draai:

```bash
cd research && python3 build.py
```

Dat schrijft `posts.json` en werkt de artikelen in de thema-modals van de hackathon-pagina bij. Slide-decks staan in `research/slides/`, instructies (alleen de acties uit een artikel, om af te vinken) in `research/instructies/`. Zie `research/CLAUDE.md`.

## Styleguide bijwerken

Na een nieuw of gewijzigd icoon op een van de pagina's:

```bash
python3 styleguide/build.py
```

Dat haalt alle iconen uit `index.html` en `research/index.html` en zet ze in de styleguide.

## Publiceren

De site staat op GitHub Pages en wordt bij elke push naar `main` opnieuw gepubliceerd. Daar linken de pagina's naar elkaar binnen de site.

Daarnaast staan de pagina's als artifacts op claude.ai. Na een wijziging publiceert Claude ze opnieuw vanuit deze map.

## Link-previews

Elke pagina heeft Open Graph-tags met een eigen afbeelding (1200x630) in `og/`. De bron is `og/og.html` (variant via `?p=hackathon|research|styleguide`). Na een wijziging, met de lokale server op poort 8768:

```
python3 og/render.py
```

Dat schrijft `og/<pagina>.png` en kopieert ze als `thumb.png` voor de artifacts.

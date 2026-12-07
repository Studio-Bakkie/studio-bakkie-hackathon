# Studio Bakkie hackathon

Statische pagina's voor de tweedaagse hackathon van Studio Bakkie. Geen build-stap nodig, behalve voor de research-artikelen.

| Map | Pagina | Artifact |
| --- | --- | --- |
| `/` | Hackathon: doel, thema's, dag 1, dag 2, vooraf | https://claude.ai/artifact/Um3tXNYQaHBYX9oRaWoWUX |
| `research/` | Research findings per thema | https://claude.ai/artifact/6j82HC6PqmxUWoZMYu9mha |
| `styleguide/` | Kleuren, typografie en componenten | https://claude.ai/artifact/TVDWCUwzG6T22Yj8qubJ27 |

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

Dat schrijft `posts.json` en werkt de artikelen in de thema-modals van de hackathon-pagina bij.

## Publiceren

De pagina's staan als artifacts op claude.ai. Na een wijziging publiceert Claude ze opnieuw vanuit deze map.

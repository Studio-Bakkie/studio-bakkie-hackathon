# Shareable Research

Een deelbare versie van de research-pagina, voor mensen buiten het team. Zelfde opmaak en werkwijze als `../research/`: lees `../research/CLAUDE.md` voor frontmatter, slides, instructies, tools en interne links. Draai na elke wijziging `python3 build.py`.

## Wat hier anders is

- Neutraal: geen namen van de organisatie of collega's, geen websiteprojecten, klanten of stackkeuzes. Schrijf "het team" of "een collega". Voorbeelden mogen over leertrajecten gaan.
- Onderwerp: gedeeld AI-geheugen (Multi-Mind), Knowledge Pull, Push en Review, meerdere AI-tools op één bron, en GitHub.
- Afbeeldingen alleen uit `slides/img/` in deze map. De diagrammen zijn opnieuw gemaakt zonder namen of logo's; gebruik geen afbeeldingen uit `../research/slides/img/` zonder ze eerst te bekijken.
- Geen links naar de hackathon-, skills- of styleguide-pagina's.
- `build.py` werkt de hackathon-pagina niet bij.
- Datums staan als datum op de kaarten, niet als "Dag 1".

## Publiceren

Gedeeld als claude.ai-artifact (`97a6be72-3665-40ed-bf5c-4f4df4c8b4f3`), zodat de link geen organisatienaam bevat. Publiceer `index.html`, `posts.json`, `themas.json`, `tools.json` en de bestanden in `posts/`, `slides/` (met `slides/img/`) en `instructies/`. Niet `CLAUDE.md` of `build.py`.

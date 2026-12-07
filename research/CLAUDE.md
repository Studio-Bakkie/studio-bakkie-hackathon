# Research findings Studio Bakkie

Deze map is de bron van de research-pagina. Elk artikel is een markdown-bestand in `posts/`. De pagina (`index.html`) leest `posts.json` en de markdown-bestanden zelf.

## Een nieuw artikel toevoegen

1. Maak `posts/<slug>.md`. De slug bestaat uit kleine letters, cijfers en koppeltekens, bijvoorbeeld `claude-code-vs-codex`.
2. Begin met deze frontmatter (elk veld op een eigen regel, geen aanhalingstekens):

```
---
titel: Korte, duidelijke titel
datum: 2026-12-08
bijgewerkt: 2026-12-08
themas: stackkeuze, agentic-tools
samenvatting: Eén of twee zinnen die op de overzichtspagina staan.
bron: https://link-naar-origineel (optioneel)
status: lopend | afgerond
---
```

3. Gebruik voor `themas` alleen slugs uit `themas.json`. Een nieuw thema voeg je eerst daar toe.
4. Schrijf de inhoud in gewone markdown: `##` voor secties, lijsten, tabellen, `- [ ]` voor open vragen. Geen `#` (de titel komt uit de frontmatter).
5. Draai `python3 build.py`. Dat controleert de velden, schrijft `posts.json` en werkt de artikelenlijst in de thema-modals van de hackathon-pagina (`../index.html`) bij. Pas die lijst nooit met de hand aan.

## Een bestaand artikel aanvullen

- Voeg nieuwe bevindingen toe onder de passende sectie, of maak een nieuwe `##`-sectie.
- Zet `bijgewerkt` op de datum van vandaag.
- Voeg onderaan in `## Logboek` een regel toe: `- **JJJJ-MM-DD:** wat er is toegevoegd.`
- Vink beantwoorde open vragen af (`- [x]`) en schrijf het antwoord erbij.
- Draai daarna `python3 build.py`.

## Schrijfregels

- Nederlands, kort en feitelijk. Geen em-dashes, geen emoji.
- Elke claim met een bron als link. Markeer claims van een leverancier zelf als zodanig.
- Wat niet bevestigd is, staat onder `## Open vragen`.

## Publiceren

De pagina staat als artifact op claude.ai. Na een wijziging publiceer je opnieuw: `index.html`, `posts.json`, `themas.json` en alle bestanden in `posts/`, onder hetzelfde pad.

Publiceer daarna ook de hackathon-pagina opnieuw (`../index.html`, artifact `e0cd3fec-72e5-4245-9b9f-90b9416ed3f0`, staat publiek), zodat de modals de nieuwe artikelen tonen.

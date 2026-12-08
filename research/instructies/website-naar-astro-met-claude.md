---
titel: Een bestaande website naar Astro omzetten met Claude Code en Stacki
datum: 2026-12-08
themas: stackkeuze, design-naar-code, agentic-tools, kwaliteit-oplevering
samenvatting: Laat Claude Code een bestaande website pagina voor pagina naar Astro omzetten, op een eigen branch, en verfijn het resultaat visueel in Stacki.
artikel: astro-stacki-migration
duur: Een dagdeel voor de pilot
nodig: Projectrepository van de website, Claude Code, Node.js 22 of hoger, Stacki, GitHub CLI
---

## Installeer de tools

- Controleer je Node-versie. Je hebt v22 of hoger nodig; oneven versies zoals v23 werken niet.

```bash
node -v
```

- Download Stacki via [stacki.build](https://stacki.build/) en installeer de app.
- Zorg dat de projectrepository van de website gecloned is in `~/StudioBakkie/`. Zo niet: volg [Een GitHub-repository clonen](#instructie-github-repository-clonen).

## Koppel de Astro-documentatie aan Claude

- Voeg de officiële Astro-docs toe als MCP-server, zodat Claude de actuele syntax gebruikt:

```bash
claude mcp add --transport http astro-docs https://mcp.docs.astro.build/mcp
```

- Start Claude in de projectrepository:

```bash
cd ~/StudioBakkie/project-client-a
claude
```

- Typ `/mcp` en controleer dat `astro-docs` verbonden is.

## Laat Claude het origineel analyseren

- Plak:

```prompt
Haal de laatste main op en maak branch migratie/astro. Wijzig nog geen bestaande bestanden.
Lees de relevante Organizational Mind- en Project Mind-context.
Analyseer deze website: routes, componenten, styling, assets, CMS, formulieren, interacties, API's en SEO.
Schrijf de analyse naar project-mind/inbox/astro-migratie-analyse.md, met per onderdeel de verwachte complexiteit (laag, gemiddeld, hoog).
```

- Lees de analyse. Staan er onderdelen op hoog, zoals authenticatie of een database? Bespreek eerst met het team of Astro de juiste basis is.
- Maak referentiescreenshots van de belangrijkste pagina's, op desktop en mobiel.

## Maak het Astro-project

- Open een tweede terminal in de repository en start de wizard:

```bash
npm create astro@latest
```

- Geef als map `./astro` op. Het origineel blijft zo onaangeroerd naast het nieuwe project staan.
- Kies het lege startproject en laat de wizard de dependencies installeren.

> **Let op:** werk alleen op de branch `migratie/astro`. Publiceer niets voordat de review klaar is.

## Laat Claude een migratieplan maken

- Plak in Claude:

```prompt
Maak een migratieplan om deze website naar het Astro-project in ./astro te zetten,
met toekomstige visuele bewerking in Stacki als doel.

Behoud design, content, routes en functionaliteit.
Gebruik herbruikbare Astro-componenten, centrale layouts en CSS-designvariabelen,
semantische HTML, TypeScript waar nuttig en minimale noodzakelijke browser-JavaScript.
Houd rekening met responsive design, accessibility en Stacki-bewerkbaarheid.
Geef per bestaand onderdeel aan waar het in Astro terechtkomt: pagina, layout, component of style.
Meld onderdelen die herimplementatie vereisen.
Toon het plan en voer nog niets uit.
```

- Controleer de mapping. Klopt hij? Typ `akkoord`.

## Zet eerst één pagina om

- Plak:

```prompt
Zet eerst één representatieve pagina om, bijvoorbeeld de homepage, met de gedeelde header, footer en layout.
Start daarna de dev-server en vertel me op welke URL ik hem kan bekijken.
```

- Open de pagina naast het origineel en vergelijk met je referentiescreenshots, ook op mobiel.
- Geef Claude de verschillen terug tot de pagina klopt.
- Laat Claude committen: `Commit deze pagina met een duidelijke boodschap.`

## Zet de overige pagina's om

- Plak:

```prompt
Zet de overige pagina's om volgens het plan, met de componenten van de eerste pagina.
Werk per pagina en commit na elke pagina.
Test formulieren, interacties en links, en draai npm run build in ./astro voordat je klaar meldt.
```

- Loop elke pagina door in de browser en vergelijk met het origineel.

## Open het project in Stacki

- Stop de Claude-sessie of laat hem wachten.
- Open in Stacki de map `~/StudioBakkie/project-client-a/astro`.
- Controleer of alle pagina's laden.
- Noteer welke onderdelen je visueel kunt bewerken en welke alleen in code.

> **Let op:** niet iedere Astro-constructie is visueel bewerkbaar. Wat niet werkt, laat je Claude vereenvoudigen; het hoeft niet in Stacki.

## Verfijn in Stacki en bouw verder met Claude

- Pas in Stacki spacing, typografie, kleuren en responsive gedrag aan.
- Commit je wijzigingen in het Git-paneel van Stacki.
- Ga terug naar Claude en plak:

```prompt
Lees de laatste commits uit Stacki en bouw daarop verder. Overschrijf geen visuele aanpassingen zonder het te melden.
```

> **Let op:** bewerk nooit tegelijk hetzelfde bestand in Stacki en Claude. Commit voordat je van tool wisselt.

## Valideer de conversie

- Draai in `./astro`:

```bash
npm run build
npm run preview
```

- Test de productiepreview op desktop en mobiel: content, URL's, formulieren, interacties en SEO.
- Laat Claude de checklist uit het artikel nalopen:

```prompt
Loop de validatiechecklist uit het artikel astro-stacki-migration na voor dit project en meld per punt of het klopt.
```

## Deel via een pull request

- Plak in Claude:

```prompt
Push branch migratie/astro en open een pull request met een samenvatting, wat nog herimplementatie nodig heeft en hoe je de preview test.
```

- Vraag een collega om de diff en de preview te beoordelen.
- Zet de bevindingen uit de pilot in je Knowledge Push naar `inbox/` van de Organizational Mind. Zie [Multi-Mind inrichten](#instructie-multi-mind-inrichten).

## Klaar als

- Design, content en URL's komen overeen met het origineel.
- Componenten zijn herbruikbaar en waar mogelijk visueel bewerkbaar in Stacki.
- Responsive gedrag en toegankelijkheid zijn gecontroleerd.
- Formulieren, interacties, CMS en SEO werken.
- `npm run build` slaagt en de productiepreview is getest.
- Claude bouwt verder op wijzigingen uit Stacki.
- De pull request staat open en is beoordeeld voordat er iets live gaat.

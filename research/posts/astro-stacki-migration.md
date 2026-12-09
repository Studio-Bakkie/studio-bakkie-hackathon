---
titel: Stacki & Astro: van bestaande website naar visueel bewerkbare code
datum: 2026-12-08
bijgewerkt: 2026-12-09
themas: stackkeuze, design-naar-code, agentic-tools, kwaliteit-oplevering
samenvatting: Wat Astro-code is, hoe Stacki deze visueel toegankelijk maakt en hoe we met Claude Code een bestaande website gecontroleerd migreren naar Astro.
bron: https://docs.astro.build/en/basics/astro-components/
status: lopend
---

Astro, Stacki en Claude Code vormen samen een hybride developmentworkflow: AI ontwikkelt de technische basis, wij verfijnen het ontwerp visueel en de code blijft in onze eigen repository. Dit artikel vervolgt het [onderzoek naar Stacki, Astro en Claude](#stacki-astro-claude).

Begin je een nieuwe site in plaats van een bestaande om te zetten? Zie [Lumos & Stacki: van starter naar eigen merkidentiteit](#lumos-astro-stacki).

## Wat zijn Astro en Stacki?

Astro is een open-source webframework voor componentgebaseerde websites. Stacki is een visuele editor boven op Astro-projecten. Claude Code kan de bronbestanden ontwikkelen en onderhouden. Dezelfde lokale codebase vormt de basis voor alle drie de tools; GitHub verzorgt versiebeheer en review.

![Claude Code en Stacki werken met dezelfde lokale Astro-codebase, die via GitHub wordt beheerd.](../slides/img/astro-stacki-codebase.webp)

## Wat voor taal is Astro?

Astro is geen nieuwe programmeertaal, maar een framework met een eigen componentformaat (`.astro`). De syntax is gebaseerd op HTML met JavaScript- of TypeScript-expressies en CSS. Voor iemand met HTML-, CSS- of Webflow-ervaring is de opbouw herkenbaar.

| Technologie | Functie |
| --- | --- |
| HTML | Structuur en semantiek |
| CSS | Styling en responsive layouts |
| JavaScript | Logica en interacties |
| TypeScript | Types en foutcontrole |
| Astro | Componenten, templates, routing en rendering |

Een component kan logica, markup en styling bevatten:

```astro
---
const title = "Studio Bakkie";
const subtitle = "Digital experiences";
---
<section class="hero">
  <h1>{title}</h1>
  <p>{subtitle}</p>
</section>
<style>
  .hero {
    padding: 80px 24px;
    background: #f4ede2;
    text-align: center;
  }
</style>
```

![Een Astro-component bestaat uit frontmatter, HTML-template en CSS; het resultaat is een weergegeven hero.](../slides/img/astro-component-anatomy.webp)

Astro voert de frontmatter uit tijdens de build of op de server, niet in de browser. Voor browserinteracties gebruiken we scripts of interactieve componenten, bijvoorbeeld met React, Vue of Svelte.

## Waar lijkt Astro op?

| Technologie | Overeenkomst |
| --- | --- |
| HTML en CSS | Herkenbare webstandaarden |
| React | Componenten, props en JSX-achtige expressies |
| Vue | Logica, markup en styling in één bestand |
| Next.js | File-based routing en server-side rendering |
| Webflow | Herbruikbare componenten, classes en designvariabelen |

Astro-componenten genereren standaard HTML zonder een eigen client-side runtime. Dat past goed bij marketingsites, portfolio's en blogs. Voor complexe interactieve applicaties beoordelen we eerst of Astro de juiste basis is.

## Wat voegt Stacki toe?

Stacki biedt een visuele laag om ondersteunde Astro-code te bewerken: layout, spacing, typografie, kleuren, componenten en responsive weergave. Wijzigingen vinden plaats in de lokale projectbestanden. Zie [Stacki](https://stacki.build/).

Niet iedere Astro-constructie is automatisch visueel bewerkbaar. Complexe onderdelen kunnen codebewerking vereisen. Test daarom de visuele bewerkbaarheid vroeg in de migratie. 

## Een bestaande website converteren naar Astro

Het doel is behoud van het oorspronkelijke ontwerp, content, routes en functionaliteit, met een onderhoudbare Astro-structuur.

![Migratie van bestaande website via Claude-audit, Astro-conversie, Stacki en kwaliteitscontrole.](../slides/img/astro-migration-workflow.webp)

### Stap 1. Analyseer en bescherm het origineel

Laat Claude Code eerst de bestaande repository analyseren: routes, componenten, styling, assets, CMS, formulieren, interacties, API's en SEO. Maak referentiescreenshots en werk op een aparte migratiebranch. Behoud de originele versie.

### Stap 2. Initialiseer Astro

Maak in een afzonderlijke migratieomgeving een Astro-project met `npm create astro@latest`. Laat Claude de bestaande onderdelen mappen naar de nieuwe structuur.

![Voorbeelden van component mapping: HTML naar Astro-pagina's, gedeelde headers naar componenten, templates naar layouts en CSS naar styles.](../slides/img/astro-component-mapping.webp)

### Stap 3. Laat Claude de conversie uitvoeren

Gebruik deze prompt in Claude Code:

```prompt
Analyseer dit bestaande websiteproject en maak een migratieplan naar Astro,
met toekomstige visuele bewerking in Stacki als doel.

Lees relevante Organizational Mind- en Project Mind-context.
Behoud design, content, routes en functionaliteit.
Gebruik herbruikbare Astro-componenten, centrale layouts en CSS-designvariabelen,
semantische HTML, TypeScript waar nuttig en minimale noodzakelijke browser-JavaScript.
Houd rekening met responsive design, accessibility en Stacki-bewerkbaarheid.
Converteer eerst één representatieve pagina en vergelijk met het origineel.
Test de functionaliteit en productiebuild voordat je de overige pagina's omzet.
Meld onderdelen die herimplementatie vereisen.
Werk op een migratiebranch en publiceer niets zonder goedkeuring.
```

### Stap 4. Open het resultaat in Stacki

Open de nieuwe lokale Astro-projectmap in Stacki. Controleer of de pagina's worden geladen en welke onderdelen visueel bewerkbaar zijn. Verfijn styling en responsive gedrag; laat Claude daarna voortbouwen op de gewijzigde bestanden. Bewerk niet gelijktijdig hetzelfde bestand in beide tools.

### Stap 5. Valideer de conversie

- [ ] Design, content en URL's komen overeen met het origineel.
- [ ] Componenten zijn herbruikbaar en waar mogelijk visueel bewerkbaar.
- [ ] Responsive gedrag en toegankelijkheid zijn gecontroleerd.
- [ ] Formulieren, interacties, CMS en SEO werken.
- [ ] `npm run build` slaagt en de productiepreview is getest.
- [ ] Claude kan verder werken op Stacki-wijzigingen.
- [ ] Git-diff en previewdeployment zijn beoordeeld voor publicatie.

## Wat kan automatisch worden geconverteerd?

| Onderdeel | Indicatieve complexiteit |
| --- | --- |
| Statische HTML en CSS | Laag |
| Herbruikbare websitecomponenten | Laag |
| Webflow-code-export | Gemiddeld |
| Animaties en interacties | Gemiddeld |
| CMS en dynamische content | Gemiddeld tot hoog |
| Authenticatie, databases en applicatielogica | Hoog |

Een Webflow-export bevat niet noodzakelijk alle CMS- en platformfunctionaliteit. Bij WordPress en complexe React- of Next.js-applicaties is vaak een afzonderlijke migratie van content, backend en dynamische functionaliteit nodig. Een conversie is geen gegarandeerde één-klikactie.

## Integratie met Multi-Mind V1

Na een geslaagde pilot leggen we de gevalideerde bevindingen en procedure vast in onze Organizational Mind. Nieuwe voorstellen gaan eerst naar `inbox/`.

![Gevalideerde migratiekennis wordt verdeeld over standards, workflows, skills en knowledge binnen de Organizational Mind.](../slides/img/astro-multi-mind.webp)

Voorbeeldbestanden: `standards/astro-development.md`, `workflows/website-migration.md`, `skills/astro-migration/SKILL.md` en `knowledge/astro-stacki-findings.md`. Klantspecifieke kennis blijft in `project-mind/` binnen de betreffende projectrepository.

## Conclusie

Astro biedt technische vrijheid, Stacki visuele controle en Claude Code ondersteunt de ontwikkeling en conversie. De eerste pilot moet aantonen dat de combinatie in beide richtingen werkt: Claude-code in Stacki bewerken en vervolgens met Claude verder ontwikkelen.

**AI-powered development. Visual design control. Full code ownership.**

Bronnen: [Astro Components](https://docs.astro.build/en/basics/astro-components/), [Astro Syntax](https://docs.astro.build/en/reference/astro-syntax/), [Astro installatie](https://docs.astro.build/en/install-and-setup/), [Stacki](https://stacki.build/), [Astro migratiehandleidingen](https://docs.astro.build/en/guides/migrate-to-astro/).

De migratieworkflow is een voorstel en is nog niet gevalideerd op een eigen Studio Bakkie-project. De diagrammen zijn conceptvisualisaties, geen screenshots van Stacki.

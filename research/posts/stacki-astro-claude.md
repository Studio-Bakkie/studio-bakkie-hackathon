---
titel: Onderzoek: Stacki, Astro en Claude
datum: 2026-12-07
bijgewerkt: 2026-12-09
themas: stackkeuze, design-naar-code, mcp-skills-hooks, agentic-tools
samenvatting: Stacki is een gratis visuele builder bovenop Astro-code. Hoe verhoudt die workflow zich tot Webflow, en hoe goed werkt Astro met Claude?
bron: https://claude.ai/artifact/KDgp1qvsJ5AGMG8n4MfWy7
status: lopend
---

Dit document verzamelt context over Stacki, Astro en AI-ontwikkeling met Claude, als basis voor de keuze of we Stacki voor websiteprojecten gaan proberen.

Praktisch vervolg: [Stacki & Astro: van bestaande website naar visueel bewerkbare code](#astro-stacki-migration) legt uit wat Astro-code is en hoe we een bestaande website met Claude Code naar Astro omzetten.

Nieuwe site vanaf nul: [Lumos & Stacki: van starter naar eigen merkidentiteit](#lumos-astro-stacki) begint bij de Lumos-starter van Timothy Ricks.

## Samenvatting

Stacki is een gratis, open-source visuele builder die bovenop Astro-code werkt. Je bewerkt op een canvas, maar de uitvoer is gewone code in je eigen project, die je met Git beheert. Astro levert snelle statische sites en werkt goed met AI-tools zoals Claude Code. Webflow blijft sterker in visueel werken met ingebouwd CMS en hosting. Voor kleine projecten is Stacki of Astro dus vooral interessant als je de code zelf wilt bezitten en met AI wilt bouwen.

De belangrijkste open vraag is of Timothy Ricks echt is overgestapt naar Stacki. Dat konden we niet bevestigen.

## Stacki

- **Wat het is:** een gratis, open-source visuele builder voor Astro-sites. Je bewerkt pagina's, stijlen en content op een live canvas en publiceert naar Cloudflare of Vercel. [Bron: stacki.build](https://stacki.build/)
- **Bestanden:** wijzigingen worden opgeslagen als schone .astro-code in je eigen project, met Git-branches en commits. Je kunt naar GitHub pushen. [Bron: stacki.build](https://stacki.build/)
- **Platforms:** macOS, Windows en Linux, versie 1.0.12. [Bron: stacki.build](https://stacki.build/)
- **Prijs:** Starter $0 per maand, Team $24 per maand, Scale $80 per maand. De Studio-variant voor samenwerking heeft geen vermelde prijs. [Bron: stacki.build](https://stacki.build/)
- **Webflow:** geen Webflow-integratie. Stacki richt zich op Astro. [Bron: stacki.build](https://stacki.build/)
- **Let op:** de naam Stacki wordt ook gebruikt door StackIQ-clustersoftware. Dat is een ander product.

## Video: Meet Stacki

De video van 10 minuten 58 seconden laat de volledige workflow zien. Ondertitels zijn automatisch gegenereerd, dus namen kunnen fout staan. [Bron: video Meet Stacki](https://www.youtube.com/watch?v=1ZySF0P9NT4)

- **Lokale bestanden:** Claude maakt de site als bestanden op je computer, en Stacki leest die bestanden.
- **Visueel bewerken:** elementen slepen, schermformaten testen en variabelen aanpassen die door de hele site werken.
- **AI-paneel:** draait op Claude Code in de terminal. Je geeft een sectie als context mee, pint opmerkingen vast en stuurt die als taken naar de agent.
- **Git-paneel:** commits, herstelpunten en aparte branches.
- **Componenten en audits:** varianten van een component bekijken en sitecontroles aan de AI doorgeven.
- **Publiceren:** GitHub en Cloudflare koppelen, daarna live zetten met één knop.
- **CMS:** koppeling met Sanity laat zien hoe CMS-velden in de visuele editor terechtkomen.

Timothy Ricks en Webflow komen in de video niet voor.

## Astro voor kleine projecten

Astro maakt standaard statische HTML en stuurt geen JavaScript mee tenzij een onderdeel dat nodig heeft. Volgens de Astro-documentatie laadt een Astro-site [40% sneller met 90% minder JavaScript dan dezelfde site in React](https://docs.astro.build/en/concepts/mpa-vs-spa/). Dat is een claim van het project zelf, dus test het op je eigen site.

- **Gemaakt voor content:** [blogs, marketingsites en e-commerce](https://docs.astro.build/en/concepts/why-astro).
- **Makkelijk te leren:** een [praktijkgids](https://blog.logrocket.com/astro-adoption-guide) noemt de lage leercurve en stelt dat een trage Astro-site bijna onmogelijk is.
- **Kosten:** Astro is [open-source met een MIT-licentie](https://dzone.com/articles/exploring-the-features-and-flexibility-of-astro). Cloudflare heeft het bedrijf achter Astro overgenomen in januari 2026, volgens [Tech Insider](https://tech-insider.org/sv/?p=388).
- **Eigendom:** je code staat in je eigen project, niet bij een platform.

**Nadeel:** voor de eerste afgewerkte site kostte Astro in één review meer tijd dan Webflow, [volgens pickuma](https://dev.to/pickuma/framer-vs-webflow-vs-astro-building-a-marketing-site-without-a-backend-in-2026-5hg8). Dat is één ervaring.

## Astro en AI-ontwikkeling met Claude

Astro heeft een [officiële MCP-server met de actuele documentatie](https://docs.astro.build/en/guides/build-with-ai/). Die koppel je aan Claude zodat de AI nieuwe API's gebruikt in plaats van verouderde.

- **Claude Code:** koppelen met één commando in de terminal.
- **Claude.ai:** toevoegen als eigen connector via de URL van de MCP-server. Dan heb je geen terminal nodig.
- **Effect:** in één test kreeg de AI met de docs-server [alle vijf taken goed, zonder de server drie van de vijf](https://www.flowninja.com/blog/astro-mcp). Dat is een test van één blog.
- **Skills:** er bestaat een [open verzameling agent-skills voor Astro](https://opencollective.ecosyste.ms/projects/411065) die werkt met Claude Code.
- **Voordeel:** Astro-sites zijn gewone bestanden, dus Claude Code kan ze direct lezen, aanpassen en via Git terugzetten.

Stacki's AI-paneel draait zelf op Claude Code, dus dezelfde aanpak past daarbij.

## Webflow of Astro

De vergelijking hangt af van wie het bouwt en wie het daarna beheert. Een [vergelijkingspagina](https://www.ebaqdesign.com/compare/astro-vs-webflow) zet het zo neer: Astro voor een snelle contentsite die een developer in code schrijft en onderhoudt, en Webflow voor een site die een team visueel publiceert, met CMS en hosting ingebouwd.

| Punt | Webflow | Astro (met of zonder Stacki) |
| --- | --- | --- |
| Bouwen | Visueel in de Designer | In code, met Stacki visueel bovenop |
| CMS | Ingebouwd | Via content collections of een extern CMS |
| Hosting | Ingebouwd | Cloudflare of Vercel |
| Code-eigendom | Bij het platform | In je eigen repository |
| Prijs | Basic $15 per maand, Premium $25 per maand bij jaarbetaling ([bron](https://cut-the-saas.com/alternatives/webflow)) | Astro gratis, Stacki Starter gratis, Team $24 per maand |
| Kennis nodig | Webflow zelf | Git, code en vaak de terminal |

Voor klantsites die een team zelf beheert, blijft Webflow waarschijnlijk makkelijker. Voor eigen projecten waar we de code willen bezitten en met AI bouwen, is Astro of Stacki interessant.

## Workflow: Webflow tegenover Stacki

Het grootste verschil is waar de site leeft. In Webflow bouw je in een visuele omgeving die ook hosting en CMS beheert. Met Stacki staat de site als code in een project op je computer, met een visuele laag erbovenop, zoals de [video Meet Stacki](https://www.youtube.com/watch?v=1ZySF0P9NT4) laat zien.

| Stap | Webflow | Stacki (Astro) |
| --- | --- | --- |
| Start | Nieuw project in de Webflow-omgeving | Projectmap openen, vanuit GitHub, of een nieuw Astro-project starten |
| Ontwerpen | Direct in de Designer | Op een live canvas; de wijzigingen komen als code in je project |
| Stijl | Styles en variabelen in de Designer | Variabelen die door de hele site werken, ook in de code |
| Content | Ingebouwd CMS | Content collections of een extern CMS zoals Sanity |
| Versies | Via Webflow | Git-paneel met commits, herstelpunten en branches |
| AI-hulp | Niet in dit onderzoek vergeleken | AI-paneel op Claude Code, dat de bestanden direct aanpast |
| Publiceren | Met één klik via Webflow-hosting | Naar GitHub pushen, daarna deployen naar Cloudflare of Vercel |

Praktisch betekent dit dat je met Webflow alleen in de browser werkt. Met Stacki heb je ook een GitHub-account en een hostingaccount nodig, en moet je met commits werken. In ruil daarvoor staat je code in je eigen project, en kan Claude die code direct lezen en aanpassen.

Voor een klantsite die het team zelf beheert, blijft Webflow waarschijnlijk eenvoudiger. Voor een eigen project waarin je met AI de code wilt bouwen, is de Stacki-workflow flexibeler.

## Functies: Stacki tegenover Webflow

| Onderdeel | Webflow | Stacki (Astro) |
| --- | --- | --- |
| Visueel bouwen | Designer met directe controle over HTML, CSS en JavaScript | Live canvas; wijzigingen komen als code in je project |
| Code-eigendom | Code zit bij het platform | Schone .astro-code in je eigen project |
| CMS | Ingebouwd | Content collections of een extern CMS zoals Sanity |
| Hosting | Ingebouwd, op een wereldwijd CDN | Zelf koppelen: Cloudflare of Vercel |
| Versiebeheer | Branching in het CMS | Git-paneel met commits, herstelpunten en branches, plus GitHub |
| Samenwerking | Realtime samenwerken, met goedkeuringen en publicatieworkflows | Samenwerken in de browser |
| AI-integratie | MCP-server, CLI en een Claude-connector | Claude Code in het AI-paneel, dat direct op de bestanden werkt |
| Leercurve | Veel tutorials en een grote community | Nieuw, met Git en een hostingaccount erbij |

Bronnen: [Webflow-platform](https://webflow.com/llms.txt), [Webflow CMS](https://webflow.com/feature/cms), [Webflow samenwerking](https://webflow.com/collaboration), [Webflow-reviews op G2](https://www.g2.com/products/webflow/reviews?page=2), [Stacki](https://stacki.build/), [Video Meet Stacki](https://www.youtube.com/watch?v=1ZySF0P9NT4).

## Prijzen

| Optie | Prijs per maand | Wat je krijgt |
| --- | --- | --- |
| Webflow Starter | Gratis | Proefversie |
| Webflow Basic | $15 bij jaarbetaling | Basis sitebouw |
| Webflow CMS | $23 | CMS-functies |
| Webflow Premium | $25 bij jaarbetaling, $39 bij maandbetaling | Samengevoegd CMS- en Business-plan |
| Webflow Enterprise | Vanaf $2.500 bij jaarbetaling (Team-plan) | Grote teams, met branching en lokalisatie |
| Stacki Starter | $0 | Gratis en open source |
| Stacki Team | $24 | Teamfuncties |
| Stacki Scale | $80 | Grotere projecten |
| Stacki Studio | Niet vermeld | Samenwerking |
| Astro | $0 | Open source, MIT-licentie |
| Hosting Cloudflare of Vercel | Niet onderzocht | Kosten hangen af van het gebruik |

Prijzen kunnen veranderen, dus controleer de officiële pagina's. Webflow veranderde in mei 2026 zijn plannen. Bronnen: [Webflow-prijzen 2026](https://www.dashly.io/tools/cms/webflow/), [Webflow-plannen](https://cut-the-saas.com/alternatives/webflow), [Stacki](https://stacki.build/), [Astro](https://dzone.com/articles/exploring-the-features-and-flexibility-of-astro).

## Open vragen

- [ ] Is Timothy Ricks echt overgestapt naar Stacki? Controleer zijn YouTube-kanaal of social media. Deels beantwoord: zijn [Lumos for Astro](https://github.com/lumosframework/lumos-for-astro) bevat een `.stacki/`-configuratie, zie [Lumos & Stacki](#lumos-astro-stacki). Of hij Webflow verlaat, is niet bevestigd.
- [ ] Hoe stabiel is Stacki bij versie 1.0.12, en hoe groot is de community?
- [ ] Wat kost de Studio-variant voor samenwerking? De prijs staat niet op de site.
- [ ] Hoeveel terminalwerk komt er bij een eerste testproject kijken?
- [ ] Kunnen klanten van Studio Fin met een Astro-site zelf content aanpassen?
- [ ] Welke hosting- en CMS-opties passen bij onze projecten?

## Bronnen

Geopend op 7 december 2026.

- [stacki.build](https://stacki.build/): productpagina, prijzen en platforms
- [Video: Meet Stacki](https://www.youtube.com/watch?v=1ZySF0P9NT4): transcript via de browser, automatisch gegenereerde ondertitels
- [Astro: Why Astro](https://docs.astro.build/en/concepts/why-astro)
- [Astro: Building Astro sites with AI tools](https://docs.astro.build/en/guides/build-with-ai/)
- [Flowninja: Astro MCP server](https://www.flowninja.com/blog/astro-mcp)
- [Webflow: Timothy Ricks op Webflow](https://webflow.com/people/timothy-ricks)
- [Pickuma: Framer vs Webflow vs Astro](https://dev.to/pickuma/framer-vs-webflow-vs-astro-building-a-marketing-site-without-a-backend-in-2026-5hg8)

## Logboek

- **2026-12-07:** artikel overgenomen uit het onderzoeksdocument.
- **2026-12-08:** verwijzing toegevoegd naar het vervolgartikel over Astro-code en websiteconversie.
- **2026-12-09:** verwijzing toegevoegd naar het artikel over Lumos en Stacki.

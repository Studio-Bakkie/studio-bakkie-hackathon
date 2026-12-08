---
titel: Shared organisational memory
datum: 2026-12-08
bijgewerkt: 2026-12-08
themas: context-engineering, samenwerken, mcp-skills-hooks
samenvatting: Van losse AI-gesprekken naar gedeelde kennis. Hoe maken we inzichten uit ChatGPT en Claude herbruikbaar voor ons allebei, en voor elk model dat we later gebruiken?
status: lopend
---

Dit is de uitkomst van Lars uit ronde 1 van de hackathon: hoe structureren we gedeelde kennis zodat mensen en AI er allebei mee kunnen werken?

## Samenvatting

Lars werkt vooral met ChatGPT, Mike met Claude. Wat we daar leren, blijft nu in persoonlijke chats hangen. Een gedeeld geheugen verzamelt de belangrijke inzichten, valideert ze, bewaart ze in gedeelde bestanden en haalt ze terug in volgende AI-sessies.

- **Zonder gedeeld geheugen:** kennis blijft in persoonlijke chats.
- **Met gedeeld geheugen:** kennis wordt context voor de hele organisatie.

## Wat er in het geheugen staat

Drie bronnen voeden het geheugen: de gesprekken van Lars, die van Mike en onze gedeelde documenten. Het geheugen zelf bestaat uit vier soorten inhoud:

- **Context:** wie we zijn, voor wie we werken, hoe we werken
- **Gesprekken:** de waardevolle delen van AI-chats, niet de hele chat
- **Besluiten:** wat we hebben gekozen en waarom
- **Kennis:** uitgezochte onderwerpen, zoals de artikelen op deze pagina

Dat levert drie dingen op: betere strategie, herbruikbare kennis en samenwerking over AI-modellen heen.

## Zo werkt het: vier stappen

1. **Verzamelen:** leg belangrijke inzichten uit een gesprek vast.
2. **Valideren:** controleer ze samen voordat ze kennis worden.
3. **Bewaren:** zet ze in gedeelde bestanden, op een vaste plek.
4. **Ophalen:** geef ze mee aan volgende AI-sessies, in elk model.

De stap van valideren is de belangrijkste. Zonder die stap wordt het geheugen een tweede chatgeschiedenis in plaats van betrouwbare kennis. Zie ook [From raw conversations to validated knowledge](#slides-ai-exploration/38) in de AI-exploratie.

## Eén werkplek, meerdere modellen

Een gedeelde laag met kennis werkt voor meer dan één model: ChatGPT, Claude, Gemini of een lokaal model. Die laag bestaat uit gewone bouwstenen:

- **Kennis in Markdown:** leesbaar voor mensen en voor elk model
- **GitHub:** versies en geschiedenis van de kennis
- **Dropbox:** gedeelde bestanden
- **Besluiten:** een vaste lijst, met datum en reden
- **Skills:** herbruikbare instructies voor terugkerende taken

Waarom dit belangrijk is: we worden onafhankelijk van één model, delen dezelfde context en zitten minder vast aan één leverancier. Bovenop deze laag passen later teamworkflows en eigen apps of agents.

De volgorde is: eerst gedeelde bestanden, dan een gedeeld protocol (afspraken over waar wat staat en hoe je het bijwerkt), dan verbonden intelligentie.

## Claude vragen vanuit ChatGPT

Een concept voor samenwerking tussen modellen: vanuit ChatGPT als hoofdwerkplek roep je Claude aan als tweede model, via een eigen tool of MCP-laag.

- **De tool:** een functie zoals `ask_claude(prompt, context)` geeft een vraag en gekozen context door en stuurt het antwoord terug
- **Toepassingen:** technische review, een second opinion, herschrijven en kritiek, modellen vergelijken
- **Beperkingen:** geen automatisch gedeeld geheugen, API-kosten, context moet je zelf kiezen, en het is geen ingebouwde functie

Dit werkt pas goed als de gedeelde bestanden en het protocol er al zijn. Het is een latere stap, geen begin.

## Eerste versie voor Studio Bakkie

Voor de eerste versie zijn GitHub, Markdown en Obsidian genoeg. Kennis staat als Markdown-bestanden in een repository, Obsidian is de plek om ze te lezen en te koppelen, en elk model kan de bestanden als context krijgen.

Een eigen online app, met accounts en gedeelde gesprekken, wordt pas interessant als dit te beperkt blijkt. Hoe dat technisch zou werken, staat in het [praktijkvoorbeeld met Vercel en Supabase](#vercel-supabase/praktijkvoorbeeld-studio-bakkie-workspace).

## Open vragen

- [ ] Wie valideert wat, en wanneer: na elke sessie of één keer per week?
- [ ] Welke mappenstructuur en bestandsnamen spreken we af?
- [ ] Hoe halen we kennis automatisch terug in ChatGPT en Claude: projectbestanden, skills of een MCP-server?
- [ ] Kan ChatGPT een eigen MCP-tool aanroepen die Claude bevraagt, en wat kost dat per gebruik?

## Logboek

- **2026-12-08:** eerste versie, uitkomst van Lars uit ronde 1.

---
titel: Studio Bakkie in één pagina
datum: 2026-12-08
bijgewerkt: 2026-12-08
themas: context-engineering, samenwerken
samenvatting: Wie Studio Bakkie is, wat we maken, hoe we werken en wat we nu opzetten om samen met AI te werken. Bedoeld als vaste context voor elke AI-sessie in ChatGPT, Claude of een ander model.
status: lopend
---

Geef deze pagina mee aan het begin van een AI-sessie, of zet hem in de instructies van een ChatGPT- of Claude-project. Daarna hoef je niet meer uit te leggen wie we zijn en hoe we werken.

## Wie we zijn

Studio Bakkie is een kleine studio van twee makers, Lars en Mike. We ontwerpen en bouwen websites en webapplicaties voor klanten. Lars werkt vooral met ChatGPT, Mike vooral met Claude. We willen van losse AI-hulp ("vibecoden") naar een AI-gedreven studio: AI als agent waaraan we taken delegeren, met onze eigen werkwijze als vaste basis.

## Wat we maken

We kiezen per klant de kleinste route die aan de behoefte voldoet. Twee vragen bepalen de route: zijn inloggen of eigen processen nodig, en moet de klant zelf content aanpassen? Zie de [beslisgids](#beslisgids-productlevering).

| Route | Wat | Voorbeeld |
| --- | --- | --- |
| A | Eenvoudige website | Site voor een lokaal adviesbureau |
| B | Website met CMS | Kennisbank die de klant zelf bijhoudt |
| C1 | Kleine app, code eerst | Interne planner met inlog |
| C2 | Complexe app, ontwerp eerst | Klantportaal met CRM en dashboard |

Elke route loopt via begrijpen, bouwen en testen naar live, met na elke fase een akkoord van de klant.

## Hoe we werken

- **Stack:** Webflow voor brochure-sites. Voor code: Astro (eventueel met de visuele builder Stacki) of Next.js, met Tailwind. Supabase voor data en inloggen, Vercel voor hosting en testlinks. Nog niet definitief, zie [Stacki en Astro](#stacki-astro-claude) en [Vercel en Supabase](#vercel-supabase).
- **Code:** in GitHub, met branches en pull requests. De ander reviewt voordat iets live gaat.
- **AI-tools:** Claude Code, Codex, ChatGPT en Claude, gekoppeld aan Figma, Webflow en GitHub via MCP. Onze methode leggen we vast in skills.
- **Ontwerp:** Figma, design tokens en vaste componenten. We vermijden de typische AI-look.
- **Kwaliteit:** toegankelijkheid, SEO en snelheid controleren we voor oplevering, grotendeels met agents.

## Wat we nu opzetten

Tijdens een tweedaagse hackathon (december 2026) zetten we de basis neer om goed met elkaar en met AI samen te werken:

1. **Een standaard-stack:** per type klant een vaste keuze.
2. **Een starter-repo:** met `CLAUDE.md` of `AGENTS.md`, een vaste mappenstructuur en een werkende deploy.
3. **Een workflow:** van klantvraag tot oplevering, met per stap welke AI-tool wat doet.
4. **Een gedeeld geheugen:** korte Markdown-bestanden in GitHub met onze gecontroleerde kennis, voor elk model bruikbaar. Zie [shared organisational memory](#shared-organisational-memory).

Het gedeelde geheugen kent drie lagen: hoe wij werken (organisatie), wat we bouwen (per project) en hoe ik werk (persoonlijk). Een AI krijgt per taak alleen wat relevant en toegestaan is.

## Afspraken voor de AI

- **Antwoord in het Nederlands,** kort en feitelijk. Geen emoji, geen em-dashes.
- **Scheid feit van aanname.** Noem bronnen. Wat niet zeker is, markeer je als open vraag.
- **Een voorstel is geen besluit.** Besluiten nemen Lars en Mike samen, met vier ogen.
- **Stel nieuwe kennis voor als notitie** met titel, type (besluit, hypothese of open vraag), auteur, datum en bron. Wij zetten hem in het geheugen.
- **Geen gevoelige gegevens:** geen wachtwoorden, API-sleutels of persoonsgegevens van klanten in notities of publieke repositories.
- **Ken de route:** adviseer altijd vanuit de beslisgids, kies de kleinste route die werkt.
- **Tegenstrijdige informatie?** Meld het, kies niet zelf.

## Nog niet vastgelegd

- [ ] Positionering en diensten van Studio Bakkie, in onze eigen woorden.
- [ ] Toon en huisstijl van de studio zelf.
- [ ] De definitieve standaard-stack per route.
- [ ] Waar het gedeelde geheugen komt te staan (GitHub-organisatie, private repositories).

## Logboek

- **2026-12-08:** eerste versie, samengesteld uit de hackathonpagina, de beslisgids en het artikel over shared organisational memory.

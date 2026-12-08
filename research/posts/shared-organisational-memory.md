---
titel: Shared organisational memory
datum: 2026-12-08
bijgewerkt: 2026-12-08
themas: context-engineering, samenwerken, mcp-skills-hooks
samenvatting: Eén plek waar de kennis van Studio Bakkie staat, zodat Lars, Mike en elke AI ermee verder kunnen. Waarom we het willen, wat het is, hoe we het gebruiken en waarvoor, met een eerste stap voor deze week.
status: lopend
---

Dit is de uitkomst van Lars uit ronde 1 van de hackathon: hoe structureren we gedeelde kennis zodat mensen en AI er allebei mee kunnen werken? Het doel: geen gesprek met AI begint meer bij nul, en niets wat we leren raakt kwijt.

## Samenvatting

Een shared organisational memory is een gedeelde map met korte Markdown-bestanden: de vastgelegde kennis van Studio Bakkie. Alleen wat we samen gecontroleerd hebben, komt erin. ChatGPT, Claude of elk ander model krijgt dezelfde bestanden als context.

- **Waarom:** nu begint elke chat bij nul en zit kennis verspreid over twee tools.
- **Hoe:** vastleggen, valideren, bewaren en ophalen, met een paar vaste afspraken.
- **Waarvoor:** klanten starten, routes kiezen, overdragen en besluiten terugvinden.
- **Begin:** een repository met vijf startbestanden, deze week.

## Waarom we het willen

Wat nu misgaat:

- **Elke chat begint bij nul:** we leggen steeds opnieuw uit wie we zijn, hoe we werken en wat de klant wil.
- **Kennis zit in twee tools:** Lars werkt vooral met ChatGPT, Mike met Claude. Wat de een leert, ziet de ander niet.
- **Besluiten verdwijnen:** over drie maanden weet niemand meer waarom we voor Astro of route B kozen.
- **Brainstorm lijkt besluit:** een AI-antwoord voelt als waarheid, ook als niemand het controleerde.
- **Vast aan één tool:** wisselen van model betekent alle context kwijt.

Dat kost tijd (elke sessie eerst context typen), kwaliteit (algemene antwoorden in plaats van antwoorden voor ons) en geeft risico (we spreken elkaar tegen tegenover een klant). Hoe meer klanten en sessies, hoe groter het gat. Met twee mensen is het nog te overzien, en dus het goede moment om te beginnen.

## Wat er in het geheugen staat

Het geheugen is geen chatgeschiedenis, geen nieuwe app en geen keuze voor één tool. Het zijn gewone bestanden in GitHub, te lezen in Obsidian, in zes mappen:

| Map | Wat | Voorbeeld |
| --- | --- | --- |
| `studio/` | Wie we zijn, diensten, toon | "Wij bouwen sites die de klant zelf kan beheren" |
| `werkwijze/` | Hoe we werken | [Beslisgids](#beslisgids-productlevering), stack, opleverchecklist |
| `klanten/` | Per klant de context | Doel, doelgroep, huisstijl, contactpersoon |
| `besluiten/` | Wat we kozen en waarom | "2026-12-08: Vercel voor Astro-sites" |
| `skills/` | Herbruikbare instructies | Prompt voor een eerste sitestructuur |
| `inbox/` | Nog niet gevalideerd | Inzichten uit de chat van vandaag |

### Eén notitie

Elk bestand begint met dezelfde kop, daaronder maximaal een halve pagina:

```
---
titel: Vercel voor Astro-sites
type: besluit | hypothese | open vraag
status: voorstel | goedgekeurd | vervangen
auteur: Lars
datum: 2026-12-08
bron: link naar de chat of het document
klant: (optioneel)
---
```

### Wat er niet in mag

Wachtwoorden, API-sleutels en persoonsgegevens van klanten. Ruwe chats alleen als het echt nodig is, en zonder gevoelige delen.

## Zo werkt het: vier stappen

1. **Vastleggen:** na een AI-sessie met iets waardevols vraag je de AI om een notitie in ons sjabloon. Die zet je in `inbox/`.
2. **Valideren:** de ander leest mee en keurt goed, past aan of gooit weg.
3. **Bewaren:** goedgekeurd gaat naar de juiste map, met status "goedgekeurd".
4. **Ophalen:** bij een nieuwe sessie geef je de relevante bestanden mee.

Valideren is de kern. Zonder controle wordt het geheugen een tweede chatgeschiedenis, vol halve waarheden. Brainstorms zijn geen besluiten, en een AI-samenvatting is geen bewijs. Zie ook [From raw conversations to validated knowledge](#slides-ai-exploration/38) in de AI-exploratie.

Verandert een besluit, zet het oude dan op "vervangen" met een verwijzing naar het nieuwe. Zo blijft zichtbaar waarom we van koers wisselden.

## Ophalen in ChatGPT en Claude

- **ChatGPT:** een project per klant of onderwerp, met de bestanden uit `studio/`, `werkwijze/` en de klantmap. Zie [Projects in ChatGPT](https://help.openai.com/en/articles/10169521-projects-in-chatgpt).
- **Claude:** hetzelfde als project, en in code-projecten via een `CLAUDE.md` die naar de juiste bestanden wijst.
- **Altijd mee:** `studio/` en `werkwijze/`. De rest per taak.

Wat je terugkrijgt: de AI kent onze werkwijze, onze stack en de klant, zonder dat je het uitlegt. Later kan een MCP-server of skill de bestanden zelf zoeken. Dat is stap twee, pas als de bestanden en afspraken staan.

## De afspraken

- **Vier ogen:** niemand keurt zijn eigen notitie goed.
- **Vaste ronde:** elke vrijdag 15 minuten de `inbox/` leegmaken.
- **Klein houden:** één onderwerp per bestand, maximaal een halve pagina.
- **Eén bron:** staat het in het geheugen, dan geldt dat, niet wat in een chat stond.

## Waarvoor wij het gebruiken

- **Nieuwe klant starten:** de AI krijgt onze werkwijze en de klantcontext, en denkt meteen mee over route en structuur.
- **Routekeuze en offerte:** de beslisgids als gedeelde basis, zodat we hetzelfde adviseren.
- **Overdracht tussen ons:** wat Lars in ChatGPT uitzocht, kan Mike in Claude direct gebruiken.
- **Besluiten terugvinden:** waarom deze stack, dit CMS, deze aanpak voor deze klant.
- **Sneller bouwen:** skills en prompts die werken, delen we in plaats van opnieuw te verzinnen.

Een voorbeeld: Mike opent een Claude-project voor een nieuwe klant, met `studio/`, `werkwijze/` en de nieuwe klantmap. Hij vraagt om een route-advies en een eerste sitestructuur. Claude past de beslisgids toe en kent onze stack. Het advies komt als voorstel in `inbox/`, Lars keurt het goed, en het besluit staat vast voor de rest van het project.

Deze research-pagina is al een kleine versie: kennis als Markdown in GitHub, gekoppeld aan thema's, en bruikbaar als context voor elke AI.

## Eén werkplek, meerdere modellen

Omdat het gewone bestanden zijn, werkt hetzelfde geheugen voor ChatGPT, Claude, Gemini of een lokaal model. De bouwstenen:

- **Kennis in Markdown:** leesbaar voor mensen en voor elk model
- **GitHub:** versies en geschiedenis van de kennis
- **Dropbox:** gedeelde bestanden, als alternatief of aanvulling
- **Besluiten:** een vaste lijst, met datum en reden
- **Skills:** herbruikbare instructies voor terugkerende taken

Zo worden we onafhankelijk van één model, werken we uit dezelfde bron en zitten we minder vast aan één leverancier. De volgorde: eerst gedeelde bestanden, dan een gedeeld protocol (de afspraken hierboven), dan verbonden intelligentie, zoals apps of agents die de bestanden zelf lezen.

## Claude vragen vanuit ChatGPT

Een concept voor later: vanuit ChatGPT als hoofdwerkplek roep je Claude aan als tweede model, via een eigen tool of MCP-laag.

- **De tool:** een functie zoals `ask_claude(prompt, context)` geeft een vraag en gekozen context door en stuurt het antwoord terug
- **Toepassingen:** technische review, een second opinion, herschrijven en kritiek, modellen vergelijken
- **Beperkingen:** geen automatisch gedeeld geheugen, API-kosten, context moet je zelf kiezen, en het is geen ingebouwde functie

Dit werkt pas goed als de gedeelde bestanden en het protocol er al zijn. Het is een latere stap, geen begin.

## Eerste versie voor Studio Bakkie

Voor de eerste versie zijn GitHub, Markdown en Obsidian genoeg. Zo beginnen we deze week:

1. **Repository:** een map `geheugen` in GitHub, met de zes mappen.
2. **Vijf startbestanden:** studio, werkwijze, stack, besluitenlog en een klantsjabloon.
3. **Koppelen:** één ChatGPT-project en één Claude-project met die bestanden.
4. **Oefenen:** na elke sessie met een inzicht één notitie in `inbox/`.
5. **Vrijdag:** de eerste validatieronde samen.

Het werkt als na twee weken een nieuwe AI-sessie start zonder uitleg over wie we zijn en hoe we werken, en als het antwoord op "waarom kozen we dit?" in `besluiten/` staat.

Wat we nog niet doen: geen eigen app, geen database en geen automatische koppeling. Een eigen online app met accounts en gedeelde gesprekken komt pas als bestanden te beperkt blijken. Hoe dat technisch zou werken, staat in het [praktijkvoorbeeld met Vercel en Supabase](#vercel-supabase/praktijkvoorbeeld-studio-bakkie-workspace).

## Open vragen

- [ ] Klopt de mappenindeling, of missen we iets?
- [ ] Dropbox of GitHub als plek voor de bestanden?
- [ ] Wie schrijft welk startbestand?
- [ ] Wat telt als gevoelig, en blijft dus buiten het geheugen?
- [ ] Kan ChatGPT een eigen MCP-tool aanroepen die Claude bevraagt, en wat kost dat per gebruik?

## Logboek

- **2026-12-08:** eerste versie, uitkomst van Lars uit ronde 1.
- **2026-12-08:** aangevuld met waarom, de mappen, een notitiesjabloon, afspraken, toepassingen en een eerste stap.

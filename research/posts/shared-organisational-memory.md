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

## Multi-Mind Architecture

De volgende verdieping is een architectuurvoorstel uit de sparringsessie, nog geen gezamenlijk goedgekeurd besluit. We onderscheiden drie geheugens die tijdens één AI-sessie samenkomen.

| Mind | Centrale vraag | Inhoud | Eigendom |
| --- | --- | --- | --- |
| Organizational Mind | Hoe werken wij? | Strategie, designstandaarden, workflows, Skills, tokenoptimalisatie, kwaliteitscriteria | Studio Bakkie |
| Project Mind | Wat bouwen we? | Klantbriefing, merkidentiteit, research, requirements, feedback, besluiten en voortgang | Projectteam |
| Personal Mind | Hoe werk ik? | Persoonlijke voorkeuren, expertise, individuele Skills en werkstijl | Individuele medewerker |

![Drie Minds komen samen: Organizational Mind (hoe wij werken, gedeeld door het bedrijf), Project Mind (wat we bouwen, gedeeld door het projectteam) en Personal Mind (hoe ik werk, van de medewerker). Context Assembly kiest de relevante kennis uit alle drie voor de actieve AI-sessie voor design, research, strategie en development.](slides/img/three-minds-architecture.png)

De drie Minds blijven afzonderlijke bronnen. De AI krijgt alleen toegang tot de informatie die voor de taak relevant en toegestaan is. De persoonlijke chatgeschiedenis wordt niet automatisch gesynchroniseerd.

## GitHub: één organisatie, twee persoonlijke accounts

Maak een GitHub Organization voor Studio Bakkie. Beide medewerkers houden hun eigen login, worden lid van de organisatie en werken met hun eigen identiteit. Deel geen wachtwoord. De organisatie bezit de repositories en bepaalt de rechten per repository. Zie [GitHub Organizations](https://docs.github.com/en/organizations/collaborating-with-groups-in-organizations/about-organizations) en [repositoryrollen](https://docs.github.com/en/organizations/managing-user-access-to-your-organizations-repositories/repository-roles-for-an-organization).

![Lars en Mike loggen ieder in met een eigen persoonlijk GitHub-account en dragen bij aan de Studio Bakkie GitHub Organization. Die bezit vier private repositories: organization-mind, project-demo, project-client-a en project-client-b. Rechten worden per repository beheerd.](slides/img/github-organization-and-personal-accounts.png)

Begin met twee repositories: organization-mind en project-demo. Houd gedeelde Skills, designstandaarden en developmentmethodieken voorlopig in organization-mind. Splits deze pas uit wanneer onafhankelijk versiebeheer of hergebruik dat nodig maakt. Per klant een aparte repository voorkomt dat toegang tot één klant automatisch toegang tot alle andere klantmappen geeft. GitHub-rechten gelden normaal op repositoryniveau, niet per map.

De bestaande hackathonwebsite is publiek en is geschikt voor algemene research, niet voor echte klantgegevens, privénotities of vertrouwelijke bedrijfskennis. Ook branches in een publieke repository zijn niet privé.

## Mappenstructuur per Mind

```text
~/StudioBakkie/
  organization-mind/
    README.md
    INDEX.md
    AGENTS.md
    CLAUDE.md
    context/
    strategy/
    workflows/
    design-standards/
    development-standards/
    ai-optimization/
    knowledge/
    decisions/
    skills/
      knowledge-pull/SKILL.md
      knowledge-push/SKILL.md
    inbox/
  project-demo/
    AGENTS.md
    CLAUDE.md
    context.yaml
    context/
      brief.md
      status.md
    research/
    brand/
    design/
    requirements/
    conversations/
    decisions/
    inbox/
    src/
~/PersonalMind/
  preferences.md
  working-style.md
  skills/
```

Iedere medewerker clonet de toegestane bedrijfsrepositories lokaal. PersonalMind staat buiten de bedrijfsrepositories en wordt niet gezamenlijk gesynchroniseerd. De persoonlijke map is optioneel; geef een agent alleen toegang tot expliciet geselecteerde professionele voorkeuren, niet tot alle privébestanden.

## GitHub, Obsidian en Dropbox

![GitHub (kennislaag), Obsidian (kennisinterface) en Dropbox (laag voor documenten en assets) komen samen in één lokale Studio Bakkie-werkplek. Daaruit werken Obsidian, VS Code en AI-agents met dezelfde kennis en bestanden.](slides/img/layered-knowledge-workspace.png)

| Tool | Rol | Wanneer gebruiken? |
| --- | --- | --- |
| GitHub | Tekstuele kennis, code, Skills, versiebeheer en review | Direct voor de pilot |
| Obsidian | Editor en navigatie op dezelfde lokale Markdown-bestanden | Optioneel, als menselijke interface |
| Dropbox | Originele PDF's, presentaties, media en grote assets | Zodra gedeeld documentbeheer nodig is |

Open de lokale repository als Obsidian-vault. Obsidian is geen extra kennisbron; het bewerkt dezelfde bestanden. Synchroniseer met Git, via Claude Code, de terminal of het paneel Source Control in VS Code. Zet een Git-repository niet in een Dropbox-map en gebruik geen tweede automatische syncdienst voor dezelfde bestanden. Verwijs vanuit Markdown naar afgeschermde originele documenten met een bron-ID en toegestane link. Zie [Obsidian opslag](https://help.obsidian.md/files-and-folders/manage-notes) en [Dropbox conflicterende kopieën](https://help.dropbox.com/organize/conflicted-copy).

## Context Router: drie Minds in één chat

De Context Router is eerst een gedeelde procedure, geen nieuwe applicatie. Bij een opdracht voor een klantwebsite leest de AI de korte organisatiecontext, de actuele projectbrief en de toegestane persoonlijke voorkeuren. Daarna zoekt hij alleen taakrelevante standaarden, Skills en besluiten.

![Een actieve projectsessie (ontwerp een nieuwe homepage voor Restaurant A) gaat naar de Context Router. Die haalt uit Organization design-standards, astro-workflow en quality-checklist, uit Project client-brief, brand-identity en latest-decisions, en uit Personal working-style en design-preferences alleen wat nodig is. Het AI-contextvenster bevat daardoor alleen relevante informatie en levert projectspecifieke output.](slides/img/context-router-focused-ai-knowledge-flow.png)

Voorbeeld: een restaurantwebsite. De Organizational Mind bevat de componentarchitectuur, spacing, responsive breakpoints, toegankelijkheid en animatieprincipes. De Project Mind bevat de kleuren, typografie, tone of voice en specifieke klantrequirements. De Personal Mind bevat bijvoorbeeld de voorkeur om eerst drie concepten te verkennen. Het klantontwerp erft de technische standaarden zonder dezelfde visuele identiteit te krijgen.

Een project kan een eigen manifest gebruiken:

```yaml
organization: studio-bakkie
project: project-demo
context:
  organization_mind:
    path: ../organization-mind
    access: read
  project_mind:
    path: ./
    access: read-write
  personal_mind:
    enabled: true
    path: configured-locally
protocol:
  retrieval: selective
  validation: human-review
  publication: explicit-approval
```

Dit is een eigen voorgesteld formaat. De Skill moet het manifest interpreteren; de velden access zijn geen afdwingbare beveiligingsrechten. Configureer echte filesystem- en repositoryrechten afzonderlijk. Persoonlijke voorkeuren mogen bedrijfsveiligheid of goedgekeurde klantafspraken niet overschrijven. Bij strijdige eisen meldt de agent het conflict.

## Context engineering en tokenoptimalisatie

- Altijd: korte kerninstructies, projectidentiteit en toegestane werkvoorkeuren.
- Taakgericht: relevante Skills, designstandaarden, requirements en actuele besluiten.
- Op verzoek: volledige research, historische chats en uitgebreide bronbestanden.

Gebruik INDEX.md als wegwijzer, korte documenten met metadata en progressive disclosure. Laad niet alle bestanden standaard. Meet echte inputtokens en antwoordkwaliteit in de pilot; minder bestanden betekent niet automatisch een evenredige tokenbesparing. Houd bij welke versie of commit van de organisatiekennis is gebruikt.

## Shared Protocol: Knowledge Pull en Push

Knowledge Pull: synchroniseer de juiste repositories, identificeer de actieve organisatie en het project, lees de indexen en relevante bronnen, controleer goedgekeurde besluiten en geef een korte contextbrief met bronpaden. Meld ontbrekende of verouderde informatie. Wijzig niets zonder opdracht.

Knowledge Push: analyseer de beschikbare sessie, selecteer nieuwe inzichten, vergelijk met bestaande kennis, scheid feiten van aannames, verwijder niet-toegestane informatie en stel per Mind een update voor. Publiceer pas na menselijke beoordeling.

| Nieuw inzicht | Bestemming |
| --- | --- |
| Betere responsive componentmethode | Organizational Mind, na controle op klant-IP |
| Verbeterde tokenoptimalisatie | Organizational Mind |
| Goedgekeurde homepage of klantfeedback | Project Mind |
| Individuele creatieve werkvoorkeur | Personal Mind, alleen lokaal |

Gebruik een inbox per repository voor voorstellen. Een inbox in een gedeelde repository is niet privé. Leg auteur, datum, bron, scope, type en status vast. Bewaar ruwe chats alleen indien noodzakelijk en toegestaan. Markeer vervangen besluiten en verwijs naar hun opvolger.

## AI-instructies en toegang

Voorstel voor het projectbestand AGENTS.md:

```markdown
# Project context instructions

1. Identify the active project and read context.yaml.
2. Read the relevant organization and project indexes.
3. Load only permitted personal preferences.
4. Retrieve task-specific skills and approved decisions.
5. Cite source paths and flag conflicting information.
6. Classify new insights by Mind and propose updates.
7. Do not copy confidential client data to organization memory.
8. Do not publish changes without explicit approval.
```

Voor Claude Code kan CLAUDE.md verwijzen naar AGENTS.md via `@AGENTS.md`. Zie [Claude Code memory](https://code.claude.com/docs/en/memory) en [Codex AGENTS.md](https://developers.openai.com/codex/guides/agents-md). Lokale agents kunnen meerdere geautoriseerde mappen lezen mits geconfigureerd. Reguliere webchats hebben niet automatisch toegang tot lokale mappen of alle persoonlijke herinneringen. Gebruik daar een beschikbare connector, geselecteerde uploads of later een eigen MCP-tool. Controleer per client de ondersteunde rechten en Skill-locaties.

## Samenwerken via branches en pull requests

![Lars werkt op branch lars/homepage en Mike op branch mike/strategy. Beide branches gaan via een review in een pull request naar project-demo/main, waarna beiden de laatste wijzigingen ophalen.](slides/img/branches-and-pull-requests.png)

We werken niet met GitHub Desktop maar met Claude Code in de terminal, of in VS Code. Claude Code voert de Git-stappen uit als je erom vraagt; VS Code is het venster om bestanden en diffs te bekijken.

1. **Clonen:** beiden clonen `multi-mind` en `project-demo` naast elkaar in `~/StudioBakkie/`, met `gh repo clone` en hun eigen account. Zie [de instructie](#instructie-github-repository-clonen).
2. **Starten:** `cd ~/StudioBakkie/project-demo && claude`. De gecommitte `.claude/settings.json` geeft Claude leestoegang tot `../multi-mind/organization-mind` en blokkeert bewerkingen daarin.
3. **Bijwerken en branch:** vraag Claude om main bij te werken en een taakbranch te maken, zoals `lars/homepage`. Daarna Knowledge Pull.
4. **Werken:** ontwerp, code, strategie of requirements, in dezelfde sessie. Volg in VS Code mee wat er verandert.
5. **Afsluiten:** Knowledge Push. Klantkennis gaat naar `project-demo/inbox/`. Een herbruikbare methode zet je met een korte sessie in `multi-mind` in `organization-mind/inbox/`, omdat het project daar niet mag schrijven.
6. **Review:** laat Claude de diff tonen, committen, pushen en een pull request openen met `gh pr create`. De ander reviewt op GitHub en merget na goedkeuring.
7. **Opnieuw:** `git switch main && git pull` en de volgende taak begint weer met Knowledge Pull.

| Stap | Claude Code | VS Code |
| --- | --- | --- |
| Bijwerken | "Werk main bij" | Sync Changes in Source Control |
| Branch | "Maak branch lars/homepage" | Branchnaam linksonder in de statusbalk |
| Diff bekijken | "Laat de diff zien" | Source Control, klik op een bestand |
| Commit en push | "Commit en push deze branch" | Commit, daarna Publish Branch |
| Pull request | `gh pr create` | Via GitHub of de terminal |

Zie [Claude Code-instellingen](https://code.claude.com/docs/en/settings), [gh pr create](https://cli.github.com/manual/gh_pr_create) en [Source Control in VS Code](https://code.visualstudio.com/docs/sourcecontrol/overview). De volledige stappen staan in de instructie [Je Multi-Mind inrichten](#instructie-multi-mind-inrichten).

Zie [GitHub pull requests](https://docs.github.com/en/pull-requests/collaborating-with-pull-requests/proposing-changes-to-your-work-with-pull-requests/about-pull-requests). Gebruik voor wijzigingen in de Organizational Mind een aparte pull request. Er is geen automatische atomaire merge over meerdere repositories. Een projectbesluit kan dus verwijzen naar de gebruikte versie van de organisatiestandaard.

## Connected Intelligence

Later kan een MCP-server functies aanbieden zoals search_knowledge, get_project_context, get_decisions en propose_update. MCP is de toegangspoort, niet het geheugen zelf. De server moet per gebruiker en project autoriseren. Zie [Model Context Protocol](https://modelcontextprotocol.io/). Supabase kan later een zoekindex, gebruikersbeheer of applicatiedata leveren; de Markdown-bronnen blijven leidend zolang we daarvoor kiezen. Een eigen portaal of modelorkestratie is geen vereiste voor de eerste pilot.

## Implementatie en acceptatietest

- [ ] Maak de GitHub Organization en voeg beide persoonlijke accounts toe.
- [ ] Maak twee private repositories: organization-mind en project-demo.
- [ ] Clone beide op beide computers; maak ieder een aparte lokale Personal Mind.
- [ ] Voeg korte kernbestanden, indexen, contextmanifest en AI-instructies toe.
- [ ] Configureer Knowledge Pull en Knowledge Push voor twee verschillende AI-clients.
- [ ] Laat de ene medewerker met Claude een fictieve klantbriefing en requirements vastleggen en via PR goedkeuren.
- [ ] Laat de andere medewerker met Codex of ChatGPT (via geschikte toegang) een ontwerpvoorstel maken dat de goedgekeurde klantcontext en organisatiestandaarden combineert.
- [ ] Laat die medewerker één herbruikbare methode en één projectbesluit terugschrijven naar de juiste inboxen.
- [ ] Test met fictieve gegevens dat een niet-geautoriseerde klantmap en persoonlijke notities niet worden gelezen of gepubliceerd.
- [ ] Meet brontraceerbaarheid, actualiteit, kwaliteit, benodigde contexttokens en tijd voor kennisoverdracht.

De pilot slaagt wanneer beide medewerkers vanuit verschillende AI-omgevingen aantoonbaar dezelfde goedgekeurde kennis gebruiken, nieuwe kennis correct classificeren en geen informatie over scopegrenzen delen. De uiteindelijke mapnamen, rechten, automatisering en reviewregels blijven ontwerpkeuzes totdat de pilot is beoordeeld.

## Open vragen

- [ ] Klopt de mappenindeling, of missen we iets?
- [ ] Dropbox of GitHub als plek voor de bestanden?
- [ ] Wie schrijft welk startbestand?
- [ ] Wat telt als gevoelig, en blijft dus buiten het geheugen?
- [ ] Kan ChatGPT een eigen MCP-tool aanroepen die Claude bevraagt, en wat kost dat per gebruik?

## Logboek

- **2026-12-08:** eerste versie, uitkomst van Lars uit ronde 1.
- **2026-12-08:** aangevuld met waarom, de mappen, een notitiesjabloon, afspraken, toepassingen en een eerste stap.
- **2026-12-08:** Multi-Mind Architecture, Context Router, GitHub-samenwerking, opslagkeuzes en pilot toegevoegd als voorstel.
- **2026-12-08:** ASCII-diagrammen vervangen door vijf visualisaties in de huisstijl.
- **2026-12-08:** samenwerken beschreven met Claude Code en VS Code in plaats van GitHub Desktop.

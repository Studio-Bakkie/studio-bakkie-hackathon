---
titel: AI-hackathon: samenwerken vanuit één bron van kennis
datum: 2026-12-09
themas: context-engineering, agentic-tools, mcp-skills-hooks, git-github, samenwerken
samenvatting: Wat Mike en ik in twee dagen AI-hackathon aanraakten: de tools, de acht thema's en het grootste inzicht, één gedeelde bron van kennis. Met per artikel en instructie een slide om snel naar door te klikken.
tools: chatgpt, copilot, github, vscode
---

<!-- stijl: titel -->
# AI-hackathon: samenwerken vanuit één bron van kennis

Twee dagen met Mike uitzoeken hoe AI in onze workflow past, en hoe je er als team beter door samenwerkt. Wat we aanraakten, wat we leerden en wat het kan betekenen voor ons werk.

---

<!-- stijl: hoofdstuk; nr: 01 -->
# Waarom en wat

- [Waarom deze hackathon](#ga-3)
- [Twee dagen in één beeld](#ga-4)
- [Tools die we aanraakten](#ga-5)
- [De acht thema's](#ga-6)

---

<!-- stijl: oranje -->
## Wat levert AI ons als ontwerpers op, in ons dagelijkse werk?

Mike en ik wilden niet alleen tools uitproberen, maar uitzoeken hoe AI past in hoe wij werken, en hoe we er samen beter door gaan werken.

---

<!-- stijl: licht -->
## Twee dagen in één beeld

- **Dag 1, onderzoeken:** praatplaten over AI, eigen vragen op post-its, korte onderzoeksrondes, en alles omgezet in artikelen, slides en instructies
- **Avond:** de artikelen teruggebracht tot stappenplannen, en een eerste versie van het gedeelde geheugen
- **Dag 2, uitvoeren:** het gedeelde geheugen in gebruik, kennis delen via GitHub, de eerste gezamenlijke kennisreview en een geteste stack
- **Oefencasus:** een eigen project, van merkconcept tot ontwerp, met het gedeelde geheugen als bron

### Toelichting

#### Wat we loslieten

Het geplande programma lieten we op dag 1 los. We kozen onderwerpen van onze eigen vragenlijst en legden alles direct vast, zodat de AI en wij er de volgende dag op konden voortbouwen.

#### Wat het opleverde

Na twee dagen: een handvol artikelen, slide-decks en stap-voor-stap-instructies, een werkende kennisrepository op GitHub en een vaste route om kennis te delen.

---

<!-- stijl: licht -->
## Tools die we aanraakten

![Tools per categorie: AI-assistenten en agents, ontwerpen en prototypen, bouwen en live zetten, kennis en koppelingen](img/tools-hackathon.png)

We probeerden veel naast elkaar. Niet alles blijft, maar we weten nu waar elk voor dient. De diepte zit in de thema's.

---

<!-- stijl: bord -->
## De acht thema's

#### Werken met AI

- [Van autocomplete naar agent](#ga-8)
- [Context engineering](#ga-9)
- [Skills, MCP en hooks](#ga-10)

#### Ontwerpen en bouwen

- [Design naar code](#ga-11)
- Stackkeuze: low-code of code
- [Kwaliteit en oplevering](#ga-12)

#### Samenwerken

- [Git en GitHub](#github-als-verbindingslaag)
- [Samenwerken vanuit één bron](#gedeeld-kennisgeheugen)

### Toelichting

#### De grootste winst

De stap van AI als autocomplete naar AI als agent waaraan je taken delegeert. Dat werkt alleen goed als de agent weet hoe je werkt, en daar komen bijna alle andere thema's op uit.

#### Stackkeuze

Low-code met Webflow, of code met Astro of Next.js, Supabase en Vercel. Voor ons eigen project gekozen en getest, maar die keuze verschilt per team en product.

---

<!-- stijl: hoofdstuk; nr: 02 -->
# De thema's

- [Van autocomplete naar agent](#ga-8)
- [Context engineering](#ga-9)
- [Skills, MCP en hooks](#ga-10)
- [Design naar code](#ga-11)
- [Git, GitHub en kwaliteit](#ga-12)

---

<!-- stijl: licht -->
## Van autocomplete naar agent

- **Assistenten:** Claude en ChatGPT voor denken, schrijven en onderzoek
- **Agents:** Claude Code, Codex, Cursor en Copilot voeren taken uit in je bestanden
- **Prototypes:** v0, Lovable en Bolt maken snel iets klikbaars
- **Kies per taak:** niet één tool voor alles, wel één bron van kennis eronder

### Gerelateerd

- [Eén waarheid, meerdere AI's](#een-waarheid-meerdere-ais)

---

<!-- stijl: licht -->
## Context engineering

- **Instructiebestanden:** `AGENTS.md` en `CLAUDE.md` vertellen elke AI hoe wij werken
- **Contextprompt:** één korte tekst die elke chat in één keer bijpraat
- **Selectief laden:** per taak alleen wat relevant is, dat scheelt tokens en ruis
- **Klein en controleerbaar:** eerst een plan, dan kleine stappen, dan controleren

### Gerelateerd

- [Hoe de Minds samenkomen](#multi-mind-architectuur/hoe-komen-de-drie-minds-samen)
- [AI-tools koppelen](#instructie-ai-tools-koppelen)

---

<!-- stijl: licht -->
## Skills, MCP en hooks

- **Skills:** onze werkwijze vastgelegd als korte handleiding die de AI volgt, zoals kennis ophalen en voorstellen
- **Werkt overal:** hetzelfde skill-formaat werkt in Claude Code en Copilot
- **MCP en connectors:** AI koppelen aan Figma, GitHub en de browser
- **Hooks:** kennis ophalen bij de start en vastleggen tijdens het werk, bijna vanzelf

### Gerelateerd

- [Wat je kunt automatiseren](#kennisflow-pull-push-review/wat-je-kunt-automatiseren)
- [Knowledge Pull en Push aanroepbaar maken](#instructie-ai-tools-koppelen/3)

---

<!-- stijl: licht -->
## Design naar code

- **Figma MCP:** de AI leest het ontwerp en bouwt het na
- **Design tokens en vaste componenten:** zodat het resultaat klopt met het design system
- **De AI-look vermijden:** eigen tokens en referenties in plaats van standaardstijlen
- **Open probleem:** ontwerp en product lopen uit elkaar. Spreek af wat de bron is

### Toelichting

#### Van idee naar live

Mike maakte een gids die per type opdracht kiest wat de kleinste, snelste route is: begrijpen, bouwen, testen, live. Zo bedenk je niet elke keer opnieuw hoe je iets bouwt.

#### Ontwerp en product in sync

Voorstel: code en tokens zijn de bron, en het ontwerpbestand volgt. Nog niet getest.

---

<!-- stijl: licht -->
## Git, GitHub en kwaliteit

- **Agents werken het best in een repository:** alles terug te draaien, met branches en pull requests
- **Eerst een preview, dan live:** elke wijziging eerst bekijken
- **Review:** een collega kijkt mee voordat iets samenkomt
- **Checks door agents:** toegankelijkheid, SEO en snelheid grotendeels automatisch

### Gerelateerd

- [GitHub als verbindingslaag](#github-als-verbindingslaag)
- [De vaste route voor elke wijziging](#github-als-verbindingslaag/de-vaste-route-voor-elke-wijziging)

---

<!-- stijl: hoofdstuk; nr: 03 -->
# Het grote inzicht

- [Het echte probleem](#ga-14)
- [Eén bron van kennis](#ga-15)
- [De Multi-Mind](#ga-16)
- [In de praktijk getest](#ga-17)

---

<!-- stijl: donker -->
## Het echte probleem: kennis zit in losse chats

- **Iedereen zijn eigen AI:** de een leert in ChatGPT, de ander in Claude
- **Elke chat begint bij nul:** steeds opnieuw uitleggen wie je bent en hoe je werkt
- **Besluiten verdwijnen:** niemand weet later nog waarom iets zo gekozen is
- **Tools wisselen kost context:** alles zit vast in één leverancier

### Gerelateerd

- [Waarom je een gedeeld geheugen nodig hebt](#gedeeld-kennisgeheugen/waarom-heb-je-dit-nodig)

---

<!-- stijl: oranje -->
## De sleutel: één bron van kennis, voor elke collega en elke AI

---

<!-- stijl: foam -->
## De Multi-Mind

![Organizational, Project en Personal Mind komen samen in één AI-sessie](img/drie-minds.png)

- **Organizational:** hoe werken wij? Gedeeld met het hele team
- **Project:** waar werken we aan? Bij het project
- **Personal:** hoe werk ik? Lokaal, alleen met toestemming

### Gerelateerd

- [De Multi-Mind-architectuur](#multi-mind-architectuur)
- [Het deck over gedeeld AI-geheugen](#slides-multi-mind-in-slides)

---

<!-- stijl: licht -->
## In de praktijk getest

![Pull bij de start, concepten tijdens het werk, Push aan het eind van de dag en een wekelijkse review](img/kennisritme.png)

- **Op dag 2 in gebruik:** elke AI-sessie begint met dezelfde context
- **Eerste kennis gedeeld:** via een pull request, van inzicht tot gedeelde kennis
- **Kennis zonder wachten, code altijd met review:** zo blijft delen licht en code veilig
- **Eerste kennisreview samen:** voorstellen omgezet in vastgestelde kennis

### Gerelateerd

- [De kennisflow](#kennisflow-pull-push-review)
- [Kennis merget vanzelf, code niet](#github-als-verbindingslaag/kennis-merget-vanzelf-code-niet)

---

<!-- stijl: hoofdstuk; nr: 04 -->
# Wat dit voor ons kan betekenen

- [Voor ons en voor Learning Heroes](#ga-19)
- [Voorwaarden](#ga-20)
- [Een eerste pilot](#ga-21)

---

<!-- stijl: foam -->
## Hetzelfde principe, ook voor Learning Heroes

- **Voor Mike en mij:** één kennislaag voor strategie, onderzoek, ontwerp en development
- **Voor Learning Heroes:** Product Design, Product Management en Technology delen UX-inzichten, requirements, roadmap en technische besluiten
- **Het effect:** een AI die een featureconcept maakt, houdt rekening met technische beperkingen, productrequirements en het design system
- **Elke tool, dezelfde waarheid:** wie welke AI-tool gebruikt maakt niet meer uit

### Gerelateerd

- [Eén waarheid, meerdere AI's](#een-waarheid-meerdere-ais)

---

<!-- stijl: licht -->
## Voorwaarden

- **Toestemming en afspraken:** wat mag de AI lezen, en wie beslist wat blijft
- **Dataclassificatie:** wat is gevoelig en blijft buiten het gedeelde geheugen
- **Zakelijke AI-accounts:** met de juiste instellingen voor data
- **Geen klantdata of persoonsgegevens** zonder passende grondslag en beveiliging

### Toelichting

#### Lokaal is niet hetzelfde als privé

Kennis in lokale bestanden betekent niet dat het AI-model lokaal draait. Wat je meegeeft aan een sessie, gaat naar de leverancier.

---

<!-- stijl: donker -->
## Een eerste pilot

- **1. Kies één team en één onderwerp:** klein, veilig en representatief
- **2. Eén kennisrepository:** wie we zijn, hoe we werken, besluiten
- **3. Koppel twee tools:** bijvoorbeeld Claude en ChatGPT op dezelfde bron
- **4. Twee weken oefenen:** na elke sessie met een inzicht één voorstel
- **5. Wekelijkse review van 30 minuten:** samen beslissen wat blijft

### Gerelateerd

- [Klein beginnen](#gedeeld-kennisgeheugen/klein-beginnen)
- [Multi-Mind opzetten](#instructie-multi-mind-opzetten)

---

<!-- stijl: hoofdstuk; nr: 05 -->
# Verder lezen en zelf doen

Elk artikel en elke instructie in één slide: waar het over gaat en wanneer je het gebruikt.

- [Artikel: Eén gedeeld kennisgeheugen](#ga-23)
- [Artikel: De Multi-Mind-architectuur](#ga-24)
- [Artikel: Eén waarheid, meerdere AI's](#ga-25)
- [Artikel: De kennisflow](#ga-26)
- [Artikel: GitHub als verbindingslaag](#ga-27)
- [Instructie: Multi-Mind opzetten](#ga-28)
- [Instructie: AI-tools koppelen](#ga-29)
- [Instructie: Een repository clonen](#ga-30)

---

<!-- stijl: licht -->
## Artikel: Eén gedeeld kennisgeheugen voor mens en AI

- **Waar het over gaat:** waarom een team met AI een gedeeld geheugen nodig heeft, en hoe je het samen opbouwt
- **Gebruik het als:** je het idee aan iemand wilt uitleggen, of wilt beslissen of je ermee begint
- **Leestijd:** 3 minuten

### Gerelateerd

- [Lees het artikel](#gedeeld-kennisgeheugen)

---

<!-- stijl: licht -->
## Artikel: De Multi-Mind-architectuur

- **Waar het over gaat:** de drie Minds, de mappenstructuur, de instructiebestanden en het groeipad
- **Gebruik het als:** je de structuur wilt opzetten of wilt begrijpen waarom hij zo is
- **Leestijd:** 5 minuten

### Gerelateerd

- [Lees het artikel](#multi-mind-architectuur)
- [De drie Minds](#multi-mind-architectuur/de-drie-minds)

---

<!-- stijl: licht -->
## Artikel: Eén waarheid, meerdere AI's

- **Waar het over gaat:** hoe Claude, ChatGPT, Codex en Copilot dezelfde bron lezen, en via die bron met elkaar communiceren
- **Gebruik het als:** collega's verschillende AI-tools gebruiken en toch dezelfde kennis moeten delen
- **Leestijd:** 4 minuten

### Gerelateerd

- [Lees het artikel](#een-waarheid-meerdere-ais)
- [Hoe elke tool de bron leest](#een-waarheid-meerdere-ais/hoe-elke-tool-de-bron-leest)

---

<!-- stijl: licht -->
## Artikel: De kennisflow, Pull, Push en Review

- **Waar het over gaat:** het ritme waarmee kennis uit losse sessies in de gedeelde waarheid komt
- **Gebruik het als:** je afspraken wilt maken over wanneer je kennis ophaalt, voorstelt en beoordeelt
- **Leestijd:** 3 minuten

### Gerelateerd

- [Lees het artikel](#kennisflow-pull-push-review)
- [De wekelijkse review](#kennisflow-pull-push-review/de-wekelijkse-review)

---

<!-- stijl: licht -->
## Artikel: GitHub als verbindingslaag

- **Waar het over gaat:** branches en pull requests, kennis die vanzelf merget en code die een mens beoordeelt
- **Gebruik het als:** je wilt weten hoe wijzigingen veilig samenkomen, of wat je kunt automatiseren
- **Leestijd:** 3 minuten

### Gerelateerd

- [Lees het artikel](#github-als-verbindingslaag)

---

<!-- stijl: foam -->
## Instructie: Multi-Mind opzetten met Claude Code

- **Wat je daarna hebt:** een kennisrepository, een projectrepository en een eigen Personal Mind
- **Gebruik het als:** je de pilot echt gaat starten
- **Duur:** ongeveer 60 minuten, met een collega voor de review

### Gerelateerd

- [Start de instructie](#instructie-multi-mind-opzetten)

---

<!-- stijl: foam -->
## Instructie: AI-tools koppelen aan dezelfde kennis

- **Wat je daarna hebt:** Claude Code, Claude, ChatGPT, Codex en Copilot op dezelfde bron
- **Gebruik het als:** de kennisrepository staat en je hem in je eigen tools wilt gebruiken
- **Duur:** ongeveer 45 minuten

### Gerelateerd

- [Start de instructie](#instructie-ai-tools-koppelen)

---

<!-- stijl: foam -->
## Instructie: Een GitHub-repository clonen

- **Wat je daarna hebt:** de kennis en je project lokaal, klaar om met Claude Code in te werken
- **Gebruik het als:** je voor het eerst meedoet of op een nieuwe computer begint
- **Duur:** ongeveer 10 minuten

### Gerelateerd

- [Start de instructie](#instructie-repository-clonen)

---

<!-- stijl: licht -->
## Om samen te bespreken

- [ ] Welk team en welk onderwerp is een veilige eerste pilot?
- [ ] Welke kennis zou als eerste in een gedeelde bron moeten?
- [ ] Welke AI-tools gebruiken we nu naast elkaar?
- [ ] Wie reviewt, en op welk vast moment?

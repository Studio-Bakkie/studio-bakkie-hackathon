---
titel: AI-hackathon: samenwerken vanuit één bron van kennis
datum: 2026-12-09
themas: context-engineering, agentic-tools, mcp-skills-hooks, git-github, samenwerken
samenvatting: Twee dagen AI-hackathon met Mike: van losse AI-gesprekken naar één gedeelde bron van kennis. De Multi-Mind stap voor stap opgebouwd, de kennisflow van pull tot review, en wat het kan betekenen voor een team.
tools: chatgpt, copilot, github, vscode
outdated: Dit deck is niet meer actueel en wordt heringericht of geschrapt.
---

<!-- stijl: titel -->
# AI-hackathon: samenwerken vanuit één bron van kennis

Mike en ik doen samen freelance projecten en wilden twee dagen uitzoeken hoe AI in onze workflow past. De vraag: wat levert AI ons als ontwerpers op in ons dagelijkse werk, en hoe werken we er samen beter door?

![Tools die we aanraakten, per categorie](img/tools-hackathon.png)

---

<!-- stijl: bord -->
## Twee dagen, in volgorde

#### Dag 1: onderzoeken

- **Samen op gang komen** Praatplaten over AI, skills en kennis delen, zodat we vanuit hetzelfde beeld begonnen.
- **Eigen vragen verzameld** Op post-its: wat levert AI ons als ontwerpers op in ons dagelijkse werk?
- **Korte onderzoeksronde** Ieder een half uur op een eigen onderwerp: gedeeld geheugen en de weg van ontwerp naar live.
- **Van idee naar live product** Een gids die per type opdracht de kleinste en snelste route laat zien.
- **Kennis die niet verloren gaat** Kennis uit losse AI-gesprekken verzamelen, controleren en bewaren.
- **Het idee van de Multi-Mind** Gedeeld geheugen in drie lagen: organisatie, project en persoonlijk.
- **Multi-Mind op GitHub** Versies en reviews: zien wie wat voorstelt en samen beslissen wat blijft.
- **Vaste werkwijzen voor AI** Skills als korte handleidingen die AI-tools volgen, zoals kennis ophalen en voorstellen.
- **Van onderzoek naar stappenplan** Artikelen teruggebracht tot stappen om af te vinken voor dag 2.
- **Kennis leesbaar maken** Obsidian onderzocht als prettige manier om de kennis te lezen.
- **Een eerste versie** De Multi-Mind uitgewerkt tot een versie die we echt konden opzetten.
- **Een stack kiezen** Uitgezocht hoe een bestaande site stap voor stap naar een nieuwe stack overgaat.

#### Dag 2: uitvoeren

- **Multi-Mind in gebruik** Elke AI-sessie begint nu met dezelfde context.
- **Eerste kennis gedeeld** Een verbetering via een pull request in de gedeelde kennis gezet.
- **Leesbaar in Obsidian** Kennis voor AI is zo ook voor ons prettig te lezen en aan te vullen.
- **Kennisdeling zonder extra moeite** Ophalen en voorstellen gaat grotendeels vanzelf, met een vast reviewmoment per week.
- **De stack getest** Met een kleine testsite de hele keten doorlopen, van starter tot live.
- **Gesprek over identiteit** Opgenomen en uitgeschreven, als bron voor de rest van het werk.
- **Merkconcept vastgelegd** In de gedeelde kennis, zodat elke AI-tool vanuit hetzelfde verhaal werkt.
- **Kennis zonder wachten, code met review** Kennis gaat direct de gedeelde bron in, code altijd langs een review.
- **Eerste kennisreview samen** Voorstellen omgezet in vastgestelde kennis, van begin tot eind via GitHub.
- **Eerste beeldmerk** Het concept naar beeld vertaald met ChatGPT en Codex.
- **Drie homepage-richtingen** In Figma drie varianten om te kiezen hoe we ons presenteren.

---

<!-- stijl: kanban -->
## Acht thema's, drie sporen

#### 01 Architectuur

- [**Eén gedeeld geheugen** Kennis buiten de losse chat](#ga-5)
- [**Drie lagen kennis** Organizational, Project en Personal Mind](#ga-7)
- [**Kennis delen en leesbaar maken** Markdown voor mens en AI](#ga-16)

#### 02 Workflows

- [**AI die werkt zoals wij** Context, instructies en skills](#ga-17)
- [**Kennis die vanzelf stroomt** Pull, push en automatisering](#ga-19)
- [**Samen reviewen via GitHub** Versies en menselijke review](#ga-15)

#### 03 Toepassing

- [**Ontwerpen met AI** Van gesprek naar ontwerpconcept](#ga-24)
- [**Van idee naar live** De kleinste route per opdracht](#ga-25)

---

<!-- stijl: hoofdstuk; nr: 01 -->
# Architectuur

Van losse gesprekken naar één gedeelde bron, en hoe die bron is opgebouwd uit drie lagen.

---

<!-- stijl: licht -->
## Kennis blijft achter in losse chats

**De AI weet het. Maar weet je collega het ook?**

![Drie chats, elk met eigen kennis, zonder verbinding](img/mm-isolated.svg)

- Inzichten uit losse gesprekken zijn niet vanzelf beschikbaar voor het team.
- Context moet vaak opnieuw worden uitgelegd.

---

<!-- stijl: foam -->
## Eén gedeelde kennisbron

**Maak kennis onafhankelijk van de AI-tool.**

![Collega en AI-tools lezen uit één gedeelde kennisbron](img/mm-shared.svg)

- Bewaar relevante inzichten buiten de chat.
- Mensen en toegestane AI-tools raadplegen dezelfde bron.

### Uitgelicht

- [open](#gedeeld-kennisgeheugen)

---

<!-- stijl: licht -->
## De Multi-Mind

**Niet alle kennis hoort op dezelfde plek.**

<p class="mm-steps"><span class="">Organizational</span><span class="">Project</span><span class="">Personal</span><span class="">Sessie</span></p>

![Drie gescheiden lagen: Organizational, Project en Personal Mind](img/mm-minds.svg)

- **Organizational Mind:** hoe werken wij?
- **Project Mind:** waar werken we aan?
- **Personal Mind:** hoe werk ik?

### Kaarten

- [Multi-Mind-architectuur](#multi-mind-architectuur)
- [Multi-Mind opzetten](#instructie-multi-mind-opzetten)

---

<!-- stijl: licht -->
## Organizational Mind

**Hoe werken wij als organisatie?**

<p class="mm-steps"><span class="on">Organizational</span><span class="">Project</span><span class="">Personal</span><span class="">Sessie</span></p>

![Organizational Mind met standaarden, workflows en besluiten](img/mm-org.svg)

- Standaarden en werkprocessen.
- Gedeelde inzichten en besluiten.
- Organisatiecontext en design system.

---

<!-- stijl: licht -->
## Project Mind

**Wat moeten we weten over dit project?**

<p class="mm-steps"><span class="on">Organizational</span><span class="on">Project</span><span class="">Personal</span><span class="">Sessie</span></p>

![Project Mind met requirements, onderzoek en ontwerpbesluiten](img/mm-project.svg)

- Requirements en doelgroepen.
- Onderzoek en ontwerpbesluiten.
- Technische randvoorwaarden.

---

<!-- stijl: licht -->
## Personal Mind

**Hoe werk ik als individu?**

<p class="mm-steps"><span class="on">Organizational</span><span class="on">Project</span><span class="on">Personal</span><span class="">Sessie</span></p>

![Personal Mind met voorkeuren, expertise en werkwijzen, binnen een privégrens](img/mm-personal.svg)

- Persoonlijke voorkeuren en expertise.
- Eigen werkwijzen.
- Privé, alleen met toestemming te lezen.

### Uitgelicht

- [open](#personal-mind-prive-en-gedeeld)

---

<!-- stijl: foam -->
## Drie Minds, één sessie

**De juiste context voor de taak van vandaag.**

<p class="mm-steps"><span class="on">Organizational</span><span class="on">Project</span><span class="on">Personal</span><span class="on">Sessie</span></p>

![Organizational, Project en Personal vormen samen de context voor één taak](img/mm-session.svg)

- Bijvoorbeeld: een ontwerper werkt aan een nieuw dashboard.
- De AI raadpleegt alleen relevante, toegestane bronnen.

---

<!-- stijl: licht -->
## Meerdere organisaties

**Eén persoon, gescheiden kennisomgevingen.**

![Organisatie A en B blijven gescheiden; alleen de Personal Mind wordt bij beide gebruikt](img/mm-multi.svg)

- Elke organisatie houdt haar eigen kennis en toegangsgrenzen.
- Er gaat geen kennis tussen organisaties. Je persoonlijke voorkeuren gebruik je bij allebei, waar dat mag.

### Uitgelicht

- [open](#persoonlijke-laag-meerdere-organisaties)

---

<!-- stijl: hoofdstuk; nr: 02 -->
# Workflows

Hoe de bron gevuld en gebruikt wordt: met elke AI-tool, via GitHub, en altijd met een menselijke review.

---

<!-- stijl: licht -->
## Meerdere AI-tools, één bron

**Kies de tool die past bij de taak.**

![Vier AI-tools lezen uit één toegestane kennisbron](img/mm-tools.svg)

- ChatGPT, Claude, Codex en Copilot kunnen dezelfde toegestane kennis raadplegen.
- Hoeveel toegang een tool heeft, verschilt per omgeving.

### Kaarten

- [Eén waarheid, meerdere AI's](#een-waarheid-meerdere-ais)
- [Vanuit elke AI-tool](#kennis-vanuit-elke-ai-tool)
- [AI-tools koppelen](#instructie-ai-tools-koppelen)

---

<!-- stijl: licht -->
## GitHub als verbindingslaag

**Kennis krijgt een geschiedenis.**

![Repository, wijziging en review als drie stappen](img/mm-git.svg)

- Repositories houden bestanden en wijzigingen bij.
- Toegangsrechten en review ondersteunen het samenwerken; de validatie doen mensen.

### Kaarten

- [GitHub als verbindingslaag](#github-als-verbindingslaag)
- [Repository clonen](#instructie-repository-clonen)

---

<!-- stijl: foam -->
## Leesbaar voor mens én AI

**Dezelfde bestanden, twee manieren om ze te lezen.**

![Eén set Markdown-bestanden, gelezen via Obsidian en via een AI-tool](img/mm-read.svg)

- Markdown als kennisformaat.
- Obsidian als lees- en bewerklaag.
- Geen aparte kennisdatabase nodig.

---

<!-- stijl: licht -->
## Context engineering

**Niet alle kennis is nodig voor elke taak.**

![Van kennisbibliotheek via selectie naar een compacte contextbrief](img/mm-context.svg)

- Selecteer relevante bronnen.
- Respecteer toegang en actualiteit.
- Geef de AI een compacte contextbrief.

---

<!-- stijl: licht -->
## Skills en instructies

**Leg een werkwijze één keer vast.**

![AGENTS.md en een skill sturen samen een AI-taak](img/mm-skills.svg)

- `AGENTS.md` beschrijft de gedeelde instructies.
- Skills leggen herhaalbare taken vast.
- Hoe ze worden uitgevoerd, verschilt per AI-omgeving.

### Uitgelicht

- [open](#instructie-korte-opdrachten-instellen)

---

<!-- stijl: licht -->
## Knowledge Pull

**Begin met wat we al weten.**

![k-pull selecteert bronnen en levert een contextbrief](img/mm-pull.svg)

- `k-pull` haalt relevante, toegestane context op.
- De AI noemt de bronnen en wat er ontbreekt.

### Uitgelicht

- [open](#kennisflow-pull-push-review)

---

<!-- stijl: licht -->
## Knowledge Push

**Laat waardevolle inzichten niet verloren gaan.**

![Een AI-sessie levert een voorstel op dat in de inbox komt](img/mm-push.svg)

- `k-push` stelt nieuwe kennis voor in een inbox.
- `k-push-deep` loopt een heel gesprek na, waar die skill is ingericht.
- Een voorstel is nog geen gevalideerde kennis.

### Uitgelicht

- [open](#kennisflow-pull-push-review)

---

<!-- stijl: foam -->
## Knowledge Review

**Niet ieder AI-inzicht is meteen waar.**

![Van inbox via een menselijke review naar gevalideerde kennis](img/mm-review.svg)

- Beoordeel voorstellen op juistheid, relevantie en scope.
- Accepteer, wijzig of verwerp.
- Houd besluiten traceerbaar.

### Uitgelicht

- [open](#kennisflow-pull-push-review)

---

<!-- stijl: licht -->
## De kenniscyclus

**Elke werksessie kan de volgende verbeteren.**

![Cyclus van pull, werken, push en review rond de Multi-Mind](img/mm-cycle.svg)

- Pull, werken, push, review.
- Hooks automatiseren delen van de flow waar de tool dat ondersteunt; de review blijft mensenwerk.

### Uitgelicht

- [open](#kennisflow-automatiseren)

---

<!-- stijl: hoofdstuk; nr: 03 -->
# Toepassing

Wat we er tijdens de hackathon mee deden, wat het opleverde, en hoe een team kan beginnen.

---

<!-- stijl: licht -->
## Ontwerpen met gedeelde context

**Van gesprek naar ontwerpconcept.**

![Van gesprek via merkconcept naar ontwerprichtingen](img/mm-design.svg)

- Een gesprek en referenties als bron.
- Het merkconcept vastgelegd in de gedeelde kennis.
- Een eerste beeldmerk en drie richtingen voor een homepage.

---

<!-- stijl: licht -->
## Van idee naar live

**Kies de kleinste route die past bij de opdracht.**

![Vier stappen: begrijpen, bouwen, testen en live](img/mm-delivery.svg)

- Begrijpen, bouwen, testen, live.
- Altijd een preview vóór productie.

---

<!-- stijl: foam -->
## Wat we hebben gerealiseerd

**Van theorie naar een eerste werkende opzet.**

![Multi-Mind opgezet, kennisreview uitgevoerd, praktijkproef gedaan](img/mm-results.svg)

- De Multi-Mind opgezet.
- Eerste kennis gedeeld en samen gereviewd.
- Een ontwerp- en ontwikkelworkflow uitgeprobeerd.

---

<!-- stijl: licht -->
## Wat dit kan betekenen voor Learning Heroes

**Een voorstel: gedeelde context voor Product, Design en Technology.**

![Product, Design en Technology delen één context](img/mm-lh.svg)

- Denk aan UX-inzichten, requirements, design system en technische besluiten.
- Een AI kan die context gebruiken bij een featureconcept.
- Dit is een idee om te bespreken, nog niet uitgevoerd.

---

<!-- stijl: oranje -->
## Begin klein

**Een pilot met één team en één onderwerp.**

![Eén team, één onderwerp, één reviewritme](img/mm-pilot.svg)

- Welke kennis is geschikt om te delen?
- Welke tools en rechten zijn nodig?
- Wie valideert de kennis, en wanneer?

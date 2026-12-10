---
titel: AI-hackathon: samenwerken vanuit één bron van kennis
datum: 2026-12-09
themas: context-engineering, agentic-tools, mcp-skills-hooks, git-github, samenwerken
samenvatting: Twee dagen AI-hackathon met Mike: wat we deden, ingedeeld in zeven thema's, met per thema het inzicht en de artikelen en instructies om het zelf te doen.
tools: chatgpt, copilot, github, vscode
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

<!-- stijl: bord -->
## Zeven thema's

#### 1. Oriëntatie

- [Praatplaten, eigen vragen en acht onderzoeksthema's](#ga-4)

#### 2. Eén gedeeld geheugen

- [Kennis die niet verloren gaat](#ga-5)
- [Multi-Mind: drie lagen](#ga-7)
- [In gebruik op dag 2](#ga-8)

#### 3. AI laten werken zoals wij

- [Contextprompt en instructiebestanden](#ga-9)
- [Skills en hooks](#ga-9)
- [Meerdere AI's, één bron](#ga-10)

#### 4. Kennis delen via GitHub

- [Kennisflow: Pull, Push, Review](#ga-12)
- [Kennis vanzelf, code met review](#ga-13)
- [Eerste kennisreview](#ga-11)

#### 5. Van idee naar product

- [Gids van idee naar live](#ga-14)
- [Stack gekozen en getest](#ga-14)

#### 6. Kennis leesbaar maken

- [Obsidian als leeslaag](#ga-15)

#### 7. Ontwerpen met AI

- [Van gesprek tot homepage-richtingen](#ga-16)

---

<!-- stijl: hoofdstuk; nr: 01 -->
# Oriëntatie

We begonnen met praatplaten over het AI-landschap, skills en kennis delen, zodat we allebei vanuit hetzelfde beeld vertrokken. Daarna zetten we onze eigen vragen op post-its.

- **De vraag:** wat levert AI ons als ontwerpers op in ons dagelijkse werk?
- **Acht onderzoeksthema's:** Git en GitHub, agentic tools, context engineering, MCP en skills, design naar code, stackkeuze, kwaliteit en samenwerken
- **Grootste winst:** de stap van AI als autocomplete naar AI als agent waaraan je taken geeft

---

<!-- stijl: hoofdstuk; nr: 02 -->
# Eén gedeeld geheugen

Kennis zat vast in losse AI-gesprekken: de een in ChatGPT, de ander in Claude. We werkten uit hoe je die kennis verzamelt, controleert en bewaart, zodat elke AI-tool en elke collega erop voortbouwt. Op dag 2 draaide het echt.

### Kaarten

- [Gedeeld kennisgeheugen](#gedeeld-kennisgeheugen)
- [Multi-Mind-architectuur](#multi-mind-architectuur)
- [Multi-Mind opzetten](#instructie-multi-mind-opzetten)
- [Privé en gedeeld](#personal-mind-prive-en-gedeeld)
- [Meerdere organisaties](#persoonlijke-laag-meerdere-organisaties)
- [Deck](#slides-multi-mind-in-slides)

---

<!-- stijl: licht -->
## Kennis die niet verloren gaat

- **Het probleem:** elke chat begint bij nul, en wat de een leert ziet de ander niet
- **Het idee:** een gedeelde map met korte Markdown-bestanden, leesbaar voor elke collega en elke AI
- **De regel:** een AI-antwoord is geen besluit. Eerst voorstellen, dan samen valideren

### Uitgelicht

- [open](#gedeeld-kennisgeheugen)

---

<!-- stijl: foam -->
## Multi-Mind: drie lagen

![Organizational, Project en Personal Mind komen samen in één AI-sessie](img/drie-minds.png)

- **Organizational:** hoe werken wij? Gedeeld met het hele team
- **Project:** waar werken we aan? Bij het project
- **Personal:** hoe werk ik? Lokaal, alleen met toestemming

### Uitgelicht

- [open](#multi-mind-architectuur)

---

<!-- stijl: licht -->
## In gebruik op dag 2

- **Kennis in Git:** organisatie- en projectkennis op GitHub, persoonlijke kennis lokaal
- **Elke sessie dezelfde context:** geen uitleg meer aan het begin van een gesprek
- **Opgezet met Claude Code:** via een branch en een review, in ongeveer een uur

### Uitgelicht

- [open](#instructie-multi-mind-opzetten)

---

<!-- stijl: hoofdstuk; nr: 03 -->
# AI laten werken zoals wij

Een korte contextprompt praat elke AI in één keer bij. Instructiebestanden (`AGENTS.md`, `CLAUDE.md`) en skills leggen vast hoe wij werken, en hooks laten kennis bijna vanzelf stromen. Zo werken Claude, ChatGPT, Codex en Copilot vanuit dezelfde bron.

### Kaarten

- [Eén waarheid, meerdere AI's](#een-waarheid-meerdere-ais)
- [AI-tools koppelen](#instructie-ai-tools-koppelen)
- [Vanuit elke AI-tool](#kennis-vanuit-elke-ai-tool)
- [Korte opdrachten instellen](#instructie-korte-opdrachten-instellen)

---

<!-- stijl: licht -->
## Meerdere AI's, één bron

![Claude Code, Codex, Copilot, Claude en ChatGPT lezen dezelfde kennisrepository](img/een-bron-alle-tools.png)

- **Geen directe koppeling:** de tools praten via de repository met elkaar
- **Eén instructie voor alle tools:** `AGENTS.md`, met `INDEX.md` als startpunt
- **Test:** stel twee tools dezelfde vraag en vergelijk de bronnen die ze noemen

### Uitgelicht

- [open](#een-waarheid-meerdere-ais)

---

<!-- stijl: hoofdstuk; nr: 04 -->
# Kennis delen via GitHub

Elke wijziging gaat via een branch en een pull request. Op dag 2 deelden we de eerste kennis, spraken we af dat kennis zonder wachten binnenkomt en code altijd een review krijgt, en deden we de eerste kennisreview samen.

### Kaarten

- [De kennisflow](#kennisflow-pull-push-review)
- [GitHub als verbindingslaag](#github-als-verbindingslaag)
- [Kennisflow automatiseren](#kennisflow-automatiseren)
- [Repository clonen](#instructie-repository-clonen)

---

<!-- stijl: licht -->
## Kennisflow: Pull, Push, Review

![Pull bij de start, concepten tijdens het werk, Push aan het eind van de dag en een wekelijkse review](img/kennisritme.png)

- **Start:** Knowledge Pull, een contextbrief
- **Eind van de dag:** één Push met alle voorstellen
- **Wekelijks, 30 minuten:** samen beslissen wat blijft

### Uitgelicht

- [open](#kennisflow-pull-push-review)

---

<!-- stijl: licht -->
## Kennis vanzelf, code met review

![Alleen kennis merget automatisch, al het andere wacht op een mens](img/kennis-en-code.png)

- **Waarom:** kennisvoorstellen die op review wachtten, hielden het delen op
- **Kennis:** merget automatisch, het oordeel zit in de wekelijkse review
- **Code en instellingen:** altijd een collega die meekijkt

### Uitgelicht

- [open](#github-als-verbindingslaag)

---

<!-- stijl: hoofdstuk; nr: 05 -->
# Van idee naar product

Mike maakte een gids die per type opdracht de kleinste, snelste route kiest: begrijpen, bouwen, testen, live. We zochten uit waar een site draait en waar data leeft, en testten een stack voor ons eigen project van starter tot live site.

- **Twee vragen kiezen de route:** hoe complex is het, en wie past de inhoud aan?
- **Eerst een preview, dan live:** nooit direct op productie testen
- **Open:** ontwerp en product lopen uit elkaar. Spreek af wat de bron is

---

<!-- stijl: hoofdstuk; nr: 06 -->
# Kennis leesbaar maken

Kennis die voor AI is geschreven, moet ook voor mensen prettig zijn. We openden de drie Minds in Obsidian: dezelfde Markdown-bestanden, maar om in te lezen, door te bladeren en aan te vullen. Geen aparte database, geen extra synchronisatie.

---

<!-- stijl: hoofdstuk; nr: 07 -->
# Ontwerpen met AI

Als oefencasus pasten we alles toe op een eigen project: een opgenomen en uitgeschreven gesprek als bron, referenties, een merkconcept in de gedeelde kennis, een eerste beeldmerk met ChatGPT en Codex, en drie homepage-richtingen in Figma.

- **Het gesprek als bron:** elke AI-tool vertrekt vanuit hetzelfde verhaal
- **Snel iets om op te reageren:** geen eindontwerp, wel richting

---

<!-- stijl: foam -->
## Wat dit kan betekenen voor Learning Heroes

- **Eén kennislaag:** Product Design, Product Management en Technology delen UX-inzichten, requirements, roadmap en technische besluiten
- **Betere AI-output:** een featureconcept houdt rekening met technische beperkingen, productrequirements en het design system
- **Elke tool, dezelfde waarheid:** wie welke AI-tool gebruikt maakt niet meer uit
- **Voorwaarden:** toestemming, dataclassificatie, zakelijke AI-accounts en geen klantdata zonder grondslag

---

<!-- stijl: licht -->
## Om samen te bespreken

- [ ] Welk team en welk onderwerp is een veilige eerste pilot?
- [ ] Welke kennis zou als eerste in een gedeelde bron moeten?
- [ ] Welke AI-tools gebruiken we nu naast elkaar?
- [ ] Wie reviewt, en op welk vast moment?

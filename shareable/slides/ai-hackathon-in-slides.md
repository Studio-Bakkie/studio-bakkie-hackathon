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

- 09:00 Praatplaten over AI
- 10:30 Eigen vragen op post-its
- 12:00 Gids van idee naar live product
- 12:30 Kennis die niet verloren gaat
- 13:30 Het idee van de Multi-Mind
- 14:30 Contextprompt voor elke AI
- 15:00 Multi-Mind op GitHub
- 15:30 Skills voor AI
- 22:30 Onderzoek naar stappenplannen
- 23:20 Multi-Mind V1
- 23:50 Stack voor ons eigen project

#### Dag 2: uitvoeren

- 10:25 Multi-Mind in gebruik
- 11:00 Eerste kennis gedeeld
- 11:05 Kennis leesbaar in Obsidian
- 11:20 Kennisdeling gaat vanzelf
- 12:10 Stack getest
- 13:30 Gesprek over identiteit
- 14:45 Merkconcept vastgelegd
- 14:55 Kennis zonder wachten, code met review
- 15:00 Eerste kennisreview samen
- 15:30 Eerste beeldmerk
- 16:10 Drie homepage-richtingen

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

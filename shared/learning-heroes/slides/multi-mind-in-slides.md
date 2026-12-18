---
titel: Gedeeld AI-geheugen in slides
datum: 2026-12-09
themas: context-engineering, samenwerken, mcp-skills-hooks, git-github
samenvatting: De kern om samen doorheen te lopen: waarom een gedeeld geheugen, hoe drie Minds samenkomen, hoe meerdere AI-tools één waarheid delen en hoe GitHub dat bijhoudt.
artikel: gedeeld-kennisgeheugen
outdated: Dit deck is niet meer actueel (onder meer drie in plaats van vier lagen) en wordt heringericht of geschrapt.
---

<!-- stijl: titel -->
# Eén gedeelde waarheid voor mens en AI

Hoe een team individueel met verschillende AI-tools werkt, en toch samen bouwt op dezelfde gevalideerde kennis.

---

<!-- stijl: oranje -->
## Het doel

Geen gesprek met AI begint meer bij nul, en niets wat we leren raakt kwijt.

---

<!-- stijl: licht -->
## Wat nu misgaat

- **Elke chat begint bij nul:** steeds opnieuw uitleggen wie je bent, hoe je werkt en waar het over gaat
- **Kennis zit verspreid:** de een leert in ChatGPT, de ander in Claude, en niemand ziet wat de ander weet
- **Besluiten verdwijnen:** over drie maanden weet niemand meer waarom je iets koos
- **Brainstorm lijkt besluit:** een AI-antwoord voelt als waarheid, ook als niemand het controleerde
- **Vast aan één tool:** van model wisselen betekent alle context kwijt

### Toelichting

#### Wat het kost

Tijd: elke sessie eerst context typen. Kwaliteit: algemene antwoorden in plaats van antwoorden over jouw organisatie. Risico: collega's spreken elkaar tegen, omdat ze uit verschillende chats werken.

#### Wanneer het erger wordt

Hoe meer mensen en hoe meer AI-sessies, hoe groter het gat. Met een klein team is het nog te overzien, en dus het goede moment om te beginnen.

---

<!-- stijl: licht -->
## Wat het is

Een gedeelde map met korte Markdown-bestanden in GitHub: de vastgelegde kennis van het team, leesbaar voor elke collega en elk AI-model.

- **Geen chatgeschiedenis:** alleen wat gecontroleerd en goedgekeurd is
- **Geen nieuwe app:** gewone bestanden, met versiebeheer en review
- **Geen tool-keuze:** ChatGPT, Claude, Codex of Copilot leest dezelfde bestanden

---

<!-- stijl: foam -->
## Drie Minds

![Organizational, Project en Personal Mind komen samen in één AI-sessie](img/drie-minds.png)

- **Organizational:** hoe werken wij? Gedeeld met het hele team
- **Project:** waar werken we aan? In de repository van het project
- **Personal:** hoe werk ik? Lokaal, alleen met toestemming

### Gerelateerd

- [De Multi-Mind-architectuur](#multi-mind-architectuur)

---

<!-- stijl: donker -->
## Van chat naar gedeelde kennis

- **1. Pull:** haal bij de start de relevante, goedgekeurde kennis op
- **2. Werk:** in welke AI-tool je wilt
- **3. Push:** stel nieuwe inzichten voor in de inbox, één per voorstel
- **4. Review:** een mens accepteert, past aan of wijst af

![De kenniscyclus van Pull naar Push en menselijke validatie](img/kenniscyclus.png)

### Toelichting

#### Waarom valideren de kern is

Zonder controle wordt het geheugen een tweede chatgeschiedenis, vol halve waarheden. Brainstorms zijn geen besluiten, en een AI-samenvatting is geen bewijs.

#### Vervangen in plaats van verwijderen

Verandert een besluit, dan krijgt het oude een verwijzing naar het nieuwe. Zo blijft zichtbaar waarom je van koers wisselde.

---

<!-- stijl: licht -->
## Eén bron, elke AI-tool

![Claude Code, Codex, Copilot, Claude en ChatGPT lezen dezelfde kennisrepository](img/een-bron-alle-tools.png)

- **Claude Code, Codex, Copilot:** lezen `AGENTS.md` in de repository
- **Claude en ChatGPT in de browser:** een project met de kennis gekoppeld of geüpload
- **Dezelfde instructie overal:** begin bij `INDEX.md`, noem je bronnen, stel nieuwe kennis voor

### Gerelateerd

- [Eén waarheid, meerdere AI's](#een-waarheid-meerdere-ais)

---

<!-- stijl: oranje -->
## AI's praten niet met elkaar. Ze praten via de repository.

---

<!-- stijl: licht -->
## Het ritme

![Pull bij de start, concepten tijdens het werk, Push aan het eind van de dag en een wekelijkse review](img/kennisritme.png)

- **Start:** Knowledge Pull
- **Tijdens:** conceptrecords bij elk besluit of inzicht
- **Eind van de dag:** één Push naar de inbox
- **Wekelijks, 30 minuten:** samen reviewen, de AI verwerkt het

### Gerelateerd

- [De kennisflow: Pull, Push en Review](#kennisflow-pull-push-review)

---

<!-- stijl: licht -->
## GitHub: kennis vanzelf, code bewust

![Alleen kennis merget automatisch, al het andere wacht op een mens](img/kennis-en-code.png)

- **Elke wijziging via een pull request:** branch, voorstel, samenvoegen
- **Kennis merget automatisch:** het oordeel zit in de wekelijkse review
- **Code en instellingen:** altijd een collega die meekijkt

### Gerelateerd

- [GitHub als verbindingslaag](#github-als-verbindingslaag)

---

<!-- stijl: donker -->
## Klein beginnen

- **1. Repository:** één private kennisrepository met de Organizational Mind
- **2. Startbestanden:** wie we zijn, hoe we werken, besluiten
- **3. Koppelen:** `AGENTS.md`, een Claude-project en een ChatGPT-project op dezelfde kennis
- **4. Oefenen:** na elke sessie met een inzicht één voorstel in de inbox
- **5. Eerste review:** samen, 30 minuten

### Toelichting

#### Wanneer het werkt

Na een paar weken start een nieuwe AI-sessie zonder uitleg over wie je bent en hoe je werkt. En als iemand vraagt waarom iets zo gekozen is, staat het antwoord in de besluiten.

#### Wat je nog niet doet

Geen eigen app, geen database en geen MCP-server. Die komen pas als bestanden aantoonbaar te beperkt blijken.

### Gerelateerd

- [Multi-Mind opzetten](#instructie-multi-mind-opzetten)
- [AI-tools koppelen](#instructie-ai-tools-koppelen)

---

<!-- stijl: licht -->
## Om over door te praten

- [ ] Welke kennis zou bij ons als eerste in een gedeelde Organizational Mind moeten?
- [ ] Wie reviewt, en op welk vast moment?
- [ ] Welke AI-tools gebruiken we nu naast elkaar?
- [ ] Wat is gevoelig en blijft dus buiten het gedeelde geheugen?

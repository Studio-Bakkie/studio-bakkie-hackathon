---
titel: Shared organisational memory in slides
datum: 2026-12-08
themas: context-engineering, samenwerken, mcp-skills-hooks
samenvatting: Van losse AI-gesprekken naar gedeelde kennis, in vier stappen. Met één kennislaag voor meerdere modellen. De uitkomst van Lars uit ronde 1.
artikel: shared-organisational-memory
---

<!-- stijl: titel -->
# Shared organisational memory

Van losse AI-gesprekken naar kennis voor de hele organisatie. De uitkomst van Lars uit ronde 1.

---

<!-- stijl: oranje -->
## Het probleem

Zonder gedeeld geheugen blijft kennis in persoonlijke chats.

---

<!-- stijl: licht -->
## Drie bronnen, één geheugen

- **Lars:** gesprekken in ChatGPT
- **Mike:** gesprekken in Claude
- **Gedeelde documenten:** wat we al vastlegden
- **Het geheugen:** context, gesprekken, besluiten en kennis

![Shared organizational memory: bronnen, geheugen en de vier stappen](slides/img/shared-memory.jpg)

### Gerelateerd

- [Wat er in het geheugen staat](#shared-organisational-memory/wat-er-in-het-geheugen-staat)

---

<!-- stijl: donker -->
## Zo werkt het

- **Verzamelen:** leg belangrijke inzichten uit een gesprek vast
- **Valideren:** controleer ze samen voordat ze kennis worden
- **Bewaren:** in gedeelde bestanden, op een vaste plek
- **Ophalen:** meegeven aan volgende AI-sessies, in elk model

### Gerelateerd

- [Raw conversations naar validated knowledge](#slides-ai-exploration/38)
- [Zo werkt het: vier stappen](#shared-organisational-memory/zo-werkt-het-vier-stappen)

---

<!-- stijl: licht -->
## Eén werkplek, meerdere modellen

Eén kennislaag werkt voor ChatGPT, Claude, Gemini en een lokaal model.

- **Bouwstenen:** Markdown, GitHub, Dropbox, besluiten en skills
- **Waarom:** onafhankelijk van één model, dezelfde context, minder vendor lock-in
- **Daarna:** teamworkflows en eigen apps of agents

![One workspace, multiple models: een gedeelde laag onder vier modellen](slides/img/one-workspace-models.jpg)

---

<!-- stijl: foam -->
## De volgorde

- **1. Gedeelde bestanden:** kennis in Markdown, op één plek
- **2. Gedeeld protocol:** afspraken over waar wat staat en wie het bijwerkt
- **3. Verbonden intelligentie:** modellen en tools die de kennis zelf ophalen

---

<!-- stijl: licht -->
## Concept: Claude vragen vanuit ChatGPT

Via een eigen tool of MCP-laag roept ChatGPT Claude aan voor een tweede blik.

- **Toepassingen:** technische review, second opinion, herschrijven, modellen vergelijken
- **Beperkingen:** geen gedeeld geheugen, API-kosten, context zelf kiezen, niet ingebouwd
- **Wanneer:** pas als bestanden en protocol er al zijn

![Ask Claude from ChatGPT: een tool-laag tussen twee modellen](slides/img/ask-claude-from-chatgpt.jpg)

### Gerelateerd

- [Claude vragen vanuit ChatGPT](#shared-organisational-memory/claude-vragen-vanuit-chatgpt)

---

<!-- stijl: oranje -->
## Begin met GitHub, Markdown en Obsidian. Een eigen app komt later.

---

<!-- stijl: licht -->
## Nog uitzoeken

- [ ] Wie valideert wat, en wanneer?
- [ ] Welke mappenstructuur en bestandsnamen spreken we af?
- [ ] Hoe halen we kennis terug in ChatGPT en Claude?
- [ ] Kan ChatGPT via een eigen tool Claude bevragen, en wat kost dat?

### Gerelateerd

- [Eerste versie voor Studio Bakkie](#shared-organisational-memory/eerste-versie-voor-studio-bakkie)
- [Als app: Vercel en Supabase](#vercel-supabase/praktijkvoorbeeld-studio-bakkie-workspace)

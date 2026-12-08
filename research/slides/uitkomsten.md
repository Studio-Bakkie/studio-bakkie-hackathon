---
titel: Uitkomsten van de hackathon
datum: 2026-12-08
themas: samenwerken, design-naar-code, stackkeuze, mcp-skills-hooks
samenvatting: Alleen wat we hebben afgerond: de uitkomsten van de sessies, en waar we daarna dieper op ingaan.
---

<!-- stijl: titel -->
# Uitkomsten van de hackathon

Alleen wat we hebben afgerond. Per sessie de uitkomsten, en daarna de onderdelen waar we dieper op ingaan.

Dit deck groeit mee: na elke ronde komt er een slide bij.

---

<!-- stijl: bord -->
## Uitkomsten exploratiemap

Wat halen we uit deze hackathon dat ons als ontwerpers in onze huidige banen meerwaarde geeft? Het doel: deze onderdelen samenbrengen in een landingspagina voor Studio Bakkie, inclusief het brein.

Post-its met een oranje rand en een + hebben al een antwoord in een van de bestanden. Klik erop om het te lezen.

![De exploratiemap met post-its](slides/img/exploratiemap.jpg)

#### Workflow en tools

- [Beste workflow voor het developen van sites of apps](#beslisgids-productlevering/drie-fasen-in-elke-route)
- [Per product: de meest efficiënte workflow en toolbase, en de goedkoopste aanpak](#beslisgids-productlevering/twee-vragen-bepalen-de-route)
- Zelf bouwen of tools gebruiken?
- Inspirational concepting workflow
- Een MCP-stack voor designinspiratie, zoals Mobbin

#### Van design naar live

- Figma MCP naar AI naar live, en weer terug
- [Figma en Claude voor design, GitHub en Copilot naar live](#beslisgids-productlevering/route-c2-complexe-app-ontwerp-eerst)
- [Figma en website lopen uit elkaar: updates zijn niet consistent](#beslisgids-productlevering/wat-dit-betekent-voor-studio-bakkie)
- [Van CMS naar een (visuele) builder](#beslisgids-productlevering/route-b-website-met-cms)

#### Stack en techniek

- [Stacki (Astro) als basis](#stacki-astro-claude)
- GitHub Actions naar MCP, met oog op budget
- skills.md en instructions.md inzetten
- Tokenoptimalisatie
- [Veiligheid: testen op een preview of op live](#beslisgids-productlevering/drie-fasen-in-elke-route)

#### Organisatie

- Shared organisational memory: structuren
- White label: design system, CRM en datadashboard

### Toelichting

#### Het doel

De post-its beantwoorden één vraag: wat levert dit ons als ontwerpers op in ons huidige werk? Het tastbare eindproduct is een landingspagina voor Studio Bakkie waarin alle onderdelen samenkomen, inclusief het brein: het gedeelde geheugen uit [hoofdstuk 05](#slides-ai-exploration/34).

#### Workflow en tools

De rode draad is kiezen per product in plaats van één stack voor alles. Leg per type product vast welke workflow het snelst is, welke tools erbij horen en wat het per maand kost. Zelf bouwen of tools gebruiken is daarmee geen principekeuze maar een rekensom: bouwtijd en onderhoud tegenover abonnementen.

Concepting en inspiratie verdienen een eigen stap vóór het bouwen. Open vraag: kunnen we een inspiratiebron als Mobbin via MCP aansluiten, of blijft dat handwerk? Zie [Choosing the right intelligence](#slides-ai-exploration/11) en [Astro vs. Webflow vs. Next.js](#slides-ai-exploration/30).

#### Van design naar live

Twee routes kwamen op tafel: Figma MCP naar AI naar live, en Figma met Claude voor het ontwerp en GitHub met Copilot naar productie. Het knelpunt zit in de terugweg: verandert de website, dan loopt Figma achter en zijn updates niet meer consistent.

Spreek af wat de bron is, bijvoorbeeld design tokens in code als waarheid die terug naar Figma gaan. Een CMS of visuele builder laat klanten zelf wijzigen zonder die keten te breken. Zie [Figma to Astro](#slides-ai-exploration/31) en [CMS, rendering & content management](#slides-ai-exploration/32).

#### Stack en techniek

Stacki (Astro) is de voorlopige basis; het onderzoek staat in het [Stacki-artikel](#stacki-astro-claude). GitHub Actions kunnen checks en deploys automatiseren. De vraag is welke stappen een agent via MCP mag aansturen en wat dat aan runtime en tokens kost.

Een skills.md en instructions.md leggen vast hoe wij werken, zodat de agent minder hoeft te raden en minder tokens verbruikt. Veiligheid: eerst testen op een preview-omgeving, nooit direct op live. Zie [Teach AI how we work](#slides-ai-exploration/13) en [Local to production](#slides-ai-exploration/33).

#### Organisatie

Een gedeeld geheugen voorkomt dat kennis in losse chats verdwijnt. De structuur (mappen, eigenaarschap, review) is belangrijker dan de tool. White label is het model daarachter: een herbruikbaar design system, CRM en datadashboard die we per klant opnieuw inzetten. Zie [Single Source of Truth](#slides-ai-exploration/36) en [Reusable Organization Starter Kit](#slides-ai-exploration/54).

### Gerelateerd

- [Beslisgids productlevering](#beslisgids-productlevering)
- [Stacki, Astro en Claude](#stacki-astro-claude)
- [Exploratiemap in de praatplaten](#slides-ai-exploration/5)

---

<!-- stijl: bord -->
## Ronde 1: 30 minuten deepdive

Uit de exploratiemap kozen we twee onderdelen. Ieder onderzoekt er één en visualiseert het: eerst algemeen, daarna toegepast op de website van Studio Bakkie.

![Ronde 1 op het bord: opdracht, tijd en de gekozen onderdelen](slides/img/ronde-1.jpg)

#### De opdracht

- Ronde 1, 30 minuten onderzoek
- Eerst algemeen, dan toegepast op de Studio Bakkie-website
- Visualiseer en onderzoek de workflows

#### Lars: Shared organisational memory

- Structuren voor gedeelde kennis

#### Mike: workflow voor Studio Bakkie en de applicaties

- Figma en Claude voor design, GitHub en Copilot naar live
- Stacki (Astro) als basis
- Figma MCP naar AI naar live, en weer terug

### Toelichting

#### Zo werkt de ronde

Dertig minuten, ieder op een eigen onderdeel. Werk in twee stappen: eerst algemeen (hoe doen anderen dit, welke opties zijn er), daarna toegepast op de website van Studio Bakkie. Sluit af met een visualisatie die je in twee minuten aan de ander kunt uitleggen.

#### Lars: Shared organisational memory

Hoe structureren we gedeelde kennis zodat mensen en AI er allebei mee kunnen werken? Denk aan mappen en bestandsnamen, wie eigenaar is van welke kennis, en hoe een gesprek een gevalideerd besluit wordt. Toepassing: wat moet het brein van de Studio Bakkie-site weten, en waar staat dat?

Startpunten: [Single Source of Truth](#slides-ai-exploration/36), [From raw conversations to validated knowledge](#slides-ai-exploration/38) en [Knowledge Push & Pull](#slides-ai-exploration/39).

#### Mike: workflow en applicaties

Drie routes liggen op tafel: Figma met Claude voor design en GitHub met Copilot naar live, Stacki (Astro) als basis, en Figma MCP via AI naar live. Breng ze in één schema samen en markeer waar het terug moet naar Figma, want daar lopen updates nu uit elkaar. Toepassing: hoe bouwen en onderhouden we de Studio Bakkie-site met deze keten?

Startpunten: [Figma to Astro](#slides-ai-exploration/31), [Astro vs. Webflow vs. Next.js](#slides-ai-exploration/30) en het [Stacki-artikel](#stacki-astro-claude).

#### Wat we na 30 minuten hebben

Per persoon één visualisatie en drie bevindingen, genoteerd als besluit, hypothese of open vraag. Die komen als nieuwe slide in dit deck.

### Gerelateerd

- [Uitkomst Mike: beslisgids](#beslisgids-productlevering)
- [Uitkomst Mike in slides](#slides-beslisgids-in-slides)
- [Shared memory: Single Source of Truth](#slides-ai-exploration/36)
- [Figma to Astro](#slides-ai-exploration/31)

---

<!-- stijl: bord -->
## Uitkomst Mike: beslisgids productlevering

Kies de kleinste route die het doel haalt. Twee vragen kiezen een van vier routes, en elke route loopt via begrijpen, bouwen en testen naar live.

#### Twee vragen

- [Inloggen of eigen app-processen nodig?](#beslisgids-productlevering/twee-vragen-bepalen-de-route)
- [Website: past de klant zelf content aan?](#beslisgids-productlevering/twee-vragen-bepalen-de-route)
- [App: maatwerk-flows of veel rollen?](#beslisgids-productlevering/twee-vragen-bepalen-de-route)

#### Vier routes

- [A · Eenvoudige website](#beslisgids-productlevering/route-a-eenvoudige-website)
- [B · Website met CMS](#beslisgids-productlevering/route-b-website-met-cms)
- [C1 · Kleine MVP, code eerst](#beslisgids-productlevering/route-c1-kleine-mvp-code-eerst)
- [C2 · Complexe app, ontwerp eerst](#beslisgids-productlevering/route-c2-complexe-app-ontwerp-eerst)

#### Drie fasen

- [Begrijpen en akkoord](#beslisgids-productlevering/drie-fasen-in-elke-route)
- [Bouwen wat nodig is](#beslisgids-productlevering/drie-fasen-in-elke-route)
- [Testen op preview, dan live](#beslisgids-productlevering/drie-fasen-in-elke-route)

#### Optioneel

- [AI alleen bij meetbare waarde](#beslisgids-productlevering/optionele-keuzes)
- [Opsplitsen alleen waar nodig](#beslisgids-productlevering/optionele-keuzes)

### Toelichting

#### De routes

A is de snelste route met het minste onderhoud, maar wijzigen loopt via een developer. B laat de klant zelf publiceren, met CMS-kosten erbij. C1 test één taak met een werkende app. C2 stemt rollen en flows eerst af in Figma. Indicatieve toolkosten lopen van $30 tot ongeveer $95 per maand voor één maker.

#### Antwoord op de exploratiemap

Figma komt alleen terug in C2, met GitHub als bron voor code en tokens. Dat pakt het knelpunt aan dat Figma en de website uit elkaar lopen. De keten is Stacki of Astro, GitHub met Copilot, Vercel en Supabase waar nodig.

#### Verder lezen

Het volledige [artikel](#beslisgids-productlevering) en de [slides](#slides-beslisgids-in-slides). Bron: het [FigJam-bord](https://www.figma.com/board/h1etuURnko1bT7nWLbhqcB/December-2026-Hackathon?node-id=3-65).

### Gerelateerd

- [Artikel: beslisgids](#beslisgids-productlevering)
- [Slides: beslisgids](#slides-beslisgids-in-slides)
- [Wat het betekent voor ons](#beslisgids-productlevering/wat-dit-betekent-voor-studio-bakkie)
- [Open vragen](#beslisgids-productlevering/open-vragen)

---

<!-- stijl: bord -->
## Uitkomst Lars: shared organisational memory

Van losse AI-gesprekken naar kennis voor de hele organisatie. Verzamelen, valideren, bewaren en ophalen, in één kennislaag die elk model kan gebruiken.

![Shared organizational memory: bronnen, geheugen en de vier stappen](slides/img/shared-memory.jpg)

#### Vier stappen

- [Verzamelen wat belangrijk is](#shared-organisational-memory/hoe-ontwikkelen-we-gezamenlijk-kennis)
- [Samen valideren](#shared-organisational-memory/hoe-ontwikkelen-we-gezamenlijk-kennis)
- [Bewaren in gedeelde bestanden](#shared-organisational-memory/hoe-ontwikkelen-we-gezamenlijk-kennis)
- [Ophalen in volgende AI-sessies](#shared-organisational-memory/hoe-ontwikkelen-we-gezamenlijk-kennis)

#### Eén laag, meerdere modellen

- [ChatGPT, Claude, Gemini, lokaal](#multi-mind-architecture-v1/onze-toolinfrastructuur)
- [Markdown, GitHub, Dropbox, skills](#multi-mind-architecture-v1/onze-toolinfrastructuur)
- [Concept: Claude vragen vanuit ChatGPT](#multi-mind-architecture-v1/hoe-groeit-de-architectuur-met-ons-mee)

#### Waar het draait

- [Vercel host de app](#vercel-supabase/vercel-waar-de-app-draait)
- [Supabase bewaart de data](#vercel-supabase/supabase-waar-de-data-leeft)
- [Eerste versie: GitHub, Markdown en Obsidian](#shared-organisational-memory/van-concept-naar-implementatie)

### Toelichting

#### Het idee

Lars werkt vooral met ChatGPT, Mike met Claude. Wat we daar leren, blijft nu in persoonlijke chats. Een gedeeld geheugen maakt er context, besluiten en kennis van die we allebei, en elk model, kunnen gebruiken. Valideren is de belangrijkste stap: anders wordt het een tweede chatgeschiedenis.

#### De volgorde

Eerst gedeelde bestanden, dan een gedeeld protocol (waar staat wat, wie werkt het bij), dan verbonden intelligentie. Claude aanroepen vanuit ChatGPT via een eigen tool is een latere stap, met API-kosten en zonder automatisch gedeeld geheugen.

#### Vercel en Supabase

Vercel beantwoordt "waar draait onze app?", Supabase "waar leeft onze data?". Voor websites zijn Astro, GitHub en Vercel genoeg. Supabase komt pas in beeld bij inlog, gedeelde data of een eigen kennisplatform. Dat sluit aan op route C1 en C2 uit de beslisgids van Mike.

#### Verder lezen

De artikelen [Shared organisational memory](#shared-organisational-memory) en [Vercel en Supabase](#vercel-supabase), elk met slides.

### Gerelateerd

- [Artikel: shared memory](#shared-organisational-memory)
- [Slides: shared memory](#slides-shared-memory-in-slides)
- [Artikel: Vercel en Supabase](#vercel-supabase)
- [Slides: Vercel en Supabase](#slides-vercel-supabase-in-slides)

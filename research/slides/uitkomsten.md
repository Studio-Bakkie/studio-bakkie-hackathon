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

![De exploratiemap met post-its](slides/img/exploratiemap.jpg)

#### Workflow en tools

- Beste workflow voor het developen van sites of apps
- Per product: de meest efficiënte workflow en toolbase, en de goedkoopste aanpak
- Zelf bouwen of tools gebruiken?
- Inspirational concepting workflow
- Een MCP-stack voor designinspiratie, zoals Mobbin

#### Van design naar live

- Figma MCP naar AI naar live, en weer terug
- Figma en Claude voor design, GitHub en Copilot naar live
- Figma en website lopen uit elkaar: updates zijn niet consistent
- Van CMS naar een (visuele) builder

#### Stack en techniek

- Stacki (Astro) als basis
- GitHub Actions naar MCP, met oog op budget
- skills.md en instructions.md inzetten
- Tokenoptimalisatie
- Veiligheid: testen op een preview of op live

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

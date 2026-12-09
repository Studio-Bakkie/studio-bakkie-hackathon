---
titel: Shared organisational memory
datum: 2026-12-08
bijgewerkt: 2026-12-09
themas: context-engineering, samenwerken, mcp-skills-hooks
samenvatting: Hoe we bij Studio Bakkie individueel met AI werken, gezamenlijk kennis ontwikkelen en gevalideerde inzichten hergebruiken.
status: lopend
---

## Wat is Shared Organisational Memory?

Een Shared Organisational Memory is het gedeelde kennisgeheugen van een organisatie. Het bevat de informatie die mensen en AI-agents nodig hebben om consistent te werken en voort te bouwen op eerdere inzichten.

Bij Studio Bakkie leggen we deze kennis vast in Markdown-bestanden die we via GitHub beheren. De kennis blijft daarmee onafhankelijk van ChatGPT, Claude of een andere AI-provider.

Het doel is niet om alle gesprekken te bewaren, maar om waardevolle uitkomsten beschikbaar te maken voor toekomstige werkzaamheden.

## Waarom hebben we dit nodig?

- **Contextverlies:** bij nieuwe AI-sessies moeten we vaak opnieuw uitleggen wie we zijn, hoe we werken en wat het project inhoudt.
- **Kennissilo's:** inzichten uit individuele AI-gesprekken zijn niet automatisch beschikbaar voor collega's.
- **Inconsistentie:** zonder gedeelde standaarden kunnen verschillende mensen en AI-agents tegenstrijdige keuzes maken.
- **Verloren besluiten:** argumentatie achter eerdere keuzes is moeilijk terug te vinden.

Door kennis gezamenlijk vast te leggen, verminderen we herhaling en maken we samenwerking consistenter. De verwachte tijdwinst en kwaliteitsverbetering moeten we in de praktijk nog toetsen.

## Van individueel naar collectief geheugen

We onderscheiden drie kennisniveaus:

| Mind | Centrale vraag | Inhoud |
| --- | --- | --- |
| Organizational Mind | Hoe werken wij? | Gedeelde standaarden, workflows, Skills en kennis. |
| Project Mind | Wat bouwen we? | Briefing, merkidentiteit, requirements, design en projectkennis. |
| Personal Mind | Hoe werk ik? | Professioneel profiel, voorkeuren en persoonlijke Skills. |

![Drie afzonderlijke Minds leveren relevante context aan een AI-sessie.](../slides/img/three-minds-architecture.png)

De Organizational Mind wordt gedeeld binnen Studio Bakkie. Projectkennis blijft binnen de betreffende private projectrepository. De Personal Mind blijft lokaal en wordt alleen met expliciete toestemming geraadpleegd.

De definitieve indeling en onderbouwing van deze drie Minds staan in [Multi-Mind Architecture V1](#multi-mind-architecture-v1).

## Hoe ontwikkelen we gezamenlijk kennis?

1. **Knowledge Pull:** haal relevante, toegestane en gevalideerde informatie op voor de opdracht.
2. **Work Session:** gebruik deze context tijdens research, design, strategie of development.
3. **Knowledge Push:** selecteer nieuwe inzichten, vergelijk ze met bestaande kennis en stel updates voor in de juiste `inbox/`.
4. **Validation:** beoordeel de voorstellen, controleer bronnen en corrigeer aannames. Gedeelde kennis wordt door een collega beoordeeld; persoonlijke voorstellen beoordeel je zelf.
5. **Reuse:** verwerk goedgekeurde informatie op de juiste plek en maak deze beschikbaar voor volgende sessies.

Een inzicht uit een AI-gesprek is niet automatisch een feit of besluit. De inbox voorkomt dat ongetoetste voorstellen direct als geldende kennis worden gebruikt.

## Praktijkvoorbeeld

Mike onderzoekt met Claude hoe we bestaande websites naar Astro kunnen migreren. Na een geslaagde test laat hij Claude de bevindingen en een voorgestelde workflow vastleggen in de organisatie-inbox, zonder vertrouwelijke klantinformatie.

Lars beoordeelt het voorstel. Na goedkeuring komt het onderzoek in `knowledge/` en kan de herhaalbare procedure in `workflows/` worden vastgelegd. Een uitvoerbare AI-instructie kan vervolgens als Skill worden toegevoegd.

Bij een volgend klantproject haalt Lars met zijn AI-agent de relevante goedgekeurde workflow op. Die combineert hij met de specifieke klantbriefing, merkidentiteit en requirements.

Zo wordt een individueel experiment herbruikbare bedrijfskennis. Dit is een beoogd praktijkvoorbeeld, geen afgeronde test.

## Onze werkafspraken

- **Eén bron:** ieder kennisitem heeft één gezaghebbende locatie. Andere documenten verwijzen daarnaar.
- **Selectieve context:** laad alleen informatie die relevant en toegestaan is voor de taak.
- **Validatie:** leg auteur, datum, bron en status vast. Markeer vervangen besluiten en verwijs naar hun opvolger.
- **Privacy:** houd persoonlijke informatie, klantkennis en organisatiekennis gescheiden. Bewaar geen wachtwoorden of API-sleutels in het geheugen.
- **Onderhoud:** beoordeel gedeelde inboxvoorstellen wekelijks, op vrijdag in 30 minuten, en houd documenten kort en actueel. Zie [Kennisritme en wekelijkse review](#multi-mind-architecture-v1/knowledge-pull-knowledge-push).

GitHub ondersteunt versiebeheer en review. Obsidian kan dienen als menselijke kennisinterface; VS Code en lokale AI-agents werken met dezelfde bestanden wanneer zij daarvoor toegang hebben. Geen van deze tools synchroniseert automatisch alle persoonlijke AI-gesprekken.

## Van concept naar implementatie

We beginnen met lokale Markdown-bestanden, private GitHub-repositories, AI-instructies en het Knowledge Pull & Push-protocol. De eerste pilot moet aantonen dat beide collega's dezelfde gevalideerde kennis kunnen gebruiken en nieuwe inzichten correct kunnen terugschrijven, zonder informatie tussen ongeautoriseerde Minds te delen.

Een database, MCP-server, automatische Context Router of eigen kennisportaal is voorlopig niet nodig. We voegen deze pas toe wanneer de handmatige workflow aantoonbaar beperkingen oplevert.

Lees verder:

- [Multi-Mind Architecture V1](#multi-mind-architecture-v1): de gekozen mappenstructuur, verantwoordelijkheden en ontwerpkeuzes.
- [Je Multi-Mind inrichten](#instructie-multi-mind-inrichten): praktische implementatie.
- [Connected Workflows](#connected-workflows): hoe we kennis en code tussen twee werkplekken synchroon houden, en wat we daarvan kunnen automatiseren.

## Logboek

- **2026-12-08:** eerste onderzoeksversie en verdere verdieping tijdens de hackathon.
- **2026-12-08:** gecureerd tot conceptartikel; de definitieve architectuur is ondergebracht in Multi-Mind Architecture V1. De implementatie moet nog worden gevalideerd.
- **2026-12-09:** verwijzing naar Connected Workflows toegevoegd.
- **2026-12-09:** de V1-structuur is doorgevoerd in de `multi-mind`-repository; onderhoud volgt nu de wekelijkse Knowledge Review.

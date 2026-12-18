---
titel: Eén gedeeld kennisgeheugen voor mens en AI
datum: 2026-12-09
bijgewerkt: 2026-12-09
themas: context-engineering, samenwerken, mcp-skills-hooks
samenvatting: Waarom een team met AI een gedeeld geheugen nodig heeft, wat erin staat en hoe je het samen opbouwt: ophalen, werken, voorstellen, valideren en hergebruiken.
status: lopend
tools: github, chatgpt
outdated: Het onderhoud via een wekelijks reviewmoment van 30 minuten is vervangen door automatische synchronisatie en de wekelijkse Kennisreview.
---

## Wat is een gedeeld kennisgeheugen?

Een gedeeld kennisgeheugen (shared organisational memory) is de vastgelegde kennis van een team, in een vorm die mensen en AI-tools allebei kunnen lezen. Het bevat wat je nodig hebt om consistent te werken en voort te bouwen op eerdere inzichten: wie je bent, hoe je werkt, wat je hebt besloten en waarom.

Wij leggen die kennis vast in korte Markdown-bestanden die we via GitHub beheren. Daardoor is de kennis niet afhankelijk van ChatGPT, Claude of een andere AI-leverancier.

Het doel is niet om alle gesprekken te bewaren. Het gaat erom dat waardevolle uitkomsten beschikbaar blijven voor het volgende werk.

![Drie afzonderlijke kennisbronnen leveren samen de context voor een AI-sessie](../slides/img/drie-minds.png)

## Waarom heb je dit nodig?

- **Contextverlies:** elke nieuwe AI-sessie begint bij nul. Je legt steeds opnieuw uit wie je bent, hoe je werkt en waar het over gaat.
- **Kennissilo's:** wat een collega in zijn eigen chat uitzoekt, ziet de ander niet. De een leert in ChatGPT, de ander in Claude.
- **Inconsistentie:** zonder gedeelde standaarden maken mensen en AI-tools tegenstrijdige keuzes.
- **Verloren besluiten:** over drie maanden weet niemand meer waarom je voor een bepaalde aanpak koos.
- **Brainstorm lijkt besluit:** een AI-antwoord voelt als waarheid, ook als niemand het heeft gecontroleerd.

Door kennis samen vast te leggen, hoef je minder te herhalen en werk je consistenter. Hoeveel tijd en kwaliteit dat oplevert, moet de praktijk nog uitwijzen.

## Drie niveaus van kennis

| Mind | Centrale vraag | Inhoud |
| --- | --- | --- |
| Organizational Mind | Hoe werken wij? | Gedeelde standaarden, werkwijzen, skills en kennis. |
| Project Mind | Waar werken we aan? | Opdracht, doelgroep, eisen, ontwerp en projectkennis. |
| Personal Mind | Hoe werk ik? | Professioneel profiel, voorkeuren en persoonlijke skills. |

De Organizational Mind delen we met het hele team. Projectkennis blijft in de private repository van dat project. De Personal Mind blijft op je eigen computer en wordt alleen met expliciete toestemming gebruikt. De uitwerking staat in [De Multi-Mind-architectuur](#multi-mind-architectuur).

## Hoe bouw je samen kennis op?

1. **Knowledge Pull:** haal voor de taak de relevante, toegestane en gevalideerde kennis op.
2. **Werksessie:** gebruik die context tijdens onderzoek, ontwerp, strategie of ontwikkeling.
3. **Knowledge Push:** selecteer nieuwe inzichten, vergelijk ze met wat er al staat en stel een update voor in de juiste `inbox/`.
4. **Validatie:** beoordeel het voorstel, controleer bronnen en corrigeer aannames. Gedeelde kennis beoordeelt een collega; persoonlijke voorstellen beoordeel je zelf.
5. **Hergebruik:** goedgekeurde kennis komt op de juiste plek en is beschikbaar voor volgende sessies, in elke AI-tool.

Een inzicht uit een AI-gesprek is niet automatisch een feit of besluit. De inbox voorkomt dat ongetoetste voorstellen meteen als geldende kennis worden gebruikt. Hoe dat ritme er in de praktijk uitziet: [De kennisflow](#kennisflow-pull-push-review).

## Een voorbeeld

Een collega onderzoekt met Claude hoe je een nieuw leertraject het snelst van idee naar eerste versie brengt. Na een geslaagde test laat die collega Claude de bevindingen en een voorgestelde werkwijze vastleggen in de inbox, zonder vertrouwelijke klantinformatie.

Een andere collega beoordeelt het voorstel. Na goedkeuring komt het onderzoek in `knowledge/` en de herhaalbare werkwijze in `workflows/`. Een uitvoerbare AI-instructie kan daarna als skill worden toegevoegd.

Bij het volgende traject haalt die tweede collega, in ChatGPT of Claude, de goedgekeurde werkwijze op en combineert die met de specifieke opdracht. Zo wordt een individueel experiment herbruikbare teamkennis.

## Werkafspraken

- **Eén bron:** elk kennisitem heeft één gezaghebbende plek. Andere documenten verwijzen daarnaar.
- **Selectieve context:** laad alleen wat relevant en toegestaan is voor de taak.
- **Validatie:** leg auteur, datum, bron en status vast. Een vervangen besluit krijgt een verwijzing naar zijn opvolger, in plaats van te verdwijnen.
- **Privacy:** houd persoonlijke informatie, klantkennis en teamkennis gescheiden. Geen wachtwoorden of API-sleutels in het geheugen.
- **Onderhoud:** beoordeel de gedeelde inbox wekelijks, op een vast moment van 30 minuten, en houd documenten kort.

## Klein beginnen

Begin met lokale Markdown-bestanden, een private GitHub-repository, gedeelde AI-instructies en het Pull- en Push-protocol. De eerste test is of twee collega's dezelfde gevalideerde kennis gebruiken en nieuwe inzichten correct terugschrijven.

Een database, MCP-server of eigen kennisportaal is in het begin niet nodig. Voeg die pas toe als de eenvoudige werkwijze aantoonbaar tekortschiet.

Lees verder:

- [Eén waarheid, meerdere AI's](#een-waarheid-meerdere-ais): hoe verschillende AI-tools dezelfde kennis gebruiken.
- [De Multi-Mind-architectuur](#multi-mind-architectuur): de mappenstructuur en ontwerpkeuzes.
- [Multi-Mind opzetten](#instructie-multi-mind-opzetten): stap voor stap.

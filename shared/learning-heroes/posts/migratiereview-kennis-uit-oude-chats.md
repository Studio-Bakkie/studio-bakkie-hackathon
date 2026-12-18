---
titel: De migratiereview: kennis uit oude chats nalopen voordat die vastligt
datum: 2026-12-17
bijgewerkt: 2026-12-17
themas: context-engineering, samenwerken, agentic-tools
samenvatting: Een deep scan haalt per oude chat alle kennis boven, met één label per punt. De migratiereview is een kleine pagina in je browser waarin je die punten naloopt en goedkeurt, voordat Claude Code ze in de organisatie-mind, de management-mind of je eigen Personal Mind zet.
status: lopend
tools: github, chatgpt
---
**Waarom een aparte review?** Een deep scan van één oude chat levert al snel twintig punten op. Over tien chats zijn dat er honderden, en niet alles hoort op dezelfde plek. Een werkwijze is voor het hele team, een tarief alleen voor de eigenaren en een persoonlijke voorkeur alleen voor jezelf. De migratiereview laat je dat in een paar minuten per chat controleren, voordat er iets in GitHub komt.

## De route van chat naar repository

De migratie loopt in vijf stappen. De review zit precies in het midden: na het ophalen, vóór het vastleggen.

1. **Deep scan per chat.** Je plakt de deep-scan-prompt aan het eind van een belangrijke oude chat in Claude of ChatGPT. De AI loopt het hele gesprek door en levert een Markdown-bestand op.
2. **Verzamelen.** Alle bestanden gaan in één eigen project, `Kennismigratie`. Dat project is alleen voor jezelf, want er staan ook persoonlijke punten in. Op "maak de review" controleert de AI het formaat en geeft per chat een schoon bestand terug.
3. **Migratiereview.** Je laadt de bestanden in de reviewpagina, loopt ze na en keurt ze goed.
4. **Vastleggen.** Je geeft het resultaat aan Claude Code (of Codex in ChatGPT), gekopieerd of als bestand. Die zet elk punt op zijn plek en opent per repository een pull request.
5. **Wekelijkse Kennisreview.** De pull requests worden automatisch verwerkt. Elke vrijdag krijgen de eigenaren een overzicht van alles wat die week nieuw is in de Multi-Mind, dus ook wat uit de migratie kwam en waar het staat. De Personal Mind komt daar nooit in. Dit onderdeel wordt nog verder uitgebouwd.

## Eén regel per punt

Alles draait om een vast regelformaat. De deep scan schrijft elk punt als één regel met een nummer, een korte titel en velden gescheiden door een verticale streep:

```text
- [C-01] Intake bij elk traject | Label: ORG | Kopje: Didactiek en werkwijzen | Zeker: bevestigd | Beschrijving: We starten elk traject met een intake van een uur. | Citaten: Ik: "zoals altijd beginnen we met een intake" | Context: Kwam in meerdere trajecten terug. | Waarom: vaste werkwijze
```

- **Nummer.** Per chat oplopend (`C-01`, `C-02`). Daarmee kun je later één punt terugvinden of verplaatsen: "verplaats C-07 naar de organisatie".
- **Label.** Precies één per punt. Het label bepaalt waar het punt terechtkomt.
- **Citaten.** Letterlijke zinnen uit de chat. Zo zie je in de review waar een punt op rust, zonder de hele chat terug te lezen.
- **Zeker en Waarom.** Hoe zeker de AI is en waarom dit label. Een aanname verdient meer aandacht dan iets wat bevestigd is.
- **Opties.** Alleen bij `TWIJFEL`: de labels waartussen de AI twijfelt, bijvoorbeeld `Opties: ORG / KLANT`. Daarmee kies je in de review met één tik.

## Labels en bestemmingen

Er zijn vier plekken. De review groepeert de labels per plek, elk met een eigen kleur.

| Plek | Labels | Wie kan het lezen |
| --- | --- | --- |
| Organisatie-mind | `ORG`, `KLANT` | Het hele team |
| Management-mind | `MANAGEMENT/geld`, `/mensen`, `/strategie`, `/klantrelaties`, `/contracten` | Alleen de eigenaren |
| Personal Mind | `PERSOONLIJK/profiel`, `/voorkeuren`, `/werkwijzen`, `/prive` | Alleen jijzelf |
| Nergens | `NIET-BEWAREN` | Niemand |

Daarnaast is er `TWIJFEL`: punten waarvan de AI niet zeker weet waar ze horen. In de review kies je met één tik een van de opties. Keur je het punt goed zonder te kiezen, dan komt het op beide plekken. Eén uitzondering: bij twijfel tussen organisatie en management wordt het altijd management, want verhuizen van management naar organisatie is makkelijk en andersom niet. Staan er geen opties bij, dan beslist Claude bij het vastleggen volgens de vaste beslisvolgorde.

![Een punt met twijfel tussen ORG en KLANT, met een knop per label](../slides/img/migratiereview-twijfel.png)

`NIET-BEWAREN` is bewust smal: alleen wachtwoorden, toegangscodes en gezondheidsinformatie over andere mensen. Wat in git staat, blijft in de geschiedenis staan. Zulke punten gaan daarom niet mee bij het kopiëren.

## Drie stappen in de pagina

De pagina zelf heeft drie stappen bovenin: **Inladen**, **Review** en **Afronden**.

### Inladen

Je uploadt de bestanden uit je migratieproject, meerdere tegelijk. De pagina leest alleen regels in het vaste formaat. Klopt een label niet met de lijst, dan zet de pagina het punt op `TWIJFEL` en meldt dat. Lukt uploaden niet, bijvoorbeeld op een telefoon, dan plak je de tekst. Staat die niet in het vaste formaat, dan maakt de pagina zelf reviewpunten van de alinea's, met een eerste gok voor het label die je daarna naloopt.

### Review

![Overzicht per plek: hoeveel punten naar de organisatie-mind, de management-mind en de Personal Mind gaan, en hoeveel een melding hebben](../slides/img/migratiereview-overzicht.png)

Bovenaan staat een overzicht per plek, met daarnaast hoeveel punten je hebt aangepast en hoeveel er een melding hebben. Tik op een blok en je ziet alleen die punten, over alle bestanden heen. Wil je één chat apart nalopen, kies dan het bestand.

Per punt kun je:

- **goedkeuren** met het vinkje;
- **het label wijzigen**, als het punt op een andere plek hoort;
- **de bron en context** openklappen, met de letterlijke citaten uit de chat;
- **de tekst aanpassen**, bijvoorbeeld om een naam te vervangen door een rol;
- **het punt niet meenemen** met de prullenbak, en het later terugzetten.

![Een punt met een melding: er wordt geld genoemd onder ORG, met de vraag of het naar MANAGEMENT/geld moet](../slides/img/migratiereview-melding.png)

Sommige punten krijgen een rode melding. De pagina zoekt in de tekst naar signalen die niet bij het label passen:

| Signaal | Vraag van de pagina |
| --- | --- |
| Geld onder `ORG` of `KLANT` | Moet dit naar `MANAGEMENT/geld`? |
| Iets wat op een wachtwoord of code lijkt | Moet dit eruit? |
| Gezondheid, niet onder persoonlijk | Over jezelf naar `PERSOONLIJK/prive`, over een ander niet bewaren |
| Deelnemer met een volledige naam | Maak er een rol of initiaal van |
| Een naam onder `ORG` | Mag dit met naam, of hoort het bij `MANAGEMENT/mensen`? |
| Onbekend label | Kies het juiste label of laat het op `TWIJFEL` |

Je beantwoordt de melding met één knop. Pas daarna kun je het punt goedkeuren. Zijn alle punten van een chat goedgekeurd of eruit gehaald, dan is het bestand vanzelf geaccepteerd. Staan er nog punten open, dan kun je het bestand ook bewust "toch accepteren".

### Afronden

![Afronden: per bestand de goedgekeurde punten, een balk met waar alles heen gaat, en de stappen om het vast te leggen met Claude of ChatGPT](../slides/img/migratiereview-afronden.png)

De laatste stap toont per bestand de goedgekeurde punten en een balk met de verdeling over de plekken. Daaronder staan de stappen om het vast te leggen, voor Claude of voor ChatGPT:

1. Neem het resultaat mee. Kopiëren zet alles als één tekst op je klembord, met de opdracht voor de AI er al bovenaan in. Je kunt ook downloaden: één Markdown-bestand, dat een AI het makkelijkst leest, of een zip met een bestand per chat.
2. Open Claude Code met de repository's van de organisatie-mind, de management-mind en je eigen Personal Mind. In ChatGPT werkt Codex per repository.
3. Plak het resultaat of voeg het bestand toe. De tekst vertelt de AI dat de labels al gereviewd zijn, welke punten je zelf hebt goedgekeurd, dat een punt met twee labels op beide plekken komt en dat persoonlijke punten nooit naar een gedeelde repository gaan.
4. De AI controleert elk punt nog één keer op de harde grens (wachtwoorden, codes, gezondheid van anderen), zet de punten op hun plek en opent drie pull requests. Wat hij verplaatst, meldt hij in een controlelog.
5. Vrijdag volgt de wekelijkse Kennisreview. Klik daarna in je Claude-project op Sync, zodat Claude de nieuwe kennis ook kent.

## Waarom alles in de browser blijft

De migratiereview is één HTML-bestand, zonder server en zonder account. De bestanden worden in je browser gelezen en er wordt niets verstuurd of opgeslagen. Dat is bewust: in de punten staan persoonlijke en vertrouwelijke zaken, en de pagina heeft geen toegang tot GitHub nodig. Pas als jij het resultaat kopieert of downloadt en aan je AI geeft, gaat er iets naar een repository, en dan alleen via een pull request.

Dat heeft één gevolg: sluit je het tabblad, dan is je review weg. Rond een review daarom in één keer af, of houd de bestanden in je migratieproject bij de hand om opnieuw te beginnen. Het reviewoverzicht kun je kopiëren en voor jezelf bewaren, maar deel het niet: er staan persoonlijke punten in.

## Hoe de pagina is opgebouwd

Voor wie de pagina wil aanpassen of in een ander team wil gebruiken:

- **Eén lijst met labels** bovenaan het script. Elk label heeft een plek en een groep. Daaruit volgen de blokken, de kleuren, de keuzelijst en de volgorde bij het kopiëren. Een label toevoegen is één regel.
- **Een lezer voor het regelformaat.** Die splitst elke regel op de verticale streep in velden. Onbekende velden blijven bewaard en gaan mee bij het kopiëren, zodat de AI bij het vastleggen niets mist.
- **Een omzetter voor vrije tekst.** Alleen als er geen regels in het vaste formaat staan. Die maakt van elke alinea of opsomming een punt en raadt een label op basis van woorden als "tarief", "contract" of "ik".
- **Meldingen als losse regels.** Elke controle is een kleine zoekregel met een vraag en de mogelijke antwoorden. Wat je negeert, onthoudt de pagina per punt.
- **Twee uitvoerformaten.** De tekst voor je AI bevat alleen wat mee moet, gegroepeerd per label met de bestemming erbij, per punt of je het hebt goedgekeurd, plus een lijst van wat je hebt aangepast. Die tekst kun je kopiëren of downloaden als één Markdown-bestand of als zip. Het reviewoverzicht is een tabel per label met alle nummers.

De pagina staat in de starterset bij de onboarding, naast de deep scan, het migratieproject en de indelingsregel. Lees ook [de kennisflow: Pull, Push en Review](#kennisflow-pull-push-review), [je Personal Mind](#personal-mind-prive-en-gedeeld) en [de Multi-Mind-architectuur](#multi-mind-architectuur).

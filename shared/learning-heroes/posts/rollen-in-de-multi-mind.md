---
titel: Rollen in de Multi-Mind: wie bepaalt wat waar is
datum: 2026-12-10
bijgewerkt: 2026-12-10
themas: samenwerken, git-github, context-engineering
samenvatting: De hele kennisflow van een gedeeld AI-geheugen in zes stappen, plus wat je toevoegt als niet iedereen in een organisatie bepaalt wat waar is: eigenaren, domeinen en bijdragers.
status: lopend
tools: github
outdated: Gaat uit van drie lagen, een lokale Personal Mind en een wekelijkse reviewvergadering van 30 minuten. Nu: vier lagen, automatische synchronisatie en de wekelijkse Kennisreview.
---
Een gedeeld kennisgeheugen begint vaak in een klein team waarin iedereen gelijk is: iedereen stelt voor, alles merget vanzelf en samen beslist het team in de wekelijkse review. Dat past bij een team van gelijken. In veel organisaties werkt het anders. Daar bepalen een of twee mensen hoe de organisatie werkt, en zijn de anderen specialist in hun eigen vak.

Dit artikel doet twee dingen. Eerst loopt het in zes stappen door de hele opzet, in de volgorde waarin je het aan iemand uitlegt. Daarna beschrijft het wat je toevoegt voor een organisatie met een hiërarchie: rollen. Hoe je dat neerzet, staat in de instructie [Een Multi-Mind met rollen opzetten](#instructie-multi-mind-met-rollen-opzetten).

## Stap 1 · Drie lagen kennis

Kennis zit op drie plekken, elk met een eigen eigenaar en eigen toegang:

- **Personal Mind:** jouw voorkeuren, rol en werkwijze. Lokaal en privé.
- **Organizational Mind:** wat voor de hele organisatie geldt: werkafspraken, standaarden, methodes, besluiten. Eén gedeelde repository.
- **Project Mind:** wat alleen voor één project of klant geldt. In de repository van dat project.

Een AI-sessie leest alleen de lagen die bij de taak horen. Meer: [De Multi-Mind-architectuur](#multi-mind-architectuur).

## Stap 2 · Eén bron van waarheid op GitHub

De Organizational Mind is een gewone GitHub-repository met Markdown-bestanden. Daardoor lezen Claude, ChatGPT, Codex en mensen allemaal dezelfde tekst, en heeft elke wijziging een auteur, een datum en een reden. Niemand schrijft rechtstreeks op `main`: wijzigingen gaan via een branch en een pull request (PR). Meer: [Een gedeeld kennisgeheugen](#gedeeld-kennisgeheugen) en [GitHub als verbindingslaag](#github-als-verbindingslaag).

## Stap 3 · De kennisflow: Pull, Push en Review

Drie vaste momenten zorgen dat kennis uit losse AI-sessies in de gedeelde waarheid komt:

| Moment | Wat | Resultaat |
| --- | --- | --- |
| Start van een taak | Knowledge Pull (`k-pull`) | Een contextbrief uit de gevalideerde kennis. Er wordt niets geschreven. |
| Tijdens en na het werk | Knowledge Push (`k-push`) | Eén voorstel per inzicht in `inbox/`, met `status: proposed`. |
| Wekelijks, 30 minuten | Knowledge Review | Samen de inbox doorlopen. Wat is goedgekeurd, komt in de echte bestanden. |

Het onderscheid tussen de inbox en de goedgekeurde bestanden is de kern: een voorstel is nog geen waarheid. De AI leest bij een Pull alleen de goedgekeurde bestanden. Meer: [De kennisflow: Pull, Push en Review](#kennisflow-pull-push-review) en [Stel k-pull, k-push en k-push-deep in](#instructie-korte-opdrachten-instellen).

## Stap 4 · Kennis merget vanzelf, code niet

Een GitHub Action bekijkt elke PR. Wijzigt hij alleen kennis (Markdown of afbeeldingen in de kennismappen, geen agent-instructies, geen verborgen bestanden), dan merget hij automatisch. Scripts, instellingen en templates wachten altijd op een mens. Zo blijft de drempel om kennis te delen laag, en gaat niets wat het gedrag van de AI verandert ongezien naar binnen.

Het besluit tot goedkeuren valt in de review, niet bij het mergen van de inbox. Daarom kan de inbox-PR automatisch.

## Stap 5 · De flow loopt zonder dat je eraan denkt

Lokale hooks in Claude Code halen bij de start van een sessie de nieuwste kennis op en vragen tijdens het werk of er iets vast te leggen is. Ze committen of pushen nooit zelf. Wat niet als bestand is weggeschreven voordat de sessie stopt, is weg. Een wekelijkse herinnering zet de review in de agenda. Meer: [De kennisflow automatiseren](#kennisflow-automatiseren).

## Stap 6 · Meerdere organisaties, één Personal Mind

Werk je voor meer dan één organisatie, dan krijgt elke organisatie haar eigen Organizational Mind en eigen rechten. Je Personal Mind blijft één. Wat je bij de ene organisatie leert over je vak, mag mee in je persoonlijke laag; interne besluiten en gegevens blijven bij hun organisatie. Meer: [Eén persoonlijke laag, meerdere organisaties](#persoonlijke-laag-meerdere-organisaties).

## Het probleem: niet iedereen bepaalt wat waar is

In stap 3 en 4 is iedereen gelijk. Neem een organisatie met twee eigenaren die samen bepalen hoe de organisatie werkt, en een designer die zich op design richt. Als de eigenaren iets bespreken en vastleggen, is dat de werkwijze. Als de designer een idee heeft over hoe leertrajecten worden opgebouwd, is dat een voorstel: waardevol, maar het wordt pas waarheid als de eigenaren het goedkeuren. Over design zelf beslist de designer wel.

De kennisflow hoeft daarvoor niet anders. Wat verandert, is wie een wijziging direct waarheid mag maken.

## Drie rollen

| Rol | Wie | Kennis-PR |
| --- | --- | --- |
| Eigenaar | Bepaalt de koers en de werkwijze van de organisatie | Merget direct, overal |
| Domein | Iemand die over één vakgebied beslist, bijvoorbeeld de designer over `standards/design.md` | Merget direct, maar alleen binnen dat domein |
| Bijdrager | Iedereen met schrijfrechten, voor alles buiten zijn eigen domein | Wacht tot een eigenaar hem bekijkt en merget |

Eén persoon kan meerdere rollen hebben: de designer is domeineigenaar van design en bijdrager voor de rest. Een PR merget alleen direct als de auteur dat voor elk gewijzigd bestand mag.

## Waar de goedkeuring zit

Er zijn twee poorten: kennis komt de inbox in, en kennis gaat van de inbox naar de goedgekeurde bestanden.

- **De inbox blijft open.** Een voorstel is nog geen waarheid, dus iedereen mag voorstellen indienen en die mergen vanzelf. Zo deelt een bijdrager zijn inzichten zonder dat hij eerst iemand hoeft te vragen, en zien de eigenaren alles op één plek.
- **De goedgekeurde bestanden zijn van de eigenaren.** De wekelijkse review draait bij voorkeur een eigenaar; zijn review-PR merget direct. Draait een bijdrager de review, dan wacht die PR op een eigenaar.
- **Eigenaren hoeven niet op vrijdag te wachten.** Als zij iets besluiten, leggen ze het meteen vast in de goedgekeurde bestanden.

Wil een organisatie dat ook voorstellen eerst langs een eigenaar gaan, dan sluit ze de inbox voor bijdragers. Dan doet een bijdrager in feite een apart voorstel aan de eigenaren: zijn PR wacht, de eigenaren worden gevraagd om te kijken, en pas na hun merge staat het voorstel in de inbox. Dat geeft meer controle en meer werk voor de eigenaren. Begin met een open inbox.

## Wat het niet haalt

Een afgewezen voorstel gaat met `status: rejected` naar `inbox/archive/`, met de reden. Zo blijft zichtbaar dat het besproken is. Is het inzicht wel waardevol voor de bijdrager zelf, dan houdt hij het in zijn Personal Mind. Geldt het alleen voor één project, dan hoort het in de Project Mind.

## Hoe het technisch werkt

Alles zit in de kennisrepository zelf:

- **Een rollenbestand** (`.github/kennis-rollen.txt`) met regels als `eigenaar: <login>` en `domein organization-mind/standards/design.md: <login>`. Het staat in `.github/`, dus een wijziging eraan wacht altijd op een mens.
- **De bestaande merge-workflow** controleert eerst of een PR alleen kennis bevat, en daarna of de auteur die kennis direct mag laten mergen. Zo niet, dan krijgt de PR het label `wacht-op-eigenaar`, worden de eigenaren als reviewer gevraagd en zet de workflow één opmerking op de PR. Een eigenaar merget hem of geeft feedback.
- **De regel draait altijd vanaf `main`**, zodat niemand hem in zijn eigen PR kan versoepelen.

Er is een grens. Op het gratis GitHub-plan zijn branch protection en code owners voor private repositories niet beschikbaar ([About code owners](https://docs.github.com/en/repositories/managing-your-repositorys-settings-and-features/customizing-your-repository/about-code-owners), [GitHub's plans](https://docs.github.com/en/get-started/learning-about-github/githubs-plans)). Daar is dit een afspraak die de workflow ondersteunt: iemand met schrijfrechten kan een wachtende PR technisch zelf mergen, de workflow doet het alleen niet vanzelf. Met GitHub Team of hoger zet je er een ruleset op `main` bij met verplichte review van code owners. Dan is het een slot, maar mergen eigenaren waarschijnlijk met de hand (zie open vragen).

In een team van gelijken is iedereen eigenaar en verandert er niets. De ondersteuning zit in de Multi-Mind-template, zodat elke organisatie haar eigen rollen invult.

## Zo vertel je het

Een volgorde voor een sessie van een uur:

1. **Het probleem (5 min):** iedereen werkt met AI, maar elke sessie begint opnieuw en kennis blijft in losse chats hangen.
2. **Drie lagen en één bron (10 min):** stap 1 en 2.
3. **De flow (15 min):** stap 3 tot en met 5, met een echt voorstel in de inbox en een echte review als voorbeeld.
4. **Rollen (15 min):** wie is eigenaar, welke domeinen zijn er, staat de inbox open?
5. **Afspraken (15 min):** wie draait de review, op welk moment, en wat gebeurt er met afgewezen voorstellen.

De vragen bij punt 4 en 5 beantwoorden de eigenaren. De antwoorden zijn de input voor de instructie.

## Open vragen

- [ ] Hebben organisaties die dit willen afdwingen GitHub Team, of volstaat de afspraak?
- [ ] Mag een bijdrager een voorstel van een eigenaar in de inbox aanpassen? Technisch kan het nu, want de inbox is één domein.
- [ ] Hoe gaat de review om met een domein: beslist de domeineigenaar daar ook in de wekelijkse review alleen?
- [ ] De workflow is lokaal getest, nog niet met een echte bijdrager-PR op GitHub.
- [ ] Kan de workflow nog zelf mergen als er een ruleset met verplichte code owner-review op `main` staat? Waarschijnlijk niet, omdat het `GITHUB_TOKEN` daar volgens gebruikers geen uitzondering voor kan krijgen ([discussie](https://github.com/orgs/community/discussions/167357)). Niet getest.

## Logboek

- **2026-12-10:** Artikel geschreven: de kennisflow in zes stappen, en rollen voor organisaties met een hiërarchie.

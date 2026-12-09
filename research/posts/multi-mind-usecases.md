Je kiest op kantoor een aanpak voor een klantwebsite. In de trein wil je die keuze uitwerken op je telefoon. Met de Multi-Mind kan dat zodra je vastlegt wat je hebt besloten en waarom. Claude en ChatGPT hebben elk hun eigen gesprekken. Via GitHub kunnen ze dezelfde goedgekeurde studiokennis en projectafspraken raadplegen.

**Knowledge Pull** haalt relevante afspraken op vóór je begint. **Knowledge Push** vergelijkt nieuwe inzichten met bestaande kennis en zet bruikbare aanvullingen als voorstel in de juiste inbox. Een klantafspraak hoort bij het project. Een werkwijze die ook voor andere klanten bruikbaar is, kan na review onderdeel worden van de Organizational Mind.

| Werkomgeving | Wanneer gebruik je die? | Zo gebruik je de Multi-Mind |
|---|---|---|
| Claude Code | Je bouwt een klantwebsite in de lokale projectmap. | Haal met `/knowledge-pull` de bouwafspraken op. Gebruik na afloop `/knowledge-push` om bijvoorbeeld vast te leggen waarom een component afwijkt van de standaard. |
| Codex | Je controleert een implementatie of past code aan. | Laat Codex vanuit de projectrepo `AGENTS.md` volgen en de relevante standaarden lezen. Vraag na de wijziging welke technische keuze een volgende ontwikkelaar moet kennen. |
| ChatGPT-project | Je werkt onderweg een klantgesprek uit. | Open het project op je telefoon. Laat de laatste projectafspraken ophalen uit de gekoppelde repo of gebruik actuele projectbestanden. Spreek je aantekeningen in en laat de bevestigde besluiten klaarzetten voor de projectinbox. |
| Claude-project | Je werkt een briefing uit op basis van studiokennis. | Voeg de relevante GitHub-bestanden toe aan de projectkennis en ververs ze na wijzigingen. Laat Claude de briefing toetsen aan die bronnen en nieuwe inzichten samenvatten voor review. |
| Losse ChatGPT-chat | Tijdens een brainstorm ontstaat een intakevraag die het hele team kan gebruiken. | Vraag om de vraag, het gebruiksmoment en de reden in één kort voorstel. Neem dat mee naar de gekoppelde projectchat om te controleren of de intakeworkflow dit al bevat. |
| Losse Claude-chat | In een oude discussie over Lumos staat mogelijk een nuttige ontwerpafweging. | Laat Claude de uiteindelijke keuze en de voorwaarden terugzoeken. Voor een grondige migratie kun je het volledige transcript gebruiken met de voorgestelde `/k-push-deep`-skill. Die beoordeelt het gesprek in delen en bundelt de resultaten na de eindcontrole. |

## Wanneer gebruik je welke push?

**`k-push` voor een dagelijks werkgesprek.** Stel dat een klant tijdens een overleg een voorstel voor de homepage goedkeurt. Voer in Claude Code `/knowledge-push` uit. De skill haalt het besluit en de onderbouwing uit het beschikbare gesprek, vergelijkt die met de inbox en bestaande afspraken en stelt een aanvulling voor in de Project Mind. Doe je een week later opnieuw een push in dezelfde chat, dan controleert de skill opnieuw op dubbelingen. De gewone push houdt geen vaste positie in het gesprek bij.

**`k-push-deep` voor een lange chat die je volledig wilt nalopen.** Geef de voorgestelde skill een volledig transcript, bijvoorbeeld met `/k-push-deep ~/Downloads/lumos-gesprek.md` in Claude Code zodra de skill is geïnstalleerd. Ze leest opeenvolgende delen, houdt bij welke berichten zijn beoordeeld en kan met een privé opgeslagen hervatpunt verder na een onderbreking. Aan het einde controleert ze eerdere ideeën tegen latere besluiten en vergelijkt ze de uitkomst met de Multi-Mind. Pas dan dient ze de nieuwe en gewijzigde voorstellen gebundeld per repository in. Je krijgt ook te zien of er materiaal ontbrak. Het transcript zelf blijft buiten de gedeelde inbox.

## Wanneer doe je een k-pull?

Gebruik `k-pull` vóór de eerste inhoudelijke taak, bij een overdracht of zodra een besluit op GitHub is gewijzigd. Bijvoorbeeld: *“k-pull voor de homepage van klant A. Welke navigatiekeuzes liggen al vast?”* De skill leest de organisatie- en projectindex en zoekt gericht de goedgekeurde afspraken bij de vraag. Je krijgt een korte samenvatting met bronpaden, waar mogelijk de revisie, en eventuele ontbrekende of tegenstrijdige informatie. Een pull is een leesactie. Binnen dezelfde taak kun je gewoon doorpraten.

## Eenmalig instellen in een project

1. **Maak de bronnen bereikbaar.** Open in ChatGPT het betreffende project en voeg via de projectinstellingen instructies en via de projectbronnen bestanden toe. Gebruik actuele uploads of vraag de gekoppelde GitHub-app expliciet de betreffende repo te raadplegen. Open in Claude het project, voeg onder projectkennis via **+ → GitHub** de relevante bestanden toe en ververs de koppeling na wijzigingen. Bij beide kun je ook bestanden uploaden en gewijzigde kopieën vervangen.
2. **Selecteer de juiste bestanden.** Begin met de organisatie-index, de index van dit klantproject, de relevante besluiten en de centrale instructies onder `organization-mind/skills/`: `knowledge-pull/SKILL.md`, `knowledge-push/SKILL.md` en, zodra beschikbaar, `k-push-deep/SKILL.md`. Geef losse uploads herkenbare namen, bijvoorbeeld `knowledge-pull.md`. Voor een push zijn ook de bestaande voorstellen in de betreffende inbox nodig om dubbelingen te controleren.
3. **Plak onderstaande tekst in de projectinstructies.** De korte namen werken dan als afgesproken opdrachten in de chat, ook wanneer je het project op je telefoon opent.

> Begin bij de eerste inhoudelijke vraag over een project met een gerichte Knowledge Pull. Bij **k-pull [taak]** lees je de centrale knowledge-pull-skill en haal je de relevante goedgekeurde afspraken op. Noem bron en revisie als die bekend is. Bij **k-push** volg je knowledge-push voor dit gesprek. Bij **k-push-deep** volg je k-push-deep voor het aangewezen volledige transcript en werk je de delen achtereenvolgens af. Volg de bestemmingen en reviewafspraken uit de skills. Meld welke bronnen ontbreken. Kun je de inbox alleen lezen, geef dan een overdraagbaar Markdown-voorstel.

**Test de koppeling:** typ `k-pull voor de homepage`. Controleer of de chat een concrete afspraak mét het juiste bronbestand teruggeeft. Typ na een nieuw besluit `k-push`. Voor een archief voeg je eerst het transcript toe en typ je `k-push-deep op dit bestand`.

## Losse chats in ChatGPT en Claude

Een losse chat erft de instructies van je project niet. Gebruik in beide apps één herbruikbare startzin, bijvoorbeeld als tekstvervanging op je telefoon:

> Gebruik de Studio Bakkie-skill **[k-pull / k-push / k-push-deep]** voor **[taak, dit gesprek of bijgevoegd transcript]**. Lees de bijbehorende skill en de relevante Multi-Mind-bronnen via de koppeling of bijlagen. Meld wat je daadwerkelijk hebt kunnen controleren.

Heeft een oude chat geen toegang tot GitHub? Vraag voor een gewone push om een kort voorstel met besluit, reden, scope en bron. Plak het in de gekoppelde projectchat en laat het daar vergelijken met de inbox. Voor een diepe push neem je juist het volledige transcript mee, zodat ook latere correcties en uitzonderingen worden gelezen.

## Wat kun je automatiseren?

| Moment | Wat kan vanzelf? | Wat start jij? |
|---|---|---|
| Begin van een taak | De projectinstructie kan bij de eerste inhoudelijke vraag een gerichte pull laten uitvoeren. | Je stelt je vraag. Alleen het openen van de chat start geen run. |
| Na een besluit | De chat kan een push voorstellen of alvast een concept maken als je dat in de instructies zet. | Met `k-push` start je de vergelijking en indiening volgens de rechten van die omgeving. |
| Migratie van een archief | Na één opdracht kan de diepe skill deel voor deel doorwerken tot de eindcontrole, binnen de looptijd en context van de sessie. | Je wijst het volledige transcript aan. Na een onderbreking kun je hervatten als een privécheckpoint is bewaard. |

Een projectinstructie reageert op een bericht. Wil je dat elke GitHub-merge of elk nieuw transcript zelfstandig een run start, dan heb je een afzonderlijke automatisering nodig met een trigger, toegang tot de bron en een toegestane bestemming. De hier beschreven setup installeert zo’n achtergrondtaak niet.

[ChatGPT-projecten](https://help.openai.com/en/articles/10169521-projects-in-chatgpt) · [GitHub koppelen aan Claude](https://support.claude.com/en/articles/10167454-use-the-github-integration)

[Jullie handleiding voor gekoppelde AI-tools](https://studio-bakkie.github.io/studio-bakkie-hackathon/research/#instructie-ai-tools-koppelen-aan-multi-mind) · [Voorstel voor de diepe migratie in PR #18](https://github.com/Studio-Bakkie/multi-mind/pull/18)

---
titel: De kennisflow: Pull, Push en Review
datum: 2026-12-09
bijgewerkt: 2026-12-09
themas: context-engineering, mcp-skills-hooks, samenwerken, git-github
samenvatting: Het ritme waarmee kennis uit losse AI-sessies in de gedeelde waarheid terechtkomt: ophalen bij de start, concepten tijdens het werk, één push per dag en een wekelijkse review van 30 minuten.
status: lopend
tools: github
outdated: De wekelijkse reviewvergadering van 30 minuten is vervangen door automatische synchronisatie en de wekelijkse Kennisreview (overzicht per thema).
---

## Waarom een ritme?

Kennis blijft alleen bewaard als ze in de repository staat. Wat niet als bestand is weggeschreven voordat een sessie stopt, is weg. Een vast ritme zorgt dat inzichten op tijd in de inbox komen, en daarna in de echte kennisbestanden.

Het ritme draait op drie skills: Knowledge Pull, Knowledge Push en Knowledge Review. Een skill is een uitgeschreven werkwijze in Markdown die de AI volgt. Ze staan zelf ook in de gedeelde kennis, dus iedereen werkt met dezelfde versie.

## Het ritme

![Vier vaste momenten: Pull bij de start, concepten tijdens het werk, Push aan het eind van de dag en een wekelijkse review](../slides/img/kennisritme.png)

| Moment | Wat | Hoe |
| --- | --- | --- |
| Start van een taak | Knowledge Pull | Een contextbrief uit de gedeelde kennis. Er wordt niets geschreven. |
| Tijdens de sessie | Concepten | Bij een afgeronde taak, besluit, les of herbruikbare aanpak: één conceptrecord per inzicht, lokaal in de inbox. |
| Eind van de dag | Knowledge Push | Alle concepten van die dag in één pull request naar de inbox. Die merget automatisch. |
| Wekelijks, 30 minuten | Knowledge Review | Samen de inbox doorlopen. De AI verwerkt wat is goedgekeurd in de echte bestanden. |
| Maandelijks, 15 minuten | Opruimen | De goedgekeurde bestanden doorlezen op dubbele of achterhaalde tekst. |

## Hoe een voorstel eruitziet

Elk inzicht wordt een kort Markdown-bestand met vaste velden bovenaan:

```markdown
---
title: Korte titel van het inzicht
scope: organization
type: insight | decision | workflow | standard
status: proposed
author: naam
date: 2026-12-09
source: waar het vandaan komt
relates_to: bestaande kennis waar dit op aanvult of die het vervangt
---

## Insight
## Evidence and uncertainty
## Proposed update
## Review and decision
```

Afspraken: één inzicht per voorstel, niet per prompt pushen (dat geeft ruis). Gaat een voorstel over iets wat al bestaat, dan verwijst het ernaar met `relates_to`. Geen klantnamen, wachtwoorden of persoonsgegevens in de gedeelde inbox.

## De wekelijkse review

1. Start de review-skill in de kennisrepository. De AI zet alle voorstellen op een rij: titel, type, auteur, bron en een samenvatting van één regel, plus wie het heeft ingediend, zodat die persoon context kan geven.
2. De AI groepeert verwante voorstellen en markeert dubbelingen, tegenstrijdigheden en ontbrekende bronnen.
3. Per voorstel beslissen de mensen: **accepteren**, **aanpassen** of **afwijzen**. De AI beslist nooit zelf.
4. De AI verwerkt de goedgekeurde voorstellen op hun ene vaste plek (`standards/`, `workflows/`, `knowledge/`) en archiveert de behandelde voorstellen.
5. De AI laat de herschreven tekst zien voordat de pull request opengaat. Daarna merget die automatisch: het besluit is in de review al genomen.

Na de review doet iedereen `git pull` en een nieuwe Knowledge Pull.

## Samenvoegen tot één verhaal

Gaan meerdere voorstellen over hetzelfde onderwerp, dan herschrijft de AI ze tot één doorlopende tekst, niet tot losse fragmenten onder elkaar. De regels:

- De woorden van de auteurs blijven staan. Niets toevoegen en niets steviger maken dan het voorstel (een richting blijft een richting, geen besluit).
- Echte tegenstrijdigheden niet gladstrijken. Die komen als open vraag onderaan de sectie tot de mensen kiezen.
- Elke sectie eindigt met een bronregel naar de gearchiveerde voorstellen.
- Wordt een onderwerp groter dan ongeveer 400 woorden, dan stelt de AI voor het af te splitsen naar een eigen bestand.

## Wat je kunt automatiseren

Met hooks in Claude Code (scripts die op vaste momenten in een sessie draaien) gaat het meeste vanzelf, per persoon en optioneel:

| Hook | Wat het doet |
| --- | --- |
| SessionStart | Haalt veilig de nieuwste kennis op en laat de AI eerst een Knowledge Pull doen. |
| Instructie in `CLAUDE.md` | De AI herkent zelf push-waardige momenten en schrijft direct een conceptrecord, zonder commit. |
| Stop | Vangnet: hoogstens eens per 40 minuten de vraag of er iets vast te leggen is. |
| PreCompact | Als een lange sessie wordt samengevat, blijven open concepten bewaard. |

De hooks committen, pushen of openen nooit zelf een pull request. Dat gebeurt pas als je zelf de Push doet. De hooks zijn getest op één werkplek; nog niet bij een tweede collega of met andere tools.

## Wat we geleerd hebben

- Kennis-PR's die bleven wachten op review, hielden het delen van kennis op. Daarom merget de inbox nu automatisch, en zit het echte oordeel in de wekelijkse review. Zie [GitHub als verbindingslaag](#github-als-verbindingslaag).
- Bij de eerste review werden 17 voorstellen in één keer verwerkt tot samenhangende teksten over identiteit, standaarden, werkwijzen, tools en besluiten.
- De wens die daaruit kwam: bij elk voorstel zien wie het heeft ingediend, zodat die persoon context kan geven.

## Open vragen

- [ ] Hoeveel tijd en kwaliteit levert het op? Dat moet de pilot nog uitwijzen.
- [ ] Werkt de automatisering even goed met Codex of andere tools als met Claude Code?

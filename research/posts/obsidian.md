---
titel: Obsidian: een interface voor lokale kennis
datum: 2026-12-08
bijgewerkt: 2026-12-09
themas: context-engineering, samenwerken
samenvatting: Obsidian wordt onze leesbare laag boven de Multi-Mind: dezelfde lokale Markdown-bestanden als GitHub, VS Code en Claude Code, maar prettig om in te lezen, te linken en te ordenen. Wat het is, wat het kan, wanneer niet, en hoe we het inrichten.
bron: https://obsidian.md/
status: lopend
---

Obsidian wordt onze **Human Knowledge Interface**: een prettige laag om dagelijks met de kennis in de Multi-Mind te werken. Het verandert niets aan waar de kennis staat. GitHub blijft de bron, Claude Code en VS Code blijven de werkplek.

## Samenvatting

- **Wat:** een local-first app om Markdown-bestanden te lezen, schrijven en verbinden. Je opent een bestaande map als **vault**, zonder te importeren of te kopiëren.
- **Waarom:** mensen lezen en ordenen kennis makkelijker in Obsidian dan in een code-editor. AI-agents werken intussen met dezelfde bestanden.
- **Niet:** geen vervanging voor GitHub, VS Code of Claude Code, en geen Git- of AI-integratie.
- **Hoe:** elke Mind als eigen vault. Synchroniseren doe je met Git, via Claude Code of VS Code.

## Wat is Obsidian?

Obsidian is een local-first desktopapplicatie voor het lezen, schrijven, structureren en verbinden van kennis. Het werkt met gewone Markdown-bestanden (`.md`) die in je eigen mappen blijven staan. [Bron: obsidian.md](https://obsidian.md/)

Je opent een bestaande map als **vault**. Obsidian maakt die map toegankelijk als kennisomgeving, zonder de documenten te importeren of te dupliceren. [Bron: Obsidian-documentatie](https://help.obsidian.md/)

![Obsidian: lokale mappen, Graph View en een databaseachtig overzicht met Bases](../slides/img/obsidian-interface.webp)

## Waarom gebruiken we het?

We bouwen aan een gedeeld organisatiegeheugen. GitHub verzorgt opslag en versiebeheer; Obsidian is de toegankelijke interface om er dagelijks mee te werken.

![GitHub voor gedeelde opslag en versiebeheer, gesynchroniseerd naar een lokale mappenstructuur met Markdown-bestanden. Obsidian, VS Code en AI-agents werken met diezelfde bestanden. In de afbeelding staat GitHub Desktop als synchronisatie; wij gebruiken daarvoor Claude Code of VS Code.](../slides/img/obsidian-lokale-kennisarchitectuur.webp)

Obsidian, VS Code en Claude Code werken met dezelfde lokale bestanden. Een wijziging in Obsidian is daardoor meteen zichtbaar voor een Claude Code-sessie in die map. Obsidian zelf doet geen AI-integratie en geen Git-synchronisatie.

## Wat kan het?

| Functie | Toepassing |
| --- | --- |
| Bestandsverkenner en Markdown-editor | Lokale documenten navigeren, lezen en bewerken |
| Interne links en backlinks | Kennis verbinden zonder te dupliceren |
| Zoeken en Graph View | Inhoud terugvinden en relaties zien |
| Canvas | Research, brainstorms en workflows visueel ordenen |
| Properties en Bases | Metadata toevoegen en filterbare overzichten maken |
| Templates en plugins | Notities standaardiseren en de omgeving uitbreiden |

Voordelen: lokaal en offline, een open bestandsformaat, en dezelfde kennis voor mensen en AI. Obsidian is gratis voor persoonlijk en commercieel gebruik; extra diensten zoals Sync en Publish zijn optioneel. [Bron: obsidian.md](https://obsidian.md/)

## Van klein naar groot

![Drie voorbeeldstructuren: Personal Knowledge, Project Knowledge en Organizational Knowledge](../slides/img/obsidian-kennis-usecases.webp)

- **Persoonlijke map:** de focus ligt op schrijven en zoeken.
- **Klantproject:** links, templates en metadata worden belangrijker.
- **Organisatiegeheugen:** indexpagina's (`INDEX.md`) en Bases houden het overzichtelijk.

## Wanneer is Obsidian niet nodig?

Obsidian vervangt Finder, VS Code, Claude Code, GitHub, Figma of een database niet. Alleen bestanden verplaatsen, code schrijven, of een map die alleen door AI-agents wordt gebruikt: dan heb je het niet nodig. Voor tegelijk samen schrijven is een collaboratieve editor beter.

## Inrichten binnen Studio Bakkie

We openen elke Mind als aparte vault. Zo blijven persoonlijke, organisatie- en klantdocumenten gescheiden. Een vault is geen beveiligingsgrens; toegang regelen we in GitHub.

![De drie Minds als aparte Obsidian-vaults: Organizational Mind in multi-mind/organization-mind/, Project Mind in project-demo/project-mind/ en Personal Mind in ~/personal-mind/](../slides/img/obsidian-multi-mind-vaults.webp)

1. **Installeer** [Obsidian](https://obsidian.md/download).
2. **Clone** `multi-mind` met Git, niet als uitgepakte ZIP. Zie [Een GitHub-repository clonen](#instructie-github-repository-clonen).
3. **Open als vault:** kies in Obsidian **Open folder as vault** en selecteer `~/StudioBakkie/multi-mind/organization-mind/`.
4. **Instellingen:** relatieve Markdown-links, links automatisch bijwerken, en `inbox/` als standaardmap voor nieuwe notities.
5. **Buiten Git:** `.obsidian/` staat al in de `.gitignore` van `organization-mind/` en van de projecttemplate. Controleer dat in oudere projectrepositories. Gebruik geen tweede synchronisatiedienst, zoals Obsidian Sync of Dropbox, op dezelfde map.
6. **Begin klein:** open `INDEX.md` als startpunt. Gebruik eerst zoeken, backlinks, templates en de editor; Bases en Canvas pas als het nodig is.
7. **Test de keten:** maak een testnotitie, en vraag Claude Code in die repo om de diff te tonen, een branch te maken, te committen en een pull request te openen. Je collega haalt de wijziging op na de merge.
8. **Herhaal** voor `project-demo/project-mind/` en eventueel je lokale `~/personal-mind/`, buiten de bedrijfsrepositories. Open bij een project alleen `project-mind/`, niet de hele repository met code.

## Dagelijkse workflow

![Dagelijkse workflow: GitHub Pull (laatste kennis ophalen), Obsidian (raadplegen en bewerken), AI-sessie (Knowledge Pull, opdracht, Knowledge Push), Obsidian (nieuwe kennis beoordelen en ordenen), GitHub Push en Review (gecontroleerd delen)](../slides/img/obsidian-dagelijkse-workflow.webp)

1. **Ophalen:** `git switch main && git pull`, of vraag Claude Code "werk main bij".
2. **Lezen en bewerken** in Obsidian.
3. **AI-sessie** in Claude Code: Knowledge Pull, de opdracht, Knowledge Push.
4. **Beoordelen** van de nieuwe voorstellen in `inbox/`, in Obsidian, als voorbereiding op de wekelijkse Knowledge Review. Zie [Kennisritme en wekelijkse review](#multi-mind-architecture-v1/knowledge-pull-knowledge-push).
5. **Delen:** Claude Code commit en pusht de taakbranch en opent een pull request; de ander reviewt.

GitHub synchroniseert niet vanzelf: elke wijziging gaat via een branch en een review. Zie ook [samenwerken via branches en pull requests](#instructie-multi-mind-inrichten/9).

## Open vragen

- [ ] Werkt de voorgestelde configuratie lokaal zoals bedoeld? Nog niet getest.
- [ ] Welke Obsidian-instellingen en templates delen we, en welke blijven persoonlijk?
- [ ] Hebben we Bases of Canvas echt nodig in de pilot?

## Logboek

- **2026-12-08:** eerste versie, overgenomen uit het Obsidian-webartikel en aangepast aan onze werkwijze met Claude Code en VS Code in plaats van GitHub Desktop.
- **2026-12-09:** paden in lijn met V1 (`project-mind/`, `~/personal-mind/`), `.gitignore` en de wekelijkse review.

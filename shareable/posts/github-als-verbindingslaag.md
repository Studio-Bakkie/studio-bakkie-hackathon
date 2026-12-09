---
titel: GitHub als verbindingslaag
datum: 2026-12-09
bijgewerkt: 2026-12-09
themas: git-github, samenwerken, mcp-skills-hooks
samenvatting: Branches en pull requests als vaste route voor elke wijziging, kennis die automatisch merget en code die een mens bewust beoordeelt, en wat je verder kunt automatiseren.
status: lopend
tools: github, claude, vscode
---

## Waarom GitHub?

GitHub verbindt de werkplekken. Elke collega werkt lokaal met eigen AI-tools in dezelfde bestanden, en GitHub zorgt voor opslag, versiebeheer, review en een geschiedenis van wie wat wanneer veranderde.

Belangrijk om te weten: Git synchroniseert alleen opgeslagen, gecommitte en gepushte wijzigingen. Het is geen live samenwerkingsdienst zoals een gedeeld document.

| Begrip | Wat het is |
| --- | --- |
| Repository | Een map met bestanden en de volledige geschiedenis ervan. |
| Branch | Een eigen werkkopie voor één taak, los van de hoofdversie (`main`). |
| Commit | Een herstelpunt met een korte beschrijving van de wijziging. |
| Pull request | Een voorstel om een branch samen te voegen met `main`, met ruimte voor review. |
| Merge | Het samenvoegen, waarna de wijziging in de hoofdversie staat. |

## De vaste route voor elke wijziging

1. Werk de hoofdversie bij en maak per taak een branch.
2. Start met Knowledge Pull, werk, en sluit af met Knowledge Push.
3. Commit en push de branch en open een pull request met een korte beschrijving: wat, waarom, hoe gecontroleerd en wat nog open staat.
4. Niemand pusht direct naar `main`, en niets wordt gepubliceerd zonder expliciete goedkeuring.

De AI doet het meeste hiervan zelf: branch maken, committen, pull request openen. De mens beslist over het samenvoegen.

## Kennis merget vanzelf, code niet

![Een pull request gaat langs een automatische check: alleen kennis merget automatisch, al het andere wacht op handmatige review](../slides/img/kennis-en-code.png)

In het begin moest elke kennis-PR door een collega worden goedgekeurd. Dat werkte niet: niet-gemergde voorstellen hielden het delen van kennis op. Over kennis waren we het in de regel eens; over code wilden we bewust beslissen. Daarom het besluit:

| Soort wijziging | Review |
| --- | --- |
| Kennisvoorstellen en reviewresultaten (Markdown en afbeeldingen in de kennismappen) | Merget automatisch |
| Skills (`SKILL.md`) | Merget automatisch: het zijn beschreven werkwijzen |
| AI-instructies (`AGENTS.md`, `CLAUDE.md`) | Handmatige review |
| Code, scripts, hooks, instellingen, templates, `.github/` | Handmatige review |
| Alle andere repositories, zoals projecten | Handmatige review |

Eén bestand dat geen kennis is, maakt de hele pull request handmatig. Splits kennis en code daarom in aparte pull requests. Wil je een kennis-PR toch laten beoordelen, open hem dan als draft of zet het label `handmatige-review`.

### Hoe het technisch werkt

Een GitHub Actions-workflow draait bij elke pull request een kleine check: staat elk gewijzigd bestand in de kennismappen, is het Markdown of een afbeelding, en is het geen agent-instructie of verborgen bestand? Zo ja, dan merget de workflow zelf.

De regel wordt altijd vanaf `main` gelezen, zodat een pull request de regel niet voor zichzelf kan aanpassen. Lukt het mergen niet, bijvoorbeeld door een conflict, dan zet de workflow een opmerking op de pull request.

Op het gratis GitHub-plan zijn branch protection, rulesets en de knop "auto-merge" voor private repositories niet beschikbaar. Vandaar de eigen workflow. Het betekent ook dat de regel "niet direct naar main" een werkafspraak is, geen technische blokkade.

## Tegelijk werken zonder elkaar in de weg te zitten

- **Eigen branch per taak:** twee collega's werken parallel, elk op een eigen branch, en voegen samen via een pull request.
- **Meerdere AI-agents op één computer:** met Git worktrees krijgt elke branch een eigen werkmap, zodat bijvoorbeeld Claude Code en Codex tegelijk kunnen werken zonder elkaars bestanden te veranderen.
- **Branches voorkomen niet alle conflicten.** Overlappen wijzigingen, dan blijft samen kijken nodig.

## Wat je nog meer kunt automatiseren

| Proces | Aanpak |
| --- | --- |
| Nieuwe wijzigingen ophalen en de status controleren | Automatisch (VS Code Auto Fetch, hook bij de start) |
| Relevante context ophalen | Knowledge Pull, met AI |
| Kennisvoorstellen schrijven | Met AI |
| Kennis in de inbox zetten | Automatisch mergen |
| Checks op pull requests | Automatisch (GitHub Actions) |
| Kennis goedkeuren en tegenstrijdigheden oplossen | Altijd een mens |
| Persoonlijke kennis delen | Alleen met expliciete toestemming |

Een stap verder: notificaties bij nieuwe voorstellen of een wekelijkse samenvatting van nieuwe kennis, bijvoorbeeld met n8n. De regel blijft: een automatisering mag voorstellen maken, maar niet zelf ongetoetste kennis tot waarheid verklaren.

## Conclusie

GitHub is de centrale synchronisatielaag. We automatiseren herhaalwerk, niet de beslissingen over kwaliteit, waarheid en vertrouwelijkheid.

**Los werken. Gesynchroniseerde kennis. Geautomatiseerde samenwerking.**

## Bronnen

- [GitHub Actions](https://docs.github.com/en/actions)
- [Over pull requests](https://docs.github.com/en/pull-requests/collaborating-with-pull-requests/proposing-changes-to-your-work-with-pull-requests/about-pull-requests)
- [Git worktree](https://git-scm.com/docs/git-worktree)
- [Claude Code hooks](https://code.claude.com/docs/en/hooks)
- [VS Code en Git](https://code.visualstudio.com/docs/sourcecontrol/overview)

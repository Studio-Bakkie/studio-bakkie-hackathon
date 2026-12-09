---
titel: Claude en andere AI-tools klaarzetten voor de Multi-Mind
datum: 2026-12-09
themas: context-engineering, agentic-tools, mcp-skills-hooks, samenwerken
samenvatting: Zet Claude Code, Claude, ChatGPT, Codex en Copilot zo klaar dat ze dezelfde Multi-Mind-kennis gebruiken, met Knowledge Pull aan het begin en Knowledge Push aan het eind.
artikel: multi-mind-architecture-v1
duur: 45 min
nodig: Multi-Mind V1 opgezet, Claude Code, Claude-account, ChatGPT-account (optioneel), Codex of GitHub Copilot (optioneel)
---

## Leg de gedeelde instructies vast

- Heb je de V1-structuur nog niet? Volg eerst [Multi-Mind V1 opzetten](#instructie-multi-mind-v1-opzetten).
- Start Claude Code in je projectrepository en plak:

```prompt
Controleer of AGENTS.md in de root deze verwijzingen bevat, en vul aan wat ontbreekt:
- Organization: ../multi-mind/organization-mind/INDEX.md
- Project: ./project-mind/INDEX.md
- Personal: lokaal in ~/personal-mind/, optioneel, alleen met expliciete toestemming
Haal alleen relevante en toegestane context op. Volg Knowledge Pull en Knowledge Push. Meld tegenstrijdige informatie. Publiceer nooit zonder expliciete goedkeuring.
Controleer ook dat CLAUDE.md alleen @AGENTS.md bevat. Toon de diff en commit nog niet.
```

- Klopt de diff? Laat Claude committen op een branch en open een pull request.

> **Let op:** `AGENTS.md` is de ene bron voor alle tools. Zet instructies nooit los in een tool als ze ook in `AGENTS.md` horen.

## Zet Claude Code klaar

- Controleer dat `.claude/settings.json` in het project de Organizational Mind leesbaar maakt en bewerken daarin blokkeert. Zo niet, plak:

```prompt
Zet in .claude/settings.json leestoegang tot ../multi-mind/organization-mind via additionalDirectories, en weiger Edit en Write op ../multi-mind/**. Toon de diff.
```

- Start Claude in het project. Voeg je Personal Mind alleen toe als je die nodig hebt:

```bash
cd ~/StudioBakkie/project-client-a
claude --add-dir ~/personal-mind
```

- Typ `/context` en controleer onder het kopje met geheugenbestanden dat `CLAUDE.md` met `AGENTS.md` geladen is.

## Maak Knowledge Pull en Push aanroepbaar

- De projecttemplate levert twee wrappers mee in `.claude/skills/`. Ze lezen de centrale Skills in `../multi-mind/organization-mind/skills/`. Controleer dat ze in je project staan:

```bash
ls .claude/skills
```

- Zie je geen `knowledge-pull` en `knowledge-push`? Kopieer ze uit de template:

```bash
cp -R ~/StudioBakkie/multi-mind/project-template/.claude/skills .claude/
```

- Start Claude opnieuw en typ `/knowledge-pull` om te testen.

> **Let op:** pas een Skill aan in `organization-mind/skills/`, via een pull request, nooit in de wrapper. Na `git pull` in `multi-mind` gebruikt de wrapper meteen de nieuwe versie.

## Koppel Claude op claude.ai

- Maak in Claude een Project, bijvoorbeeld `Studio Bakkie`.
- Kies bij de projectkennis **GitHub** en selecteer in `Studio-Bakkie/multi-mind` alleen `organization-mind/`, zonder `inbox/`.
- Werk je aan een klant? Maak een apart Project en voeg daar alleen de `project-mind/` van die projectrepository toe.
- Plak in de projectinstructies:

```prompt
Je werkt voor Studio Bakkie met de Multi-Mind. Begin bij INDEX.md. Gebruik alleen de gekoppelde, gevalideerde kennis en noem de bronbestanden. Meld wat ontbreekt of tegenstrijdig is. Nieuwe inzichten geef je aan het eind als Knowledge Push-voorstel in Markdown, met title, scope, type, status: proposed, author, date en source. Je schrijft zelf niets naar GitHub.
```

- Klik **Sync** in het Project na elke merge in `multi-mind`.

## Koppel ChatGPT

- Maak in ChatGPT een Project en plak dezelfde instructies als bij Claude.
- Upload `INDEX.md`, `organization.md` en de bestanden uit `standards/` en `workflows/` die je nodig hebt.
- Of koppel de GitHub-app voor gerichte vragen over een repository. Die kan alleen lezen.
- Na een merge in `multi-mind`: upload de gewijzigde bestanden opnieuw. Waarom en wat je later kunt automatiseren: [Connected Workflows](#connected-workflows/claude-en-chatgpt-synchroniseren).

> **Let op:** ChatGPT kan je lokale bestanden niet lezen en niet naar GitHub schrijven. Kopieer een Knowledge Push-voorstel naar Claude Code en laat het daar in de juiste `inbox/` zetten.

## Zet Codex of Copilot klaar

- **Codex:** start Codex in de projectrepository met `codex --add-dir ../multi-mind/organization-mind`. Het leest `AGENTS.md` uit de root voordat het begint. Controleer de optie met `codex --help`.
- **Copilot in VS Code:** open de projectrepository. Copilot Chat leest `AGENTS.md`.
- **Copilot op GitHub:** de cloud agent en code review lezen ook `AGENTS.md`, maar zien alleen die ene repository, dus niet de Organizational Mind.
- Gebruik je Knowledge Pull of Push in Copilot? Zie [Skills in Copilot en ChatGPT](https://studio-bakkie.github.io/studio-bakkie-hackathon/skills/#andere-tools).

## Test dezelfde vraag in twee tools

- Stel in Claude Code en in een tweede tool dezelfde vraag:

```prompt
Voer Knowledge Pull uit voor deze taak: een eerste sitestructuur voor de homepage. Geef een contextbrief met per Mind de bronbestanden die je gebruikte en wat ontbreekt. Wijzig niets.
```

- Vergelijk de twee contextbriefs. Noemen ze dezelfde bronnen uit de Organizational en Project Mind?
- Verschillen ze? Controleer of de tweede tool de laatste versie heeft: Sync, opnieuw uploaden of `git pull`.
- Komt er klant- of privékennis in een brief waar die niet hoort? Haal die bron uit de koppeling.

## Klaar als

- `AGENTS.md` in de projectrepository verwijst naar de drie Minds en `CLAUDE.md` bevat `@AGENTS.md`.
- `/context` in Claude Code toont `CLAUDE.md` met `AGENTS.md`.
- `/knowledge-pull` en `/knowledge-push` werken in Claude Code.
- Je Claude-Project heeft `organization-mind/` gekoppeld, zonder `inbox/`, en dezelfde instructies als je ChatGPT-project.
- Twee tools geven een contextbrief met dezelfde bronnen.

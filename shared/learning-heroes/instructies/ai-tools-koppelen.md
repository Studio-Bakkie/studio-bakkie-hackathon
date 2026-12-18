---
titel: AI-tools koppelen aan dezelfde kennis
datum: 2026-12-09
themas: context-engineering, agentic-tools, mcp-skills-hooks, samenwerken
samenvatting: Zet Claude Code, Claude, ChatGPT, Codex en Copilot zo klaar dat ze dezelfde gevalideerde kennis gebruiken, met Knowledge Pull aan het begin en Knowledge Push aan het eind.
artikel: een-waarheid-meerdere-ais
duur: 45 min
nodig: Multi-Mind opgezet, Claude Code, Claude-account, ChatGPT-account (optioneel), Codex of GitHub Copilot (optioneel)
outdated: Verwijst naar drie Minds en een lokale Personal Mind; er zijn nu vier lagen en de Personal Mind staat in een eigen privé GitHub-account.
---

## Leg de gedeelde instructies vast

- Heb je de structuur nog niet? Volg eerst [Multi-Mind opzetten](#instructie-multi-mind-opzetten).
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

- Laat Claude Code de kennismap lezen, maar daar niet zelf in schrijven. Plak:

```prompt
Zet in .claude/settings.json leestoegang tot ../multi-mind/organization-mind via additionalDirectories, en weiger Edit en Write op ../multi-mind/**. Toon de diff.
```

- Typ `/context` en controleer dat `CLAUDE.md` met `AGENTS.md` geladen is.

## Maak Knowledge Pull en Push aanroepbaar

- Kopieer de twee skills uit de kennisrepository naar je persoonlijke skills:

```bash
mkdir -p ~/.claude/skills
cp -R ~/kennis/multi-mind/organization-mind/skills/knowledge-pull ~/.claude/skills/
cp -R ~/kennis/multi-mind/organization-mind/skills/knowledge-push ~/.claude/skills/
```

- Start Claude opnieuw en typ `/knowledge-pull` om te testen.

> **Let op:** de kennisrepository blijft de bron. Pas een skill daar aan, via een pull request, en kopieer daarna opnieuw.

## Koppel Claude op claude.ai

- Werk je met strenge toegang? Gebruik alleen de tools en accounts die IT heeft goedgekeurd, en koppel nooit een afgeschermde bron aan een chat-tool. Zie [Afgeschermde kennisbronnen inrichten](#instructie-afgeschermde-bronnen-inrichten).
- Maak in Claude een Project.
- Kies bij de projectkennis **GitHub** en selecteer in `multi-mind` alleen `organization-mind/`, zonder `inbox/`.
- Plak in de projectinstructies:

```prompt
Je werkt met de Multi-Mind. Begin bij INDEX.md. Gebruik alleen de gekoppelde, gevalideerde kennis en noem de bronbestanden. Meld wat ontbreekt of tegenstrijdig is. Nieuwe inzichten geef je aan het eind als Knowledge Push-voorstel in Markdown, met title, scope, type, status: proposed, author, date en source. Je schrijft zelf niets naar GitHub.
```

- Klik **Sync** in het Project na elke merge in `multi-mind`.

## Koppel ChatGPT

- Maak in ChatGPT een Project en plak dezelfde instructies als bij Claude.
- Upload `INDEX.md`, `organization.md` en de bestanden uit `standards/` en `workflows/` die je nodig hebt.
- Of koppel de GitHub-app voor gerichte vragen over een repository. Die kan alleen lezen.
- Na een merge: upload de gewijzigde bestanden opnieuw.

> **Let op:** ChatGPT kan je lokale bestanden niet lezen en niet naar GitHub schrijven. Kopieer een Knowledge Push-voorstel naar Claude Code en laat het daar in de juiste `inbox/` zetten.

## Zet Codex of Copilot klaar

- **Codex:** start Codex in de projectrepository. Het leest `AGENTS.md` uit de root voordat het begint.
- **Copilot in VS Code:** open de projectrepository. Copilot Chat leest `AGENTS.md`.
- **Copilot op GitHub:** leest ook `AGENTS.md`, maar ziet alleen die ene repository, dus niet de Organizational Mind.

## Test dezelfde vraag in twee tools

- Stel in Claude Code en in een tweede tool dezelfde vraag:

```prompt
Voer Knowledge Pull uit voor deze taak: [omschrijf de taak]. Geef een contextbrief met per Mind de bronbestanden die je gebruikte en wat ontbreekt. Wijzig niets.
```

- Noemen beide tools dezelfde bronnen? Dan delen ze dezelfde waarheid.
- Verschillen ze? Controleer of de tweede tool de laatste versie heeft: Sync, opnieuw uploaden of `git pull`.

## Klaar als

- `AGENTS.md` verwijst naar de drie Minds en `CLAUDE.md` bevat `@AGENTS.md`.
- `/knowledge-pull` en `/knowledge-push` werken in Claude Code.
- Je Claude-Project en ChatGPT-project hebben dezelfde kennis en dezelfde instructies.
- Twee tools geven een contextbrief met dezelfde bronnen.

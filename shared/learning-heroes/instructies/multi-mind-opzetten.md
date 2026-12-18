---
titel: Multi-Mind opzetten met Claude Code
datum: 2026-12-09
themas: context-engineering, agentic-tools, git-github
samenvatting: Laat Claude Code de drie Minds bouwen: een kennisrepository met de Organizational Mind, een projectrepository met Project Mind en je lokale Personal Mind, via een branch en een review.
artikel: multi-mind-architectuur
duur: 60 min
nodig: Een GitHub-organisatie, Claude Code, GitHub CLI, Een collega voor de review
outdated: Bouwt drie Minds met een lokale Personal Mind; de opzet heeft nu vier lagen (met de Management Mind) en een Personal Mind in een eigen privé GitHub-account.
---

## Maak de kennisrepository

- Nog geen GitHub-organisatie, of wil je eerst de rechten goed zetten? Volg [GitHub inrichten voor gedeelde kennis](#instructie-github-inrichten). Daar maak je de repository ook al aan; ga dan verder bij de volgende stap.
- Maak een private repository en start Claude erin. Vervang `<organisatie>` door je organisatie op GitHub:

```bash
mkdir -p ~/kennis && cd ~/kennis
gh repo create <organisatie>/multi-mind --private --clone
cd multi-mind
claude
```

## Bouw de Organizational Mind

> **Tip:** sneller en met dezelfde skills en automatisering als de roadmap: kopieer de openbare starterset met [Multi-Mind opzetten vanaf nul](#instructie-multi-mind-vanaf-nul). De prompts hieronder bouwen een eigen variant vanaf niets.


- Plak deze prompt en lees het plan dat Claude teruggeeft:

```prompt
Maak branch setup/multi-mind. Bouw organization-mind/ met INDEX.md, organization.md, standards/, workflows/, skills/, knowledge/ en inbox/. Geef elke map een korte README.md die zegt wat erin hoort. Zet in INDEX.md een overzicht met links. Maak skills/knowledge-pull/SKILL.md (relevante, gevalideerde kennis ophalen als contextbrief, niets schrijven) en skills/knowledge-push/SKILL.md (één voorstel per inzicht in de juiste inbox, met title, scope, type, status: proposed, author, date, source en relates_to). Toon eerst het plan.
```

- Klopt het plan? Typ `akkoord`.
- Vul `organization.md` met een paar zinnen over wie jullie zijn en hoe jullie werken.

## Maak de templates

- Plak:

```prompt
Maak project-template/ met project-mind/ (INDEX.md, project.md, requirements.md, design/, knowledge/, inbox/) en in de root AGENTS.md en CLAUDE.md. Zet in AGENTS.md de verwijzingen naar ../multi-mind/organization-mind/INDEX.md en ./project-mind/INDEX.md, en dat de Personal Mind optioneel is en alleen met toestemming wordt gelezen. CLAUDE.md bevat alleen @AGENTS.md. Maak ook personal-template/ met profile.md, preferences.md, skills/ en inbox/, alleen met voorbeeldtekst. Toon eerst het plan.
```

## Laat het reviewen

- Plak:

```prompt
Toon de nieuwe mappenstructuur als boom en controleer of alle links in INDEX.md en AGENTS.md werken. Laat de diff zien, commit, push de branch en open een pull request. Zet mijn collega als reviewer.
```

- Je collega reviewt en merget de pull request.
- Haal daarna de hoofdversie op: `git switch main && git pull`.

## Zet een projectrepository op

- Maak een private repository naast `multi-mind`:

```bash
cd ~/kennis
gh repo create <organisatie>/project-a --private --clone
cd project-a
claude
```

- Plak:

```prompt
Kopieer de inhoud van ../multi-mind/project-template/ naar deze repository. Vul in project-mind/project.md alleen de projectnaam in. Commit en push.
```

> **Let op:** klant- of projectgegevens horen alleen in deze private projectrepository, nooit in `multi-mind`.

## Maak je Personal Mind

- In een gewone terminal, buiten Claude:

```bash
mkdir -p ~/personal-mind
cp -R ~/kennis/multi-mind/personal-template/. ~/personal-mind/
```

- Vul `profile.md` en `preferences.md`.

> **Let op:** `~/personal-mind` hoort niet in Git of een gedeelde map.

## Test de drie Minds samen

- Start Claude in het project. Geef de Personal Mind alleen mee als je dat wilt:

```bash
cd ~/kennis/project-a
claude --add-dir ~/personal-mind
```

- Plak:

```prompt
Voer Knowledge Pull uit voor deze taak: een eerste opzet voor dit project. Lees alleen relevante kennis uit de Organizational, Project en Personal Mind. Geef een contextbrief met per Mind de bronpaden die je gebruikte en wat ontbreekt. Wijzig niets.
```

- Controleer dat elke bron in de brief uit de juiste Mind komt.

## Klaar als

- `multi-mind/organization-mind/` heeft `INDEX.md`, `organization.md`, `standards/`, `workflows/`, `skills/`, `knowledge/` en `inbox/`.
- De opzet is via een pull request goedgekeurd en gemerged.
- De projectrepository heeft `project-mind/`, `AGENTS.md` en `CLAUDE.md`.
- `~/personal-mind/` staat lokaal en buiten Git.
- De contextbrief noemt bronnen uit alle drie de Minds, zonder project- of privégegevens te mengen.

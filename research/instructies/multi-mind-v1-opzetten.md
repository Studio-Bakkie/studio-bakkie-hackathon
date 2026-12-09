---
titel: Multi-Mind V1 opzetten met Claude Code
datum: 2026-12-08
themas: context-engineering, agentic-tools, git-github
samenvatting: Laat Claude Code de V1-structuur bouwen: de Organizational Mind, een projectrepository met Project Mind en je lokale Personal Mind, via een branch en een review.
artikel: multi-mind-architecture-v1
duur: 60 min
nodig: Schrijfrechten op Studio-Bakkie/multi-mind, Claude Code, GitHub CLI, Een collega voor de review
---

## Start Claude Code in de multi-mind-repository

> **Let op:** voor Studio Bakkie is dit al gedaan. De `multi-mind`-repository staat sinds 9 december op V1. Stap 1 tot en met 5 zijn alleen nodig voor een nieuwe organisatie; begin anders bij [Zet een projectrepository op](#instructie-multi-mind-v1-opzetten/6).

- Zorg dat `multi-mind` gecloned is in `~/StudioBakkie/`. Zo niet: volg [Een GitHub-repository clonen](#instructie-github-repository-clonen).
- Start Claude vanuit de repository:

```bash
cd ~/StudioBakkie/multi-mind
claude
```

- Plak:

```prompt
Haal de laatste main op en maak branch setup/multi-mind-v1. Wijzig nog niets.
```

## Herstructureer de Organizational Mind

- Plak deze prompt en lees het plan dat Claude teruggeeft:

```prompt
Herstructureer organization-mind/ naar de V1-structuur: INDEX.md, organization.md, standards/, workflows/, skills/, knowledge/, inbox/. Voeg context/organization.md en strategy/ samen in organization.md. Zet design-standards/ en development-standards/ samen in standards/. Verplaats decisions/ en ai-optimization/ naar knowledge/. Laat skills/knowledge-pull en skills/knowledge-push staan. Gebruik git mv zodat de geschiedenis blijft. Werk INDEX.md en AGENTS.md bij. Toon eerst een plan met elke verplaatsing; voer het pas uit na mijn akkoord.
```

- Klopt het plan? Typ `akkoord`. Twijfel je over een bestand, zoals `templates/`? Vraag Claude om een voorstel.

> **Let op:** inhoud wordt niet herschreven, alleen verplaatst en samengevoegd. Controleer bij samengevoegde bestanden of er niets is weggevallen.

## Bouw de projecttemplate om

- Plak:

```prompt
Bouw project-template/ om naar V1. Zet alle projectkennis in project-template/project-mind/ met INDEX.md, project.md, brand.md, requirements.md, design/, knowledge/ en inbox/. Voeg context/brief.md en context/status.md samen in project.md. Laat AGENTS.md, CLAUDE.md en .claude/settings.json in de root. Verwijder context.yaml. Zet in AGENTS.md de verwijzingen naar ../multi-mind/organization-mind/INDEX.md en ./project-mind/INDEX.md, en dat de Personal Mind optioneel is en alleen met toestemming wordt gelezen. Geef lege mappen een korte README.md. Toon eerst het plan.
```

- Controleer dat `.claude/settings.json` nog leestoegang geeft tot `../multi-mind/organization-mind` en bewerken daarin blokkeert.

## Bouw de persoonlijke template om

- Plak:

```prompt
Bouw personal-template/ om naar V1: profile.md, preferences.md, skills/ en inbox/. Verplaats de inhoud van working-style.md naar preferences.md. Alleen voorbeeldtekst, geen echte persoonlijke gegevens. Toon eerst het plan.
```

## Laat het reviewen

- Plak:

```prompt
Toon de nieuwe mappenstructuur als boom en controleer of alle links in de INDEX.md-bestanden en AGENTS.md werken. Laat de diff zien, commit, push de branch en open een pull request met gh pr create. Zet mijn collega als reviewer.
```

- Je collega reviewt en merget de pull request.
- Haal daarna main op: `git switch main && git pull`.

## Zet een projectrepository op

- Kies een naam in kebab-case, bijvoorbeeld `project-client-a`, en maak de private repository:

```bash
cd ~/StudioBakkie
gh repo create Studio-Bakkie/project-client-a --private --clone
cd project-client-a
claude
```

- Plak:

```prompt
Kopieer de inhoud van ../multi-mind/project-template/ naar deze repository, inclusief .claude/settings.json, .claude/skills/ en .gitignore. Vul in project-mind/project.md alleen de projectnaam in. Commit als eerste commit en push naar main.
```

> **Let op:** echte klantgegevens horen alleen in deze private projectrepository, nooit in `multi-mind`.

## Maak je Personal Mind

- In een gewone terminal, buiten Claude:

```bash
mkdir -p ~/personal-mind
cp -R ~/StudioBakkie/multi-mind/personal-template/. ~/personal-mind/
```

- Vul `profile.md` en `preferences.md`.
- Had je al `~/PersonalMind`? Kopieer je voorkeuren over en verwijder de oude map daarna.

> **Let op:** `~/personal-mind` hoort niet in Git, Dropbox of een gedeelde map.

## Test de drie Minds samen

- Start Claude in het project. Geef de Personal Mind alleen mee als je dat wilt:

```bash
cd ~/StudioBakkie/project-client-a
claude --add-dir ~/personal-mind
```

- Plak:

```prompt
Voer de Knowledge Pull Skill uit voor deze taak: een eerste sitestructuur voor de homepage. Lees alleen relevante kennis uit de Organizational, Project en Personal Mind. Geef een contextbrief met per Mind de bronpaden die je gebruikte en wat ontbreekt. Wijzig niets.
```

- Controleer dat elke bron in de brief uit de juiste Mind komt.

## Klaar als

- `multi-mind/organization-mind/` heeft alleen `INDEX.md`, `organization.md`, `standards/`, `workflows/`, `skills/`, `knowledge/` en `inbox/`.
- De herstructurering is via een pull request goedgekeurd en gemerged.
- Een nieuwe projectrepository heeft `project-mind/`, `AGENTS.md`, `CLAUDE.md`, `.claude/settings.json` en `.claude/skills/`.
- `~/personal-mind/` staat lokaal en buiten Git.
- De contextbrief noemt bronnen uit alle drie de Minds, zonder klant- of privégegevens te mengen.

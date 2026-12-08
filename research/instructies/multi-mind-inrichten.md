---
titel: Je Multi-Mind inrichten
datum: 2026-12-08
themas: context-engineering, samenwerken, git-github
samenvatting: Zet de Organizational, Project en Personal Mind op je eigen computer klaar en koppel je AI eraan, zodat elke sessie start met dezelfde gevalideerde kennis.
artikel: shared-organisational-memory
duur: 45 min
nodig: Toegang tot Studio-Bakkie/multi-mind en project-demo, GitHub Desktop, VS Code, Claude Code of Codex
---

## Clone beide repositories

- Clone `multi-mind` en `project-demo` naast elkaar in `~/StudioBakkie/`.
- Weet je niet hoe? Volg [Een GitHub-repository clonen](#instructie-github-repository-clonen).

```text
~/StudioBakkie/
  multi-mind/
    organization-mind/
  project-demo/
```

## Maak je Personal Mind

- Kopieer de persoonlijke template naar een eigen map, buiten de repositories:

```bash
mkdir -p ~/PersonalMind
cp ~/StudioBakkie/multi-mind/personal-template/{preferences,working-style}.md ~/PersonalMind/
```

- Vul `preferences.md` en `working-style.md` met je professionele voorkeuren.

> **Let op:** zet deze map nooit in een gedeelde repository of in Dropbox.

## Vul de Organizational Mind

- Open `multi-mind/organization-mind/` in VS Code of Obsidian.
- Vul samen `context/organization.md`: wie we zijn, diensten, toon.
- Leg minstens drie gevalideerde standaarden vast in `design-standards/`, `development-standards/` of `workflows/`.
- Alles wat nog niet samen is goedgekeurd: zet het in `inbox/`.

## Vul de Project Mind

- Open `project-demo/` en vul:
  - `context/brief.md`: klant, doel, doelgroep.
  - `context/status.md`: waar het project staat.
  - `brand/` en `requirements/`.
- Gebruik een fictieve klant voor de pilot.

## Koppel je AI

- Open Terminal en start de AI vanuit het project, met toegang tot de Organizational Mind:

```bash
cd ~/StudioBakkie/project-demo
claude --add-dir ../multi-mind/organization-mind
```

- Werk je met Codex, vervang `claude` door `codex`. Controleer de optie met `--help`.

> **Let op:** de extra map is niet vanzelf alleen-lezen. De velden `access` in `context.yaml` zijn afspraken, geen beveiliging.

## Controleer wat de AI ziet

- Plak deze prompt in de sessie:

```prompt
Lees AGENTS.md, context.yaml en INDEX.md. Controleer actieve repo/branch, daadwerkelijk toegankelijke Minds, Skill-paden, ontbrekende bronnen en rechten. Geef een tabel. Wijzig niets en voer geen commits uit.
```

- Ontbreekt een Mind of bron in de tabel? Los dat eerst op.

## Start met Knowledge Pull

- Maak in GitHub Desktop een taakbranch, bijvoorbeeld `lars/homepage`.
- Plak deze prompt en wacht op de contextbrief:

```prompt
Voer de Knowledge Pull Skill uit in de Organizational Mind voor mijn huidige taak. Lees alleen relevante en toegestane organisatie-, project- en persoonlijke context. Citeer bronpaden en versies, meld conflicten en ontbrekende informatie. Geef eerst een contextbrief. Wijzig niets.
```

- Werk daarna aan je taak.

## Sluit af met Knowledge Push

- Plak aan het eind van de sessie:

```prompt
Voer de Knowledge Push Skill uit op deze sessie. Scheid bewijs, hypothese en besluit. Classificeer inzichten per Mind, vergelijk bestaande kennis, verwijder niet-toegestane informatie en stel updates voor met datum, auteur, bron, rationale en status proposed. Toon de diff; publiceer niets zonder toestemming.
```

- Controleer waar elk voorstel heen gaat:
  - Herbruikbare methode: `organization-mind/inbox/`.
  - Klantkennis of klantbesluit: `project-demo/inbox/`.
  - Persoonlijke voorkeur: alleen `~/PersonalMind/`.

## Laat het reviewen

- Bekijk de diff in GitHub Desktop.
- Commit en push per repository.
- Open per repository een pull request en laat de ander goedkeuren.
- Na de merge: **Fetch origin** op `main` en begin de volgende taak weer met Knowledge Pull.

## Klaar als

- Een nieuwe AI-sessie geeft een contextbrief met bronpaden, zonder dat je uitlegt wie we zijn.
- Nieuwe inzichten staan als voorstel in de juiste inbox.
- Je persoonlijke map staat niet in Git.

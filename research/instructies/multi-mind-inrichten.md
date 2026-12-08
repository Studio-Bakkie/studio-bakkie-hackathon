---
titel: Je Multi-Mind inrichten
datum: 2026-12-08
themas: context-engineering, samenwerken, git-github
samenvatting: Zet de Organizational, Project en Personal Mind op je eigen computer klaar en werk ermee in Claude Code, zodat elke sessie start met dezelfde gevalideerde kennis.
artikel: shared-organisational-memory
duur: 45 min
nodig: Toegang tot Studio-Bakkie/multi-mind en project-demo, Claude Code, VS Code (optioneel), GitHub CLI
---

## Clone beide repositories

- Clone `multi-mind` en `project-demo` naast elkaar in `~/StudioBakkie/`.
- Weet je niet hoe? Volg [Een GitHub-repository clonen](#instructie-github-repository-clonen).

```text
~/StudioBakkie/
  multi-mind/
    organization-mind/
  project-demo/
    .claude/settings.json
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

## Start Claude Code in het project

- Start altijd vanuit het project, niet vanuit `multi-mind`:

```bash
cd ~/StudioBakkie/project-demo
claude
```

- `.claude/settings.json` geeft Claude leestoegang tot `../multi-mind/organization-mind` en blokkeert bewerkingen daarin. Je hoeft niets extra mee te geven.
- In VS Code: open `project-demo` en start Claude Code in de geïntegreerde terminal of via de Claude Code-extensie.

> **Let op:** de blokkade geldt voor de bestandstools van Claude, niet voor shell-commando's. De velden `access` in `context.yaml` zijn afspraken, geen beveiliging.

## Controleer wat de AI ziet

- Plak deze prompt in de sessie:

```prompt
Lees AGENTS.md, context.yaml en INDEX.md. Controleer actieve repo/branch, daadwerkelijk toegankelijke Minds, Skill-paden, ontbrekende bronnen en rechten. Geef een tabel. Wijzig niets en voer geen commits uit.
```

- Ontbreekt een Mind of bron in de tabel? Los dat eerst op.

## Start met Knowledge Pull

- Laat Claude een taakbranch maken: "Maak branch `lars/homepage` vanaf een bijgewerkte main."
- Plak deze prompt en wacht op de contextbrief:

```prompt
Voer de Knowledge Pull Skill uit in de Organizational Mind voor mijn huidige taak. Lees alleen relevante en toegestane organisatie-, project- en persoonlijke context. Citeer bronpaden en versies, meld conflicten en ontbrekende informatie. Geef eerst een contextbrief. Wijzig niets.
```

- Werk daarna aan je taak in dezelfde sessie.

## Sluit af met Knowledge Push

- Plak aan het eind van de sessie:

```prompt
Voer de Knowledge Push Skill uit op deze sessie. Scheid bewijs, hypothese en besluit. Classificeer inzichten per Mind, vergelijk bestaande kennis, verwijder niet-toegestane informatie en stel updates voor met datum, auteur, bron, rationale en status proposed. Toon de diff; publiceer niets zonder toestemming.
```

- Controleer waar elk voorstel heen gaat:
  - Klantkennis of klantbesluit: `project-demo/inbox/`.
  - Herbruikbare methode: `multi-mind/organization-mind/inbox/`. Vanuit project-demo kan Claude daar niet schrijven; start daarvoor een korte sessie met `cd ~/StudioBakkie/multi-mind && claude` en laat het voorstel daar plaatsen.
  - Persoonlijke voorkeur: alleen `~/PersonalMind/`.

## Laat het reviewen

- Vraag Claude: "Laat de diff zien, commit met een duidelijke boodschap en push de branch."
- Vraag daarna: "Open een pull request met `gh pr create` en zet Mike als reviewer." Doe dit per repository.
- De ander reviewt op GitHub of laat Claude de PR samenvatten met `gh pr view`, en keurt goed.
- Na de merge: `git switch main && git pull`, en begin de volgende taak weer met Knowledge Pull.

### Of in VS Code

1. Open het paneel **Source Control** en bekijk per bestand de diff.
2. Typ een commitbericht en klik **Commit**.
3. Klik **Publish Branch** of **Sync Changes** om te pushen.
4. Open de pull request op GitHub of met `gh pr create` in de terminal.

## Klaar als

- Een nieuwe Claude Code-sessie in project-demo geeft een contextbrief met bronpaden, zonder dat je uitlegt wie we zijn.
- Nieuwe inzichten staan als voorstel in de juiste inbox.
- Elke wijziging liep via een branch en een pull request die de ander goedkeurde.
- Je persoonlijke map staat niet in Git.

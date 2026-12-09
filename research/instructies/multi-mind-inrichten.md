---
titel: Je Multi-Mind inrichten
datum: 2026-12-08
themas: context-engineering, samenwerken, git-github
samenvatting: Vul de Organizational, Project en Personal Mind en werk ermee in Claude Code, zodat elke sessie start met dezelfde gevalideerde kennis.
artikel: multi-mind-architecture-v1
duur: 45 min
nodig: Multi-Mind V1 opgezet, Toegang tot Studio-Bakkie/multi-mind en project-demo, Claude Code, VS Code (optioneel), GitHub CLI
---

## Clone beide repositories

- Clone de `multi-mind`-repository en `project-demo` naast elkaar in `~/StudioBakkie/`.
- Weet je niet hoe? Volg [Een GitHub-repository clonen](#instructie-github-repository-clonen).
- Zo horen de drie Minds te staan:

```text
~/StudioBakkie/
  multi-mind/
    organization-mind/     Organizational Mind
  project-demo/
    project-mind/          Project Mind
    AGENTS.md
    .claude/settings.json
~/personal-mind/           Personal Mind
```

- Ziet `multi-mind` er nog anders uit? Volg eerst [Multi-Mind V1 opzetten](#instructie-multi-mind-v1-opzetten).

## Controleer je Personal Mind

- Kijk of `~/personal-mind/` bestaat, met `profile.md` en `preferences.md`. Zo niet, kopieer de template:

```bash
cp -R ~/StudioBakkie/multi-mind/personal-template ~/personal-mind
```

- Vul `profile.md` met je rol en expertise, en `preferences.md` met je werkvoorkeuren en hoe je met AI samenwerkt.

> **Let op:** zet deze map nooit in een gedeelde repository of in Dropbox.

## Vul de Organizational Mind

- Open `multi-mind/organization-mind/` in VS Code of Obsidian.
- Vul samen `organization.md`: wie we zijn, diensten, strategie en team.
- Leg minstens drie gevalideerde standaarden of werkprocessen vast in `standards/` of `workflows/`.
- Alles wat nog niet samen is goedgekeurd: zet het in `inbox/`.

## Vul de Project Mind

- Open `project-demo/project-mind/` en vul:
  - `project.md`: klant, doel, doelgroep, scope en waar het project staat.
  - `brand.md`: merk, tone of voice en huisstijl.
  - `requirements.md`: wat het product moet kunnen.
- Gebruik een fictieve klant voor de pilot.

## Start Claude Code in het project

- Start altijd vanuit de projectrepository, niet vanuit `multi-mind`. Geef je Personal Mind alleen mee als je die nodig hebt:

```bash
cd ~/StudioBakkie/project-demo
claude --add-dir ~/personal-mind
```

- `.claude/settings.json` geeft Claude leestoegang tot `../multi-mind/organization-mind` en blokkeert bewerkingen daarin.
- `.claude/skills/` bevat de wrappers `/knowledge-pull` en `/knowledge-push`. Ontbreken ze? Zie [Claude en andere AI-tools klaarzetten](#instructie-ai-tools-koppelen-aan-multi-mind/3).
- In VS Code: open `project-demo` en start Claude Code in de geïntegreerde terminal of via de Claude Code-extensie.

> **Let op:** de blokkade geldt voor de bestandstools van Claude, niet voor shell-commando's. De paden in `AGENTS.md` zijn verwijzingen, geen beveiliging.

## Controleer wat de AI ziet

- Plak deze prompt in de sessie:

```prompt
Lees AGENTS.md, de INDEX.md van de Organizational Mind en de INDEX.md van de Project Mind. Controleer de actieve repo en branch, welke van de drie Minds je daadwerkelijk kunt lezen, de Skill-paden, ontbrekende bronnen en rechten. Geef een tabel. Wijzig niets en voer geen commits uit.
```

- Ontbreekt een Mind of bron in de tabel? Los dat eerst op.

## Start met Knowledge Pull

- Laat Claude een taakbranch maken: "Maak branch `lars/homepage` vanaf een bijgewerkte main."
- Typ `/knowledge-pull`, of plak deze prompt, en wacht op de contextbrief:

```prompt
Voer de Knowledge Pull Skill uit voor mijn huidige taak. Lees alleen relevante en toegestane context uit de Organizational, Project en Personal Mind. Citeer bronpaden en versies, meld conflicten en ontbrekende informatie. Geef eerst een contextbrief. Wijzig niets.
```

- Werk daarna aan je taak in dezelfde sessie.

## Sluit af met Knowledge Push

- Leg tijdens de sessie elk afgerond inzicht vast als conceptrecord: een afgeronde taak, een besluit, een les of een herbruikbare aanpak. Niet per prompt.
- Typ aan het eind van de dag `/knowledge-push`, of plak deze prompt. Alle concepten van die dag gaan in één pull request:

```prompt
Voer de Knowledge Push Skill uit op deze sessie. Scheid bewijs, hypothese en besluit. Classificeer inzichten per Mind, vergelijk bestaande kennis, verwijder niet-toegestane informatie en stel updates voor met datum, auteur, bron, rationale en status proposed. Toon de diff; publiceer niets zonder toestemming.
```

- Controleer waar elk voorstel heen gaat:
  - Klantkennis of klantbesluit: `project-demo/project-mind/inbox/`.
  - Herbruikbare methode: `multi-mind/organization-mind/inbox/`. Vanuit project-demo kan Claude daar niet schrijven; start daarvoor een korte sessie met `cd ~/StudioBakkie/multi-mind && claude` en laat het voorstel daar plaatsen.
  - Persoonlijke voorkeur: alleen `~/personal-mind/inbox/`.

## Laat het reviewen

- Vraag Claude: "Laat de diff zien, commit met een duidelijke boodschap en push de branch."
- Vraag daarna: "Open een pull request met `gh pr create` en zet Mike als reviewer." Doe dit per repository.
- De ander reviewt op GitHub of laat Claude de PR samenvatten met `gh pr view`, en keurt goed.
- Na de merge: `git switch main && git pull`, en begin de volgende taak weer met Knowledge Pull.
- Voorstellen in `organization-mind/inbox/` zijn pas goedgekeurd na de wekelijkse Knowledge Review op vrijdag. Zie [Obsidian gebruiken met je Multi-Mind](#instructie-obsidian-met-multi-mind/9).

### Of in VS Code

1. Open het paneel **Source Control** en bekijk per bestand de diff.
2. Typ een commitbericht en klik **Commit**.
3. Klik **Publish Branch** of **Sync Changes** om te pushen.
4. Open de pull request op GitHub of met `gh pr create` in de terminal.

## Klaar als

- Een nieuwe Claude Code-sessie in project-demo geeft een contextbrief met bronpaden, zonder dat je uitlegt wie we zijn.
- Nieuwe inzichten staan als voorstel in de juiste inbox.
- Elke wijziging liep via een branch en een pull request die de ander goedkeurde.
- Je Personal Mind staat in `~/personal-mind/` en niet in Git.

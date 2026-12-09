# Multi-Mind Starter Kit

Generieke templates, veilig voor een publieke repository. Vul hier geen echte organisatie-, klant- of persoonlijke gegevens in.

Volgt [Multi-Mind Architecture V1](https://studio-bakkie.github.io/studio-bakkie-hackathon/research/#multi-mind-architecture-v1).

```text
organization-mind/   INDEX.md, organization.md, standards/, workflows/, skills/, knowledge/, inbox/
project-template/    AGENTS.md, CLAUDE.md en project-mind/ met INDEX.md, project.md, brand.md,
                     requirements.md, design/, knowledge/, inbox/
personal-template/   profile.md, preferences.md, skills/, inbox/
```

`templates/knowledge-record.md` in de Organizational Mind is het sjabloon voor voorstellen uit Knowledge Push.

## Installatie
1. Maak een GitHub Organization en nodig beide persoonlijke accounts uit.
2. Maak een private repository `multi-mind` met `organization-mind/`, `project-template/` en `personal-template/`. Maak per klantproject een eigen private repository. Controleer zichtbaarheid en toegangsrechten.
3. Kopieer de inhoud van `project-template/` naar de root van een nieuwe projectrepository. Clone `multi-mind` en de projectrepositories naast elkaar in `~/StudioBakkie/`.
4. Kopieer `personal-template/` naar `~/personal-mind/`, buiten alle repositories. Houd deze privé.
5. Configureer de lokale agent voor expliciete toegang tot de gekozen mappen. Gebruik de instructies in AGENTS.md en CLAUDE.md. Paden in AGENTS.md zijn verwijzingen, geen beveiligingsmechanisme.
6. Test Knowledge Pull en Push met fictieve gegevens. Review via aparte pull requests.

Stap voor stap: [Multi-Mind V1 opzetten met Claude Code](https://studio-bakkie.github.io/studio-bakkie-hackathon/research/#instructie-multi-mind-v1-opzetten).

GitHub is de gezaghebbende bron voor goedgekeurde gedeelde Markdown en code. Obsidian is een optionele editor op dezelfde lokale bestanden. Dropbox is optioneel voor originele assets; plaats de Git-repositories niet in Dropbox. Webchats vereisen expliciete uploads of een geschikte connector. Geen automatische geheugensync.

## Start klein
Gebruik één private organisatierepository en één private repository per klantproject. Personal Mind blijft buiten de bedrijfsrepository. Deel uitsluitend goedgekeurde zakelijke inzichten. Een publieke branch is ook publiek.

## Dagelijkse workflow
Fetch/pull, taakbranch, Knowledge Pull, werk, Knowledge Push naar inbox, review door collega, commit/push en pull request, merge na goedkeuring, opnieuw synchroniseren. Gebruik een aparte PR voor organisatiekennis. Noteer de gebruikte commit van de organisatiestandaarden.

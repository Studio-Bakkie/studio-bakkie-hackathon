---
titel: Obsidian gebruiken met je Multi-Mind en Claude Code
datum: 2026-12-08
themas: context-engineering, samenwerken, agentic-tools
samenvatting: Open elke Mind als Obsidian-vault, houd Obsidian buiten Git, en werk zo dat je in Obsidian leest en beoordeelt terwijl Claude Code ophaalt, voorstelt en deelt.
artikel: obsidian
duur: 30 min
nodig: De multi-mind-repository en een projectrepository lokaal gecloned, Claude Code, Obsidian
---

## Installeer Obsidian

- Download en installeer [Obsidian](https://obsidian.md/download).
- Controleer dat `multi-mind` en je projectrepository naast elkaar in `~/StudioBakkie/` staan. Zo niet: volg [Een GitHub-repository clonen](#instructie-github-repository-clonen).

> **Let op:** clone met Git. Een uitgepakte ZIP kan Claude Code niet committen of pushen.

## Houd Obsidian buiten Git

- Obsidian zet zijn instellingen in een map `.obsidian/`. Die hoort niet in de gedeelde repository.
- Start Claude in `multi-mind`:

```bash
cd ~/StudioBakkie/multi-mind
claude
```

- Plak:

```prompt
Maak branch chore/gitignore-obsidian vanaf een bijgewerkte main. Voeg een .gitignore toe met .obsidian/ en .DS_Store, of vul de bestaande aan. Commit, push en open een pull request met gh pr create.
```

- Doe hetzelfde in je projectrepository. Staat `.obsidian/` daar al in `.gitignore`? Dan kun je deze stap overslaan.

## Open de Organizational Mind als vault

1. Open Obsidian en kies **Open folder as vault**.
2. Selecteer `~/StudioBakkie/multi-mind/organization-mind/`.
3. Open `INDEX.md` en pin het tabblad als startpunt.

> **Let op:** open niet de hele `multi-mind`-map, maar alleen `organization-mind/`. Dan zie je geen templates of docs als kennis.

## Stel links en nieuwe notities in

- Open **Settings > Files and links** en zet:
  - **Use [[Wikilinks]]**: uit. Gewone Markdown-links werken ook in GitHub en voor Claude.
  - **New link format**: Relative path to file.
  - **Automatically update internal links**: aan.
  - **Default location for new notes**: In the folder specified below, `inbox`.
- Zo komt alles wat je nieuw maakt eerst in `inbox/`, net als bij Knowledge Push.

## Koppel het notitiesjabloon

1. Zet **Settings > Core plugins > Templates** aan.
2. Kies bij **Settings > Templates > Template folder location** de map met het notitiesjabloon `knowledge-record.md`. In de huidige `multi-mind`-repository is dat `templates/`; het V1-artikel legt die plek nog niet vast.
3. Maak een nieuwe notitie en kies **Templates: Insert template** in het Command Palette (**Cmd+P**).
4. Vul de properties bovenaan: `title`, `scope`, `type`, `author`, `date`, `source`. Laat `status` op `proposed`.

## Open de andere Minds

- Kies linksonder het vault-icoon > **Manage vaults** > **Open folder as vault**, en open:
  - je Project Mind, bijvoorbeeld `~/StudioBakkie/project-demo/project-mind/`. Open niet de hele projectrepository, dan zie je ook code als kennis;
  - je Personal Mind, `~/personal-mind/`, als je die hebt.
- Herhaal per vault de instellingen uit stap 4 en 5. Instellingen gelden per vault.

> **Let op:** een vault is geen beveiligingsgrens. Wat je ziet, regelt GitHub; wat Claude ziet, regelt de map waarin je Claude start.

## Werk met Claude naast Obsidian

- Houd Obsidian open met de vault van je project.
- Start Claude in een terminal vanuit dezelfde projectrepository:

```bash
cd ~/StudioBakkie/project-demo
git switch main && git pull
claude
```

- Plak de Knowledge Pull-prompt uit [Je Multi-Mind inrichten](#instructie-multi-mind-inrichten/7) en werk aan je taak.
- Sluit af met Knowledge Push. De voorstellen verschijnen direct in `inbox/` in Obsidian; je hoeft niets te verversen.

## Beoordeel voorstellen in Obsidian

1. Open `inbox/` in de bestandsverkenner.
2. Lees elk voorstel en controleer bron en datum in de properties.
3. Pas aan wat niet klopt. Gooi weg wat niet bewaard hoeft te worden.
4. Voorstel van je collega dat klopt? Zet `status` op `approved`.
5. Je eigen voorstellen laat je op `proposed`. Die beoordeelt de ander.

> **Let op:** gedeelde kennis keurt altijd de ander goed. Persoonlijke voorstellen in `~/personal-mind/` beoordeel je zelf.

## Deel via een pull request

- Ga terug naar Claude en plak:

```prompt
Verplaats de notities in inbox/ met status approved naar de juiste map volgens INDEX.md en werk INDEX.md bij. Laat notities met status proposed in inbox/ staan. Laat de diff zien, commit en push de taakbranch, en open een pull request met gh pr create. Zet mijn collega als reviewer.
```

- Je collega beoordeelt je voorstellen in de pull request, of in Obsidian na het ophalen van je branch, en merget. Haal daarna `main` op; Obsidian toont de nieuwe stand meteen.

## Klaar als

- Elke Mind staat als aparte vault in Obsidian.
- `.obsidian/` staat in `.gitignore` van `multi-mind` en je projectrepository.
- Een nieuwe notitie in Obsidian komt in `inbox/`, met het sjabloon en `status: proposed`.
- Een voorstel van Claude is in Obsidian beoordeeld en via een pull request gedeeld.

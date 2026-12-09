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

- `organization-mind/` en de projecttemplate hebben `.obsidian/` al in hun `.gitignore`. Controleer het in de root van `multi-mind` en in oudere projectrepositories; staat het er al, sla deze stap dan over.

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
2. Kies bij **Settings > Templates > Template folder location** de map `skills/knowledge-push/templates`. Daar staat `knowledge-record.md`, hetzelfde sjabloon dat Knowledge Push gebruikt.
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

- Typ `/knowledge-pull` en werk aan je taak. Zie ook [Je Multi-Mind inrichten](#instructie-multi-mind-inrichten/7).
- Sluit af met `/knowledge-push`. De voorstellen verschijnen direct in `inbox/` in Obsidian; je hoeft niets te verversen.

## Beoordeel voorstellen in Obsidian

1. Haal main op in `multi-mind` en open `inbox/` in de vault van de Organizational Mind. Sla `inbox/archive/` over: daar staan afgehandelde voorstellen.
2. Lees elk voorstel en controleer bron en datum in de properties.
3. Noteer per voorstel je oordeel: accepteren, aanpassen of afwijzen.
4. Verander `status` niet zelf. Dat gebeurt in de wekelijkse review.

> **Let op:** gedeelde kennis is pas goedgekeurd na een gemergde review-PR. Persoonlijke voorstellen in `~/personal-mind/inbox/` beoordeel je zelf.

## Verwerk ze in de wekelijkse review

- Start op vrijdag samen met je collega Claude in `multi-mind`:

```bash
cd ~/StudioBakkie/multi-mind
git switch main && git pull
claude
```

- Plak:

```prompt
Voer de Knowledge Review Skill uit: organization-mind/skills/knowledge-review/SKILL.md. Loop de voorstellen in organization-mind/inbox/ met ons door en vraag per voorstel: accepteren, aanpassen of afwijzen. Beslis niet zelf. Verwerk de geaccepteerde voorstellen, archiveer de behandelde in inbox/archive/ en open één pull request.
```

- De ander keurt de pull request goed en merget. Haal daarna `main` op; Obsidian toont de nieuwe stand meteen.

## Klaar als

- Elke Mind staat als aparte vault in Obsidian.
- `.obsidian/` staat in `.gitignore` van `multi-mind` en je projectrepository.
- Een nieuwe notitie in Obsidian komt in `inbox/`, met het sjabloon en `status: proposed`.
- Een voorstel van Claude is in Obsidian beoordeeld en in de wekelijkse review verwerkt of gearchiveerd.

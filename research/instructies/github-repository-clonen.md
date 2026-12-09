---
titel: Een GitHub-repository clonen
datum: 2026-12-08
themas: git-github, samenwerken
samenvatting: Haal de multi-mind-repository en je projectrepositories van Studio Bakkie naar je eigen computer met de terminal of VS Code, zodat je er lokaal en met Claude Code in kunt werken.
artikel: multi-mind-architecture-v1
duur: 10 min
nodig: Eigen GitHub-account, Lid van de organisatie Studio-Bakkie, Terminal of VS Code, git en GitHub CLI
---

## Log in bij GitHub

- Heb je de GitHub CLI nog niet? Installeer hem met Homebrew:

```bash
brew install gh
```

- Log in met je eigen GitHub-account:

```bash
gh auth login
```

- Kies **GitHub.com** en **HTTPS**, zeg **Yes** op de vraag om Git met je GitHub-gegevens te koppelen, en log in via de browser.
- Controleer met `gh auth status`.

> **Let op:** gebruik je eigen account, nooit een gedeeld wachtwoord.

## Maak de werkmap

- Maak in je thuismap een map `StudioBakkie`. Alle repositories komen hier naast elkaar.

```bash
mkdir -p ~/StudioBakkie
```

## Bekijk waar je toegang toe hebt

- Toon de repositories van Studio Bakkie die je kunt openen:

```bash
gh repo list Studio-Bakkie
```

- Je hebt altijd `multi-mind` nodig, plus de projectrepository waar je aan werkt, zoals `project-demo` of `project-client-a`.
- Mist er een? Vraag de beheerder van Studio-Bakkie om toegang. De repositories zijn privé.

## Clone de repositories

- Clone ze naast elkaar. Vervang `project-demo` door jouw project:

```bash
cd ~/StudioBakkie
gh repo clone Studio-Bakkie/multi-mind
gh repo clone Studio-Bakkie/project-demo
```

> **Let op:** clone een project altijd naast `multi-mind`, niet erin. De projectinstructies verwijzen naar `../multi-mind/organization-mind`.

### Of in VS Code

1. Open het Command Palette met **Cmd+Shift+P**.
2. Kies **Git: Clone** en daarna **Clone from GitHub**.
3. Log in met je eigen account als VS Code daarom vraagt.
4. Kies `Studio-Bakkie/multi-mind` en als map `~/StudioBakkie`.
5. Herhaal voor je projectrepository.

## Open het project

- Werk altijd vanuit de projectrepository, niet vanuit `multi-mind`. Open hem in VS Code:

```bash
code ~/StudioBakkie/project-demo
```

- Of start Claude Code direct in het project:

```bash
cd ~/StudioBakkie/project-demo && claude
```

## Haal de laatste versie op

- Doe dit elke keer voor je begint, in `multi-mind` en in je project:

```bash
git switch main && git pull
```

- In VS Code: kies `main` linksonder in de statusbalk en klik **Sync Changes** in het paneel Source Control.
- Of vraag Claude Code: "Haal de laatste versie van main op."
- Werk je samen aan dezelfde site? Maak per taak een eigen branch. Zie [Connected Workflows](#connected-workflows/tegelijkertijd-aan-dezelfde-website-werken).

## Klaar als

- `~/StudioBakkie/` bevat `multi-mind/` en je projectrepository, naast elkaar.
- `git pull` geeft geen foutmelding.
- `gh auth status` toont je eigen account.

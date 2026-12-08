---
titel: Een GitHub-repository clonen
datum: 2026-12-08
themas: git-github, samenwerken
samenvatting: Haal een repository van Studio Bakkie naar je eigen computer met de terminal of VS Code, zodat je er lokaal en met Claude Code in kunt werken.
artikel: shared-organisational-memory
duur: 10 min
nodig: Eigen GitHub-account, Lid van de organisatie Studio-Bakkie, Terminal of VS Code, git en GitHub CLI
---

## Log in bij GitHub

- Open Terminal en log in met je eigen GitHub-account:

```bash
gh auth login
```

- Kies **GitHub.com**, **HTTPS** en log in via de browser.
- Controleer met `gh auth status`.

> **Let op:** gebruik je eigen account, nooit een gedeeld wachtwoord.

## Maak de werkmap

- Maak in je thuismap een map `StudioBakkie`. Alle repositories komen hier naast elkaar.

```bash
mkdir -p ~/StudioBakkie
```

## Clone beide repositories

```bash
cd ~/StudioBakkie
gh repo clone Studio-Bakkie/multi-mind
gh repo clone Studio-Bakkie/project-demo
```

> **Let op:** krijg je "not found"? Vraag de beheerder van Studio-Bakkie om toegang. De repositories zijn privé.

### Of in VS Code

1. Open het Command Palette met **Cmd+Shift+P**.
2. Kies **Git: Clone** en daarna **Clone from GitHub**.
3. Log in met je eigen account als VS Code daarom vraagt.
4. Kies `Studio-Bakkie/multi-mind` en als map `~/StudioBakkie`.
5. Herhaal voor `Studio-Bakkie/project-demo`.

## Open het project

- Open `project-demo` in VS Code of in Terminal:

```bash
code ~/StudioBakkie/project-demo
```

- Of start Claude Code direct in het project:

```bash
cd ~/StudioBakkie/project-demo && claude
```

## Haal de laatste versie op

- Doe dit voor je begint, in beide repositories:

```bash
git switch main && git pull
```

- In VS Code: kies `main` linksonder in de statusbalk en klik **Sync Changes** in het paneel Source Control.
- Of vraag Claude Code: "Haal de laatste versie van main op."

## Klaar als

- `~/StudioBakkie/` bevat `multi-mind/` en `project-demo/`.
- `git pull` geeft geen foutmelding.
- `gh auth status` toont je eigen account.

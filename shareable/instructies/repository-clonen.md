---
titel: Een GitHub-repository clonen
datum: 2026-12-09
themas: git-github, samenwerken
samenvatting: Haal de kennisrepository en je projectrepositories naar je eigen computer, zodat je er lokaal en met Claude Code in kunt werken.
artikel: github-als-verbindingslaag
duur: 10 min
nodig: Eigen GitHub-account, Toegang tot de GitHub-organisatie, Terminal of VS Code, git en GitHub CLI
---

## Log in bij GitHub

- Heb je de GitHub CLI nog niet? Installeer hem, op een Mac met Homebrew:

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

- Logt je organisatie in via de bedrijfsaccount (SSO)? Open dan op GitHub **Settings > Applications > Authorized OAuth Apps > GitHub CLI** en klik bij je organisatie op **Grant** of **Authorize**. Anders zie je de repositories van de organisatie niet.

## Maak de werkmap

- Maak één map waarin alle repositories naast elkaar komen. `~/kennis` is een voorbeeld; elke map werkt. Kies je een andere, gebruik die dan overal waar hier `~/kennis` staat, en geef hem mee aan de kennisflow voor Claude Code met `install.sh --root <map>`.
- Werk je alleen via een Claude- of ChatGPT-project en Claude Code op het web? Dan heb je geen lokale map nodig en kun je deze instructie overslaan.

```bash
mkdir -p ~/kennis
```

## Bekijk waar je toegang toe hebt

- Toon de repositories van je organisatie. Vervang `<organisatie>` door de naam op GitHub:

```bash
gh repo list <organisatie>
```

- Je hebt altijd `multi-mind` nodig, plus de projectrepository waar je aan werkt.
- Mist er een? Vraag de beheerder om toegang. De repositories zijn privé.

## Clone de repositories

- Clone ze naast elkaar. Vervang `project-a` door jouw project:

```bash
cd ~/kennis
gh repo clone <organisatie>/multi-mind
gh repo clone <organisatie>/project-a
```

> **Let op:** clone een project altijd naast `multi-mind`, niet erin. De instructies in het project verwijzen naar `../multi-mind/organization-mind`.

### Of in VS Code

1. Open het Command Palette met **Cmd+Shift+P**.
2. Kies **Git: Clone** en daarna **Clone from GitHub**.
3. Log in met je eigen account als VS Code daarom vraagt.
4. Kies de repository en als map `~/kennis`.
5. Herhaal voor je projectrepository.

## Of: koppel een bestaande map aan een lege repository

- Heb je de bestanden al in een map op je computer en is de repository op GitHub nog leeg? Clone dan niet, maar koppel de map:

```bash
cd ~/kennis/multi-mind
git init -b main
git add -A
git commit -m "Eerste versie"
git remote add origin https://github.com/<organisatie>/multi-mind.git
git push -u origin main
```

- Bestaat de repository op GitHub nog niet? Dan maak en koppel je hem in één keer vanuit de map: `gh repo create <organisatie>/multi-mind --private --source . --push`.
- Een lege repository clonen kan ook: `gh repo clone <organisatie>/multi-mind` geeft de melding "You appear to have cloned an empty repository". Dat is normaal; zet er daarna je bestanden in en push naar `main`.

## Haal de laatste versie op

- Doe dit elke keer voor je begint, in `multi-mind` en in je project:

```bash
git switch main && git pull
```

- Of vraag Claude Code: "Haal de laatste versie van main op."
- Ga je iets wijzigen? Maak per taak een eigen branch.

## Klaar als

- `~/kennis/` bevat `multi-mind/` en je projectrepository, naast elkaar.
- `git pull` geeft geen foutmelding.
- `gh auth status` toont je eigen account.

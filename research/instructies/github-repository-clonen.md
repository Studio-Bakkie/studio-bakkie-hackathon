---
titel: Een GitHub-repository clonen
datum: 2026-12-08
themas: git-github, samenwerken
samenvatting: Haal een repository van Studio Bakkie naar je eigen computer met GitHub Desktop, zodat je er lokaal en met AI in kunt werken.
artikel: shared-organisational-memory
duur: 10 min
nodig: Eigen GitHub-account, Lid van de organisatie Studio-Bakkie, GitHub Desktop
---

## Log in bij GitHub Desktop

- Installeer [GitHub Desktop](https://desktop.github.com/) als je het nog niet hebt.
- Open GitHub Desktop en log in met je eigen GitHub-account.
- Al ingelogd? Controleer het via Instellingen > Accounts.

> **Let op:** gebruik je eigen account, nooit een gedeeld wachtwoord.

## Maak de werkmap

- Maak in je thuismap een map `StudioBakkie`. Alle repositories komen hier naast elkaar.
- Of in Terminal:

```bash
mkdir -p ~/StudioBakkie
```

## Clone de repository

1. Kies **File > Clone repository**.
2. Open het tabblad **GitHub.com**.
3. Zoek de repository, bijvoorbeeld `Studio-Bakkie/multi-mind`.
4. Zet **Local path** op `~/StudioBakkie/multi-mind`.
5. Klik **Clone**.

> **Let op:** staat de repository niet in de lijst? Vraag de beheerder van Studio-Bakkie om toegang. De repositories zijn privé.

### Of in Terminal

```bash
cd ~/StudioBakkie
git clone https://github.com/Studio-Bakkie/multi-mind.git
git clone https://github.com/Studio-Bakkie/project-demo.git
```

Daarmee heb je ook stap 4 gedaan.

## Herhaal voor het project

- Clone `Studio-Bakkie/project-demo` op dezelfde manier naar `~/StudioBakkie/project-demo`.
- De twee mappen staan nu naast elkaar.

## Haal de laatste versie op

- Kies de repository linksboven in GitHub Desktop.
- Controleer dat **Current branch** op `main` staat.
- Klik **Fetch origin**. Verschijnt **Pull origin**, klik die dan ook.

## Klaar als

- `~/StudioBakkie/` bevat `multi-mind/` en `project-demo/`.
- Beide repositories staan in GitHub Desktop.
- **Fetch origin** geeft geen foutmelding.

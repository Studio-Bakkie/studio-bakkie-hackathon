---
titel: GitHub inrichten voor gedeelde kennis
datum: 2026-12-16
themas: git-github, samenwerken
samenvatting: Kies het juiste GitHub-plan, maak een organisatie met veilige standaardinstellingen en een private kennisrepository, en geef de juiste mensen toegang. Met keuzes per teamgrootte en toegangsniveau.
artikel: github-account-of-organisatie
duur: 30 min, bij een grote organisatie plus afstemming met IT
nodig: Een eigen GitHub-account, Terminal, GitHub CLI, Bij een grote organisatie: iemand van IT met beheerrechten
tools: github
---

## Kies het plan dat bij je profiel past

- Bepaal eerst of je een nieuwe GitHub-organisatie maakt of een bestaande gebruikt:

| Profiel | Advies |
| --- | --- |
| Duo, licht | Nieuwe organisatie op het gratis plan. Rechten zijn een afspraak tussen jullie twee. |
| Klein team, licht of gemiddeld | Nieuwe organisatie op het gratis plan. Kies GitHub Team zodra een eigenaar verplicht moet goedkeuren. |
| Klein team, streng | GitHub Team. Alleen daarmee kun je in private repositories een review verplichten (code owners en rulesets). |
| Grote organisatie | Gebruik de bestaande organisatie van IT (vaak Enterprise, met inloggen via de bedrijfsaccount). Maak geen eigen organisatie ernaast. |

> **Let op:** op het gratis plan zijn verplichte reviews, code owners en beschermde branches voor private repositories niet beschikbaar. Teams en rechten per repository wel.

- Grote organisatie: stuur IT de vragen uit de laatste stap van deze instructie en sla de volgende twee stappen over.

## Zet je account veilig neer

- Zet tweestapsverificatie aan: op GitHub rechtsboven je profielfoto, **Settings > Password and authentication > Enable two-factor authentication**.
- Installeer de GitHub CLI en log in. Op een Mac:

```bash
brew install gh
gh auth login
gh auth refresh -s admin:org
```

- De laatste regel geeft de CLI het recht om de organisatie te beheren. Alleen de beheerder heeft dat nodig.

## Maak de organisatie

- Ga naar github.com, kies **+ > New organization** en kies het plan uit de eerste stap.
- Gebruik de naam van het bedrijf of team. De naam staat in elke link, dus kies iets dat blijft.
- Zet de standaardrechten veilig. Vervang `<organisatie>`:

```bash
gh api -X PATCH orgs/<organisatie> \
  -f default_repository_permission=read \
  -F members_can_create_public_repositories=false \
  -F members_can_fork_private_repositories=false
```

- Bij toegang **streng**: gebruik `default_repository_permission=none`. Dan ziet een lid alleen de repositories waar zijn team toegang toe heeft.
- Verplicht tweestapsverificatie voor alle leden: **Organisatie > Settings > Authentication security > Require two-factor authentication**.

## Maak de private kennisrepository

- Maak de repository en clone hem in je werkmap:

```bash
mkdir -p ~/kennis && cd ~/kennis
gh repo create <organisatie>/multi-mind --private --clone \
  --description "Gedeelde kennis voor mens en AI"
cd multi-mind
```

- Laat GitHub samengevoegde branches opruimen en zet squash-merge als enige manier van mergen, zodat de geschiedenis leesbaar blijft:

```bash
gh repo edit <organisatie>/multi-mind --delete-branch-on-merge \
  --enable-squash-merge \
  --enable-merge-commit=false --enable-rebase-merge=false
```

- Leg vast wat er nooit in mag. Start Claude in de repository en plak:

```prompt
Maak in deze lege repository een README.md die in vijf regels uitlegt waar de repository voor is: gedeelde, goedgekeurde kennis voor mensen en AI-tools. Voeg een kopje "Wat hier niet in mag" toe met: wachtwoorden en sleutels, persoonsgegevens, klantcontracten, en alles wat onder een geheimhoudingsafspraak valt. Maak ook een .gitignore voor .env, *.key en .DS_Store. Toon de diff en commit nog niet.
```

- Klopt het? Laat Claude committen en pushen naar `main`. Dit is de enige commit die direct op `main` mag. Daarna gaat alles via een pull request.

## Maak teams en geef toegang

- **Duo:** sla teams over. Nodig de ander uit als beheerder van de organisatie:

```bash
gh api -X PUT orgs/<organisatie>/memberships/<login> -f role=admin
```

  Maak jullie allebei beheerder, zodat niemand de ander kan buitensluiten.

- **Klein team:** maak één team voor iedereen en geef dat team schrijfrechten:

```bash
gh api orgs/<organisatie>/teams -f name=kennis -f privacy=closed
gh api -X PUT orgs/<organisatie>/teams/kennis/repos/<organisatie>/multi-mind \
  -f permission=push
gh api -X PUT orgs/<organisatie>/teams/kennis/memberships/<login>
```

  Herhaal de laatste regel per persoon. Bij toegang **gemiddeld** maak je daarnaast een team `eigenaren` en legt de instructie [Een Multi-Mind met rollen opzetten](#instructie-multi-mind-met-rollen-opzetten) vast wie wat goedkeurt.

- **Streng of grote organisatie:** maak per rol een team. Volg daarvoor [Strenge toegang inrichten in GitHub](#instructie-github-strenge-toegang).

## Controleer met een tweede account

- Vraag iemand die je net hebt uitgenodigd om de uitnodiging te accepteren en te kijken wat hij ziet:

```bash
gh repo list <organisatie>
```

- Hij moet `multi-mind` zien, en verder alleen wat jullie hebben afgesproken.
- Laat hem de repository clonen met [Een GitHub-repository clonen](#instructie-repository-clonen).

## Stuur IT deze vragen (grote organisatie)

- Gebruik bij een grote organisatie deze vragen in plaats van de stappen hierboven. Plak ze in een mail of ticket:

```text
We willen een private repository voor gedeelde kennis (alleen tekst, geen code die draait).
1. In welke GitHub-organisatie mag die staan, en wie maakt hem aan?
2. Loggen medewerkers in via de bedrijfsaccount (SSO)? Moeten ze hun token daarvoor autoriseren?
3. Welke teams of groepen bestaan er al, en worden die automatisch bijgewerkt bij in- en uitdienst?
4. Mogen GitHub Actions in deze repository draaien? (Nodig om kennisvoorstellen automatisch te controleren.)
5. Welke AI-tools mogen de inhoud lezen, en met welk account (zakelijk of persoonlijk)?
6. Welke informatie mag er volgens het beleid niet in?
```

## Klaar als

- De organisatie bestaat, op het plan dat bij jullie profiel past, en tweestapsverificatie is verplicht.
- De kennisrepository is privé en heeft een README met wat er niet in mag.
- Iedereen die meedoet heeft toegang via de afgesproken rol of het afgesproken team, en niemand anders.
- Een tweede account heeft gecontroleerd wat hij wel en niet ziet.

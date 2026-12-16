---
titel: Strenge toegang inrichten in GitHub
datum: 2026-12-16
themas: git-github, samenwerken
samenvatting: Voor organisaties met veel toegangseisen: lezen, voorstellen, goedkeuren en beheren als losse rechten, een team per rol, goedkeuring per domein met code owners, en een controle met een testaccount.
artikel: rollen-in-de-multi-mind
duur: 60 min, plus een gesprek met de eigenaren en IT
nodig: GitHub Team of Enterprise, Beheerrechten in de GitHub-organisatie, De kennisrepository uit GitHub inrichten voor gedeelde kennis, GitHub CLI met admin:org, Claude Code
tools: github
---

## Zet de rollen op papier

- Leg met de eigenaren per rol vast wat die mag. Begin met deze vijf:

| Rol | Mag | GitHub-rol op de kennisrepository |
| --- | --- | --- |
| Lezer | Kennis ophalen in een AI-sessie | Read |
| Bijdrager | Voorstellen doen in de inbox | Write, maar niet mergen buiten de inbox |
| Domeinbeheerder | Voorstellen in het eigen domein goedkeuren | Write, code owner van een map |
| Eigenaar | Alles goedkeuren, rollen wijzigen | Maintain |
| Beheerder | Instellingen, Actions, toegang | Admin (twee personen, niet meer) |

- Schrijf per domein op welke map het is (bijvoorbeeld `organization-mind/standards/design/`) en wie de beheerder is.
- Noteer van iedereen de GitHub-login. Bij inloggen via de bedrijfsaccount (SSO) vraag je IT om de lijst.

## Maak een team per rol

- Zet de standaard op geen toegang, zodat alleen teams iets zien. Vervang `<organisatie>`:

```bash
gh api -X PATCH orgs/<organisatie> -f default_repository_permission=none
```

- Maak de teams en geef ze hun rechten op de kennisrepository:

```bash
ORG=<organisatie>; REPO=multi-mind
for T in kennis-lezers:pull kennis-bijdragers:push \
         kennis-eigenaren:maintain kennis-beheer:admin; do
  NAAM=${T%%:*}; RECHT=${T##*:}
  gh api orgs/$ORG/teams -f name=$NAAM -f privacy=closed >/dev/null
  gh api -X PUT orgs/$ORG/teams/$NAAM/repos/$ORG/$REPO -f permission=$RECHT
done
```

- Maak per domein een team, bijvoorbeeld `kennis-domein-design`, met recht `push`.
- Voeg mensen toe: `gh api -X PUT orgs/<organisatie>/teams/<team>/memberships/<login>`.
- Grote organisatie: koppel de teams aan de groepen van IT (**Team > Settings > Identity provider groups**), dan gaan in- en uitdienst vanzelf.

## Leg de goedkeuring per domein vast

- Start Claude Code in de kennisrepository en plak, met je eigen rollen uit de eerste stap:

```prompt
Maak op een nieuwe branch twee bestanden die hetzelfde zeggen:
1. .github/kennis-rollen.txt met "eigenaar: <login>" per eigenaar en "domein <pad>: <logins>" per domein, zoals beschreven in .github/scripts/kennis-rollen.sh. Laat de regel "domein organization-mind/inbox/: *" staan, zodat iedereen kan voorstellen.
2. .github/CODEOWNERS met "* @<organisatie>/kennis-eigenaren" als eerste regel, daarna "/organization-mind/inbox/ @<organisatie>/kennis-bijdragers @<organisatie>/kennis-eigenaren", daarna per domein "/<pad> @<organisatie>/kennis-domein-<naam>", en "/.github/ @<organisatie>/kennis-beheer" als laatste regel.
Rollen: <plak hier je tabel met domeinen, mappen en teams>.
Controleer dat elk pad bestaat. Toon de diff en open een PR. Merge niets.
```

- Een voorstel in de inbox kan zo door elke andere bijdrager goedgekeurd worden. Wil je dat alleen eigenaren dat doen? Haal dan `kennis-bijdragers` uit die regel.
- Laat een eigenaar de PR lezen en mergen.

## Verplicht de review op main

- Open **Repository > Settings > Rules > Rulesets > New branch ruleset**, met als doel de standaardbranch.
- Zet aan: **Restrict deletions**, **Block force pushes**, **Require a pull request before merging** met **Require review from Code Owners**, en **Require approval of the most recent reviewable push**.
- Zet bij **Bypass list** alleen het team `kennis-beheer`. Geef eigenaren geen uitzondering: dan keurt ook bij hen een tweede persoon goed.
- Zet de ruleset op **Active**.

> **Let op:** met een verplichte review merget de automatische workflow kennis-PR's niet meer zelf. Een code owner keurt goed en merget met de hand. Dat is bij strenge toegang precies de bedoeling.

## Test met een testaccount

- Vraag IT om een testaccount, of gebruik een collega die alleen in `kennis-lezers` zit. Laat hem dit doen:

```bash
gh repo clone <organisatie>/multi-mind /tmp/test-lezer && cd /tmp/test-lezer
git switch -c test/lezer && echo "test" >> organization-mind/organization.md
git commit -am "test" && git push -u origin test/lezer
```

- Die push moet mislukken. Herhaal hetzelfde met een bijdrager: de push lukt, maar de PR kan pas mergen na goedkeuring van een eigenaar.
- Laat een domeinbeheerder een PR in een ander domein goedkeuren. Die goedkeuring mag niet tellen.
- Ruim de testbranches op.

## Plan de controle van toegang

- Zet elk kwartaal een moment in de agenda om de teams na te lopen.
- Plak dit dan in Claude Code (met `gh` ingelogd als beheerder):

```prompt
Haal met gh api de leden van alle teams die met "kennis-" beginnen op in organisatie <organisatie>, en de rechten van die teams op de repository multi-mind. Haal ook de directe medewerkers (outside collaborators) op. Zet het in een tabel: persoon, team, recht. Markeer mensen met Admin, directe medewerkers en mensen in meer dan één rolteam. Wijzig niets.
```

- Bespreek de gemarkeerde regels met een eigenaar en pas aan wat niet klopt.

## Klaar als

- De standaardtoegang in de organisatie is geen toegang, en elke rol heeft een eigen team.
- `.github/kennis-rollen.txt` en `.github/CODEOWNERS` zeggen hetzelfde.
- Een lezer kan niet pushen, een bijdrager kan voorstellen maar niet zelf mergen, en een domeinbeheerder keurt alleen het eigen domein goed.
- Er staat een vast moment in de agenda om de toegang na te lopen.

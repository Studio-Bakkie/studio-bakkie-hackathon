---
titel: Een Multi-Mind met rollen opzetten
datum: 2026-12-10
themas: samenwerken, git-github, context-engineering
samenvatting: Een kennisrepository voor een nieuwe organisatie, met eigenaren, domeinen en bijdragers, waarin kennis van eigenaren direct merget en voorstellen van bijdragers op een eigenaar wachten.
artikel: rollen-in-de-multi-mind
duur: 60 min, plus een gesprek met de eigenaren
nodig: Een GitHub-organisatie met beheerrechten, De openbare starterset, Claude Code, GitHub CLI
tools: github
outdated: Gaat uit van een wekelijkse reviewvergadering; nu synchroniseert kennis automatisch en is er de wekelijkse Kennisreview. Vier lagen in plaats van drie.
---

## Leg de rollen vast met de eigenaren

- Schrijf op wie eigenaar is: wie bepaalt wat de organisatie als waarheid vastlegt.
- Schrijf per vakgebied op of iemand er zelf over beslist, en welk bestand of welke map dat is (bijvoorbeeld `organization-mind/standards/design.md`).
- Kies of de inbox open is voor iedereen (aanbevolen) of dat ook voorstellen eerst langs een eigenaar gaan.
- Spreek af wie de wekelijkse review draait (liefst een eigenaar) en op welk moment.
- Noteer van iedereen de GitHub-login.

## Maak een lege kennisrepository

- Maak in de GitHub-organisatie een private repository, bijvoorbeeld `multi-mind`. Vervang `<organisatie>`:

```bash
mkdir -p ~/kennis && cd ~/kennis
gh repo create <organisatie>/multi-mind --private --clone
```

- Haal de openbare starterset ernaast op, zodat Claude de bestanden kan kopiëren:

```bash
cd ~/kennis
git clone --depth 1 --filter=blob:none --sparse https://github.com/Studio-Bakkie/studio-bakkie-hackathon.git multi-mind-starter
cd multi-mind-starter && git sparse-checkout set shared/learning-heroes/starter
```

- De starterset bevat de skills, de workflow, de scripts voor de rollen en een voorbeeld-rollenbestand. Er staat geen kennis van een andere organisatie in.

## Laat Claude de structuur kopiëren

- Start Claude in de nieuwe repository: `cd ~/kennis/multi-mind && claude`.
- Plak deze prompt:

```prompt
Zet in deze lege repository een Multi-Mind op, met de starterset in ~/kennis/multi-mind-starter/shared/learning-heroes/starter/multi-mind.
Kopieer de structuur en de werkwijze:
- organization-mind/ met INDEX.md, README.md en lege organization.md, standards/, workflows/, knowledge/ en inbox/ (met inbox/archive/).
- organization-mind/skills/ (knowledge-pull, knowledge-push, knowledge-review) en workflows/knowledge-review.md, ongewijzigd.
- .github/workflows/kennis-automerge.yml, .github/scripts/kennis-check.sh en .github/scripts/kennis-rollen.sh ongewijzigd.
- project-template/, personal-template/, AGENTS.md, CLAUDE.md en README.md, met de naam van deze organisatie.
Laat .github/kennis-rollen.voorbeeld.txt staan; maak .github/kennis-rollen.txt nog niet aan. Werk op een branch, laat me de diff zien en open een PR. Merge niets.
```

- Controleer de diff: alleen de naam van jullie organisatie, geen andere namen of besluiten.
- Merge de PR zelf. Hij wijzigt `.github/`, dus hij merget niet vanzelf.

## Vul het rollenbestand

- Hernoem op een nieuwe branch `.github/kennis-rollen.voorbeeld.txt` naar `.github/kennis-rollen.txt` en vul de rollen uit stap 1 in:

```text
eigenaar: <login-eigenaar-1>
eigenaar: <login-eigenaar-2>

domein organization-mind/standards/design.md: <login-designer>

# Weglaten als ook voorstellen langs een eigenaar moeten:
domein organization-mind/inbox/: *
```

- Gebruik GitHub-logins zonder `@`. Een pad dat op `/` eindigt, geldt voor de hele map.
- Open een PR en laat een eigenaar hem lezen en mergen.

> **Let op:** zolang dit bestand ontbreekt, is iedereen eigenaar en merget alle kennis vanzelf.

## Geef iedereen toegang

- Open op GitHub de repository, dan **Settings > Collaborators and teams**.
- Geef eigenaren en bijdragers de rol **Write**. Geef alleen de beheerder **Admin**.
- Controleer onder **Settings > Actions > General** dat Actions aan staan voor deze repository.
- Laat iedereen de repository clonen en `k-pull` en `k-push` instellen: [Stel k-pull, k-push en k-push-deep in](#instructie-korte-opdrachten-instellen).

## Test de rollen met drie PR's

- Laat een eigenaar een kleine wijziging in `organization-mind/organization.md` als PR openen. Die moet binnen een minuut mergen.
- Laat een bijdrager een voorstel in `organization-mind/inbox/` als PR openen. Die moet ook mergen (als de inbox open is).
- Laat dezelfde bijdrager een wijziging in `organization-mind/organization.md` openen. Die moet blijven staan met het label `wacht-op-eigenaar`, een opmerking en de eigenaren als reviewer.
- Kijk bij twijfel in het tabblad **Actions**, stap **Rol van de auteur controleren**: daar staat per bestand `direct` of `WACHT OP EIGENAAR`.
- Sluit de testwijzigingen of draai ze terug.

## Maak het een slot (alleen met GitHub Team of hoger)

- Bij strenge toegang, met een team per rol en een test met een testaccount: volg [Strenge toegang inrichten in GitHub](#instructie-github-strenge-toegang) in plaats van deze stap.
- Maak `.github/CODEOWNERS` met dezelfde eigenaren en domeinen, bijvoorbeeld `* @<login-eigenaar-1> @<login-eigenaar-2>` en `organization-mind/standards/design.md @<login-designer>`.
- Open **Settings > Rules > Rulesets** en maak een ruleset voor `main`.
- Zet aan: **Require a pull request before merging** en **Require review from Code Owners**.
- Geef de eigenaren een uitzondering (bypass), zodat zij hun eigen kennis-PR's zelf kunnen mergen.
- Herhaal de test uit de vorige stap.

> **Let op:** deze stap is nog niet getest. Met een verplichte review kan de workflow een PR waarschijnlijk niet meer zelf mergen, dus eigenaren mergen dan met de hand. Op het gratis plan zijn code owners en rulesets voor private repositories niet beschikbaar: sla de stap dan over, de rollen zijn dan een afspraak die de workflow ondersteunt.

## Klaar als

- Een kennis-PR van een eigenaar merget vanzelf.
- Een voorstel van een bijdrager in de inbox merget vanzelf (of wacht, als jullie de inbox gesloten hebben).
- Een wijziging van een bijdrager buiten zijn domein wacht met het label `wacht-op-eigenaar`.
- Een PR die `.github/`, scripts of instellingen wijzigt, merget nooit vanzelf.
- Iedereen weet wie de wekelijkse review draait.

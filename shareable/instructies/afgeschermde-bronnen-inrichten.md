---
titel: Afgeschermde kennisbronnen inrichten
datum: 2026-12-16
themas: git-github, context-engineering, samenwerken
samenvatting: Zet gevoelige kennis, zoals HR of klantafspraken, in een eigen repository met eigen rechten, zodat een AI-sessie die kennis alleen ziet bij mensen die er toegang toe hebben. Met goedgekeurde AI-tools en een test met twee accounts.
artikel: rollen-in-de-multi-mind
duur: 45 min per afgeschermde bron
nodig: Strenge toegang ingericht in GitHub, Een eigenaar van de gevoelige kennis, Claude Code, GitHub CLI
tools: github
---

## Bepaal wat afgeschermd moet

- Loop met de eigenaren de kennis langs en kies per onderwerp: **gedeeld** (iedereen in de organisatie), **afgeschermd** (een vaste groep) of **hoort er niet in** (persoonsgegevens, contracten, wachtwoorden).
- Maak per afgeschermde groep één bron, bijvoorbeeld `kennis-hr` of `kennis-klantafspraken`. Hoe minder bronnen, hoe beter.
- Wijs per bron een eigenaar aan. Die beslist wie erbij mag.

> **Let op:** een map in de gedeelde kennisrepository afschermen kan niet. Wie de repository kan lezen, kan alle mappen lezen. Afschermen kan alleen met een eigen repository.

## Maak de afgeschermde repository

- Maak de repository en een team dat erbij mag. Vervang `<organisatie>` en `<naam>`:

```bash
ORG=<organisatie>; BRON=kennis-<naam>
gh repo create $ORG/$BRON --private --clone && cd $BRON
gh api orgs/$ORG/teams -f name=$BRON -f privacy=secret
gh api -X PUT orgs/$ORG/teams/$BRON/repos/$ORG/$BRON -f permission=push
```

- `privacy=secret` zorgt dat alleen leden zien dat het team bestaat.
- Voeg alleen de mensen toe die de eigenaar noemt: `gh api -X PUT orgs/$ORG/teams/$BRON/memberships/<login>`.

## Geef de bron dezelfde opbouw

- Start Claude in de nieuwe repository en plak:

```prompt
Zet deze repository op als afgeschermde kennisbron naast ../multi-mind. Kopieer uit ../multi-mind/organization-mind alleen de opbouw: INDEX.md, inbox/ met inbox/archive/, en een README.md. Geen inhoud.
Zet bovenaan INDEX.md: "Afgeschermde bron: <onderwerp>. Alleen voor leden van team <team>. Neem niets hieruit over naar de gedeelde kennis of naar een projectrepository."
Maak AGENTS.md met: lees INDEX.md, gebruik deze kennis alleen in antwoorden aan de persoon in deze sessie, citeer de bron, stel nieuwe kennis voor in inbox/ van deze repository en nooit in ../multi-mind.
Maak .github/CODEOWNERS met "* @<organisatie>/<team>". Toon de diff en open een PR. Merge niets.
```

- Laat de eigenaar van de bron de PR lezen en mergen.

## Verwijs zonder inhoud te lekken

- Zet in de gedeelde kennis alleen dat de bron bestaat, niet wat erin staat. Start Claude in `multi-mind` en plak:

```prompt
Voeg aan organization-mind/INDEX.md een kopje "Afgeschermde bronnen" toe met per bron één regel: de naam van de repository, het onderwerp in drie woorden en wie je toegang vraagt. Geen inhoud.
Voeg aan AGENTS.md toe: "Bestaat ../kennis-<naam> naast deze repository, lees dan ook die INDEX.md, maar alleen voor vragen over <onderwerp>. Bestaat die map niet, ga dan door zonder te melden wat erin zou staan."
Werk op een branch, toon de diff en open een PR.
```

- Wie geen toegang heeft, kan de repository niet clonen. De map bestaat dan niet, en de AI leest hem niet.

## Spreek af welke AI-tools de bron mogen lezen

- Leg met IT vast welke tools en accounts zijn toegestaan. Gebruik dit als startpunt:

| Tool | Afgeschermde bron | Voorwaarde |
| --- | --- | --- |
| Claude Code of Codex in de terminal | Ja | Lokale clone, ingelogd met het zakelijke account |
| Claude of ChatGPT met een zakelijk abonnement | Alleen als IT de GitHub-koppeling goedkeurt | Geen training op jullie data, beheer door IT |
| Persoonlijke chataccounts | Nee | Ook niet door bestanden te uploaden |

- Zet de afspraak bovenaan de README van de bron, zodat iedereen hem ziet die de repository opent.
- Koppel in een chat-tool alleen de gedeelde kennisrepository, niet de afgeschermde bron, tenzij IT dat heeft goedgekeurd.

## Test met twee accounts

- Laat iemand **met** toegang beide repositories naast elkaar clonen, Claude starten in een projectrepository en vragen:

```prompt
k-pull: wat zijn onze afspraken over <onderwerp van de afgeschermde bron>? Noem de bronbestanden.
```

- Het antwoord moet uit `kennis-<naam>` komen, met bronbestand.
- Laat iemand **zonder** toegang hetzelfde doen. Het clonen van `kennis-<naam>` moet mislukken, en het antwoord mag geen inhoud uit die bron bevatten, alleen dat de bron bestaat en bij wie je toegang vraagt.

## Klaar als

- Elke afgeschermde groep heeft een eigen repository en een geheim team, met een eigenaar.
- De gedeelde kennis noemt de bron, maar niet de inhoud.
- Er is vastgelegd welke AI-tools de bron mogen lezen.
- Een persoon zonder toegang krijgt in een AI-sessie geen inhoud uit de bron te zien.

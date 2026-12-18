---
titel: Een wekelijkse kennisreview houden
datum: 2026-12-16
themas: samenwerken, context-engineering, git-github
samenvatting: Zet een vast reviewmoment neer en verwerk de voorstellen uit de inbox in de goedgekeurde kennis, als één pull request. Met de verschillen voor lichte, gemiddelde en strenge toegang, en goedkeuring per domein.
artikel: kennisflow-pull-push-review
duur: 30 min per week, 15 min voor de inrichting
nodig: Een Multi-Mind met de skill knowledge-review, Minstens één voorstel in de inbox, Claude Code, GitHub CLI
tools: github
outdated: De wekelijkse reviewvergadering van 30 minuten is vervangen door automatische synchronisatie en de wekelijkse Kennisreview (overzicht per thema).
---

## Kies wie de review houdt

- Kies bij je toegangsniveau wie goedkeurt:

| Toegang | Wie keurt goed | Hoe de PR merget |
| --- | --- | --- |
| Licht | Iedereen die bij de review is, minstens twee mensen | Vanzelf, het besluit viel in de review |
| Gemiddeld | Een eigenaar, bijdragers geven context | Vanzelf als een eigenaar de review leidt |
| Streng | Per domein de domeinbeheerder, de eigenaar voor de rest | Met de hand, na goedkeuring van de code owners |

- **Duo:** jullie zijn allebei reviewer. Spreek af dat niemand de eigen voorstellen alleen goedkeurt.
- **Grote organisatie:** houd een review per team in de Project Mind, en één keer per maand een review van de organisatiekennis met het kernteam.

## Zet het moment in de agenda

- Kies een vast moment van 30 minuten, bijvoorbeeld vrijdagmiddag, en nodig de reviewers uit.
- Zet in de uitnodiging de link naar de inbox: `https://github.com/<organisatie>/multi-mind/tree/main/organization-mind/inbox`.
- Wil je vooraf weten hoeveel er klaarligt? Draai:

```bash
cd ~/kennis/multi-mind && git pull -q
ls organization-mind/inbox/*.md | wc -l
gh pr list --state open --search "inbox"
```

## Bereid de review voor met Claude

- Start Claude Code in `multi-mind` aan het begin van de review en plak:

```prompt
Start de skill knowledge-review. Maak een reviewbranch van vandaag. Toon per voorstel in inbox/ (niet archive/): titel, type, auteur, wie het via een PR heeft ingediend, datum, bron en een samenvatting in één regel. Groepeer voorstellen over hetzelfde onderwerp. Markeer dubbelingen, tegenspraak met goedgekeurde bestanden, ontbrekende bronnen, klantnamen, geheimen en persoonsgegevens. Beslis niets zelf.
```

- Bij strenge toegang voeg je toe: `Zet bij elk voorstel welk domein het raakt en wie daar volgens .github/kennis-rollen.txt over beslist.`

## Beslis per voorstel

- Kies per voorstel: **accepteren**, **aanpassen** (met een korte notitie) of **afwijzen** (met een reden). Typ de besluiten in één bericht, bijvoorbeeld:

```prompt
1 accepteren. 2 aanpassen: alleen de eerste alinea, de rest is al bekend. 3 afwijzen: botst met het besluit van vorige maand. 4 nog niet, laat staan.
```

- Laat Claude de geaccepteerde voorstellen in één doorlopende tekst per onderwerp verwerken, met een bronregel naar het gearchiveerde voorstel.
- Lees de nieuwe tekst en de diff voordat Claude de PR opent.

## Open de PR en rond af

- Laat Claude één PR openen met per voorstel wat er waar is veranderd.
- **Licht of gemiddeld:** de PR merget vanzelf, het besluit viel in de review.
- **Streng:** vraag de domeinbeheerders om hun deel goed te keuren:

```bash
gh pr view <nummer> --json files --jq '.files[].path'
gh pr edit <nummer> --add-reviewer <organisatie>/kennis-domein-<naam>
```

- Raakt de PR meer dan één domein? Splits hem dan per domein, zodat elke beheerder alleen zijn eigen deel goedkeurt.
- Laat iedereen na de merge `git pull` doen en een nieuwe `k-pull` starten.

## Klaar als

- Er staat een terugkerend moment in de agenda met de juiste reviewers.
- Elk voorstel in de inbox heeft een besluit, of staat bewust nog open.
- De geaccepteerde kennis staat in de goedgekeurde bestanden, met een bronregel.
- Bij strenge toegang heeft elke domeinbeheerder alleen het eigen domein goedgekeurd.

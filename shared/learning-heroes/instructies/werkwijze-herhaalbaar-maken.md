---
titel: Controleren of de werkwijze herhaalbaar is
datum: 2026-12-16
themas: samenwerken, context-engineering
samenvatting: Loop met de eigenaren na of eigenaarschap, workflow en onboarding los van het eerste project overeind blijven, met een checklist en een proef met een nieuwe collega of een nieuw project.
artikel: rollen-in-de-multi-mind
duur: 1 uur overleg, plus een proef van een week
nodig: Minstens twee aangesloten projecten of teams, Een paar weken wekelijkse reviews, De eigenaren
tools: github
outdated: Meet succes aan de wekelijkse reviewvergadering, die is vervangen door automatische synchronisatie en de wekelijkse Kennisreview.
---

## Loop de checklist na

- Laat Claude in `multi-mind` de stand opmaken:

```prompt
Lees organization-mind/INDEX.md, workflows/knowledge-review.md en .github/kennis-rollen.txt (als dat bestaat). Bekijk via gh de gemergde PR's van de afgelopen vier weken en de huidige inbox. Beantwoord met bewijs (paden, PR-nummers):
1. Is er voor de kennis en voor elk domein een eigenaar die nog actief is?
2. Is de wekelijkse review de afgelopen weken echt gehouden, en hoe groot is de inbox nu?
3. Zijn er voorstellen van minstens drie verschillende mensen?
4. Staat er een onboarding-route die een nieuwe collega zelf kan volgen?
5. Welke kennis staat nog alleen in één project of in iemands hoofd?
Wijzig niets.
```

## Bespreek het met de eigenaren

- Loop de vijf antwoorden door. Bij elke "nee": wie lost het op, en wanneer?
- **Duo:** loop het samen na. Kan de een de review draaien als de ander weg is?
- **Klein team:** de eigenaren beslissen of het team klaar is.
- **Grote organisatie:** elk team heeft een eigen aanspreekpunt, en een centrale eigenaar bewaakt de Organizational Mind.

## Doe de proef met iemand nieuw

- Laat een collega die nog niet meedeed, of een nieuw project, starten met alleen de onboarding. Volg [Uitrollen per team](#instructie-uitrollen-per-team) of [Een GitHub-repository clonen](#instructie-repository-clonen).
- Help niet mee. Laat de collega noteren waar die vastloopt.
- Na een week: heeft die een Knowledge Pull gedaan, een voorstel ingediend en een review meegemaakt?

## Leg vast wat je leerde

- Zet wat ontbrak als voorstel in de inbox met Knowledge Push.
- Leg het besluit "klaar om op te schalen" (of niet, met wat er nog moet) vast als record van type `decision`.

## Klaar als

- Er is een eigenaar per domein, een wekelijkse review die zonder hulp loopt, en onboarding die een nieuwe collega zelf kan volgen.
- Het besluit over opschalen staat in de kennis, met het waarom.

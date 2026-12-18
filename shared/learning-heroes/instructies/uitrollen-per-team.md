---
titel: De Multi-Mind team voor team uitrollen
datum: 2026-12-16
themas: samenwerken, context-engineering, git-github
samenvatting: Voor grote organisaties: rol de werkwijze team voor team uit, met een ambassadeur per team, een eigen Project Mind en een vaste checklist, zodat elk volgend team sneller zelfstandig werkt.
artikel: rollen-in-de-multi-mind
duur: 2 weken per team, waarvan 2 uur samen
nodig: Een werkende kennisronde in het pilotteam, Strenge of gemiddelde toegang ingericht, Een ambassadeur per team, Claude Code, GitHub CLI
tools: github
outdated: Verwijst naar de wekelijkse reviewvergadering, die is vervangen door automatische synchronisatie en de wekelijkse Kennisreview.
---

## Kies het volgende team en een ambassadeur

- Kies een team dat er zelf om vraagt en een duidelijke vaste taak heeft. Een team dat moet, rol je later uit.
- Kies in dat team een ambassadeur: iemand die de werkwijze leert, collega's helpt en vragen terugbrengt naar het kernteam.
- Spreek met de teamleider af: twee weken, een kennisronde aan het eind, en wie in het team eigenaar wordt van de teamkennis.

## Zet het team klaar in GitHub

- Maak een team en een projectrepository voor het team. Vervang `<organisatie>` en `<team>`:

```bash
ORG=<organisatie>; TEAM=<team>
gh api orgs/$ORG/teams -f name=team-$TEAM -f privacy=closed
gh repo create $ORG/$TEAM-kennis --private
gh api -X PUT orgs/$ORG/teams/team-$TEAM/repos/$ORG/$TEAM-kennis \
  -f permission=push
gh api -X PUT orgs/$ORG/teams/kennis-lezers/memberships/<login>
```

- Zet alle teamleden in `team-$TEAM` en in `kennis-lezers`, zodat ze de organisatiekennis kunnen lezen.
- Gekoppeld aan de groepen van IT? Koppel dan `team-$TEAM` aan de bestaande groep van het team.

## Maak de Project Mind van het team

- De ambassadeur cloned beide repositories naast elkaar, start Claude in `<team>-kennis` en plakt:

```prompt
Zet deze repository op als Project Mind voor team <team>, op basis van ../multi-mind/project-template. Vul project-mind/project.md met: wat het team doet, de drie taken die het vaakst terugkomen en wie eigenaar is van de teamkennis. Neem niets over uit de organisatiekennis: verwijs ernaar via AGENTS.md. Zet in .github/CODEOWNERS "* @<organisatie>/team-<team>". Werk op een branch, toon de diff en open een PR.
```

- De teamleider of de eigenaar van de teamkennis merget de PR.

## Werk de onboarding af met het team

- Plan een sessie van een uur met het hele team. Iedereen doet mee op de eigen laptop:
  1. [Een GitHub-repository clonen](#instructie-repository-clonen), beide repositories.
  2. [AI-tools koppelen aan dezelfde kennis](#instructie-ai-tools-koppelen), alleen de tools die IT heeft goedgekeurd.
  3. [Stel k-pull, k-push en k-push-deep in](#instructie-korte-opdrachten-instellen).
- Sluit af met één echte taak per persoon, die begint met `k-pull`.
- Wie vastloopt, gaat verder met de ambassadeur. Het kernteam helpt alleen de ambassadeur.

## Houd na twee weken de eerste kennisronde

- Houd de eerste review in het team met [Een wekelijkse kennisreview houden](#instructie-kennisreview-houden), met de ambassadeur als voorzitter.
- Vraag Claude om terug te kijken:

```prompt
Kijk in ../<team>-kennis en ../multi-mind naar de afgelopen twee weken: hoeveel voorstellen kwamen er uit team <team>, van hoeveel verschillende mensen, en welke voorstellen gaan eigenlijk over de hele organisatie? Zet die laatste in een lijst met een voorstel voor de organisatie-inbox. Wijzig niets.
```

- Breng voorstellen die voor iedereen gelden naar de organisatie-inbox, met `k-push`.

## Verbeter de checklist voor het volgende team

- Laat de ambassadeur opschrijven wat ontbrak of onduidelijk was, en stel dat voor met `k-push` in de organisatie-inbox.
- Pas deze uitrol aan na de review van het kernteam.
- Kies het volgende team. De ambassadeur van dit team helpt de nieuwe ambassadeur.

## Klaar als

- Het team heeft een eigen GitHub-team, een Project Mind en een eigenaar van de teamkennis.
- Iedereen in het team heeft minstens één taak gedaan die met `k-pull` begon.
- Het team heeft zelfstandig een kennisronde gehouden.
- De lessen van deze uitrol staan als voorstel in de organisatie-inbox.

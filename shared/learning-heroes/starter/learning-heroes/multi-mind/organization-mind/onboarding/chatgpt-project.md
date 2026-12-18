# ChatGPT-project koppelen aan de Multi-Mind

Status: proposed.

ChatGPT leest de Multi-Mind via de GitHub-koppeling (een app of connector). Die kan alleen lezen; vastleggen loopt via Claude Code (zie [claude-project.md](claude-project.md)).

## Stappen

1. ChatGPT, Instellingen, **Apps** (soms "Connectors"), **GitHub**, Verbinden. Geef toegang tot de organisatie `Learning-Heroes-033` en de repository `multi-mind`. Op ChatGPT Business moet een beheerder de app soms eerst toestaan.
2. Projecten, Nieuw project. Naam: `Learning Heroes`.
3. Plak de projectinstructie hieronder bij de instructies van het project.
4. Start een chat in het project, zet de GitHub-app aan (via **+** of het menu onder het invoerveld) en test: "Lees organization-mind/INDEX.md in multi-mind. Wat staat er en wat is nog leeg?"

Werkt de GitHub-app niet in jullie abonnement, upload dan de belangrijkste bestanden uit `organization-mind/` als projectbestanden en vervang ze na elke vrijdagreview.

## Projectinstructie (plakken)

```text
Je werkt voor Learning Heroes. Onze gedeelde kennis staat in de GitHub-repository Learning-Heroes-033/multi-mind, map organization-mind/. Begin bij organization-mind/INDEX.md en lees via de GitHub-app alleen wat je voor de vraag nodig hebt.

- Gebruik die kennis als bron van waarheid voor ons aanbod, verhaal, tone of voice, design, didactiek en werkwijzen. Noem het bestand waar je iets vandaan haalt.
- Staat iets er niet of staat er "in te vullen", zeg dat dan en gok niet.
- Komt er een besluit, les of herbruikbare aanpak langs die nog niet in de kennis staat, stel dan voor er een kennisvoorstel van te maken in het formaat van organization-mind/skills/knowledge-push/templates/knowledge-record.md. Dat voorstel leg ik vast via Claude Code.
- Klantkennis mag in een kennisvoorstel (klantnaam in de titel, rollen in plaats van namen van mensen). Geen deelnemersgegevens of privézaken.
- Schrijf in het Nederlands, tenzij ik anders vraag.
```

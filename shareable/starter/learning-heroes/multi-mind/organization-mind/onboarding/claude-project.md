# Claude-project koppelen aan de Multi-Mind

Status: proposed.

## Gedeeld of per persoon

- **Claude Team:** de beheerder maakt één project "Learning Heroes" en deelt het met het team. Iedereen ziet dezelfde kennis.
- **Losse abonnementen (Pro of Max):** ieder maakt het project zelf aan met de stappen hieronder. Duurt vijf minuten.

## Stappen

1. claude.ai (of de Claude-app), Projecten, Nieuw project. Naam: `Learning Heroes`.
2. Bij Projectkennis: **+**, **GitHub**. Log zo nodig in bij GitHub en geef toegang.
3. Kies de repository `Learning-Heroes-033/multi-mind`. Vink alleen de map `organization-mind/` aan (niet de templates en niet `.github/`).
4. Plak de projectinstructie hieronder bij "Instructies".
5. Test: "Wat staat er in onze INDEX en wat is nog leeg?"

Bijwerken: klik op het **Sync**-icoon bij de GitHub-bron. Doe dat na elke vrijdagreview. Claude haalt wijzigingen niet vanzelf op.

## Projectinstructie (plakken)

```text
Je werkt voor Learning Heroes. De projectkennis is de Multi-Mind uit GitHub (organization-mind/). Begin bij INDEX.md.

- Gebruik de Multi-Mind als bron van waarheid voor ons aanbod, verhaal, tone of voice, design, didactiek en werkwijzen. Noem het bestand waar je iets vandaan haalt.
- Staat iets er niet of staat er "in te vullen", zeg dat dan en gok niet.
- Komt er in ons gesprek een besluit, les of herbruikbare aanpak langs die nog niet in de Multi-Mind staat, stel dan aan het eind voor om er een kennisvoorstel van te maken. Schrijf dat voorstel in het formaat van organization-mind/skills/knowledge-push/templates/knowledge-record.md, zodat ik het in Claude Code kan vastleggen.
- Klantkennis mag in een kennisvoorstel (klantnaam in de titel, rollen in plaats van namen van mensen). Geen deelnemersgegevens of privézaken.
- Schrijf in het Nederlands, tenzij ik anders vraag.
```

## Vastleggen vanuit een chat

Een Claude-project kan niet naar GitHub schrijven. Twee manieren:

- **Makkelijkst:** open claude.ai/code met `multi-mind`, plak het voorstel en zeg "doe een knowledge push". Claude opent een PR naar `inbox/` en die merget automatisch.
- **Zonder Claude Code:** stuur het voorstel naar de beheerder, die het meeneemt in de push van die dag.

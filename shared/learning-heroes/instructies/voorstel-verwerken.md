---
titel: Eén voorstel verwerken in de kennis
datum: 2026-12-16
themas: samenwerken, context-engineering
samenvatting: Verwerk één voorstel uit de inbox in de goedgekeurde kennis, als oefening voor de wekelijkse review. Samenvoegen tot één leesbaar verhaal, zonder context te verliezen, en het origineel archiveren.
artikel: kennisflow-pull-push-review
duur: 20 min
nodig: Een Multi-Mind met de skill knowledge-review, Minstens één voorstel in de inbox, Claude Code
tools: github
outdated: Geschreven als oefening voor de wekelijkse reviewvergadering, die is vervangen door automatische synchronisatie en de wekelijkse Kennisreview.
---

## Kies het voorstel

- Werk `main` bij en start Claude in `multi-mind`:

```bash
cd ~/kennis/multi-mind && git switch main && git pull --ff-only
claude
```

- Plak:

```prompt
Toon alle records in organization-mind/inbox/ (niet archive/) met titel, type, auteur, datum en één zin samenvatting. Zeg bij elk record welk goedgekeurd bestand (organization.md, standards/, workflows/, knowledge/) het raakt en of er al iets over hetzelfde onderwerp staat. Wijzig niets.
```

- Kies één voorstel dat duidelijk is en een bestaand bestand raakt.

## Beslis wie het verwerkt

- **Licht:** wie het voorstel niet schreef, verwerkt het. In een duo om de beurt.
- **Gemiddeld:** een eigenaar verwerkt het, of een bijdrager bereidt het voor en een eigenaar merget.
- **Streng:** de beheerder van het domein waar het voorstel over gaat.

## Laat Claude het samenvoegen

- Plak, met de naam van het gekozen record:

```prompt
Volg organization-mind/skills/knowledge-review/SKILL.md, maar alleen voor organization-mind/inbox/<record>.md. Besluit: accepteren. Schrijf de inhoud in het ene goedgekeurde bestand waar het hoort. Voeg het samen met wat er al staat tot één doorlopende tekst: houd de woorden van de auteur, voeg niets nieuws toe en maak niets steviger dan het record. Eindig de sectie met een bronregel naar inbox/archive/<record>.md. Verplaats het record naar inbox/archive/, zet status op accepted en vul "Review and decision" in met de datum en mijn naam. Laat me eerst de nieuwe tekst en de diff zien.
```

- Lees de nieuwe tekst. Klopt iets niet, zeg wat er anders moet. Is alles goed, typ `akkoord`.

## Open de pull request

- Plak:

```prompt
Commit op branch review/<datum>, push en open één PR met per record wat er veranderde en waar. Merge niets zelf.
```

- **Licht of eigenaar:** de PR merget vanzelf, want hij bevat alleen kennis.
- **Bijdrager bij gemiddeld of streng:** de PR wacht met het label `wacht-op-eigenaar` tot een eigenaar hem merget.

## Klaar als

- Het voorstel staat verwerkt in één goedgekeurd bestand, als doorlopende tekst met een bronregel.
- Het origineel staat in `inbox/archive/` met status `accepted`.
- De PR is gemerged en iedereen haalt de nieuwe versie op met `git pull`.

# Workflow: kennisritme en wekelijkse review

Status: startversie. Pas aan in je eerste review.

Kennis blijft alleen bewaard als ze in de repository staat. Dit ritme zorgt dat inzichten uit sessies op tijd in de inbox komen en daarna in de echte kennisbestanden.

## Ritme

| Moment | Wat | Hoe |
| --- | --- | --- |
| Start van een taak | Knowledge Pull | Skill `knowledge-pull`: contextbrief, niets schrijven |
| Tijdens de sessie | Concept-voorstellen | Bij een afgeronde taak, besluit, les of herbruikbare aanpak: één record per inzicht in de inbox, lokaal, nog niet gepusht |
| Eind van de dag | Eén bundel-PR | Skill `knowledge-push`: alle concepten van die dag in één PR naar `inbox/`. Die PR merget automatisch |
| Wekelijks, vrijdag 30 min | Review | Skill `knowledge-review` met de eigenaren: inbox verwerken in de echte bestanden, als PR |

## Wekelijkse review

1. Werk `main` bij en start de skill `knowledge-review` in `multi-mind`.
2. Loop de inbox door. Per voorstel kiezen jullie: accepteren, aanpassen of afwijzen.
3. Claude verwerkt de geaccepteerde voorstellen in `organization.md`, `standards/`, `workflows/` of `knowledge/` en archiveert de behandelde records in `inbox/archive/`.
4. Eén PR. Die merget automatisch: het besluit is in de review zelf genomen. Pas daarna is de kennis approved.
5. Iedereen doet daarna `git pull` en een nieuwe Knowledge Pull.

## Afspraken

- Eén inzicht per voorstel. Niet per prompt pushen, dat geeft ruis. Gaat een voorstel over iets wat al in de inbox of de approved bestanden staat, dan verwijst het ernaar (`relates_to`).
- Verwante voorstellen worden in de review samengevoegd tot één doorlopende tekst per onderwerp, in de woorden van de auteurs, met bronregel en zonder tegenstrijdigheden glad te strijken. Wordt een onderwerp te groot (ongeveer 400 woorden of drie eigen kopjes), dan stelt Claude voor het af te splitsen naar een eigen bestand. Details in de skill `knowledge-review`.
- Eens per maand, 15 minuten: lees de approved bestanden door op dubbele of achterhaalde tekst.
- Kennis merget automatisch (zie hieronder). Een record in `inbox/` op `main` blijft `proposed`; pas na de wekelijkse review staat kennis in de approved bestanden.
- Approved bestanden (`organization.md`, `standards/`, `workflows/`, `knowledge/`, `klanten/`) wijzig je alleen in de wekelijkse review, niet via een losse push.
- Klantkennis mag in de organisatie-inbox (klantnaam in de titel); een eigenaar verwerkt die in `klanten/`. Geen secrets en geen persoonsgegevens van deelnemers of van mensen bij klanten.
- Wat niet in de repository staat, is weg als de sessie stopt.

## Lokale automatisering (optioneel, per persoon)

Pull en concepten kun je per persoon automatiseren met Claude Code-hooks op user-niveau. Er wordt nooit automatisch gecommit of gepusht.

1. **SessionStart** (startup, resume, clear): `git pull --ff-only` van multi-mind `main`, alleen als je op `main` zit en gevolgde bestanden schoon zijn, met een tijdslimiet van 15 seconden. De hook laat Claude bij de eerste taak eerst Knowledge Pull doen en meldt hoeveel concepten lokaal klaarstaan.
2. **Instructie in `~/.claude/CLAUDE.md`**: Claude beoordeelt zelf push-waardige momenten en schrijft direct een conceptrecord in de juiste inbox, zonder commit. Geen timer.
3. **Stop**: vangnet dat hoogstens eens per 40 minuten en 25 acties vraagt of er iets vast te leggen is, en zwijgt als er sindsdien al een inbox-bestand is geschreven.
4. **PreCompact**: de samenvatting krijgt een sectie "Open kennisconcepten", die SessionStart (compact) daarna laat wegschrijven.
5. **SessionEnd**: alleen loggen. Deze hook kan het model niet meer aanroepen.

Hooks zijn beperkt tot je kennismap (standaard `~/kennis`). Grens: wat niet als bestand is weggeschreven voordat de sessie stopt, is weg. Getest op macOS met Claude Code; niet met Codex of op Linux. Installeren: `../tooling/claude-code/README.md`.

## Automatisch mergen

Uitgangspunt: kennis merget automatisch, code en bouwen blijven handmatige review. De workflow `.github/workflows/kennis-automerge.yml` doet dit met het script `.github/scripts/kennis-check.sh`.

Een PR naar `main` merget automatisch als elk gewijzigd bestand aan alles hieronder voldoet, en de auteur die bestanden direct mag laten mergen (zie Rollen):

- het staat in `organization-mind/` of `docs/`;
- het is Markdown (`.md`) of een afbeelding (`.png`, `.jpg`, `.jpeg`, `.gif`, `.webp`);
- het is geen `AGENTS.md` of `CLAUDE.md`;
- het staat niet in een verborgen map en is geen verborgen bestand (zoals `.claude/` of `.gitignore`).

Alles anders wacht op handmatige review: `.github/`, scripts, hooks, settings, JSON en YAML, `project-template/`, `personal-template/` en de agent-instructies. Eén zo'n bestand in een PR is genoeg om de hele PR handmatig te maken. Splits daarom kennis en code in aparte PR's.

Skills (`skills/*/SKILL.md`) tellen als kennis: het zijn beschreven werkwijzen in Markdown, net als `workflows/`. Een script of configbestand naast een skill telt niet als kennis.

Zelf handmatig houden: open de PR als draft of zet het label `handmatige-review`. Lukt mergen niet, bijvoorbeeld door een conflict met `main`, dan zet de workflow een opmerking op de PR. Werk dan de branch bij en push opnieuw.

Waarom zo: op het gratis GitHub-plan voor private repositories zijn branch protection, rulesets en de knop "auto-merge" niet beschikbaar. De workflow merget daarom zelf met het `GITHUB_TOKEN`. Hij draait de regel altijd vanaf `main`, zodat een PR de regel niet voor zichzelf kan aanpassen.

## Rollen

Niet iedereen in een organisatie bepaalt wat waar is. Daarom kent de Multi-Mind drie rollen. Ze staan in `.github/kennis-rollen.txt` (voorbeeld: `.github/kennis-rollen.voorbeeld.txt`) en de workflow hierboven leest ze altijd van `main`.

| Rol | Wat | Effect op een kennis-PR |
| --- | --- | --- |
| Eigenaar | Bepaalt wat de organisatie als waarheid vastlegt | Merget direct, overal in de kennis |
| Domein | Een pad (map of bestand) met eigen mensen, bijvoorbeeld `standards/design.md` voor de designer | Merget direct voor die mensen, alleen onder dat pad |
| Bijdrager | Iedereen met schrijfrechten die voor een pad geen eigenaar is en er geen domein heeft | Wacht: de PR krijgt het label `wacht-op-eigenaar`, de eigenaren worden als reviewer gevraagd, en een eigenaar merget hem of geeft feedback |

Een PR merget alleen direct als de auteur dat voor elk gewijzigd pad mag. De inbox is standaard een domein voor iedereen (`domein organization-mind/inbox/: *`): voorstellen zijn nog geen waarheid, dus iedereen mag ze indienen. Wil een organisatie dat ook voorstellen eerst langs een eigenaar gaan, dan haalt ze die regel weg.

Wat dit betekent voor het ritme:

- **Push:** iedereen pusht voorstellen naar de inbox, zoals nu.
- **Review:** wie de wekelijkse review draait, opent de PR. Is dat een eigenaar, dan merget hij direct. Is dat een bijdrager, dan wacht hij op een eigenaar. Liefst draait een eigenaar de review.
- **Direct vastleggen:** een eigenaar mag ook buiten de review een approved bestand aanpassen, bijvoorbeeld na een besluit. Een domeineigenaar mag dat binnen zijn domein.
- **Afgewezen:** een voorstel dat het niet haalt, gaat naar `inbox/archive/` met status `rejected`. De bijdrager houdt het zo nodig in zijn Personal Mind of in de Project Mind.

Grens: dit is een afspraak die de workflow ondersteunt, geen slot. Op het gratis plan kan iedereen met schrijfrechten een wachtende PR zelf mergen; de workflow merget alleen niet vanzelf. Echt afdwingen kan met GitHub Team of hoger (of een publieke repository): dan zet je een ruleset op `main` met "Require review from Code Owners" en een `.github/CODEOWNERS` met dezelfde eigenaren en domeinen.

Ontbreekt `.github/kennis-rollen.txt`, dan is iedereen eigenaar. Dat past bij lichte toegang (een duo of klein team waarin iedereen beslist). Bij gemiddelde of strenge toegang hernoem je het voorbeeldbestand en vul je de logins in.

Het rollenbestand staat in `.github/` en valt daardoor zelf altijd onder handmatige review.

---
titel: De persoonlijke review: zo blijft je Personal Mind één verhaal
datum: 2026-12-09
bijgewerkt: 2026-12-09
themas: context-engineering, mcp-skills-hooks
samenvatting: Persoonlijke inzichten belanden tijdens het werk in je inbox. Eén keer per week voeg je ze met /p-review samen in profile.md en preferences.md, zodat je Personal Mind een doorlopende, actuele tekst blijft.
status: lopend
---

Tijdens het werk legt Claude Code kleine inzichten over jou vast: hoe je communiceert, welke tools je gebruikt, hoe je met AI wilt samenwerken. Wat alleen voor jou geldt, komt in `~/personal-mind/inbox/`. Bij twijfel tussen organisatie en persoonlijk kies je persoonlijk, want dat blijft privé.

Losse records zijn lastig te gebruiken. Daarom verwerk je ze één keer per week in twee doorlopende teksten: `profile.md` (wie je bent) en `preferences.md` (hoe je werkt). Het doel is één actueel verhaal en geen stapel fragmenten.

## Waar het in het weekritme past

Op vrijdag doe je eerst samen de organisatiereview met `/k-review`. Daarna doe je je eigen review met `/p-review`. Een herinnering in het Claude-project zegt hoeveel records er wachten en welk commando je typt.

## Hoe de Personal Mind is opgebouwd

| Bestand of map | Wat erin staat |
|---|---|
| `profile.md` | Identiteit, rol, expertise en tools |
| `preferences.md` | Communicatie, ontwerp en ontwikkeling, werkstijl, AI-samenwerking, methodieken en feedback |
| `inbox/` | Nieuwe records die nog verwerkt moeten worden. Verwerkte records gaan naar `inbox/archive/` |
| `skills/` | Persoonlijke werkwijzen in stappen, als eigen skill |
| `templates/knowledge-record.md` | Het sjabloon voor een record |

## Wat /p-review doet

`/p-review` is een korte versie van de skill `personal-review`. Het doet precies hetzelfde.

1. **Lezen.** Claude leest `profile.md`, `preferences.md` en alle records in `inbox/`. Is de inbox leeg, dan meldt Claude dat in één regel en stopt de review.
2. **Indelen.** Per record bepaalt Claude of het bij het profiel of bij de voorkeuren hoort. Een herbruikbare werkwijze wordt voorgesteld als een eigen skill. Is het eigenlijk organisatiekennis, dan verwerkt Claude het niet. Claude stelt in plaats daarvan een record voor de organisatie-inbox voor.
3. **Jij kiest.** Per record kies je: accepteren, aanpassen of afwijzen. Claude beslist niets zelf.
4. **Verwerken.** Claude voegt geaccepteerde records samen met wat er al staat, in jouw woorden en in doorlopende zinnen. Dubbelingen gaan eruit. Spreekt iets nieuws iets ouds tegen, dan vraagt Claude welke versie geldt. Een bevestigde aanname verliest de markering *(aanname)*.
5. **Archiveren.** Verwerkte en afgewezen records gaan naar `inbox/archive/`. Er wordt niets verwijderd.
6. **Samenvatten.** Je krijgt drie regels: wat is verwerkt, wat is afgewezen en wat staat nog open.

## Opslaan zonder omkijken

In onze opzet is `~/personal-mind` een private Git-repository. Een hook commit en pusht wijzigingen automatisch bij het begin en het einde van elke sessie. Vóór elke commit zoekt de hook naar iets wat op een geheim lijkt, zoals een token, een API-sleutel of een wachtwoord. Vindt hij zoiets, dan commit hij niets. Multi-mind en projectrepo's raakt hij nooit aan.

## Spelregels

- Zet geen secrets, wachtwoorden of klantgegevens in je Personal Mind.
- Een persoonlijke voorkeur gaat nooit boven een organisatiestandaard of een goedgekeurde klantafspraak.
- Organisatiekennis gaat via `/k-push` en de gezamenlijke review.

## Open vragen

- [ ] Het sjabloon zegt: "publiceer de ingevulde map nooit automatisch". De sync pusht wel automatisch, al gaat het naar een private repository. Moet de tekst van het sjabloon worden aangepast?
- [ ] Het sjabloon vraagt toestemming per sessie. De lokale instructies geven een vaste toestemming om naar de inbox te schrijven. Welke regel geldt?
- [ ] De skill staat zowel in `~/.claude/skills/` als in `~/personal-mind/skills/`. Houden we één versie aan?

## Logboek

- **2026-12-09:** Artikel toegevoegd, met de alias `/p-review` en de wekelijkse herinnering.

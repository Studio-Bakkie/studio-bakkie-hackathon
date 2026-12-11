---
titel: Knowledge Pull en Push automatiseren met Claude Code-hooks
datum: 2026-12-09
bijgewerkt: 2026-12-11
themas: kennisflow, ai-zoals-wij
samenvatting: Hooks op je eigen Mac halen bij elke sessiestart de nieuwste Multi-Mind op en laten Claude tijdens het werk conceptrecords schrijven. Committen, pushen en reviewen blijft een bewuste stap.
status: lopend
tools: claude, github
---

Dit artikel bouwt voort op [Knowledge Pull & Knowledge Push](#multi-mind-architecture-v1/knowledge-pull-knowledge-push) en [Connected Workflows](#connected-workflows). Daar staat het protocol; hier staat hoe we het op dag 2 grotendeels hebben geautomatiseerd. Het is optioneel en per persoon. Het draait op Lars' Mac en is nog niet getest bij Mike of met Codex.

## Het probleem: twee stappen die je vergeet

Het protocol vraagt twee handelingen per sessie: aan het begin een Knowledge Pull, aan het eind een Knowledge Push. In de praktijk gingen beide mis.

- **Pull vergeten:** Claude werkt dan met een verouderde lokale kopie van `multi-mind`, of zonder de organisatiekennis.
- **Push vergeten:** wat Claude in een sessie leert, staat alleen in dat gesprek. Stopt het gesprek, dan is het weg, tenzij het in een bestand staat.
- **Push aan het eind is te laat:** een automatische push bij het afsluiten bestaat niet. Op dat moment draait het model niet meer, dus niemand kan nog samenvatten wat de moeite waard was.

De oplossing is daarom niet "push automatisch bij afsluiten", maar: schrijf inzichten weg op het moment dat ze ontstaan, en laat alleen het indienen een bewuste stap.

## Wat we hebben gebouwd

Alles staat op user-niveau in `~/.claude`, niet in een projectrepository. Het gebruikt [Claude Code-hooks](https://code.claude.com/docs/en/hooks): scripts die Claude Code op vaste momenten in een sessie uitvoert.

| Onderdeel | Moment | Wat het doet |
| --- | --- | --- |
| SessionStart-hook | Start, hervatten, `/clear` | `git pull --ff-only` van `multi-mind` (max. 15 seconden) en de opdracht om bij de eerste echte taak eerst Knowledge Pull te doen |
| Instructie in `~/.claude/CLAUDE.md` | Tijdens het werk | Claude beoordeelt zelf push-waardige momenten en schrijft direct een conceptrecord in de juiste inbox |
| Stop-hook | Na een antwoord van Claude | Vangnet: hoogstens eens per 40 minuten en 25 acties de vraag of er iets vast te leggen is |
| PreCompact-hook | Bij samenvatten van een lang gesprek | De samenvatting krijgt een sectie "Open kennisconcepten", die daarna alsnog wordt weggeschreven |
| SessionEnd-hook | Bij afsluiten | Alleen loggen hoeveel concepten lokaal klaarstaan |
| `/k-pull` en `/k-push` | Als jij het typt | Korte aliassen voor de skills `knowledge-pull` en `knowledge-push` |

De scripts en een installatiescript staan in `multi-mind`, in [`organization-mind/tooling/claude-code/`](https://github.com/Studio-Bakkie/multi-mind/tree/main/organization-mind/tooling/claude-code). Zo heeft iedereen dezelfde versie en loopt een wijziging via een pull request.

## Hoe een sessie nu verloopt

1. **Start.** Je opent Claude Code in de Studio Bakkie-map. De hook haalt de nieuwste `multi-mind` binnen en meldt "Kennis-sync bij sessiestart: al actueel" of "bijgewerkt van A naar B".
2. **Eerste taak.** Claude doet eerst een Knowledge Pull en geeft een brief van maximaal vijf regels met bronpaden, conflicten en gaten. Losse vragen zonder projectcontext slaat hij over.
3. **Werken.** Rondt Claude een taak af, wordt er iets besloten of blijkt een aanpak herbruikbaar, dan schrijft hij een conceptrecord met de template van de knowledge-push-skill (`status: proposed`) en meldt dat in één regel. Hij commit niets.
4. **Vangnet.** Werk je lang zonder dat er een concept is geschreven, dan vraagt de Stop-hook Claude één keer om terug te kijken. Is er niets, dan antwoordt hij met één regel.
5. **Indienen.** Aan het eind van de dag typ je `/k-push`. Claude bundelt de concepten in één pull request naar `multi-mind`. Kennis in `organization-mind/` merget daar automatisch, zie [Lokale automatisering en automatisch mergen](https://github.com/Studio-Bakkie/multi-mind/blob/main/organization-mind/workflows/knowledge-review.md).
6. **Review.** Op vrijdag verwerken Lars en Mike de inbox in de wekelijkse Knowledge Review. Pas dan is kennis approved.

## Wat een hook wel en niet kan

Dit bepaalde het ontwerp het meest. Volgens de [hooks-documentatie](https://code.claude.com/docs/en/hooks):

- **SessionStart** kan tekst aan de context van Claude toevoegen. Daarmee geven we de pull-status en de opdracht voor Knowledge Pull mee.
- **Stop** kan Claude laten doorwerken met een reden. Dat is de enige manier om het model zelf nog een vraag te laten beantwoorden. Daarom is de Stop-check streng begrensd: anders stelt Claude na elk antwoord dezelfde vraag.
- **PreCompact** kan instructies meegeven voor de samenvatting. Zo raken open inzichten niet kwijt als een lang gesprek wordt ingekort.
- **SessionEnd** kan alleen een script draaien. Het model kan dan niets meer schrijven. Wat niet als bestand bestaat, is na afsluiten weg.

Het echte werk zit dus in de instructie in `CLAUDE.md`: Claude schrijft tijdens het werk. De hooks zijn vangnetten.

## Veiligheidskeuzes

- **Nooit automatisch committen of pushen.** De hooks schrijven alleen lokaal. Pas `/k-push` maakt een branch, commit en pull request.
- **Alleen fast-forward.** De pull draait alleen als `multi-mind` op `main` staat en geen gewijzigde gevolgde bestanden heeft. Anders slaat hij het over en zegt dat in de startmelding.
- **Beperkt tot de Studio Bakkie-map.** In andere projecten doen de hooks niets. De Personal Mind doet alleen mee als `~/personal-mind/` bestaat.
- **Deny-regels blijven staan.** Een projectrepo blokkeert bewerkingen in `multi-mind`. Concepten voor de organisatie gaan daar naar `~/.claude/kennis-wachtrij/organization/`, en `/k-push` neemt ze mee. Claude mag een deny-regel nooit via de shell omzeilen.
- **Approved kennis verandert alleen in de review.** Tijdens het werk maakt Claude alleen nieuwe bestanden in een inbox.
- **Back-up bij installeren.** Het installatiescript kopieert `settings.json`, `CLAUDE.md` en bestaande skills eerst naar `~/.claude/backups/` en voegt hooks toe zonder bestaande instellingen te overschrijven.

## Van handwerk naar installatiescript

De eerste versie is in de ochtend met de hand op Lars' Mac gezet en getest in een echte sessie: de pull ging van een oudere naar de nieuwste commit en Claude kreeg de opdracht mee. Daarna is alles in `multi-mind` gezet met een `install.sh`, zodat Mike en volgende teamleden het in een paar minuten kunnen installeren. Het script is veilig om opnieuw te draaien en heeft een `--dry-run`. De stappen staan in [Kennisflow automatiseren instellen](#instructie-kennisflow-automatiseren-instellen).

Twee lessen uit het testen:

- Claude Code laadt instellingen van een projectmap pas als je die map één keer hebt vertrouwd. Dat moet je zelf doen, door Claude Code in die map te starten; een andere sessie kan dat niet voor je.
- In `project-demo` stond een deny-regel op `Write(../multi-mind/**)` naast `Edit(../multi-mind/**)`. Volgens Claude Code was alleen de Edit-regel geldig; de Write-regel gaf een waarschuwing en is weggehaald.

## Grenzen

- Getest op macOS met bash 3.2 en de ingebouwde `jq`. Niet op Linux, niet met Codex.
- Werkt alleen nadat je Multi-Mind is ingericht: de hooks gaan ervan uit dat `multi-mind` gecloned is en dat de skills `knowledge-pull` en `knowledge-push` erin staan.
- Wie lokaal iets aanpast aan de scripts, loopt uit de pas met de rest. Wijzigingen gaan via een pull request in `multi-mind`. Scripts en JSON mergen daar niet automatisch.

## Open vragen

- [ ] Werkt de installatie bij Mike zonder aanpassingen?
- [ ] Is 40 minuten en 25 acties de goede drempel voor de Stop-check, of stoort hij te vaak of te weinig?
- [ ] Kan hetzelfde ritme in Codex, dat geen vergelijkbare hooks heeft?
- [x] De instructie [Je Multi-Mind inrichten](#instructie-multi-mind-inrichten) gebruikt `~/StudioBakkie/`, het installatiescript standaard `~/Claude-projecten/studio-bakkie/`. Welke map wordt de standaard? `~/StudioBakkie/`, besloten door Lars op 11 december 2026. Het installatiescript wordt daarop aangepast in [multi-mind PR 23](https://github.com/Studio-Bakkie/multi-mind/pull/23).

## Logboek

- **2026-12-09:** Artikel geschreven na het inrichten op Lars' Mac en het vastleggen van de tooling in `multi-mind`.
- **2026-12-11:** Open vraag over de standaardmap beantwoord: `~/StudioBakkie/`.

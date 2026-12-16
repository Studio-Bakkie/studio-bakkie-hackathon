# Kennisflow voor Claude Code

Status: proposed (optioneel)

Deze map maakt het kennisritme uit [`../../workflows/knowledge-review.md`](../../workflows/knowledge-review.md) op je eigen Mac bijna automatisch. Na installatie:

- haalt Claude Code bij elke start de nieuwste `multi-mind` binnen (veilig, alleen fast-forward op `main`) en vraagt om eerst een Knowledge Pull te doen;
- schrijft Claude tijdens het werk zelf conceptrecords in de juiste inbox als er iets push-waardigs gebeurt;
- vangen twee hooks op wat anders verloren gaat: bij samenvatten (PreCompact) en een periodieke check bij Stop;
- kun je `/k-pull` en `/k-push` typen als korte versie van `knowledge-pull` en `knowledge-push`;

De hooks committen, pushen of openen nooit zelf een PR. Dat gebeurt pas als jij `/k-push` doet: die volgt de skill `knowledge-push` op `main`, die in multi-mind commit, pusht en een PR opent die automatisch merget (zie `workflows/knowledge-review.md`, sectie "Automatisch mergen").

Het is optioneel en per persoon. Alles komt in `~/.claude` en geldt alleen in de kennismap (en je Personal Mind als die bestaat). Andere projecten merken er niets van.

## Wat erin zit

| Bestand | Komt in | Doel |
| --- | --- | --- |
| `hooks/common.sh` | `~/.claude/hooks/kennis/` | Gedeelde paden, scope-check, log, telling van open concepten |
| `hooks/session-start.sh` | idem | SessionStart: veilige `git pull --ff-only` van multi-mind (max 15 s) en instructie voor Knowledge Pull; na samenvatten: open concepten laten wegschrijven |
| `hooks/pre-compact.sh` | idem | PreCompact: samenvatting krijgt een sectie "Open kennisconcepten" |
| `hooks/stop.sh` | idem | Stop: hoogstens eens per 40 minuten en 25 acties de vraag of er iets vast te leggen is; zwijgt als er al een inbox-bestand is geschreven |
| `hooks/session-end.sh` | idem | SessionEnd: alleen loggen wat lokaal klaarstaat |
| `skills/k-pull`, `skills/k-push` | `~/.claude/skills/` | Aliassen voor `/k-pull` en `/k-push` |
| `skills/knowledge-pull`, `skills/knowledge-push` | `~/.claude/skills/` | Dunne wrappers die de skill uit `organization-mind/skills/` lezen, zodat ze ook buiten een projectrepo werken |
| `settings-snippet.json` | samengevoegd in `~/.claude/settings.json` | De vier hook-registraties |
| `claude-md-snippet.md` | optioneel in `~/.claude/CLAUDE.md` | De instructie "Kennis vastleggen" voor Claude |
| `install.sh` | | Installeert alles hierboven |

Het installatiescript maakt daarnaast `~/.claude/hooks/kennis/config.sh` (jouw paden), `~/.claude/hooks/kennis/state/` (teller voor de Stop-check) en `~/.claude/kennis-wachtrij/organization/` (wachtrij als schrijven naar multi-mind geweigerd wordt).

## Vereisten

- macOS met Claude Code.
- `git` en `jq`. Vanaf macOS 15 zit `jq` er standaard in. Anders: `brew install jq`.
- `multi-mind` gecloned in je kennismap. Die map kies je zelf; standaard is `~/kennis/multi-mind`. Staat hij ergens anders, gebruik dan `--root` bij het installeren.

## Installeren

1. Werk multi-mind bij en ga naar deze map (staat jouw kennismap ergens anders, gebruik dan dat pad):

   ```bash
   cd ~/kennis/multi-mind && git switch main && git pull --ff-only
   ```

2. Kijk eerst wat er zou gebeuren (wijzigt niets):

   ```bash
   bash organization-mind/tooling/claude-code/install.sh --claude-md --dry-run
   ```

3. Installeer:

   ```bash
   bash organization-mind/tooling/claude-code/install.sh --claude-md
   ```

   Staat jouw kennismap ergens anders, geef die dan mee: `--root ~/pad/naar/kennismap`. Een Personal Mind op een andere plek: `--personal ~/pad`.

   Zonder `--claude-md` blijft je `~/.claude/CLAUDE.md` onaangeroerd en plak je `claude-md-snippet.md` zelf (vervang dan de `__...__`-paden).

4. Sluit Claude Code en start het opnieuw vanuit je kennismap. De eerste melding hoort te beginnen met "Kennis-sync bij sessiestart".

Het script is veilig om opnieuw te draaien, bijvoorbeeld na een update van deze map. Het voegt niets dubbel toe en meldt per bestand `geplaatst` of `ongewijzigd`.

## Wat het script wel en niet aanraakt

- Voor elke wijziging gaat er een back-up naar `~/.claude/backups/kennis-<datum-tijd>/`.
- In `settings.json` worden alleen de vier hooks toegevoegd, en alleen als dezelfde opdracht er nog niet staat. Je andere instellingen en hooks blijven staan.
- Heb je al een eigen `knowledge-pull`, `knowledge-push`, `k-pull` of `k-push` skill in `~/.claude/skills/`, dan slaat het script die over. Met `--force` vervangt het ze (na back-up).
- Heeft je `CLAUDE.md` al een eigen sectie "Kennis vastleggen" zonder markers, dan slaat het script die over. Het blok van het script staat tussen `kennisflow:begin` en `kennisflow:end` en wordt bij een volgende run bijgewerkt.
- Hook-scripts in `~/.claude/hooks/kennis/` worden altijd naar de versie in deze map gezet (na back-up).

## Instellen

In `~/.claude/hooks/kennis/config.sh` of als omgevingsvariabele:

| Variabele | Standaard | Betekenis |
| --- | --- | --- |
| `KENNIS_ROOT` | `~/kennis` | Map waarin de hooks actief zijn |
| `KENNIS_MM` | `$KENNIS_ROOT/multi-mind` | Plek van multi-mind |
| `KENNIS_PERSONAL` | `~/personal-mind` | Personal Mind; doet alleen mee als de map bestaat |
| `KENNIS_STOP_MINUTEN` | `40` | Minimale tijd tussen twee Stop-checks |
| `KENNIS_STOP_TOOLS` | `25` | Minimaal aantal acties tussen twee Stop-checks |

## Controleren

- Log: `~/.claude/hooks/kennis/kennis.log` (een regel per sessiestart, samenvatting, herinnering en sessie-einde).
- De pull wordt overgeslagen als multi-mind niet op `main` staat of gevolgde bestanden gewijzigd zijn. Dat staat dan in de startmelding.
- Hooks bekijken in Claude Code: `/hooks`.

## Verwijderen

1. Haal de vier regels met `hooks/kennis/` uit `~/.claude/settings.json` (of zet de back-up terug).
2. Verwijder `~/.claude/hooks/kennis/` en de skills `k-pull`, `k-push`, `knowledge-pull`, `knowledge-push` uit `~/.claude/skills/`.
3. Haal het blok tussen `kennisflow:begin` en `kennisflow:end` uit `~/.claude/CLAUDE.md`.

## Grenzen

- Wat niet als bestand is weggeschreven voordat de sessie stopt, is weg. De hooks pushen nooit automatisch. Zet je concepten zelf online met `/k-push`.
- Getest op macOS (bash 3.2, ingebouwde `jq`). Niet getest met Codex of op Linux.
- Wijzig deze scripts via een PR in multi-mind, niet alleen lokaal; anders lopen de versies uiteen. Zo'n PR merget niet automatisch: scripts en JSON vallen onder handmatige review.

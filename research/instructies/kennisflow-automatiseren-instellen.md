---
titel: Kennisflow automatiseren instellen
datum: 2026-12-09
themas: mcp-skills-hooks, context-engineering, samenwerken
samenvatting: Claude Code haalt bij elke start de nieuwste Multi-Mind op en schrijft tijdens het werk zelf conceptrecords, zodat je alleen nog /k-push doet.
artikel: kennisflow-automatiseren
duur: 15 min
nodig: Je Multi-Mind ingericht, macOS, Claude Code, git, jq
---

## Rond eerst de Multi-Mind-stappen af

> **Let op:** dit werkt pas als je Multi-Mind al draait. De hooks verwachten een gecloonde `multi-mind` met de skills `knowledge-pull` en `knowledge-push`. Zonder die basis doen ze niets.

- Volg, als je dat nog niet deed, in deze volgorde:
  1. [Multi-Mind V1 opzetten](#instructie-multi-mind-v1-opzetten)
  2. [Je Multi-Mind inrichten](#instructie-multi-mind-inrichten)
  3. [Claude en andere AI-tools klaarzetten](#instructie-ai-tools-koppelen-aan-multi-mind)
- Controleer dat `/knowledge-pull` in een projectrepo een contextbrief met bronpaden geeft.

## Controleer git en jq

- Open Terminal en voer uit:

```bash
git --version && jq --version
```

- Geeft `jq` een foutmelding? Installeer het met `brew install jq`. Vanaf macOS 15 zit het er standaard in.

## Werk multi-mind bij

- Ga naar je `multi-mind`-clone en haal de nieuwste `main` op. Staat je map ergens anders, pas het pad aan:

```bash
cd ~/Claude-projecten/studio-bakkie/multi-mind && git switch main && git pull --ff-only
```

- Controleer dat de map `organization-mind/tooling/claude-code/` bestaat.

## Doe een proefrun

- Bekijk wat het script zou doen. Er wordt niets gewijzigd:

```bash
bash organization-mind/tooling/claude-code/install.sh --claude-md --dry-run
```

- Staan je repositories niet in `~/Claude-projecten/studio-bakkie/` (bijvoorbeeld in `~/StudioBakkie/`)? Voeg `--root ~/StudioBakkie` toe, ook bij de volgende stap.
- Staat je Personal Mind niet in `~/personal-mind/`? Voeg `--personal ~/pad/naar/personal-mind` toe.
- Lees de melding "multi-mind gevonden" en de lijst bestanden na.

## Installeer de kennisflow

- Draai hetzelfde commando zonder `--dry-run`:

```bash
bash organization-mind/tooling/claude-code/install.sh --claude-md
```

- Controleer dat het eindigt met "Klaar." en noteer de map met back-ups.

> **Let op:** zonder `--claude-md` blijft je `~/.claude/CLAUDE.md` onaangeroerd. Dan plak je `claude-md-snippet.md` zelf en vervang je de `__...__`-paden.

## Start Claude Code opnieuw

- Sluit alle open Claude Code-sessies.
- Start Claude Code in je Studio Bakkie-map of in een projectrepo daarin.
- Controleer dat de eerste melding "Kennis-sync bij sessiestart" noemt.
- Typ `/hooks` en controleer dat er vier hooks uit `hooks/kennis/` staan.

## Vertrouw elke projectrepo één keer

- Start Claude Code één keer zelf in elke projectrepo, bijvoorbeeld:

```bash
cd ~/Claude-projecten/studio-bakkie/project-demo && claude
```

- Kies bij de vraag of je de map vertrouwt voor "Yes" en typ `/exit`.
- Herhaal dit voor elke andere projectrepo.

## Werk met /k-pull en /k-push

- Geef je eerste taak. Claude doet eerst een Knowledge Pull en geeft een korte brief.
- Laat Claude tijdens het werk concepten schrijven. Hij meldt elk bestand in één regel.
- Typ aan het eind van de dag `/k-push` om alle concepten in één pull request in te dienen.
- Laat Claude nooit zelf mergen buiten de automatische kennis-merge.

## Klaar als

- Een nieuwe sessie in de Studio Bakkie-map begint met "Kennis-sync bij sessiestart" en een pull-status.
- `~/.claude/hooks/kennis/kennis.log` heeft een regel voor elke sessiestart.
- `/k-pull` en `/k-push` werken als opdracht.
- Na een afgeronde taak staat er een conceptrecord met `status: proposed` in een inbox of in `~/.claude/kennis-wachtrij/organization/`.
- In een project buiten de Studio Bakkie-map gebeurt niets.

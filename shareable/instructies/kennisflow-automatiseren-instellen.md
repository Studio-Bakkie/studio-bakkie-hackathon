---
titel: Kennisflow automatiseren instellen
datum: 2026-12-16
themas: mcp-skills-hooks, agentic-tools, context-engineering
samenvatting: Claude Code haalt bij elke start de nieuwste Multi-Mind op (automatisch ophalen) en zet tijdens het werk zelf conceptvoorstellen klaar (voorstellen tijdens het werk), zodat je alleen nog /k-push doet. Per persoon, lokaal, en de hooks pushen nooit zelf.
artikel: kennisflow-automatiseren
duur: 15 min per persoon
nodig: Een Multi-Mind uit de starterset, macOS, Claude Code, git, jq, Ophalen en voorstellen lukt al met de hand
---

## Rond eerst de handmatige flow af

> **Let op:** automatiseer pas wat met de hand werkt. De hooks verwachten een gecloonde `multi-mind` met de skills `knowledge-pull` en `knowledge-push` en de map `organization-mind/tooling/claude-code/` uit de starterset.

- Nog geen Multi-Mind? Volg eerst [Multi-Mind opzetten vanaf nul](#instructie-multi-mind-vanaf-nul).
- Controleer dat `/knowledge-pull` in een projectrepository een contextbrief met bronpaden geeft, en dat je één keer een voorstel met Knowledge Push hebt ingediend.
- Spreek af wie de instellingen kiest:
  - **Duo of licht:** iedereen zet het zelf aan.
  - **Gemiddeld of streng:** een eigenaar kiest de instellingen (map, tussentijd van de herinnering). Wijzigingen aan de scripts gaan altijd via een PR die een eigenaar merget.

## Controleer git en jq

- Open Terminal en voer uit:

```bash
git --version && jq --version
```

- Geeft `jq` een foutmelding? Installeer het met `brew install jq`. Vanaf macOS 15 zit het er standaard in.

## Werk multi-mind bij

- Ga naar je `multi-mind`-clone en haal de nieuwste `main` op. Staat je map ergens anders, pas het pad aan:

```bash
cd ~/kennis/multi-mind && git switch main && git pull --ff-only
ls organization-mind/tooling/claude-code/
```

- Je ziet onder meer `install.sh`, `hooks/` en `skills/`. Ontbreekt de map, kopieer hem dan uit de starterset (`shareable/starter/multi-mind/organization-mind/tooling/`) via een PR.

## Doe een proefrun

- Bekijk wat het script zou doen. Er wordt niets gewijzigd:

```bash
bash organization-mind/tooling/claude-code/install.sh --claude-md --dry-run
```

- Staan je repositories niet in `~/kennis/`? Voeg `--root ~/pad/naar/kennismap` toe, ook bij de volgende stap.
- Staat je Personal Mind niet in `~/personal-mind/`? Voeg `--personal ~/pad/naar/personal-mind` toe.
- Lees de melding "multi-mind gevonden" en de lijst bestanden na. Twijfel je, laat Claude meekijken:

```prompt
Lees organization-mind/tooling/claude-code/README.md en install.sh. Leg in gewone taal uit wat de installatie in ~/.claude verandert, welke hooks erbij komen en wat er nooit automatisch gebeurt. Voer niets uit.
```

## Installeer de kennisflow

- Draai hetzelfde commando zonder `--dry-run`:

```bash
bash organization-mind/tooling/claude-code/install.sh --claude-md
```

- Controleer dat het eindigt met "Klaar." en noteer de map met back-ups.

> **Let op:** zonder `--claude-md` blijft je `~/.claude/CLAUDE.md` onaangeroerd. Dan plak je `claude-md-snippet.md` zelf en vervang je de `__...__`-paden.

## Test automatisch ophalen

- Sluit alle open Claude Code-sessies.
- Start Claude Code in je kennismap of in een projectrepository daarin:

```bash
cd ~/kennis/<project> && claude
```

- Kies bij de vraag of je de map vertrouwt voor "Yes". Doe dat één keer per projectrepository.
- Controleer dat de eerste melding "Kennis-sync bij sessiestart" noemt.
- Typ `/hooks` en controleer dat er vier hooks uit `hooks/kennis/` staan.

## Test voorstellen tijdens het werk

- Geef een echte taak. Claude doet eerst een Knowledge Pull en geeft een korte brief.
- Rond de taak af of neem een besluit. Claude schrijft dan zelf een conceptrecord in de juiste inbox en meldt dat in één regel.
- Bekijk het concept. Is het geen voorstel waard, verwijder het. Is het goed, typ aan het eind van de dag:

```prompt
/k-push
```

- Claude bundelt de concepten van die dag in één PR naar de inbox. Die merget vanzelf (of wacht op een eigenaar bij gemiddeld of streng buiten de inbox).

## Klaar als

- Een nieuwe sessie in de kennismap begint met "Kennis-sync bij sessiestart" en de laatste goedgekeurde kennis, zonder handmatige stap.
- `~/.claude/hooks/kennis/kennis.log` heeft een regel voor elke sessiestart.
- `/k-pull` en `/k-push` werken als opdracht.
- Er is een voorstel ingediend dat begon als automatisch concept.
- In een project buiten de kennismap gebeurt niets.

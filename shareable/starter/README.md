# Starterset Multi-Mind

Een lege, neutrale Multi-Mind die je letterlijk kunt kopiëren naar de private kennisrepository van je eigen organisatie. Er staat geen kennis van een bestaande organisatie in: alleen de structuur, de werkwijze en de automatisering.

## Wat erin zit

| Map of bestand | Wat |
| --- | --- |
| `multi-mind/organization-mind/` | Index, lege kennisbestanden, inbox met archief, de workflow voor de wekelijkse review |
| `multi-mind/organization-mind/skills/` | De skills `knowledge-pull`, `knowledge-push` (met recordtemplate) en `knowledge-review` |
| `multi-mind/organization-mind/tooling/claude-code/` | Optionele kennisflow voor Claude Code: hooks, installatiescript, korte opdrachten `/k-pull` en `/k-push` |
| `multi-mind/.github/` | Workflow die kennis-PR's automatisch merget, de scripts voor de controle en de rollen, en een voorbeeld-rollenbestand |
| `multi-mind/project-template/` | Startpunt voor een private repository per project (Project Mind) |
| `multi-mind/personal-template/` | Startpunt voor je eigen Personal Mind, alleen lokaal |
| `bestanden.txt` | Lijst van alle bestanden, voor een AI-tool die niet kan clonen |

## Ophalen

Met git (aanbevolen). Dit haalt alleen de starterset op:

```bash
mkdir -p ~/kennis && cd ~/kennis
git clone --depth 1 --filter=blob:none --sparse https://github.com/Studio-Bakkie/studio-bakkie-hackathon.git multi-mind-starter
cd multi-mind-starter && git sparse-checkout set shareable/starter
```

Kopieer daarna naar je eigen lege repository, inclusief de verborgen map `.github`:

```bash
cp -R ~/kennis/multi-mind-starter/shareable/starter/multi-mind/. ~/kennis/multi-mind/
```

Zonder git: elk bestand uit `bestanden.txt` staat op `https://raw.githubusercontent.com/Studio-Bakkie/studio-bakkie-hackathon/main/shareable/starter/multi-mind/<pad>`.

## Daarna

Volg de instructie **Multi-Mind opzetten vanaf nul**. Die laat Claude de starterset kopiëren, je profiel vragen (grootte en toegang) en de roadmap doorlopen tot de kennisbron staat.

## Aanpassen voor je profiel

- **Lichte toegang**: laat `.github/kennis-rollen.voorbeeld.txt` weg of laat het staan. Zonder `.github/kennis-rollen.txt` is iedereen eigenaar.
- **Gemiddelde toegang**: hernoem het voorbeeld naar `.github/kennis-rollen.txt` en vul de logins van de eigenaren in. Voorstellen in de inbox mergen dan voor iedereen; wijzigingen in goedgekeurde kennis wachten op een eigenaar.
- **Strenge toegang**: idem, plus teams per rol, `CODEOWNERS` en een ruleset (GitHub Team of hoger).

De workflow in `.github/workflows/` werkt pas als hij in de root van je eigen repository staat. Hier, in de starterset, doet hij niets.

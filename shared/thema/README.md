# Thema's (white-label)

Alle kleuren en lettertypes van de Shared-pagina's staan in één bestand per thema. De pagina's zelf bevatten geen hexkleuren meer, alleen `var(--…)`.

- `standaard.css`: crème/espresso, de stijl van de hackathonsite (label "Algemeen").
- `learning-heroes.css`: paars met Gabarito en een groene hoofdknop, gelijk aan de kennisbank van Learning Heroes.
- `merken.json`: per merk de naam (navigatie, footer, `<title>`), het label, het themabestand, het logo (`logo-<merk>.svg`) en de logomaten.
- `voorbeeld.html?merk=<id>`: alle componenten en tokens van een merk; staat in de styleguide (sectie 10 Thema's).
- Elke pagina in een klantmap laadt het thema met `<link rel="stylesheet" href="../thema/<merk>.css">` vlak voor de eigen `<style>` (in een export: `thema/<merk>.css`). Het themabestand laadt zelf de lettertypes (`@import` bovenaan). In de inline `:root` staan alleen nog layout-tokens (`--pad-x`, `--radius`, `--ease`, `--spring`).

## Een merk toevoegen

1. Kopieer `standaard.css` naar `<merk>.css` en pas de waarden aan, ook de `@import` van de fonts en de `-rgb`-varianten.
2. Zet het beeldmerk als `logo-<merk>.svg` hier neer (zonder `width`/`height`; gevulde vlakken met `style="stroke:none"`, anders krijgen ze een lijn van `.logo svg path`).
3. Voeg het merk toe aan `merken.json`.
4. Voor het Astro-platform: `npm run nieuw-merk -- <merk>` in `shared/platform/` doet stap 1 en 3 voor je en maakt `inhoud/<merk>/` (zie `../platform/README.md`). Voor de oude klantmappen: `python3 shared/merk.py nieuw <merk> --van learning-heroes`; `python3 shared/merk.py --lijst` toont de merken.

## Regels

- Een nieuwe kleur op een pagina? Voeg eerst een token toe aan elk thema en gebruik dan `var(--naam)`. Geen losse hexcodes in de pagina's.
- Doorzichtige varianten gaan via de `-rgb`-tokens: `rgba(var(--esp-rgb), .16)`.
- SVG-lijnen: een `stroke`-attribuut kan geen `var()` bevatten. Gebruik `class="stroke-accent"`; de pagina heeft een regel `:where(.stroke-accent) { stroke: var(--accent); }` die net zo zwak is als het attribuut, zodat bestaande CSS (zoals `.logo svg path`) blijft winnen.
- De labelkleuren van de AI-roadmap zet `build.py` in de klantmap om naar tokens (`THEMA_KLEUREN`).

## Tokens

| Token | Gebruik |
| --- | --- |
| `--cream` | paginakleur |
| `--paper` | kaarten en vlakken |
| `--esp`, `--esp-card`, `--esp-hover`, `--esp-press`, `--esp-deep` | tekst, donkere vlakken, hover, ingedrukt, codeblokken |
| `--esp-shadow` | zachte bruintint (roadmap-label) |
| `--muted` | secundaire tekst |
| `--accent`, `--accent-dark`, `--accent-tint` | accent, hover, lichte achtergrond |
| `--line` | randen |
| `--foam`, `--foam-hover` | tweede accent, labels op donker |
| `--ok`, `--ok-soft`, `--warn-soft` | status: klaar (licht/donker), open |
| `--lock-1` … `--lock-5` | vergrendelde stappen in de roadmap, licht naar donker |
| `--label-goud`, `--label-groen` | thema-labels in de roadmap |
| `--postit-*` | post-its in het hackathondeck |
| `--cream-rgb`, `--paper-rgb`, `--esp-rgb`, `--foam-rgb`, `--schaduw-rgb` | dezelfde kleuren als r, g, b |
| `--f-head`, `--f-body`, `--f-mono` | lettertypes |
| `--wit`, `--foam-rand`, `--tool-bg` | wit, gestippelde rand op foam, achtergrond van de migratietool |
| `--fout`, `--fout-donker`, `--fout-bg`, `--fout-bg-2`, `--fout-rand` | label en melding "niet meer actueel" |
| `--cta` | opvallende knopkleur (alleen Learning Heroes); alleen als vlak met donkere tekst |
| `--btn-bg`, `--btn-fg`, `--btn-border`, `--btn-hover-bg`, `--btn-hover-border`, `--btn-hover-fg` | hoofdknop (`.btn-primary`) |
| `--eyebrow-dot` | stip voor de eyebrow-labels |

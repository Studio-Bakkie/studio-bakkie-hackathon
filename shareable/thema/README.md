# Thema's (white-label)

Alle kleuren en lettertypes van de Shareable-pagina's staan in één bestand per thema. De pagina's zelf bevatten geen hexkleuren meer, alleen `var(--…)`.

- `standaard.css`: crème/espresso, de stijl van de hackathonsite.
- Elke pagina laadt het thema met `<link rel="stylesheet" href="thema/standaard.css">` vlak voor de eigen `<style>`. In de inline `:root` staan alleen nog layout-tokens (`--pad-x`, `--radius`, `--ease`, `--spring`).

## Regels

- Een nieuwe kleur op een pagina? Voeg eerst een token toe aan elk thema en gebruik dan `var(--naam)`. Geen losse hexcodes in de pagina's.
- Doorzichtige varianten gaan via de `-rgb`-tokens: `rgba(var(--esp-rgb), .16)`.
- SVG-lijnen: een `stroke`-attribuut kan geen `var()` bevatten. Gebruik `class="stroke-accent"`; de pagina heeft een regel `:where(.stroke-accent) { stroke: var(--accent); }` die net zo zwak is als het attribuut, zodat bestaande CSS (zoals `.logo svg path`) blijft winnen.
- De labelkleuren van de AI-roadmap zet `build.py` om naar tokens (`THEMA_KLEUREN`).
- De Google Fonts-link staat nog in de `<head>` van elke pagina. Een thema met andere fonts moet die link ook aanpassen (volgt in stap 2: `merk.json`).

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

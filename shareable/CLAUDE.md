# Shareable Research

Een deelbare versie van de research-pagina, voor mensen buiten het team. Zelfde opmaak en werkwijze als `../research/`: lees `../research/CLAUDE.md` voor frontmatter, slides, instructies, tools en interne links. Draai na elke wijziging `python3 build.py`.

## Wat hier anders is

- Neutraal in de artikelen en het eerste deck: geen namen van de organisatie of collega's, geen websiteprojecten, klanten of stackkeuzes. Schrijf "het team" of "een collega". Voorbeelden mogen over leertrajecten gaan.
- Het deck `ai-hackathon-in-slides` mag de hackathon met Mike en de gebruikte tools en thema's noemen. Het eigen project is daar alleen een oefencasus, zonder diepgang. De opzet wordt niet gepresenteerd als gebouwd voor één organisatie.
- Onderwerp: gedeeld AI-geheugen (Multi-Mind), Knowledge Pull, Push en Review, meerdere AI-tools op één bron, en GitHub.
- Afbeeldingen alleen uit `slides/img/` in deze map. De diagrammen zijn opnieuw gemaakt zonder namen of logo's; gebruik geen afbeeldingen uit `../research/slides/img/` zonder ze eerst te bekijken.
- Geen links naar de hackathon-, skills- of styleguide-pagina's.
- `build.py` werkt de hackathon-pagina niet bij.
- `### Uitgelicht` onder een slide met een link naar een heel artikel of een hele instructie toont een donkere kenniskaart met titel, samenvatting en leestijd of stappen.
- `### Kaarten` onder een slide met een lijst links naar artikelen, instructies of decks toont die als klikbare kaarten, net als op de overzichtspagina. Gebruik dit op de themaslides van het hackathondeck.
- Het hackathondeck volgt (sinds 10 december, concept uit ChatGPT): titel, tijdlijn op post-its, een kanbanbord (`stijl: kanban`, `####` per kolom, links met **titel** en korte context) met de acht thema's, en daarna drie hoofdstukken: Architectuur, Workflows en Toepassing. Elke slide heeft één boodschap, een vetgedrukte kernzin, een grote visual uit `slides/img/mm-*.svg` en hoogstens drie punten. Artikelen en instructies staan eronder als `### Uitgelicht` (één) of `### Kaarten` (meer).
- De Multi-Mind wordt op slide 7 tot en met 11 opgebouwd met `<p class="mm-steps">`: zet `class="on"` op de lagen die al zijn behandeld.
- De `mm-*.svg`-visuals zijn bewerkbaar (ChatGPT-concept). Ze gebruiken DM Sans met een Arial-fallback. Controleer na een wijziging de labelbreedte.
- Het hackathon-deck gebruikt `#ga-N`-links naar slides; die controleert `build.py` niet. Tel opnieuw na het toevoegen of verwijderen van een slide.
- Datums staan als datum op de kaarten, niet als "Dag 1".

## Publiceren

Gedeeld als claude.ai-artifact (`97a6be72-3665-40ed-bf5c-4f4df4c8b4f3`), zodat de link geen organisatienaam bevat. Publiceer `index.html`, `roadmap.html`, `roadmap-data.js`, `thema/` (zonder `voorbeeld.html` mag ook), `posts.json`, `themas.json`, `tools.json` en de bestanden in `posts/`, `slides/` (met `slides/img/`) en `instructies/`. Niet `CLAUDE.md`, `build.py` of `merk.py`.

## Bron en artifact

- Deze map is de bron. ChatGPT en Claude werken allebei alleen in `shareable/`. De Claude-artifact is de kopie die met mensen buiten het team gedeeld wordt; neem nieuwe content daarnaar over op verzoek (publiceer alles behalve CLAUDE.md en build.py).
- De GitHub Pages-versie is openbaar onder een URL met de teamnaam. Deel extern alleen de artifact.
- Nieuwe artikelen zijn neutrale bewerkingen van stukken uit `../research/`. Kopieer niet letterlijk: haal namen, klanten, websitewerk en stackkeuzes eruit en gebruik voorbeelden over leertrajecten.

## Pagina's

- Vijf tabs: `index.html` (Overzicht voor Learning Heroes: hackathon, acht thema's met modal, meerwaarde per thema, pilot), `research.html` (artikelen, slides, instructies; laadt `posts.json`), `skills.html` (neutrale kopie van `../skills/index.html`), `starter.html` (Starterset) en `roadmap.html` (AI-roadmap, alleen het profiel van Learning Heroes).
- `roadmap-data.js` wordt door `build.py` afgeleid van `../ai-roadmap/roadmap-data.js` (alleen klein team, gemiddelde toegang; links naar `../research/` vallen weg). Bewerk de inhoud daar, niet hier. `roadmap.html` is een aangepaste kopie van `../ai-roadmap/index.html`: neem een wijziging in die pagina hier met de hand over.
- Links tussen de pagina's zijn relatief (`research.html#slug`, `research.html#slides-deck/nr`), zodat ze ook in de artifact werken.
- De naam Learning Heroes mag op deze pagina's staan, ook op de openbare site (Lars, 10 december 2026).

## Thema (kleuren en lettertypes)

- Kleuren, fonts en knopstijl staan alleen in het themabestand (`thema/standaard.css`, per merk een eigen bestand, zie `thema/merken.json`); de pagina's gebruiken `var(--…)`. `python3 merk.py <merk> <uitmap>` schrijft de site in een ander merk. Zet geen hexcodes in de pagina's. Zie `thema/README.md` voor de tokens en de regels (rgba via `-rgb`-tokens, SVG-lijnen via `class="stroke-…"`). Dit is stap 1 en 2 van de white-label-opzet (Lars, 18 december 2026): Shared wordt een platform dat je snel voor een ander bedrijf neerzet. Volgende stappen: klantmap per bedrijf met eigen inhoud en een Shared-dropdown, daarna de kennisbank van Learning Heroes als export. `roadmap.html` volgt dezelfde regel, ook al is het een kopie van `../ai-roadmap/index.html`: zet bij het overnemen hexcodes om naar tokens.

## Overig

- Werk de thema-modals in `index.html` bij als er een artikel of instructie bijkomt.

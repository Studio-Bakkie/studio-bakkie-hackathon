# Shared · Learning Heroes (AI Harnas)

> Klantmap van het white-label-platform Shared in de hackathonrepo (`shared/learning-heroes/`, sinds 18 december 2026). Dit is de bron. De openbare kennisbank van Learning Heroes (repo `learning-heroes-033/multi-mind-kennisbank`) gaat uit: de LH-site staat nu afgeschermd op Cloudflare (repo Learning-Heroes-033/ai-harnas, zie `../SYNC.md`). Tot die repo weg is, is hij een export hiervan: `python3 shared/merk.py export learning-heroes <map-van-die-repo>`. Werk de kennisbank niet los bij, anders lopen ze weer uit elkaar. Lees ook `../README.md` (het platform) en `../thema/README.md` (tokens).

Een deelbare versie van de research-pagina, voor mensen buiten het team. Zelfde opmaak en werkwijze als `../../research/`: lees `../../research/CLAUDE.md` voor frontmatter, slides, instructies, tools en interne links. Draai na elke wijziging `python3 build.py`.

## Overgang naar Astro (sinds 21 december 2026)

Shared gaat stap voor stap naar `../platform/` (Astro). De Overzicht-pagina staat daar al: de teksten in `../inhoud/learning-heroes/`. Zolang GitHub Pages nog `index.html` hier toont, pas je een wijziging in het overzicht op beide plekken aan. Zie `../platform/README.md` en `../SYNC.md`.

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

Twee plekken: de hackathonsite (`studio-bakkie.github.io/studio-bakkie-hackathon/shared/learning-heroes/`, via de Shared-dropdown) en de openbare kennisbank van Learning Heroes (export, zie boven). De oude claude.ai-artifact "Shareable Research" (`97a6be72-3665-40ed-bf5c-4f4df4c8b4f3`, openbaar) is een oudere kopie; werk die alleen bij op verzoek: publiceer de pagina's, `roadmap-data.js`, de json-bestanden, `posts/`, `slides/`, `instructies/`, `migratie/` en `../thema/learning-heroes.css` + logo (als `thema/`, zoals in de export). Niet `CLAUDE.md` of `build.py`.

## Bron en artifact

- Deze map is de bron. ChatGPT en Claude werken alleen hier, niet in de kennisbankrepo. Na een wijziging: `python3 build.py`, en op verzoek de export naar de kennisbank.
- Alle pagina's hebben `<meta name="robots" content="noindex, nofollow">`: Lars wil niet dat de sites in Google komen (18 december 2026). `merk.py` zet die tag op elke pagina.
- Nieuwe artikelen zijn neutrale bewerkingen van stukken uit `../research/`. Kopieer niet letterlijk: haal namen, klanten, websitewerk en stackkeuzes eruit en gebruik voorbeelden over leertrajecten.

## Pagina's

- Vijf tabs: `index.html` (Overzicht voor Learning Heroes: momenten (#momenten, herbruikbaar), acht thema's met modal, meerwaarde), `research.html` (artikelen, slides, instructies; laadt `posts.json`), `skills.html` (neutrale kopie van `../skills/index.html`), `starter.html` (Starterset) en `roadmap.html` (AI-roadmap, alleen het profiel van Learning Heroes).
- `roadmap-data.js` leidt `build.py` af van `../../ai-roadmap/roadmap-data.js` (alleen klein team, gemiddelde toegang; labelkleuren als tokens; `promptBron` = de ruwe bestanden van deze map in de openbare hackathonrepo, zodat Claude ze kan lezen; de LH-site zelf zit achter een login). Bewerk de inhoud daar. In de export ontbreekt die map; dan blijft de bestaande `roadmap-data.js` staan. `roadmap.html` is een aangepaste kopie van `../../ai-roadmap/index.html`: neem een wijziging daar met de hand over, met tokens in plaats van hexcodes.
- `starter.html` toont alleen de Learning Heroes-variant (Lars, 16 december 2026): geen variantschakelaar en geen algemene blokken. `starter/multi-mind/` en `starter.json` blijven staan als neutrale basis. De kopieerblokken van deze oude pagina halen de starterset nog uit de kennisbankrepo; de Astro-versie leest repo en map uit `starterBron` in `inhoud/<laag>/site/merk.json`.
- Links tussen de pagina's zijn relatief (`research.html#slug`, `research.html#slides-deck/nr`), zodat ze ook in de artifact werken.
- De naam Learning Heroes mag op deze pagina's staan, ook op de openbare site (Lars, 10 december 2026).
- Huisstijl Learning Heroes (Lars, 16 december 2026), kleuren uit de Elementor-kit van learningheroes.nl, lettertype Gabarito, naam "Learning Heroes • AI Harnas" met het LH-beeldmerk. Dat staat nu allemaal in `../thema/learning-heroes.css`, `../thema/logo-learning-heroes.svg` en `../thema/merken.json`. De pagina's gebruiken alleen `var(--…)`; zet geen hexcodes in de pagina's. `--cta` (groen) alleen als knopvlak met donkere tekst. Uitzondering: `migratie/tool.html` en `migratie/kennisreview.html` zijn kopieën van losse tools met hun eigen kleuren.
- Werk de thema-modals in `index.html` bij als er een artikel of instructie bijkomt.

## Outdated

- Een artikel, deck of instructie met `outdated: <reden>` in de frontmatter is niet meer actueel. `build.py` neemt het veld over in `posts.json`; `research.html` toont een rood label op de kaart en een melding bovenaan. Gebruik zo'n stuk niet als instructiebron. Haal het veld weg zodra het stuk is bijgewerkt (Lars, 17 december 2026).
- Actuele opzet (17 december 2026): vier lagen (Organizational, Management, Project, Personal Mind; Personal Mind in een eigen privé GitHub-account), automatische synchronisatie en de wekelijkse Kennisreview in plaats van een reviewvergadering. Zie `index.html#momenten` en de thema's 02 en 04.

## Migratiepagina

- `migratie.html` (tab "Migratie" in de navigatie van alle pagina's) legt de migratie uit en toont de migratiereview-tool in een iframe. `migratie/tool.html` is een kopie van het claude.ai-artifact `WHf2QWaf4RwMYvy5tUNT8p` (zelfde als `organization-mind/onboarding/migratie-review.html` in learning-heroes-033/multi-mind, 17 december 2026). De tool draait volledig in de browser en maakt geen verbinding met GitHub. Wordt het artifact bijgewerkt, neem de nieuwe versie dan opnieuw over in `migratie/tool.html`.
- Stap 5 (`migratie.html#kennisreview`) toont `migratie/kennisreview.html` met verzonnen voorbeeldpunten al geladen (het script in `migratie.html` klikt in de iframe op het voorbeeld en zet vooraf vijf keuzes, zodat alle tegels iets tonen). De voorbeeldlijst `VB` is hier uitgebreid naar negen punten (organisatie, klant en management); zet die terug na het overnemen. Het bestand is verder een kopie van `organization-mind/tooling/kennisreview/kennisreview.html` in learning-heroes-033/multi-mind (PR 11, 17 december 2026). Neem het opnieuw over als dat bestand verandert, en toon hier nooit echte inboxrecords.
- De drie prompts in `migratie.html#teksten` komen letterlijk uit `organization-mind/onboarding/migratie-project.md` en `organization-mind/onboarding/deep-scan.md` in learning-heroes-033/multi-mind (17 december 2026). Neem ze opnieuw over als die bestanden veranderen.

## Starterset spoor B

- De kopieerbare teksten in `starter.html#spoor-gebruikers` zijn letterlijke kopieën van de codeblokken in `organization-mind/onboarding/` van learning-heroes-033/multi-mind (`claude-project.md`, `chatgpt-project.md`, `kennis-ophalen.md`, `deep-scan.md`, `migratie-project.md`; stand 17 december 2026, na PR 3 en 4). Pas ze daar aan en neem ze hier letterlijk over, niet andersom.

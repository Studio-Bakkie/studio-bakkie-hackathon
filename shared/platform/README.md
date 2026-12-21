# Shared-platform (Astro)

Het white-label-platform van Shared, in Astro. Eén set componenten; per merk een thema en eigen inhoud. Besluit van Lars, 21 december 2026: Shared gaat naar Astro, alle onderdelen van het designsysteem worden componenten, en beide sites (hackathon en Learning Heroes) draaien op Cloudflare Pages achter Cloudflare Access.

## Opbouw

| Map | Wat |
| --- | --- |
| `src/components/` | De componenten. Elk component heeft zijn eigen stijl en gebruikt alleen tokens (`var(--…)`), geen kleuren. |
| `src/layouts/Pagina.astro` | De schil: thema, meta-tags (altijd `noindex, nofollow`), Nav en Footer. |
| `src/pages/` | De pagina's. Alleen opbouw uit componenten; geen teksten. `componenten.html` toont alle componenten (niet in de navigatie). |
| `src/lib/lagen.ts` | Laadt de inhoud in lagen (zie hieronder). |
| `src/lib/overgang.mjs` | Na de build: kopieert de research-afbeeldingen, en tijdelijk de nog niet omgezette pagina's uit `../<merk>/`. |
| `src/lib/bronnen.ts`, `src/lib/research.ts` | Ruwe bestanden over de lagen heen; de gegevens van de researchpagina. |
| `../thema/` | Thema per merk (kleuren, fonts), logo's en `merken.json`. Zie `../thema/README.md`. |
| `../inhoud/` | De teksten, als Markdown en JSON. |

## Inhoud in lagen

De inhoud staat los van de opmaak, in `../inhoud/<laag>/`. Het platform leest drie lagen, van algemeen naar specifiek:

1. `basis/`: voor elk merk gelijk (skills, de thema's van het overzicht, migratiestappen 3 tot 5, standaardteksten).
2. `<merk>/`: alleen wat voor één merk anders is, bijvoorbeeld `learning-heroes/`.
3. `<merk>-prive/`: alleen in de repo van het merk zelf (bijv. de Management Mind). Staat nooit in deze repo.

Hoe een latere laag wint:

- Markdown (`overzicht/momenten/`, `overzicht/recap/`, `overzicht/themas/`, `migratie/`): een bestand met dezelfde naam vervangt het eerdere in zijn geheel.
- JSON in `site/` (`merk.json`, `overzicht.json`, `research.json`, enz.): de lagen worden samengevoegd. Een merk noemt alleen de velden die afwijken; lijsten vervangen de lijst uit de basis in zijn geheel. Zo bevat `learning-heroes/site/research.json` alleen de eyebrow.
- Losse bestanden in `bestanden/`: het meest specifieke bestand wint.

De velden staan in `src/content.config.ts`.

Overgang (tot de hackathonsite naar Cloudflare gaat, besluit Lars 21 december 2026): de research-inhoud, `roadmap-data.js`, de starterset, de migratietools en `thumb.png` horen in de basis, maar de live GitHub Pages-site leest ze nog uit `../learning-heroes/`. Het platform leest ze daar voor de basislaag, voor elk merk (`OUDE_BASIS_DIR` en `OUDE_BRONNEN` in `src/lib/paden.mjs`). In de LH-repo staan ze in `inhoud/basis/research/`, `inhoud/basis/roadmap/` en `inhoud/basis/bestanden/`.

## Een nieuw merk

```bash
cd shared/platform
npm run nieuw-merk -- <merk-id> --naam "Naam in de navigatie"   # --van learning-heroes is de standaard
```

Dit zet het merk in `../thema/merken.json` met een eigen `../thema/<merk-id>.css` (kopie van `standaard.css`), en maakt `../inhoud/<merk-id>/` als kopie van de merkspecifieke inhoud van Learning Heroes. Pas daarna het thema, het logo en de teksten aan, en haal weg wat gelijk mag zijn aan de basis. Bouwen: `MERK=<merk-id> npm run build`.

## Werken

```bash
cd shared/platform
npm install
npm run dev                     # http://localhost:4321, merk learning-heroes
MERK=standaard npm run build    # een ander merk; uitvoer in dist/<merk>/
```

`npm run build` maakt `dist/<merk>/` met dezelfde bestandsnamen als de oude pagina's (`index.html`, `research.html`), alle CSS en scripts inline. Zo werkt elke pagina in een submap, op Cloudflare en als artifact. De dev-server toont alleen de Astro-pagina's; de oude pagina's staan pas na een build in `dist/`.

## Stand van de omzetting

- Alle zes pagina's staan in Astro: overzicht, research, skills, starter, migratie en roadmap, plus `componenten.html`. De slides van research zijn bewust niet in componenten opgedeeld (Lars, 21 december 2026).
- De Astro-uitvoer van learning-heroes is gelijk aan de oude pagina's, op een paar bewuste verschillen na (zie PR 43).
- Volgende stap: research-inhoud en losse bestanden echt naar `inhoud/basis/` verplaatsen zodra de hackathonsite op Cloudflare draait; dan kunnen de oude klantmap en `overgang.mjs` weg.

## Regels

- `src/styles/basis.css` staat in `@layer basis`: componenten en paginastijl winnen er altijd van, wat de volgorde ook is.

- Een nieuw onderdeel op een pagina wordt een component in `src/components/` en komt op `componenten.astro`.
- Geen tekst in componenten of pagina's: die hoort in `../inhoud/`.
- Geen kleuren in componenten: voeg eerst een token toe aan elk thema (`../thema/README.md`).

## Hosting: Cloudflare Pages + Access

Hackathonsite (deze repo), in Cloudflare Pages:

- Build command: `bash shared/platform/scripts/cloudflare-build.sh`
- Build output directory: `_site`
- Omgevingsvariabele: `NODE_VERSION=22`

Het script zet de hackathonpagina's ongewijzigd in `_site/` en de Astro-versie per merk in `_site/shared/<merk>/`. Zet daarna in Cloudflare Zero Trust een Access-applicatie op het domein van de site én op `*.<project>.pages.dev`, anders zijn de previews openbaar. GitHub Pages blijft werken zoals nu tot die is uitgezet.

De omgeving van Learning Heroes wordt opgezet vanuit hun eigen Claude-account. Hoe die gelijk blijft met deze repo staat in `../SYNC.md`.

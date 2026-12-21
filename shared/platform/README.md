# Shared-platform (Astro)

Het white-label-platform van Shared, in Astro. Eén set componenten; per merk een thema en eigen inhoud. Besluit van Lars, 21 december 2026: Shared gaat naar Astro, alle onderdelen van het designsysteem worden componenten, en beide sites (hackathon en Learning Heroes) draaien op Cloudflare Pages achter Cloudflare Access.

## Opbouw

| Map | Wat |
| --- | --- |
| `src/components/` | De componenten. Elk component heeft zijn eigen stijl en gebruikt alleen tokens (`var(--…)`), geen kleuren. |
| `src/layouts/Pagina.astro` | De schil: thema, meta-tags (altijd `noindex, nofollow`), Nav en Footer. |
| `src/pages/` | De pagina's. Alleen opbouw uit componenten; geen teksten. `componenten.html` toont alle componenten (niet in de navigatie). |
| `src/lib/lagen.ts` | Laadt de inhoud in lagen (zie hieronder). |
| `src/lib/overgang.mjs` | Tijdelijk: zet de nog niet omgezette pagina's uit `../<merk>/` naast de Astro-pagina's. |
| `../thema/` | Thema per merk (kleuren, fonts), logo's en `merken.json`. Zie `../thema/README.md`. |
| `../inhoud/` | De teksten, als Markdown en JSON. |

## Inhoud in lagen

De inhoud staat los van de opmaak, in `../inhoud/<laag>/`. Het platform leest drie lagen, van algemeen naar specifiek. Een bestand met dezelfde naam in een latere laag vervangt het eerdere.

1. `basis/`: voor elk merk gelijk.
2. `<merk>/`: voor één merk, bijvoorbeeld `learning-heroes/`.
3. `<merk>-prive/`: alleen in de repo van het merk zelf (bijv. de Management Mind). Staat nooit in deze repo.

Per laag: `site/merk.json` (pagina's in de navigatie, footerlinks, korte naam, site-URL), `site/overzicht.json` (hero, sectiekoppen, meerwaarde) en mappen met Markdown: `overzicht/momenten/`, `overzicht/recap/`, `overzicht/themas/`. De velden staan in `src/content.config.ts`.

## Werken

```bash
cd shared/platform
npm install
npm run dev                     # http://localhost:4321, merk learning-heroes
MERK=standaard npm run build    # een ander merk; uitvoer in dist/<merk>/
```

`npm run build` maakt `dist/<merk>/` met dezelfde bestandsnamen als de oude pagina's (`index.html`, `research.html`), alle CSS en scripts inline. Zo werkt elke pagina in een submap, op Cloudflare en als artifact. De dev-server toont alleen de Astro-pagina's; de oude pagina's staan pas na een build in `dist/`.

## Stand van de omzetting

- Omgezet: Overzicht (`index.html`, gelijk aan de oude pagina op 1440, 900 en 390 px) en `componenten.html`.
- Nog oud (komen via `overgang.mjs` mee): research, skills, starter, migratie, roadmap.
- Volgende stap: research met de artikelen, instructies en slides als contentcollectie (nu nog `../learning-heroes/posts/` enz.), daarna de andere pagina's. Haal de inhoud die voor elk merk gelijk is daarbij naar `inhoud/basis/`.

## Regels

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

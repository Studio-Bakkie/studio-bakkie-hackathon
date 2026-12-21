# Synchroniseren met Learning Heroes

De hackathonrepo (`shared/`) is de bron van het platform en de gedeelde inhoud. De beveiligde AI Harnas-omgeving van Learning Heroes draait op Cloudflare (Workers met statische bestanden, achter Access) vanuit de private repo Learning-Heroes-033/ai-harnas, op https://ai-harnas.learning-heroes.workers.dev. Die wordt opgezet vanuit het Claude-account van Learning Heroes, niet vanuit Studio Bakkie (Lars, 21 december 2026).

## Wat gaat mee

| In de hackathonrepo | In de LH-repo | Richting |
| --- | --- | --- |
| `shared/platform/` | `platform/` | hackathon → LH |
| `shared/thema/` | `thema/` | hackathon → LH |
| `shared/inhoud/basis/` | `inhoud/basis/` | hackathon → LH |
| `shared/inhoud/learning-heroes/` | `inhoud/learning-heroes/` | hackathon → LH |
| `shared/learning-heroes/{posts,instructies,slides}`, `posts.json`, `themas.json`, `tools.json` (overgang) | `inhoud/basis/research/` | hackathon → LH |
| `shared/learning-heroes/roadmap-data.js` (overgang) | `inhoud/basis/roadmap/` | hackathon → LH |
| `shared/learning-heroes/{starter,migratie}/`, `thumb.png` (overgang) | `inhoud/basis/bestanden/` | hackathon → LH |
| (bestaat hier niet) | `inhoud/learning-heroes-prive/` | alleen LH, gaat nooit terug |

De LH-repo heeft dus dezelfde indeling als `shared/` hier. Het platform vindt `../thema` en `../inhoud` vanuit `platform/` zonder extra instellingen.

## Hoe

1. Zet `shared/platform/sync/lh-sync.yml` in de LH-repo als `.github/workflows/shared-sync.yml`. Die haalt op werkdagen (en met de hand) de mappen hierboven uit deze openbare repo en opent een PR als er iets is veranderd. De LH-eigenaren mergen die PR.
2. Cloudflare Workers in het LH-account (Workers & Pages > importeer de repo): build command `cd platform && npm ci && npm run build`, deploy command `cd platform && npx wrangler deploy --assets=./dist/learning-heroes --name=ai-harnas --compatibility-date=2026-12-01` (preview: `npx wrangler versions upload` met dezelfde opties). `MERK` is standaard `learning-heroes`. Alle pagina's staan in Astro; `OUDE_PAGINAS_DIR` is in de LH-repo niet nodig. Losse bestanden (starterset, migratietools, `thumb.png`) komen uit `inhoud/<laag>/bestanden/` en gaan ongewijzigd naar de site.
3. Cloudflare Access op het workers.dev-adres en de previews (scope All traffic), inloggen met een code per mail (One-time PIN), policy op e-maildomein `learningheroes.nl`.
4. De starterpagina haalt repo en map van de starterset uit `starterBron` in `inhoud/<laag>/site/merk.json`; voor Learning Heroes is dat de private repo zelf. De roadmap-prompts verwijzen naar de ruwe bestanden in deze openbare repo, zodat Claude ze kan lezen.

## Afspraken

- Verbeteringen aan componenten, thema's of gedeelde inhoud maak je hier, in de hackathonrepo. Komt er in de LH-repo iets nuttigs bij, zet het dan met een PR hierheen; anders overschrijft de volgende sync het.
- Wat alleen voor Learning Heroes is en niet openbaar mag (Management Mind, namen van deelnemers, interne afspraken), staat alleen in `inhoud/learning-heroes-prive/` in de LH-repo.
- De hackathonrepo is openbaar: zet hier niets vertrouwelijks, ook niet in `inhoud/learning-heroes/`.

# Synchroniseren met Learning Heroes

De hackathonrepo (`shared/`) is de bron van het platform en de gedeelde inhoud. De beveiligde AI Harnas-omgeving van Learning Heroes draait op Cloudflare (Pages + Access) vanuit een eigen repo in de organisatie Learning-Heroes-033. Die wordt opgezet vanuit het Claude-account van Learning Heroes, niet vanuit Studio Bakkie (Lars, 21 december 2026).

## Wat gaat mee

| In de hackathonrepo | In de LH-repo | Richting |
| --- | --- | --- |
| `shared/platform/` | `platform/` | hackathon → LH |
| `shared/thema/` | `thema/` | hackathon → LH |
| `shared/inhoud/basis/` | `inhoud/basis/` | hackathon → LH |
| `shared/inhoud/learning-heroes/` | `inhoud/learning-heroes/` | hackathon → LH |
| `shared/learning-heroes/{posts,instructies,slides}`, `posts.json`, `themas.json`, `tools.json` (overgang) | `inhoud/learning-heroes/research/` | hackathon → LH |
| `shared/learning-heroes/roadmap-data.js` (overgang) | `inhoud/learning-heroes/roadmap/` | hackathon → LH |
| `shared/learning-heroes/{starter,migratie}/`, `thumb.png` (overgang) | `inhoud/learning-heroes/bestanden/` | hackathon → LH |
| (bestaat hier niet) | `inhoud/learning-heroes-prive/` | alleen LH, gaat nooit terug |

De LH-repo heeft dus dezelfde indeling als `shared/` hier. Het platform vindt `../thema` en `../inhoud` vanuit `platform/` zonder extra instellingen.

## Hoe

1. Zet `shared/platform/sync/lh-sync.yml` in de LH-repo als `.github/workflows/shared-sync.yml`. Die haalt op werkdagen (en met de hand) de mappen hierboven uit deze openbare repo en opent een PR als er iets is veranderd. De LH-eigenaren mergen die PR.
2. Cloudflare Pages in het LH-account: root directory `platform`, build command `npm ci && npm run build`, output directory `dist/learning-heroes`, variabelen `MERK=learning-heroes` en `NODE_VERSION=22`. Alle pagina's staan in Astro; `OUDE_PAGINAS_DIR` is in de LH-repo niet nodig. Losse bestanden (starterset, migratietools, `thumb.png`) komen uit `inhoud/<laag>/bestanden/` en gaan ongewijzigd naar de site.
3. Cloudflare Access op het domein en op `*.<project>.pages.dev`.

## Afspraken

- Verbeteringen aan componenten, thema's of gedeelde inhoud maak je hier, in de hackathonrepo. Komt er in de LH-repo iets nuttigs bij, zet het dan met een PR hierheen; anders overschrijft de volgende sync het.
- Wat alleen voor Learning Heroes is en niet openbaar mag (Management Mind, namen van deelnemers, interne afspraken), staat alleen in `inhoud/learning-heroes-prive/` in de LH-repo.
- De hackathonrepo is openbaar: zet hier niets vertrouwelijks, ook niet in `inhoud/learning-heroes/`.

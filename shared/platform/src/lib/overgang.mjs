// Na de build: kopieert de afbeeldingen van de research uit de inhoud naar dist/slides/img/.
// Overgang: zolang niet alle pagina's in Astro staan, zet deze integratie de oude pagina's en bestanden
// van shared/<merk>/ naast de Astro-pagina's in dist/, met het thema in thema/ (zoals merk.py export).
// Een pagina die Astro zelf maakt (bijv. index.html) wordt niet overschreven. Haal dit weg als alles is omgezet.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { INHOUD_DIR, LAGEN, OUDE_BASIS_DIR, OUDE_PAGINAS_DIR, THEMA_DIR } from './paden.mjs';

const NIET_MEE = new Set(['CLAUDE.md', 'build.py', 'README.md', '.DS_Store', 'maak.mjs']);

// Kopieert een map. Zonder overschrijf blijft een bestand dat er al staat (van Astro of van een specifiekere laag) staan.
function kopieer(van, naar, overschrijf = false) {
  for (const naam of fs.readdirSync(van)) {
    if (NIET_MEE.has(naam)) continue;
    const a = path.join(van, naam), b = path.join(naar, naam);
    if (fs.statSync(a).isDirectory()) { fs.mkdirSync(b, { recursive: true }); kopieer(a, b, overschrijf); continue; }
    if (!overschrijf && fs.existsSync(b)) continue;
    if (naam.endsWith('.html')) fs.writeFileSync(b, fs.readFileSync(a, 'utf-8').replaceAll('href="../thema/', 'href="thema/'));
    else fs.copyFileSync(a, b);
  }
}

// Overgang: losse bestanden van de basislaag die nog in de oude klantmap staan (zie OUDE_BASIS_DIR in paden.mjs).
const OUDE_BASIS_BESTANDEN = ['starter', 'migratie', 'thumb.png'];

const TYPES = { '.html': 'text/html; charset=utf-8', '.css': 'text/css', '.js': 'text/javascript', '.json': 'application/json', '.md': 'text/markdown; charset=utf-8', '.svg': 'image/svg+xml', '.png': 'image/png', '.jpg': 'image/jpeg', '.jpeg': 'image/jpeg', '.webp': 'image/webp', '.txt': 'text/plain; charset=utf-8' };

// Bestaat er voor dit pad een Astro-pagina of -endpoint? Dan laat de dev-server hem aan Astro.
function vanAstro(pages, rel) {
  const zonder = rel.replace(/\.[^/.]+$/, '');
  const eerste = rel.split('/')[0];
  return ['.astro', '.ts', '.js'].some((x) => fs.existsSync(path.join(pages, zonder + x)) || fs.existsSync(path.join(pages, rel + x)))
    || (rel.includes('/') && fs.existsSync(path.join(pages, eerste)));
}

export default function overgang() {
  let pages = '';
  return {
    name: 'shared-overgang',
    hooks: {
      'astro:config:done': ({ config }) => { pages = fileURLToPath(new URL('src/pages/', config.root)); },
      // In astro dev (en dus in Stacki) serveert dit de oude pagina's, het thema en de research-afbeeldingen,
      // zodat de site lokaal net zo werkt als na een build.
      'astro:server:setup': ({ server }) => {
        server.middlewares.use((req, res, next) => {
          const rel = decodeURIComponent((req.url || '/').split(/[?#]/)[0]).replace(/^\/+/, '');
          if (!rel || rel.includes('..') || (!rel.startsWith('slides/img/') && vanAstro(pages, rel))) return next();
          const kandidaten = [];
          if (rel.startsWith('thema/')) kandidaten.push(path.join(THEMA_DIR, rel.slice(6)));
          if (rel.startsWith('slides/img/')) {
            for (const laag of [...LAGEN].reverse()) kandidaten.push(path.join(INHOUD_DIR, laag, 'research', rel));
            kandidaten.push(path.join(OUDE_BASIS_DIR, rel));
          }
          for (const laag of [...LAGEN].reverse()) kandidaten.push(path.join(INHOUD_DIR, laag, 'bestanden', rel));
          kandidaten.push(path.join(OUDE_PAGINAS_DIR, rel));
          if (OUDE_BASIS_BESTANDEN.includes(rel.split('/')[0])) kandidaten.push(path.join(OUDE_BASIS_DIR, rel));
          const pad = kandidaten.find((k) => fs.existsSync(k) && fs.statSync(k).isFile());
          if (!pad || NIET_MEE.has(path.basename(pad))) return next();
          const ext = path.extname(pad).toLowerCase();
          res.setHeader('Content-Type', TYPES[ext] || 'application/octet-stream');
          res.end(ext === '.html' ? fs.readFileSync(pad, 'utf-8').replaceAll('href="../thema/', 'href="thema/') : fs.readFileSync(pad));
        });
      },
      'astro:build:done': ({ dir, logger }) => {
        const uit = fileURLToPath(dir);
        // Afbeeldingen van de research (artikelen en slides verwijzen naar slides/img/), uit elke laag.
        // Overgang: de basisafbeeldingen staan nog in de oude klantmap (zie OUDE_BASIS_DIR in paden.mjs).
        const oudeImg = path.join(OUDE_BASIS_DIR, 'slides/img');
        if (fs.existsSync(oudeImg)) { fs.mkdirSync(path.join(uit, 'slides/img'), { recursive: true }); kopieer(oudeImg, path.join(uit, 'slides/img'), true); }
        for (const laag of LAGEN) {
          const img = path.join(INHOUD_DIR, laag, 'research/slides/img');
          if (fs.existsSync(img)) { fs.mkdirSync(path.join(uit, 'slides/img'), { recursive: true }); kopieer(img, path.join(uit, 'slides/img'), true); }
        }
        // Het thema (de losse tools, zoals migratie/tool.html, linken naar thema/<merk>.css).
        fs.mkdirSync(path.join(uit, 'thema'), { recursive: true });
        kopieer(THEMA_DIR, path.join(uit, 'thema'), true);
        // Losse bestanden per laag (inhoud/<laag>/bestanden/): starterset, migratietools, thumb.png.
        // Van specifiek naar algemeen, zonder te overschrijven: de meest specifieke laag wint, Astro-uitvoer blijft staan.
        for (const laag of [...LAGEN].reverse()) {
          const map = path.join(INHOUD_DIR, laag, 'bestanden');
          if (fs.existsSync(map)) { kopieer(map, uit); logger.info(`bestanden uit ${laag} toegevoegd`); }
        }
        if (fs.existsSync(OUDE_PAGINAS_DIR)) {
          kopieer(OUDE_PAGINAS_DIR, uit);
          logger.info(`oude pagina's uit ${OUDE_PAGINAS_DIR} toegevoegd`);
        }
        for (const naam of OUDE_BASIS_BESTANDEN) {
          const a = path.join(OUDE_BASIS_DIR, naam);
          if (!fs.existsSync(a)) continue;
          if (fs.statSync(a).isDirectory()) { fs.mkdirSync(path.join(uit, naam), { recursive: true }); kopieer(a, path.join(uit, naam)); }
          else if (!fs.existsSync(path.join(uit, naam))) fs.copyFileSync(a, path.join(uit, naam));
        }
      },
    },
  };
}

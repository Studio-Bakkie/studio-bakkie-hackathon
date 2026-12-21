// Na de build: kopieert de afbeeldingen van de research uit de inhoud naar dist/slides/img/.
// Overgang: zolang niet alle pagina's in Astro staan, zet deze integratie de oude pagina's en bestanden
// van shared/<merk>/ naast de Astro-pagina's in dist/, met het thema in thema/ (zoals merk.py export).
// Een pagina die Astro zelf maakt (bijv. index.html) wordt niet overschreven. Haal dit weg als alles is omgezet.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { INHOUD_DIR, LAGEN, OUDE_PAGINAS_DIR, THEMA_DIR } from './paden.mjs';

const NIET_MEE = new Set(['CLAUDE.md', 'build.py', 'README.md', '.DS_Store']);

function kopieer(van, naar, bestaand) {
  for (const naam of fs.readdirSync(van)) {
    if (NIET_MEE.has(naam)) continue;
    const a = path.join(van, naam), b = path.join(naar, naam);
    if (fs.statSync(a).isDirectory()) { fs.mkdirSync(b, { recursive: true }); kopieer(a, b, bestaand); continue; }
    if (bestaand.has(b)) continue;
    if (naam.endsWith('.html')) fs.writeFileSync(b, fs.readFileSync(a, 'utf-8').replaceAll('href="../thema/', 'href="thema/'));
    else fs.copyFileSync(a, b);
  }
}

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
          if (rel.startsWith('slides/img/')) for (const laag of [...LAGEN].reverse()) kandidaten.push(path.join(INHOUD_DIR, laag, 'research', rel));
          for (const laag of [...LAGEN].reverse()) kandidaten.push(path.join(INHOUD_DIR, laag, 'bestanden', rel));
          kandidaten.push(path.join(OUDE_PAGINAS_DIR, rel));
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
        for (const laag of LAGEN) {
          const img = path.join(INHOUD_DIR, laag, 'research/slides/img');
          if (fs.existsSync(img)) { fs.mkdirSync(path.join(uit, 'slides/img'), { recursive: true }); kopieer(img, path.join(uit, 'slides/img'), new Set()); }
        }
        // Het thema (de losse tools, zoals migratie/tool.html, linken naar thema/<merk>.css).
        fs.mkdirSync(path.join(uit, 'thema'), { recursive: true });
        kopieer(THEMA_DIR, path.join(uit, 'thema'), new Set());
        const astro = new Set(fs.readdirSync(uit).map((n) => path.join(uit, n)));
        // Losse bestanden per laag (inhoud/<laag>/bestanden/): starterset, migratietools, thumb.png. Een latere laag wint.
        for (const laag of [...LAGEN].reverse()) {
          const map = path.join(INHOUD_DIR, laag, 'bestanden');
          if (fs.existsSync(map)) { kopieer(map, uit, astro); logger.info(`bestanden uit ${laag} toegevoegd`); }
        }
        if (!fs.existsSync(OUDE_PAGINAS_DIR)) { logger.info(`geen oude pagina's in ${OUDE_PAGINAS_DIR}`); return; }
        const bestaand = new Set(fs.readdirSync(uit).map((n) => path.join(uit, n)));
        kopieer(OUDE_PAGINAS_DIR, uit, bestaand);
        logger.info(`oude pagina's uit ${OUDE_PAGINAS_DIR} toegevoegd`);
      },
    },
  };
}

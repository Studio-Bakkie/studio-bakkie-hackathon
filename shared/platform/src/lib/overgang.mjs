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

export default function overgang() {
  return {
    name: 'shared-overgang',
    hooks: {
      'astro:build:done': ({ dir, logger }) => {
        const uit = fileURLToPath(dir);
        // Afbeeldingen van de research (artikelen en slides verwijzen naar slides/img/), uit elke laag.
        for (const laag of LAGEN) {
          const img = path.join(INHOUD_DIR, laag, 'research/slides/img');
          if (fs.existsSync(img)) { fs.mkdirSync(path.join(uit, 'slides/img'), { recursive: true }); kopieer(img, path.join(uit, 'slides/img'), new Set()); }
        }
        if (!fs.existsSync(OUDE_PAGINAS_DIR)) { logger.info(`geen oude pagina's in ${OUDE_PAGINAS_DIR}`); return; }
        const bestaand = new Set(fs.readdirSync(uit).map((n) => path.join(uit, n)));
        kopieer(OUDE_PAGINAS_DIR, uit, bestaand);
        fs.mkdirSync(path.join(uit, 'thema'), { recursive: true });
        kopieer(THEMA_DIR, path.join(uit, 'thema'), new Set());
        logger.info(`oude pagina's uit ${OUDE_PAGINAS_DIR} toegevoegd`);
      },
    },
  };
}

// Waar het platform zijn thema's en inhoud vindt. In de hackathonrepo staan ze naast platform/ in shared/.
// In een andere repo (zoals die van Learning Heroes) zet je dezelfde mappen naast platform/ of geef je
// THEMA_DIR en INHOUD_DIR mee.
import path from 'node:path';

// Draai astro altijd vanuit de map platform/ (npm run build doet dat).
const platform = process.cwd();
export const MERK = process.env.MERK ?? 'learning-heroes';
export const THEMA_DIR = path.resolve(platform, process.env.THEMA_DIR ?? '../thema');
export const INHOUD_DIR = path.resolve(platform, process.env.INHOUD_DIR ?? '../inhoud');
export const OUDE_PAGINAS_DIR = path.resolve(platform, process.env.OUDE_PAGINAS_DIR ?? `../${MERK}`);

// Lagen van algemeen naar specifiek. Een bestand met dezelfde naam in een latere laag vervangt het eerdere.
// <merk>-prive bestaat alleen in de repo van het merk zelf en gaat nooit terug naar de hackathonrepo.
export const LAGEN = ['basis', MERK, `${MERK}-prive`];

// Overgang (tot de hackathonsite naar Cloudflare gaat, besluit Lars 21 december 2026): de research-inhoud en de
// roadmapgegevens horen in de basislaag, maar de live GitHub Pages-site leest ze nog uit de oude klantmap
// shared/learning-heroes/. Daarom leest het platform ze voor de basislaag daar, voor elk merk.
// In de repo van een merk staan ze in inhoud/basis/research/ en inhoud/basis/roadmap/. Map in inhoud -> map in de oude klantmap.
export const OUDE_BASIS_DIR = path.resolve(platform, process.env.OUDE_BASIS_DIR ?? '../learning-heroes');
export const OUDE_BRONNEN = {
  'research': '.',
  'roadmap': '.',
  'research/posts': 'posts',
  'research/instructies': 'instructies',
  'research/slides': 'slides',
};

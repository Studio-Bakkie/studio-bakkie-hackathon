// Shared: white-label kennisbank per merk. Zie README.md.
// MERK kiest het merk (thema, logo, naam en inhoud), standaard learning-heroes.
// format 'file' houdt de URL's gelijk aan de oude pagina's: index.html, research.html enzovoort.
import { defineConfig } from 'astro/config';
import overgang from './src/lib/overgang.mjs';

const merk = process.env.MERK ?? 'learning-heroes';

export default defineConfig({
  outDir: `./dist/${merk}`,
  // Alles inline: elke pagina werkt los, in een submap (GitHub Pages), op Cloudflare en als artifact.
  build: { format: 'file', inlineStylesheets: 'always' },
  trailingSlash: 'ignore',
  integrations: [overgang(merk)],
  devToolbar: { enabled: false },
});

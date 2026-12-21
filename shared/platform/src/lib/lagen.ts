// Contentloader met lagen: basis -> <merk> -> <merk>-prive. Zie paden.mjs.
import fs from 'node:fs';
import path from 'node:path';
import { pathToFileURL, fileURLToPath } from 'node:url';
import { parse as yaml } from 'yaml';
import type { Loader } from 'astro/loaders';
import { INHOUD_DIR, LAGEN } from './paden.mjs';

function bestanden(map: string) {
  const gevonden = new Map<string, { laag: string; pad: string }>();
  for (const laag of LAGEN) {
    const dir = path.join(INHOUD_DIR, laag, map);
    if (!fs.existsSync(dir)) continue;
    for (const naam of fs.readdirSync(dir).sort()) {
      if (!/\.(md|json)$/.test(naam)) continue;
      gevonden.set(naam.replace(/\.(md|json)$/, ''), { laag, pad: path.join(dir, naam) });
    }
  }
  return gevonden;
}

/** Laadt alle .md- en .json-bestanden in <laag>/<map> over alle lagen heen. */
export function lagen(map: string): Loader {
  return {
    name: `lagen:${map}`,
    async load({ store, parseData, renderMarkdown, generateDigest, watcher, config }) {
      store.clear();
      for (const [id, { laag, pad }] of bestanden(map)) {
        const tekst = fs.readFileSync(pad, 'utf-8');
        if (pad.endsWith('.json')) {
          const data = await parseData({ id, data: { ...JSON.parse(tekst), laag }, filePath: pad });
          store.set({ id, data, digest: generateDigest(tekst) });
          continue;
        }
        const m = tekst.match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n?([\s\S]*)$/);
        const voorwerk = m ? (yaml(m[1]) ?? {}) : {};
        const body = m ? m[2] : tekst;
        const data = await parseData({ id, data: { ...voorwerk, laag }, filePath: pad });
        const rendered = await renderMarkdown(body, { fileURL: pathToFileURL(pad) });
        store.set({ id, data, body, rendered, filePath: path.relative(fileURLToPath(config.root), pad), digest: generateDigest(tekst) });
      }
      watcher?.add(INHOUD_DIR);
    },
  };
}

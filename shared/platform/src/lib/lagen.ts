// Contentloader met lagen: basis -> <merk> -> <merk>-prive. Zie paden.mjs.
import fs from 'node:fs';
import path from 'node:path';
import { pathToFileURL, fileURLToPath } from 'node:url';
import { parse as yaml } from 'yaml';
import type { Loader } from 'astro/loaders';
import { INHOUD_DIR, LAGEN } from './paden.mjs';

type Waarde = unknown;
const isObject = (x: Waarde): x is Record<string, Waarde> => !!x && typeof x === 'object' && !Array.isArray(x);

/** Voegt b over a heen: objecten per sleutel, al het andere (ook lijsten) vervangt b in zijn geheel. */
function samenvoegen(a: Waarde, b: Waarde): Waarde {
  if (!isObject(a) || !isObject(b)) return b;
  const uit: Record<string, Waarde> = { ...a };
  for (const [k, v] of Object.entries(b)) uit[k] = k in a ? samenvoegen(a[k], v) : v;
  return uit;
}

/** Per naam alle lagen waarin het bestand staat, van algemeen naar specifiek. */
function bestanden(map: string) {
  const gevonden = new Map<string, { laag: string; pad: string; eerder: string[] }>();
  for (const laag of LAGEN) {
    const dir = path.join(INHOUD_DIR, laag, map);
    if (!fs.existsSync(dir)) continue;
    for (const naam of fs.readdirSync(dir).sort()) {
      if (!/\.(md|json)$/.test(naam)) continue;
      const id = naam.replace(/\.(md|json)$/, '');
      const vorig = gevonden.get(id);
      gevonden.set(id, { laag, pad: path.join(dir, naam), eerder: vorig ? [...vorig.eerder, vorig.pad] : [] });
    }
  }
  return gevonden;
}

/** Laadt alle .md- en .json-bestanden in <laag>/<map> over alle lagen heen.
 *  Markdown: het meest specifieke bestand wint in zijn geheel.
 *  JSON: de lagen worden samengevoegd, zodat een merk alleen hoeft te noemen wat afwijkt van de basis. */
export function lagen(map: string): Loader {
  return {
    name: `lagen:${map}`,
    async load({ store, parseData, renderMarkdown, generateDigest, watcher, config }) {
      store.clear();
      for (const [id, { laag, pad, eerder }] of bestanden(map)) {
        const tekst = fs.readFileSync(pad, 'utf-8');
        if (pad.endsWith('.json')) {
          const delen = [...eerder.filter((f) => f.endsWith('.json')), pad].map((f) => JSON.parse(fs.readFileSync(f, 'utf-8')));
          const samen = delen.reduce((a, b) => samenvoegen(a, b), {}) as Record<string, Waarde>;
          const data = await parseData({ id, data: { ...samen, laag }, filePath: pad });
          store.set({ id, data, digest: generateDigest(JSON.stringify(samen)) });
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

// Maakt per merk uit ../merken.json een losse PNG van het beeldmerk, met de accentkleur uit het thema ingevuld.
import fs from 'node:fs';
import path from 'node:path';
import { createRequire } from 'node:module';
const require = createRequire(import.meta.url);
const { chromium } = require('playwright');
const hier = path.dirname(new URL(import.meta.url).pathname);
const thema = path.join(hier, '..');
const { merken } = JSON.parse(fs.readFileSync(path.join(thema, 'merken.json'), 'utf-8'));
const b = await chromium.launch();
const p = await b.newPage({ viewport: { width: 192, height: 192 } });
for (const m of merken) {
  const css = fs.readFileSync(path.join(thema, m.css), 'utf-8');
  const accent = css.match(/--accent:\s*(#[0-9A-Fa-f]{6})/)[1];
  let svg = fs.readFileSync(path.join(thema, m.logo), 'utf-8').trim()
    .replaceAll('class="stroke-accent"', `stroke="${accent}"`)
    .replace('<svg ', '<svg xmlns="http://www.w3.org/2000/svg" width="100%" height="100%" ');
  await p.setContent(`<html><body style="margin:0;width:192px;height:192px;display:grid;place-items:center;background:transparent"><div style="width:160px;height:160px">${svg}</div></body></html>`);
  await p.screenshot({ path: path.join(hier, `logo-${m.id}.png`), omitBackground: true });
  console.log(`logo-${m.id}.png`);
}
await b.close();

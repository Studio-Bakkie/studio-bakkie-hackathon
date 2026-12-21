// Bestanden zoeken over de lagen heen (basis -> <merk> -> <merk>-prive), met de oude klantmap als overgang voor de basis.
// Voor ruwe bestanden die het platform ongewijzigd doorgeeft of zelf leest (Markdown voor de researchpagina, json).
import fs from 'node:fs';
import path from 'node:path';
import { INHOUD_DIR, LAGEN, OUDE_BASIS_DIR, OUDE_BRONNEN } from './paden.mjs';

/** De mappen voor <map>, van algemeen naar specifiek. */
export function mappen(map: string): string[] {
  const uit: string[] = [];
  for (const laag of LAGEN) {
    if (laag === 'basis' && map in OUDE_BRONNEN) uit.push(path.join(OUDE_BASIS_DIR, OUDE_BRONNEN[map as keyof typeof OUDE_BRONNEN]));
    uit.push(path.join(INHOUD_DIR, laag, map));
  }
  return uit.filter((d) => fs.existsSync(d));
}

/** Alle bestanden met extensie ext in <map>, per naam (zonder extensie); een latere laag wint. */
export function bestanden(map: string, ext = '.md'): Map<string, string> {
  const uit = new Map<string, string>();
  for (const dir of mappen(map)) {
    for (const naam of fs.readdirSync(dir).sort()) if (naam.endsWith(ext)) uit.set(naam.slice(0, -ext.length), path.join(dir, naam));
  }
  return new Map([...uit].sort(([a], [b]) => (a < b ? -1 : a > b ? 1 : 0)));
}

/** Het meest specifieke bestand met deze naam in <map>, of undefined. */
export function bestand(map: string, naam: string): string | undefined {
  return mappen(map).map((d) => path.join(d, naam)).filter((f) => fs.existsSync(f)).pop();
}

export function json<T = unknown>(map: string, naam: string): T {
  const f = bestand(map, naam);
  if (!f) throw new Error(`${map}/${naam} niet gevonden in de lagen`);
  return JSON.parse(fs.readFileSync(f, 'utf-8'));
}

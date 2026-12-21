// Het merk van deze build: naam, logo en themabestand uit shared/thema/merken.json,
// en de site-instellingen (pagina's, footer) uit inhoud/<laag>/site/merk.json.
import fs from 'node:fs';
import path from 'node:path';
import { getEntry } from 'astro:content';
import { MERK, THEMA_DIR } from './paden.mjs';

export interface Merk {
  id: string;
  naam: string;
  label: string;
  css: string;
  logo: string;
  logoNav: [number, number];
  logoFooter: [number, number];
}

export interface Pagina { id: string; titel: string; href: string }
export interface SiteInstellingen {
  kortNaam: string;
  siteUrl: string;
  paginas: Pagina[];
  footerLinks: { tekst: string; href: string }[];
  /** Waar de starterset staat, voor het clone-commando en de GitHub-links op de starterpagina. */
  starterBron: { repo: string; tak: string; map: string };
}

export function merk(): Merk {
  const data = JSON.parse(fs.readFileSync(path.join(THEMA_DIR, 'merken.json'), 'utf-8'));
  const m = data.merken.find((x: Merk) => x.id === MERK);
  if (!m) throw new Error(`Merk "${MERK}" staat niet in ${THEMA_DIR}/merken.json`);
  return m;
}

/** Het beeldmerk als inline svg, op maat. */
export function logoSvg(maat: [number, number]): string {
  const svg = fs.readFileSync(path.join(THEMA_DIR, merk().logo), 'utf-8').trim();
  return svg.replace('<svg ', `<svg width="${maat[0]}" height="${maat[1]}" `);
}

export async function site(): Promise<SiteInstellingen> {
  const e = await getEntry('site', 'merk');
  if (!e) throw new Error('inhoud/<merk>/site/merk.json ontbreekt');
  return e.data as unknown as SiteInstellingen;
}

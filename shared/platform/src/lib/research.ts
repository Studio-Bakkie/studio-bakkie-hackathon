// Bouwt de gegevens van de researchpagina (posts.json) uit de Markdown in research/posts, research/slides en
// research/instructies. Zelfde regels als build.py in de oude klantmap, zodat de uitkomst gelijk is.
import fs from 'node:fs';
import { bestanden, bestand, json } from './bronnen';

const AFSLUITERS = new Set(['klaar als']);
const STIJLEN = new Set(['titel', 'licht', 'donker', 'foam', 'oranje', 'cijfer', 'hoofdstuk', 'overzicht', 'bord', 'kanban']);

type Meta = Record<string, string>;
interface Tool { slug: string; naam: string; termen: string[]; [k: string]: unknown }
interface Thema { slug: string; naam: string }

function lees(pad: string, label: string): { meta: Meta; body: string } {
  const tekst = fs.readFileSync(pad, 'utf-8');
  const m = tekst.match(/^---\n([\s\S]*?)\n---\n([\s\S]*)$/);
  if (!m) throw new Error(`${label}: geen frontmatter gevonden`);
  const meta: Meta = {};
  for (const regel of m[1].split('\n')) {
    const i = regel.indexOf(':');
    if (i >= 0) meta[regel.slice(0, i).trim()] = regel.slice(i + 1).trim();
  }
  for (const k of ['titel', 'datum', 'themas', 'samenvatting']) if (!meta[k]) throw new Error(`${label}: veld '${k}' ontbreekt`);
  return { meta, body: m[2] };
}

const lijst = (s = '') => s.split(',').map((x) => x.trim()).filter(Boolean);
/** Python rondt af naar even (2.5 -> 2); doe hetzelfde, anders verschilt de leestijd met build.py. */
const rondAf = (x: number) => { const f = Math.floor(x); const d = x - f; return d > 0.5 ? f + 1 : d < 0.5 ? f : f % 2 === 0 ? f : f + 1; };

function tijden(): Map<string, string> {
  // Tijden van toevoegen staan in de bestaande posts.json (de oorspronkelijke git-geschiedenis is er niet altijd).
  const f = bestand('research', 'posts.json');
  const uit = new Map<string, string>();
  if (!f) return uit;
  const d = JSON.parse(fs.readFileSync(f, 'utf-8'));
  for (const [k, map] of [['posts', 'posts'], ['decks', 'slides'], ['instructies', 'instructies']]) for (const it of d[k] ?? []) uit.set(`${map}/${it.slug}`, it.tijd ?? '');
  return uit;
}

function splitSlides(body: string): string[] {
  const slides: string[] = []; let cur: string[] = []; let fence = false;
  for (const line of body.split('\n')) {
    if (line.startsWith('```')) fence = !fence;
    if (!fence && line.trim() === '---') { slides.push(cur.join('\n').trim()); cur = []; } else cur.push(line);
  }
  slides.push(cur.join('\n').trim());
  return slides.filter(Boolean);
}

function koppelTools(items: any[], map: string, tools: Tool[], prefix: string) {
  const bekend = new Set(tools.map((t) => t.slug));
  const files = bestanden(map);
  for (const it of items) {
    const tekst = fs.readFileSync(files.get(it.slug)!, 'utf-8');
    const m = tekst.match(/^---\n([\s\S]*?)\n---\n([\s\S]*)$/);
    const hand = m?.[1].match(/^tools:\s*(.+)$/m);
    if (hand) {
      const gekozen = lijst(hand[1]);
      const onbekend = gekozen.filter((t) => !bekend.has(t));
      if (onbekend.length) throw new Error(`${prefix}${it.slug}: onbekende tool ${onbekend}`);
      it.tools = gekozen; continue;
    }
    const kop = `${it.titel} ${it.samenvatting}`;
    const body = m ? m[2] : tekst;
    it.tools = tools.filter((t) => {
      const esc = t.termen.map((w) => w.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')).join('|');
      const pat = new RegExp(`(?<![\\p{L}\\p{N}_-])(${esc})(?![\\p{L}\\p{N}_-])`, 'giu');
      return pat.test(kop) || (body.match(pat)?.length ?? 0) >= 2;
    }).map((t) => t.slug);
  }
}

export function researchData() {
  const themas = json<Thema[]>('research', 'themas.json');
  const tools = json<Tool[]>('research', 'tools.json');
  const bekend = new Set(themas.map((t) => t.slug));
  const tijd = tijden();
  const check = (label: string, ts: string[]) => { const o = ts.filter((t) => !bekend.has(t)); if (o.length) throw new Error(`${label}: onbekend thema ${o}`); };
  const basis = (map: string, slug: string, meta: Meta) => ({
    slug, titel: meta.titel, datum: meta.datum, tijd: meta.tijd || tijd.get(`${map}/${slug}`) || '',
    bijgewerkt: meta.bijgewerkt || meta.datum, themas: lijst(meta.themas), samenvatting: meta.samenvatting,
  });
  const nieuwsteEerst = (a: any, b: any) => (`${b.datum} ${b.tijd}` < `${a.datum} ${a.tijd}` ? -1 : `${b.datum} ${b.tijd}` > `${a.datum} ${a.tijd}` ? 1 : 0);

  const posts = [...bestanden('research/posts')].map(([slug, pad]) => {
    const { meta, body } = lees(pad, slug);
    const p = { ...basis('posts', slug, meta), bron: meta.bron ?? '', status: meta.status ?? '', outdated: meta.outdated ?? '',
      leestijd: Math.max(1, rondAf((body.match(/[\p{L}\p{N}_]+/gu)?.length ?? 0) / 220)) };
    check(slug, p.themas); return p;
  }).sort(nieuwsteEerst);
  const slugs = new Set(posts.map((p) => p.slug));
  const artikel = (label: string, a = '') => { if (a && !slugs.has(a)) throw new Error(`${label}: artikel '${a}' bestaat niet`); return a; };

  const decks = [...bestanden('research/slides')].map(([slug, pad]) => {
    const { meta, body } = lees(pad, `slides/${slug}`);
    const slides = splitSlides(body);
    slides.forEach((sl, i) => { const st = sl.match(/^<!--\s*stijl:\s*([\w-]+)/); if (st && !STIJLEN.has(st[1])) throw new Error(`slides/${slug}, slide ${i + 1}: onbekende stijl '${st[1]}'`); });
    const d = { ...basis('slides', slug, meta), artikel: artikel(`slides/${slug}`, meta.artikel), outdated: meta.outdated ?? '', slides: slides.length };
    check(`slides/${slug}`, d.themas); return d;
  }).sort(nieuwsteEerst);

  const instructies = [...bestanden('research/instructies')].map(([slug, pad]) => {
    const { meta, body } = lees(pad, `instructies/${slug}`);
    const stappen = [...body.matchAll(/^## (.+)$/gm)].map((m) => m[1]).filter((k) => !AFSLUITERS.has(k.trim().toLowerCase()));
    if (!stappen.length) throw new Error(`instructies/${slug}: geen stappen gevonden`);
    const i = { ...basis('instructies', slug, meta), artikel: artikel(`instructies/${slug}`, meta.artikel), outdated: meta.outdated ?? '',
      duur: meta.duur ?? '', nodig: lijst(meta.nodig), stappen: stappen.length };
    check(`instructies/${slug}`, i.themas); return i;
  }).sort(nieuwsteEerst);

  koppelTools(posts, 'research/posts', tools, '');
  koppelTools(decks, 'research/slides', tools, 'slides/');
  koppelTools(instructies, 'research/instructies', tools, 'instructies/');
  return { themas, tools, posts, decks, instructies };
}

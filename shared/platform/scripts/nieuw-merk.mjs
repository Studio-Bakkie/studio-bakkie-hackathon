// Maakt een nieuw merk voor het Shared-platform.
//
//   npm run nieuw-merk -- <merk-id> [--van <bestaand-merk>] [--naam "Naam in de navigatie"] [--label "Label"]
//
// Wat het doet:
// 1. Zet het merk in thema/merken.json (als het er nog niet in staat), met een eigen themabestand
//    thema/<merk-id>.css als kopie van standaard.css en voorlopig het logo van het standaardmerk.
// 2. Maakt inhoud/<merk-id>/ met alleen wat per merk verschilt: een kopie van inhoud/<van>/
//    (standaard learning-heroes). Alles wat voor elk merk gelijk is, komt uit inhoud/basis/.
// Daarna pas je het thema, het logo en de teksten aan en bouw je met MERK=<merk-id> npm run build.
import fs from 'node:fs';
import path from 'node:path';
import { THEMA_DIR, INHOUD_DIR } from '../src/lib/paden.mjs';

const args = process.argv.slice(2);
const id = args[0];
const optie = (naam, standaard) => {
  const i = args.indexOf(`--${naam}`);
  return i > 0 && args[i + 1] ? args[i + 1] : standaard;
};
const stop = (tekst) => { console.error(tekst); process.exit(1); };

if (!id || id.startsWith('--')) stop('Gebruik: npm run nieuw-merk -- <merk-id> [--van learning-heroes] [--naam "Naam"] [--label "Label"]');
if (!/^[a-z0-9]+(-[a-z0-9]+)*$/.test(id)) stop(`Merk-id "${id}": alleen kleine letters, cijfers en streepjes.`);
if (id === 'basis' || id.endsWith('-prive')) stop(`"${id}" is een gereserveerde laagnaam.`);
const van = optie('van', 'learning-heroes');

// 1. Thema
const merkenPad = path.join(THEMA_DIR, 'merken.json');
const merken = JSON.parse(fs.readFileSync(merkenPad, 'utf-8'));
if (merken.merken.some((m) => m.id === id)) {
  console.log(`thema: ${id} staat al in merken.json, ongewijzigd`);
} else {
  const standaard = merken.merken.find((m) => m.id === 'standaard');
  const css = `${id}.css`;
  if (!fs.existsSync(path.join(THEMA_DIR, css))) fs.copyFileSync(path.join(THEMA_DIR, standaard.css), path.join(THEMA_DIR, css));
  const naam = optie('naam', id);
  merken.merken.push({ ...standaard, id, naam, label: optie('label', naam), css });
  fs.writeFileSync(merkenPad, JSON.stringify(merken, null, 2) + '\n');
  console.log(`thema: ${id} toegevoegd aan merken.json, thema/${css} is een kopie van ${standaard.css}`);
}

// 2. Inhoud
const bron = path.join(INHOUD_DIR, van);
const doel = path.join(INHOUD_DIR, id);
if (!fs.existsSync(bron)) stop(`inhoud/${van}/ bestaat niet`);
if (fs.existsSync(doel)) stop(`inhoud/${id}/ bestaat al; niets gekopieerd`);
fs.cpSync(bron, doel, { recursive: true });
const aantal = fs.readdirSync(doel, { recursive: true }).filter((f) => fs.statSync(path.join(doel, f)).isFile()).length;
console.log(`inhoud: inhoud/${id}/ gemaakt als kopie van inhoud/${van}/ (${aantal} bestanden)`);

console.log(`
Volgende stappen:
- Pas thema/${id}.css aan (kleuren, fonts) en zet een eigen logo-${id}.svg in thema/ (vul "logo" in merken.json).
- Pas de teksten aan in inhoud/${id}/. Haal weg wat gelijk mag zijn aan de basis: zonder eigen bestand geldt inhoud/basis/.
  JSON-bestanden in site/ hoeven alleen de velden te bevatten die afwijken.
- Bouw en bekijk: MERK=${id} npm run build && MERK=${id} npx astro preview
- Vertrouwelijke inhoud nooit hier: die hoort in inhoud/${id}-prive/ in de private repo van het merk.`);

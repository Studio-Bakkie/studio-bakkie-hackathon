// Datums zoals op de site: "9 december 2026".
const MAANDEN = ['januari', 'februari', 'maart', 'april', 'mei', 'juni', 'juli', 'augustus', 'september', 'oktober', 'november', 'december'];
export function datum(iso: string): string {
  const [j, m, d] = String(iso).split('-').map(Number);
  return j && m && d ? `${d} ${MAANDEN[m - 1]} ${j}` : String(iso);
}

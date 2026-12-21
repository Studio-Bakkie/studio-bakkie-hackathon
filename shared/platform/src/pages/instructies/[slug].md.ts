// De Markdown van research/instructies, ongewijzigd, zodat de researchpagina hem kan ophalen (en een AI hem kan lezen).
import fs from 'node:fs';
import { bestanden } from '../../lib/bronnen';
export const getStaticPaths = () => [...bestanden('research/instructies')].map(([slug, pad]) => ({ params: { slug }, props: { pad } }));
export const GET = ({ props }: { props: { pad: string } }) => new Response(fs.readFileSync(props.pad, 'utf-8'), { headers: { 'Content-Type': 'text/markdown; charset=utf-8' } });

// posts.json voor de researchpagina, gebouwd uit de Markdown (zie src/lib/research.ts).
import { researchData } from '../lib/research';
export const GET = () => new Response(JSON.stringify(researchData(), null, 2) + '\n', { headers: { 'Content-Type': 'application/json' } });

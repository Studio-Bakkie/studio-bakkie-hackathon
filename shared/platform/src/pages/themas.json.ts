import { json } from '../lib/bronnen';
export const GET = () => new Response(JSON.stringify(json('research', 'themas.json'), null, 2) + '\n', { headers: { 'Content-Type': 'application/json' } });

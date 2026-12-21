import { json } from '../lib/bronnen';
export const GET = () => new Response(JSON.stringify(json('research', 'tools.json'), null, 2) + '\n', { headers: { 'Content-Type': 'application/json' } });

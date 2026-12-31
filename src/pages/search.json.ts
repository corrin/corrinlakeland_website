import { getCollection } from 'astro:content';
import { getNotes } from '../lib/site';

export async function GET() {
  const entries = [...(await getCollection('pages')), ...(await getNotes())];
  return Response.json(
    entries.map(({ id, data, body = '' }) => ({
      url: `${id}/`,
      title: data.title,
      text: body
        .replace(/!?\[([^\]]*)\]\([^)]*\)/g, '$1')
        .replace(/<[^>]+>|[*_`#\\]/g, '')
        .replace(/\s+/g, ' ')
        .trim(),
    })),
  );
}

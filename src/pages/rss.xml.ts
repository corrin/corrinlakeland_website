import rss from '@astrojs/rss';
import type { APIContext } from 'astro';
import { getNotes, SITE_DESCRIPTION, SITE_TITLE } from '../lib/site';

export async function GET(context: APIContext) {
  const notes = await getNotes();
  return rss({
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
    site: context.site!,
    items: notes.map(({ id, data }) => ({
      title: data.title,
      pubDate: data.date,
      description: data.description,
      link: `/${id}/`,
    })),
  });
}

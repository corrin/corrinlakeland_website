import { getCollection } from 'astro:content';

export const SITE_TITLE = 'Corrin Lakeland';
export const SITE_DESCRIPTION = 'My notes and shared files';

export type Section = 'personal' | 'professional';

/** Newest first. Omit the section to get both. */
export async function getNotes(section?: Section) {
  const notes = await getCollection('notes', ({ id }) => !section || id.startsWith(`${section}/`));
  return notes.sort((a, b) => b.data.date.valueOf() - a.data.date.valueOf() || a.id.localeCompare(b.id));
}

// Frontmatter dates have no time and parse as midnight UTC.
export const formatDate = (date: Date) =>
  date.toLocaleDateString('en-NZ', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' });

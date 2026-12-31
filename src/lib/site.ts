import { getCollection } from 'astro:content';

export const SITE_TITLE = "Corrin's Website";
export const SITE_TAGLINE = 'My notes and shared files';
export const SITE_DESCRIPTION = "Corrin Lakeland's personal and professional blogs";

export type Section = 'personal' | 'professional';
export const SECTION_TITLES: Record<Section, string> = {
  personal: 'Personal Notes',
  professional: 'Professional Notes',
};

/** Newest first. Omit the section to get both. */
export async function getNotes(section?: Section) {
  const notes = await getCollection('notes', ({ id }) => !section || id.startsWith(`${section}/`));
  return notes.sort((a, b) => b.data.date.valueOf() - a.data.date.valueOf() || a.id.localeCompare(b.id));
}

// Frontmatter dates without a time parse as midnight UTC.
export const formatDate = (date: Date) =>
  date.toLocaleDateString('en-US', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' });
export const formatMonth = (date: Date) =>
  date.toLocaleDateString('en-US', { month: 'long', year: 'numeric', timeZone: 'UTC' });
export const monthPath = (date: Date) => `${date.getUTCFullYear()}/${date.getUTCMonth() + 1}`;

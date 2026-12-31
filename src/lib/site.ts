import { getCollection } from 'astro:content';

export const SITE_TITLE = "Corrin's Website";
export const SITE_TAGLINE = 'My notes and shared files';
export const SITE_DESCRIPTION = "Corrin Lakeland's personal and professional blogs";

/** What differs between the notes sections. `intro` opens the sidebar; its second paragraph is bold. */
export const SECTIONS = {
  personal: {
    title: 'Personal Notes',
    pageSize: 8,
    intro: [
      'This is where I talk about things that I find interesting and think might be of interest to other people.',
      "It's a mix of random technical stuff I found hard to work out, observations from life and similar.",
    ],
  },
  professional: {
    title: 'Professional Notes',
    pageSize: 20,
    intro: [
      "Things I've spotted that might help people in their work.",
      'Usually relates to AI, ML or business strategy.',
    ],
  },
};
export type Section = keyof typeof SECTIONS;
export const SECTION_NAMES = Object.keys(SECTIONS) as Section[];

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

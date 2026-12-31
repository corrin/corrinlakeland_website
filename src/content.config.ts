import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

// A note's path under notes/ is its public URL: personal/2024/4/playing-go-again
const notes = defineCollection({
  loader: glob({ pattern: '{personal,professional}/**/*.md', base: './src/content/notes' }),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      date: z.coerce.date(),
      description: z.string().optional(),
      // Shown when the note is shared on social media, not on the page.
      image: image().optional(),
    }),
});

const pages = defineCollection({
  loader: glob({ pattern: '*.md', base: './src/content/pages' }),
  schema: z.object({ title: z.string() }),
});

export const collections = { notes, pages };

// @ts-check
import { defineConfig } from 'astro/config';
import { satteri } from '@astrojs/markdown-satteri';
import sitemap from '@astrojs/sitemap';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  site: 'https://www.corrinlakeland.com',
  // GitHub Pages redirects /about to /about/ when about/index.html exists.
  trailingSlash: 'always',
  integrations: [sitemap()],
  redirects: {
    '/photos': '/gallery',
  },
  // Notes keep their quotes, dashes and dots exactly as typed.
  markdown: { processor: satteri({ features: { smartPunctuation: false } }) },
  vite: {
    plugins: [tailwindcss()],
  },
});

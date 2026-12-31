// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  site: 'https://www.corrinlakeland.com',
  // GitHub Pages redirects /about to /about/ when about/index.html exists.
  trailingSlash: 'always',
  integrations: [sitemap()],
  redirects: {
    '/home': '/',
    '/photos': '/',
    '/gallery': '/',
  },
  vite: {
    plugins: [tailwindcss()],
  },
});

import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: 'https://dare-badejo-001.github.io',
  compressHTML: true,
  integrations: [sitemap({ filter: (page) => !page.endsWith('/cv/') })],
  // Addresses from the old site.
  redirects: {
    '/contact': '/#contact',
    '/insights': '/writing/',
    '/impact': '/work/',
  },
});

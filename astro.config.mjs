import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import { renameSync, rmSync } from 'node:fs';
import { fileURLToPath } from 'node:url';

// Eine einzige sitemap.xml im Root statt sitemap-index.xml + sitemap-0.xml
const singleSitemap = {
  name: 'single-sitemap',
  hooks: {
    'astro:build:done': ({ dir }) => {
      const out = fileURLToPath(dir);
      renameSync(out + 'sitemap-0.xml', out + 'sitemap.xml');
      rmSync(out + 'sitemap-index.xml');
    },
  },
};

export default defineConfig({
  site: 'https://juwelier-fein.de',
  trailingSlash: 'never',
  build: { format: 'file' },
  redirects: {
    '/produkte/silberschmuck': '/',
    '/produkte/uhren': '/',
    '/wichtig': '/impressum',
    '/wichtig2': '/datenschutz',
  },
  integrations: [
    sitemap({
      filter: (page) => !/\/(404|google[0-9a-f]+)(\.html)?$/.test(page),
      serialize(item) {
        item.url = item.url.replace(/\.html$/, '').replace(/\/index$/, '/');
        return item;
      },
    }),
    singleSitemap,
  ],
});

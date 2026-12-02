// @ts-check
import { defineConfig, fontProviders } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';
import sitemap from '@astrojs/sitemap';
import { getSitemapRouteMeta, SITE_URL } from './src/lib/seo-sitemap.mjs';

export default defineConfig({
  site: SITE_URL,
  trailingSlash: 'always',
  integrations: [
    sitemap({
      lastmod: new Date(),
      filter: (page) =>
        !page.endsWith('/404/') &&
        !page.endsWith('/500/') &&
        !page.endsWith('/404.html') &&
        !page.endsWith('/500.html'),
      serialize(item) {
        const meta = getSitemapRouteMeta(item.url);
        if (meta) {
          item.lastmod = meta.lastmod;
          item.changefreq = /** @type {any} */ (meta.changefreq);
          item.priority = meta.priority;
        }
        return item;
      },
      namespaces: {
        news: false,
        xhtml: false,
        image: false,
        video: false,
      },
    }),
  ],
  fonts: [
    {
      provider: fontProviders.fontsource(),
      name: 'Geist',
      cssVariable: '--font-geist',
      weights: [400, 500, 600],
      styles: ['normal'],
      subsets: ['latin'],
      fallbacks: ['Arial', 'sans-serif'],
    },
    {
      provider: fontProviders.fontsource(),
      name: 'Geist Mono',
      cssVariable: '--font-geist-mono',
      weights: [400, 500],
      styles: ['normal'],
      subsets: ['latin'],
      fallbacks: ['ui-monospace', 'SFMono-Regular', 'Menlo', 'monospace'],
    },
  ],
  vite: {
    plugins: [tailwindcss()],
  },
});

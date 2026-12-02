import fs from 'node:fs';
import path from 'node:path';

export const SITE_URL = 'https://realtextrepeater.com';

/**
 * Per-route SEO metadata used by both `/sitemap.xml` and `@astrojs/sitemap` (`sitemap-0.xml`).
 * Maps canonical pathnames to their source file (for accurate `lastmod`), crawl hints, and OG image.
 */
export const SITEMAP_ROUTES = [
  {
    path: '/',
    file: 'src/pages/index.astro',
    priority: 1.0,
    changefreq: 'weekly',
    image: '/og-image.png',
    imageTitle: 'Text Repeater — Free Text Repeater Online',
  },
  {
    path: '/invisible-character/',
    file: 'src/pages/invisible-character.astro',
    priority: 0.9,
    changefreq: 'weekly',
    image: '/og-invisible.png',
    imageTitle: 'Invisible Text Generator — Copy and Paste Invisible Text',
  },
  {
    path: '/counter/',
    file: 'src/pages/counter.astro',
    priority: 0.9,
    changefreq: 'weekly',
    image: '/og-counter.png',
    imageTitle: 'Word Counter Online — Free Word, Character & Twitter Counter',
  },
  {
    path: '/glitch-text/',
    file: 'src/pages/glitch-text.astro',
    priority: 0.9,
    changefreq: 'weekly',
    image: '/og-zalgo.png',
    imageTitle: 'Zalgo Text Generator & Glitch Text Cleaner',
  },
  {
    path: '/fancy-text/',
    file: 'src/pages/fancy-text.astro',
    priority: 0.8,
    changefreq: 'monthly',
    image: '/og-image.png',
    imageTitle: 'Fancy Text & Unicode Font Generator',
  },
  {
    path: '/case-converter/',
    file: 'src/pages/case-converter.astro',
    priority: 0.8,
    changefreq: 'monthly',
    image: '/og-image.png',
    imageTitle: 'Case Converter Online — Uppercase, Title Case & Code Cases',
  },
  {
    path: '/reverse-flip/',
    file: 'src/pages/reverse-flip.astro',
    priority: 0.8,
    changefreq: 'monthly',
    image: '/og-image.png',
    imageTitle: 'Text Reverser & Upside Down Text Flipper',
  },
  {
    path: '/notepad/',
    file: 'src/pages/notepad.astro',
    priority: 0.8,
    changefreq: 'monthly',
    image: '/og-image.png',
    imageTitle: 'Private Multi-Tab Browser Notepad',
  },
  {
    path: '/tools/',
    file: 'src/pages/tools.astro',
    priority: 0.7,
    changefreq: 'monthly',
    image: '/og-image.png',
    imageTitle: 'All Text Tools Directory — Real Text Repeater',
  },
  {
    path: '/about/',
    file: 'src/pages/about.astro',
    priority: 0.6,
    changefreq: 'monthly',
  },
  {
    path: '/contact/',
    file: 'src/pages/contact.astro',
    priority: 0.6,
    changefreq: 'monthly',
  },
  {
    path: '/privacy/',
    file: 'src/pages/privacy.astro',
    priority: 0.4,
    changefreq: 'yearly',
  },
  {
    path: '/terms/',
    file: 'src/pages/terms.astro',
    priority: 0.4,
    changefreq: 'yearly',
  },
];

const ROUTE_MAP = new Map(SITEMAP_ROUTES.map((entry) => [entry.path, entry]));

/**
 * Returns the accurate ISO-8601 modification timestamp for a route's source `.astro` file.
 * @param {string} relativeFile
 * @returns {string}
 */
export function getFileLastMod(relativeFile) {
  try {
    const absPath = path.resolve(process.cwd(), relativeFile);
    return fs.statSync(absPath).mtime.toISOString();
  } catch {
    return new Date().toISOString();
  }
}

/**
 * Resolves sitemap metadata for a given URL or pathname.
 * @param {string} urlOrPath
 */
export function getSitemapRouteMeta(urlOrPath) {
  let pathname = urlOrPath;
  try {
    pathname = new URL(urlOrPath, SITE_URL).pathname;
  } catch {
    // Keep as pathname
  }
  if (!pathname.endsWith('/')) pathname += '/';
  const entry = ROUTE_MAP.get(pathname);
  if (!entry) return null;
  return {
    ...entry,
    lastmod: getFileLastMod(entry.file),
  };
}

import type { APIRoute } from 'astro';
import { getFileLastMod, SITEMAP_ROUTES, SITE_URL } from '../lib/seo-sitemap.mjs';

function escapeXml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');
}

export const GET: APIRoute = ({ site }) => {
  const baseUrl = site?.toString() ?? SITE_URL;

  const urlNodes = SITEMAP_ROUTES.map((route) => {
    const loc = escapeXml(new URL(route.path, baseUrl).href);
    const lastmod = escapeXml(getFileLastMod(route.file));
    const priority = route.priority.toFixed(1);
    const imageBlock = route.image
      ? `
    <image:image>
      <image:loc>${escapeXml(new URL(route.image, baseUrl).href)}</image:loc>${
          route.imageTitle ? `\n      <image:title>${escapeXml(route.imageTitle)}</image:title>` : ''
        }
    </image:image>`
      : '';

    return `  <url>
    <loc>${loc}</loc>
    <lastmod>${lastmod}</lastmod>
    <changefreq>${route.changefreq}</changefreq>
    <priority>${priority}</priority>${imageBlock}
  </url>`;
  }).join('\n');

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"
        xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">
${urlNodes}
</urlset>
`;

  return new Response(xml, {
    headers: {
      'Content-Type': 'application/xml; charset=utf-8',
      'Cache-Control': 'public, max-age=3600',
    },
  });
};

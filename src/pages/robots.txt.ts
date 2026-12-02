import type { APIRoute } from 'astro';
import { SITE_URL } from '../lib/seo-sitemap.mjs';

const getRobotsTxt = (sitemapURL: URL) => `# Robots.txt for Real Text Repeater (${sitemapURL.origin})
User-agent: *
Allow: /

# Major search engines & image indexing
User-agent: Googlebot
Allow: /

User-agent: Googlebot-Image
Allow: /

User-agent: Bingbot
Allow: /

User-agent: Applebot
Allow: /

# AI search & answer engines
User-agent: OAI-SearchBot
Allow: /

User-agent: ChatGPT-User
Allow: /

User-agent: PerplexityBot
Allow: /

User-agent: ClaudeBot
Allow: /

Sitemap: ${sitemapURL.href}
`;

export const GET: APIRoute = ({ site }) => {
  const sitemapURL = new URL('sitemap.xml', site ?? SITE_URL);
  return new Response(getRobotsTxt(sitemapURL), {
    headers: {
      'Content-Type': 'text/plain; charset=utf-8',
      'Cache-Control': 'public, max-age=3600',
    },
  });
};

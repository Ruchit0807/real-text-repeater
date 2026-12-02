export interface SitemapRouteEntry {
  path: string;
  file: string;
  priority: number;
  changefreq: 'always' | 'hourly' | 'daily' | 'weekly' | 'monthly' | 'yearly' | 'never';
  image?: string;
  imageTitle?: string;
}

export interface ResolvedSitemapRouteMeta extends SitemapRouteEntry {
  lastmod: string;
}

export declare const SITE_URL: string;
export declare const SITEMAP_ROUTES: SitemapRouteEntry[];
export declare function getFileLastMod(relativeFile: string): string;
export declare function getSitemapRouteMeta(urlOrPath: string): ResolvedSitemapRouteMeta | null;

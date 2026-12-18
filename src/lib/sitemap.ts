/**
 * Mapa del sitio (sitemap.xml). Se genera a mano porque el plugin oficial no
 * respeta las URLs con ".html" del formato "preserve".
 */
import { LEGAL_PATHS, SITE_URL } from '../config/site.ts';
import { HTML_LANG, LOCALES, homePath } from '../i18n/locales.ts';

export function sitemapUrls(): string[] {
  return [...LOCALES.map(homePath), ...Object.values(LEGAL_PATHS)].map((path) => new URL(path, SITE_URL).href);
}

export function buildSitemap(): string {
  const homeAlternates = LOCALES.map(
    (code) =>
      `<xhtml:link rel="alternate" hreflang="${HTML_LANG[code]}" href="${new URL(homePath(code), SITE_URL).href}"/>`,
  ).join('');
  const homes = new Set(LOCALES.map((code) => new URL(homePath(code), SITE_URL).href));
  const entries = sitemapUrls().map(
    (loc) => `<url><loc>${loc}</loc>${homes.has(loc) ? homeAlternates : ''}</url>`,
  );
  return [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">',
    ...entries,
    '</urlset>',
    '',
  ].join('\n');
}

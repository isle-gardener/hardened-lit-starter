import { pageUrl } from './build-locale-pages.ts';
import { locales, defaultLocale } from './build-locale-pages.ts';
import { escapeHtml, canonicalLink } from './page-meta.ts';

// The redirect is relative, so it also works when the site is served from a sub-path.
const rootPage = (siteUrl: string): string => `<!doctype html>
<html lang="${defaultLocale}">
<head>
  <meta charset="utf-8">
  <meta http-equiv="Content-Security-Policy" content="default-src 'none'; base-uri 'none'; form-action 'none'">
  <meta http-equiv="refresh" content="0; url=./${defaultLocale}/">
  <title>Redirecting</title>
  ${canonicalLink(pageUrl(siteUrl, defaultLocale))}
</head>
<body>
  <a href="./${defaultLocale}/">Continue</a>
</body>
</html>
`;

const sitemap = (siteUrl: string): string => `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${locales.map((locale) => `  <url><loc>${escapeHtml(pageUrl(siteUrl, locale))}</loc></url>`).join('\n')}
</urlset>
`;

const robots = (siteUrl: string): string => `User-agent: *
Allow: /
Sitemap: ${siteUrl}/sitemap.xml
`;

export const renderSiteFiles = (siteUrl: string, outDir: string) => [
  { file: `${outDir}/index.html`, content: rootPage(siteUrl) },
  { file: `${outDir}/sitemap.xml`, content: sitemap(siteUrl) },
  { file: `${outDir}/robots.txt`, content: robots(siteUrl) },
];

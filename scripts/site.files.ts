import { pageUrl, locales, defaultLocale } from './build-locale-pages.ts';
import { pages, type PageDefinition } from '../src/shared/pages.ts';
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

function sitemap(siteUrl: string, pageList: readonly PageDefinition[]): string {
  const entries = locales
    .flatMap((locale) => pageList.map((page) => pageUrl(siteUrl, locale, page.path)))
    .map((url) => `  <url><loc>${escapeHtml(url)}</loc></url>`)
    .join('\n');

  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${entries}
</urlset>
`;
}

const robots = (siteUrl: string): string => `User-agent: *
Allow: /
Sitemap: ${siteUrl}/sitemap.xml
`;

export const renderSiteFiles = (
  siteUrl: string,
  outDir: string,
  pageList: readonly PageDefinition[] = pages,
) => [
  { file: `${outDir}/index.html`, content: rootPage(siteUrl) },
  { file: `${outDir}/sitemap.xml`, content: sitemap(siteUrl, pageList) },
  { file: `${outDir}/robots.txt`, content: robots(siteUrl) },
];

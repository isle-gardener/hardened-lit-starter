import { SYS_KEYS } from '../src/shared/system-messages/keys.ts';
import { catalogs } from '../src/shared/system-messages/catalogs.ts';
import { locales, defaultLocale, type Locale } from '../src/shared/system-messages/supported-locales.ts';
import { escapeHtml, replaceTag, canonicalLink } from './page-meta.ts';

export { locales, defaultLocale };

const { META } = SYS_KEYS;

// Open Graph expects language_TERRITORY.
// No default case: a missing locale fails the type check.
const ogLocale = (locale: Locale): string => {
  switch (locale) {
    case 'en': return 'en_US';
    case 'zh-TW': return 'zh_TW';
  }
};


// siteUrl comes from getSiteUrl(), which never ends with a slash.
export const pageUrl = (siteUrl: string, locale: Locale): string => `${siteUrl}/${locale}/`;

const alternate = (siteUrl: string, hreflang: string, locale: Locale): string =>
  `<link rel="alternate" hreflang="${hreflang}" href="${escapeHtml(pageUrl(siteUrl, locale))}">`;

const seoLinks = (siteUrl: string, locale: Locale): string => {
  const links = [
    canonicalLink(pageUrl(siteUrl, locale)),
    ...locales.map((l) => alternate(siteUrl, l, l)),
    alternate(siteUrl, 'x-default', defaultLocale),
  ];
  return links.map((link) => `  ${link}\n`).join('');
};

const openGraph = (siteUrl: string, locale: Locale, title: string, description: string): string =>
  [
    ['og:type', 'website'],
    ['og:url', pageUrl(siteUrl, locale)],
    ['og:title', title],
    ['og:description', description],
    ['og:locale', ogLocale(locale)],
  ].map(([property = '', content = '']) =>
    `  <meta property="${property}" content="${escapeHtml(content)}">\n`).join('');

const renderPage = (template: string, locale: Locale, siteUrl: string): string => {
  const messages = catalogs.get(locale);
  if (!messages) throw new Error(`Missing dictionary for locale: ${locale}`);
  const withPaths = template.replaceAll('="./', '="../');
  // Match the <html> tag only, so hreflang="en" can never be mistaken for it.
  const withLang = replaceTag(withPaths, /<html lang="en">/, `<html lang="${locale}">`);
  const withTitle = replaceTag(
    withLang,
    /<title>.*?<\/title>/,
    `<title>${escapeHtml(messages[META.TITLE])}</title>`,
  );
  const withDescription = replaceTag(
    withTitle,
    /<meta name="description" content=".*?">/,
    `<meta name="description" content="${escapeHtml(messages[META.DESCRIPTION])}">`,
  );
  return replaceTag(withDescription, /<\/head>/, `${seoLinks(siteUrl, locale)}${openGraph(siteUrl, locale, messages[META.TITLE], messages[META.DESCRIPTION])}</head>`);
};

export const renderPages = (template: string, siteUrl: string, outDir: string) =>
  locales.map((locale) => ({
    dir: `${outDir}/${locale}`,
    file: `${outDir}/${locale}/index.html`,
    html: renderPage(template, locale, siteUrl),
  }));

import { SYS_KEYS, type MessageKey } from '../src/shared/system-messages/keys.ts';
import { en } from '../src/shared/system-messages/en/index.ts';
import { zhTW } from '../src/shared/system-messages/zh-TW/index.ts';
import { locales, defaultLocale, type Locale } from '../src/shared/locales/language-options.ts';
import { escapeHtml, replaceTag, canonicalLink } from './page-meta.ts';

const { META } = SYS_KEYS;

const dictionaries = new Map<Locale, Record<MessageKey, string>>([
  ['en', en],
  ['zh-TW', zhTW],
]);

// siteUrl comes from getSiteUrl(), which never ends with a slash.
const pageUrl = (siteUrl: string, locale: Locale): string => `${siteUrl}/${locale}/`;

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

const renderPage = (template: string, locale: Locale, siteUrl: string): string => {
  const messages = dictionaries.get(locale);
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
  return replaceTag(withDescription, /<\/head>/, `${seoLinks(siteUrl, locale)}</head>`);
};

export const renderPages = (template: string, siteUrl: string, outDir: string) =>
  locales.map((locale) => ({
    dir: `${outDir}/${locale}`,
    file: `${outDir}/${locale}/index.html`,
    html: renderPage(template, locale, siteUrl),
  }));

import { I18N_KEYS, type MessageKey } from '../src/shared/i18n/i18n-keys.ts';
import { en } from '../src/shared/i18n/en/index.ts';
import { zhTW } from '../src/shared/i18n/zh-TW/index.ts';

const publicDir = 'public';
const distDir = 'dist';

export const buildEntry = 'src/main.ts';
export const buildTarget = 'es2022';

export const dev = {
  serverHost: '127.0.0.1',
  serverPort: 8000,
  serverDir: 'public',
  bundlePath: `${publicDir}/bundle.js`
} as const;

export const prod = {
  outDir: distDir,
  bundlePath: `${distDir}/bundle.js`
} as const;

export const locales = ['en', 'zh-TW'] as const;
type Locale = (typeof locales)[number];

// hreflang="x-default" points here until the root URL is decided.
export const defaultLocale = 'en' satisfies Locale;

const dictionaries = new Map<Locale, Record<MessageKey, string>>([
  ['en', en],
  ['zh-TW', zhTW],
]);

export const assets = {
  source: {
    html: `${publicDir}/index.html`,
    css: `${publicDir}/global.css`,
  },
  target: {
    css: `${distDir}/global.css`,
    dir: (locale: Locale) => `${distDir}/${locale}`,
    html: (locale: Locale) => `${distDir}/${locale}/index.html`,
  },
} as const;

const { META } = I18N_KEYS;

const escapeHtml = (text: string): string =>
  text.replaceAll('&', '&amp;').replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;').replaceAll('"', '&quot;');

const replaceTag = (text: string, pattern: RegExp, replacement: string): string => {
  if (!pattern.test(text)) throw new Error(`Template is missing: ${pattern.source}`);
  // A function replacement keeps "$" in messages from being read as a pattern.
  return text.replace(pattern, () => replacement);
};

// siteUrl comes from getSiteUrl(), which never ends with a slash.
const pageUrl = (siteUrl: string, locale: Locale): string => `${siteUrl}/${locale}/`;

const alternate = (siteUrl: string, hreflang: string, locale: Locale): string =>
  `<link rel="alternate" hreflang="${hreflang}" href="${escapeHtml(pageUrl(siteUrl, locale))}">`;

const seoLinks = (siteUrl: string, locale: Locale): string => {
  const links = [
    `<link rel="canonical" href="${escapeHtml(pageUrl(siteUrl, locale))}">`,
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

export const renderPages = (template: string, siteUrl: string) =>
  locales.map((locale) => ({
    dir: assets.target.dir(locale),
    file: assets.target.html(locale),
    html: renderPage(template, locale, siteUrl),
  }));
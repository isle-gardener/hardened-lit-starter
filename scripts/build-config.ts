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
// A missing locale here is a type error.
const dictionaries: Record<Locale, Record<MessageKey, string>> = { en, 'zh-TW': zhTW };

export const assets = {
  source: {
    html: `${publicDir}/index.html`,
    css: `${publicDir}/global.css`,
  },
  target: {
    css: `${distDir}/global.css`,
    dir: (locale: string) => `${distDir}/${locale}`,
    html: (locale: string) => `${distDir}/${locale}/index.html`,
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

const renderPage = (template: string, locale: Locale): string => {
  const messages = dictionaries[locale];
  const withPaths = template.replaceAll('="./', '="../');
  const withLang = replaceTag(withPaths, /lang="en"/, `lang="${locale}"`);
  const withTitle = replaceTag(
    withLang,
    /<title>.*?<\/title>/,
    `<title>${escapeHtml(messages[META.TITLE])}</title>`,
  );
  return replaceTag(
    withTitle,
    /<meta name="description" content=".*?">/,
    `<meta name="description" content="${escapeHtml(messages[META.DESCRIPTION])}">`,
  );
};

export const renderPages = (template: string) =>
  locales.map((locale) => ({
    dir: assets.target.dir(locale),
    file: assets.target.html(locale),
    html: renderPage(template, locale),
  })
);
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

const renderPage = (template: string, locale: string): string => {
  if (!template.includes('lang="en"')) throw new Error('Template is missing: lang="en"');
  return template
    .replace('lang="en"', `lang="${locale}"`)
    .replaceAll('="./', '="../');
};

export const renderPages = (template: string) =>
  locales.map((locale) => ({
    dir: assets.target.dir(locale),
    file: assets.target.html(locale),
    html: renderPage(template, locale),
  }));
import { renderPages as renderLocalizedPages } from './build-locale-pages.ts';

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

export const assets = {
  source: {
    html: `${publicDir}/index.html`,
    css: `${publicDir}/global.css`,
  },
  target: {
    css: `${distDir}/global.css`,
  },
} as const;

export const renderPages = (template: string, siteUrl: string) =>
  renderLocalizedPages(template, siteUrl, prod.outDir);

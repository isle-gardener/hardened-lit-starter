import { pages, rootPrefix, type PageDefinition } from '../src/shared/pages.ts';
import { catalogs } from '../src/shared/system-messages/catalogs.ts';
import { locales, defaultLocale, type Locale } from '../src/shared/system-messages/supported-locales.ts';
import { escapeHtml, replaceTag, canonicalLink } from './page-meta.ts';

export { locales, defaultLocale };

interface PageTarget {
  siteUrl: string;
  locale: Locale;
  page: PageDefinition;
}

interface PageText {
  url: string;
  locale: Locale;
  title: string;
  description: string;
}

// ---- URLs and locale codes ----

// siteUrl comes from getSiteUrl(), which never ends with a slash.
export function pageUrl(siteUrl: string, locale: Locale, path = ''): string {
  return `${siteUrl}/${locale}/${path}`;
}

// Open Graph expects language_TERRITORY.
// No default case: a missing locale fails the type check.
function ogLocale(locale: Locale): string {
  switch (locale) {
    case 'en': return 'en_US';
    case 'zh-TW': return 'zh_TW';
  }
}

// ---- <head> tags ----

function alternateLink(hreflang: string, url: string): string {
  return `<link rel="alternate" hreflang="${hreflang}" href="${escapeHtml(url)}">`;
}

function seoLinks({ siteUrl, locale, page }: PageTarget): string {
  const urlFor = (code: Locale): string => pageUrl(siteUrl, code, page.path);
  const links = [
    canonicalLink(urlFor(locale)),
    ...locales.map((code) => alternateLink(code, urlFor(code))),
    alternateLink('x-default', urlFor(defaultLocale)),
  ];
  return links.map((link) => `  ${link}\n`).join('');
}

function metaProperty(property: string, content: string): string {
  return `  <meta property="${property}" content="${escapeHtml(content)}">\n`;
}

function openGraph({ url, locale, title, description }: PageText): string {
  return [
    metaProperty('og:type', 'website'),
    metaProperty('og:url', url),
    metaProperty('og:title', title),
    metaProperty('og:description', description),
    metaProperty('og:locale', ogLocale(locale)),
  ].join('');
}

// ---- One page ----

function getPageText({ siteUrl, locale, page }: PageTarget): PageText {
  const messages = catalogs.get(locale);
  if (!messages) throw new Error(`Missing dictionary for locale: ${locale}`);
  return {
    url: pageUrl(siteUrl, locale, page.path),
    locale,
    title: messages[page.titleKey],
    description: messages[page.descriptionKey],
  };
}

function renderPage(template: string, target: PageTarget): string {
  const { locale, page } = target;
  const text = getPageText(target);

  let html = template.replaceAll('="./', `="${rootPrefix(page.path)}`);
  // Match the <html> tag only, so hreflang="en" can never be mistaken for it.
  html = replaceTag(html, /<html lang="en">/, `<html lang="${locale}" data-page="${escapeHtml(page.name)}">`);
  html = replaceTag(html, /<title>.*?<\/title>/, `<title>${escapeHtml(text.title)}</title>`);
  html = replaceTag(
    html,
    /<meta name="description" content=".*?">/,
    `<meta name="description" content="${escapeHtml(text.description)}">`,
  );
  return replaceTag(html, /<\/head>/, `${seoLinks(target)}${openGraph(text)}</head>`);
}

// ---- All pages ----

interface RenderPagesOptions {
  template: string;
  siteUrl: string;
  outDir: string;
  pageList?: readonly PageDefinition[];
}

export interface RenderedPage {
  dir: string;
  file: string;
  html: string;
}

export function renderPages({
  template,
  siteUrl,
  outDir,
  pageList = pages,
}: RenderPagesOptions): RenderedPage[] {
  return locales.flatMap((locale) =>
    pageList.map((page) => {
      const folderSegments = page.path.split('/').filter(Boolean);
      const dir = [outDir, locale, ...folderSegments].join('/');
      const html = renderPage(template, { siteUrl, locale, page });
      return { dir, file: `${dir}/index.html`, html };
    }),
  );
}

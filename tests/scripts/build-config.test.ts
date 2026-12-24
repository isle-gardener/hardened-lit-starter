import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import { prod, renderPages } from '../../scripts/build-config.ts';
import { pageUrl, renderPages as renderLocalePages } from '../../scripts/build-locale-pages.ts';
import { defaultLocale, locales } from '../../src/shared/system-messages/supported-locales.ts';
import { SYS_KEYS, type MessageKey } from '../../src/shared/system-messages/keys.ts';
import { en } from '../../src/shared/system-messages/en/index.ts';
import { zhTW } from '../../src/shared/system-messages/zh-TW/index.ts';

const { META } = SYS_KEYS;

const dictionaries = new Map<string, Record<MessageKey, string>>(
  Object.entries({ en, 'zh-TW': zhTW }),
);

// A minimal template; the real one lives in public/index.html.
const template = [
  '<!doctype html>',
  '<html lang="en">',
  '<head>',
  '<title>Placeholder</title>',
  '<meta name="description" content="Placeholder">',
  '<link rel="stylesheet" href="./global.css" />',
  '<script type="module" src="./bundle.js"></script>',
  '</head>',
  '<body></body>',
  '</html>',
].join('\n');

const siteUrl = 'https://example.com/starter';
const pages = renderPages(template, siteUrl);

const htmlOf = (locale: (typeof locales)[number]): string => {
  const page = pages.find((p) => p.file === `${prod.outDir}/${locale}/index.html`);
  assert.ok(page, `${locale}: page not found`);
  return page.html;
};

void describe('Given a template and the supported locales', () => {
  void it('When rendering the pages, Then there is one page per locale', () => {
    assert.equal(pages.length, locales.length);
  });

  void it('When rendering the pages, Then each page is placed in its own locale folder', () => {
    assert.deepEqual(
      pages.map((p) => [p.dir, p.file]),
      locales.map((l) => [`${prod.outDir}/${l}`, `${prod.outDir}/${l}/index.html`]),
    );
  });
});

void describe('Given any rendered locale page', () => {
  for (const locale of locales) {
    void it(`When checking ${locale}, Then lang equals the locale code`, () => {
      assert.ok(htmlOf(locale).includes(`<html lang="${locale}" data-page="home">`));
    });

    void it(`When checking ${locale}, Then title and description come from its dictionary`, () => {
      const html = htmlOf(locale);
      const messages = dictionaries.get(locale);
      assert.ok(messages, `${locale}: dictionary not found`);
      assert.ok(html.includes(`<title>${messages[META.TITLE]}</title>`));
      assert.ok(
        html.includes(`<meta name="description" content="${messages[META.DESCRIPTION]}">`),
      );
    });

    void it(`When checking ${locale}, Then asset paths go up one level`, () => {
      const html = htmlOf(locale);
      assert.ok(!html.includes('="./'));
      assert.ok(html.includes('href="../global.css"'));
      assert.ok(html.includes('src="../bundle.js"'));
    });

    void it(`When checking ${locale}, Then canonical points to its own URL`, () => {
      assert.ok(htmlOf(locale).includes(`<link rel="canonical" href="${siteUrl}/${locale}/">`));
    });

    void it(`When checking ${locale}, Then hreflang lists every locale and x-default`, () => {
      const html = htmlOf(locale);
      for (const l of locales) {
        assert.ok(
          html.includes(`<link rel="alternate" hreflang="${l}" href="${siteUrl}/${l}/">`),
        );
      }
      assert.ok(
        html.includes(
          `<link rel="alternate" hreflang="x-default" href="${siteUrl}/${defaultLocale}/">`,
        ),
      );
    });
  }
});

void describe('Given a page in a nested folder', () => {
  const nested = {
    name: 'intro',
    path: 'docs/intro/',
    titleKey: SYS_KEYS.HOME.TITLE,
    descriptionKey: SYS_KEYS.HOME.TAGLINE,
  };
  const [page] = renderLocalePages({ template, siteUrl, outDir: prod.outDir, pageList: [nested] });

  void it('When rendering it, Then the folder, asset paths, URL and title follow the page', () => {
    assert.ok(page);
    assert.equal(page.file, `${prod.outDir}/en/docs/intro/index.html`);
    assert.ok(page.html.includes('src="../../../bundle.js"'));
    assert.ok(page.html.includes(`<link rel="canonical" href="${siteUrl}/en/docs/intro/">`));
    assert.ok(page.html.includes(`<title>${en[SYS_KEYS.HOME.TITLE]}</title>`));
    assert.ok(page.html.includes('data-page="intro"'));
  });

  void it('When building its absolute URL, Then it includes the locale and nested path', () => {
    assert.equal(pageUrl(siteUrl, 'en', nested.path), `${siteUrl}/en/docs/intro/`);
  });
});

void describe('Given a template missing a required tag', () => {
  void it('When rendering the pages, Then it throws', () => {
    const broken = [
      template.replace('lang="en"', ''),
      template.replace(/<title>.*?<\/title>/, ''),
      template.replace(/<meta name="description" content=".*?">/, ''),
      template.replace('</head>', ''),
    ];
    for (const html of broken) {
      assert.throws(() => renderPages(html, siteUrl), /Template is missing/);
    }
  });
});
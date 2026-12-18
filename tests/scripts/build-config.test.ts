import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import { locales, prod, renderPages } from '../../scripts/build-config.ts';
import { I18N_KEYS } from '../../src/shared/i18n/i18n-keys.ts';
import { en } from '../../src/shared/i18n/en/index.ts';
import { zhTW } from '../../src/shared/i18n/zh-TW/index.ts';

const { META } = I18N_KEYS;

const dictionaries = { en, 'zh-TW': zhTW } as const;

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

const pages = renderPages(template);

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
      assert.ok(htmlOf(locale).includes(`<html lang="${locale}">`));
    });

    void it(`When checking ${locale}, Then title and description come from its dictionary`, () => {
      const html = htmlOf(locale);
      const messages = dictionaries[locale];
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
  }
});

void describe('Given a template missing a required tag', () => {
  void it('When rendering the pages, Then it throws', () => {
    const broken = [
      template.replace('lang="en"', ''),
      template.replace(/<title>.*?<\/title>/, ''),
      template.replace(/<meta name="description" content=".*?">/, ''),
    ];
    for (const html of broken) {
      assert.throws(() => renderPages(html), /Template is missing/);
    }
  });
});
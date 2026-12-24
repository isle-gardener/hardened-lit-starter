import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import { renderSiteFiles } from '../../scripts/site.files.ts';
import { renderPages } from '../../scripts/build-locale-pages.ts';

const siteUrl = 'https://example.com';
const contentOf = (name: string): string =>
  renderSiteFiles(siteUrl, 'dist').find(({ file }) => file === `dist/${name}`)?.content ?? '';

void describe('Given a site URL', () => {
  void it('When rendering the root page, Then it redirects to the default locale', () => {
    assert.match(contentOf('index.html'), /url=\.\/en\//);
  });

  void it('When rendering the root page, Then the CSP blocks all resources, base URIs and form actions', () => {
    const policy = contentOf('index.html').match(/http-equiv="Content-Security-Policy" content="([^"]*)"/)?.[1] ?? '';
    assert.equal(policy, "default-src 'none'; base-uri 'none'; form-action 'none'");
    assert.doesNotMatch(policy, /script-src|unsafe-/);
  });

  void it('When rendering the sitemap, Then every locale page is listed', () => {
    assert.match(contentOf('sitemap.xml'), /https:\/\/example\.com\/en\//);
    assert.match(contentOf('sitemap.xml'), /https:\/\/example\.com\/zh-TW\//);
  });

  void it('When rendering robots.txt, Then it points to the sitemap', () => {
    assert.match(contentOf('robots.txt'), /Sitemap: https:\/\/example\.com\/sitemap\.xml/);
  });

  void it('When rendering locale pages, Then Open Graph tags are present', () => {
    const template = '<html lang="en"><head><title>t</title><meta name="description" content="d"></head></html>';
    for (const page of renderPages({ template, siteUrl, outDir: 'dist' })) {
      assert.match(page.html, /property="og:title"/);
    }
  });

  void it('When rendering locale pages, Then og:locale uses the language_TERRITORY format', () => {
    const template = '<html lang="en"><head><title>t</title><meta name="description" content="d"></head></html>';
    const pages = renderPages({ template, siteUrl, outDir: 'dist' });
    const htmlOf = (locale: string): string => pages.find(({ dir }) => dir === `dist/${locale}`)?.html ?? '';
    assert.match(htmlOf('en'), /property="og:locale" content="en_US"/);
    assert.match(htmlOf('zh-TW'), /property="og:locale" content="zh_TW"/);
  });
});

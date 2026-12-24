import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import { findPage, localeHref, pages, rootPrefix } from '../../src/shared/pages.ts';

void describe('Given the page registry', () => {
  void it('When checking the entries, Then names and paths are unique', () => {
    assert.equal(new Set(pages.map((p) => p.name)).size, pages.length);
    assert.equal(new Set(pages.map((p) => p.path)).size, pages.length);
  });

  void it('When checking the paths, Then each is empty or lowercase folders ending with a slash', () => {
    for (const { path } of pages) {
      const folders = path.split('/');
      assert.equal(folders.pop(), '');
      assert.ok(folders.every((folder) => /^[a-z0-9-]+$/.test(folder)), path);
    }
  });

  void it('When looking up an unknown name, Then the home page is returned', () => {
    assert.equal(findPage(undefined).name, 'home');
    assert.equal(findPage('missing').name, 'home');
  });

  void it('When calculating the root prefix for a nested page, Then it includes the locale and each nested folder', () => {
    assert.equal(rootPrefix(''), '../');
    assert.equal(rootPrefix('docs/intro/'), '../../../');
  });

  void it('When linking to another locale, Then the link keeps the same page', () => {
    assert.equal(localeHref('en', ''), '../en/');
    assert.equal(localeHref('en', 'about/'), '../../en/about/');
    assert.equal(localeHref('en', 'docs/intro/'), '../../../en/docs/intro/');
  });
});

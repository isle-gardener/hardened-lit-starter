import { afterEach, describe, it } from 'node:test';
import assert from 'node:assert/strict';
import { setLang, t } from '../../../src/shared/system-messages/translate.ts';
import { catalogs } from '../../../src/shared/system-messages/catalogs.ts';
import { locales } from '../../../src/shared/system-messages/supported-locales.ts';
import { en } from '../../../src/shared/system-messages/en/index.ts';

// t() relies on module-level state, so restore it after every case.
void afterEach(() => setLang('en'));

void describe('Given any supported locale', () => {
  for (const locale of locales) {
    const catalog = catalogs.get(locale);

    void it(`When checking ${locale}, Then its keys match the default dictionary`, () => {
      assert.ok(catalog, `${locale}: catalog not registered`);
      assert.deepEqual(Object.keys(catalog).sort(), Object.keys(en).sort());
    });

    void it(`When checking ${locale}, Then every message is a non-empty string`, () => {
      assert.ok(catalog, `${locale}: catalog not registered`);
      for (const [key, text] of Object.entries(catalog)) {
        assert.ok(text.trim().length > 0, `${locale}: ${key} is empty`);
      }
    });
  }
});

void describe('Given the current locale is zh-TW', () => {
  void it('When switching to unsupported fr-FR, Then it falls back to the default locale', () => {
    setLang('zh-TW');
    setLang('fr-FR');
    assert.equal(t('ui.loading'), en['ui.loading']);
  });
});

void describe('Given a message with a {displayName} placeholder', () => {
  void it('When displayName is passed, Then the placeholder is replaced', () => {
    const text = t('ui.welcome', { displayName: 'Alex' });
    assert.ok(text.includes('Alex'));
    assert.ok(!text.includes('{displayName}'));
  });

  void it('When no params are passed, Then the placeholder is kept', () => {
    assert.ok(t('ui.welcome').includes('{displayName}'));
  });
});

void describe('Given a key that does not exist', () => {
  void it('When t() is called, Then it returns the key itself', () => {
    const result: unknown = Reflect.apply(t, undefined, ['no.such.key']);
    assert.equal(result, 'no.such.key');
  });
});

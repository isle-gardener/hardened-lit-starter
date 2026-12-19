import { afterEach, describe, it } from 'node:test';
import assert from 'node:assert/strict';
import { setLang, t } from '../../../src/shared/system-messages/translate.ts';
import { en } from '../../../src/shared/system-messages/en/index.ts';
import { zhTW } from '../../../src/shared/system-messages/zh-TW/index.ts';

// t() relies on module-level state, so restore it after every case.
void afterEach(() => setLang('en'));

void describe('Given any supported locale', () => {
  void it('When comparing both dictionaries, Then their keys are identical', () => {
    assert.deepEqual(Object.keys(zhTW).sort(), Object.keys(en).sort());
  });

  for (const [lang, catalog] of Object.entries({ 'en': en, 'zh-TW': zhTW })) {
    void it(`When checking ${lang}, Then every message is a non-empty string`, () => {
      for (const [key, text] of Object.entries(catalog)) {
        assert.ok(text.trim().length > 0, `${lang}: ${key} is empty`);
      }
    });
  }
});

void describe('Given the current locale is zh-TW', () => {
  void it('When switching to unsupported fr-FR, Then it falls back to en-US', () => {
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

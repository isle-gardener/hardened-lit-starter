import { afterEach, describe, it } from 'node:test';
import assert from 'node:assert/strict';
import { getSiteUrl } from '../../scripts/site.env.ts';

const original = process.env['SITE_URL'];

// getSiteUrl reads process.env, so restore it after every case.
void afterEach(() => {
  if (original === undefined) delete process.env['SITE_URL'];
  else process.env['SITE_URL'] = original;
});

void describe('Given SITE_URL is not set', () => {
  void it('When reading the site URL, Then it throws', () => {
    delete process.env['SITE_URL'];
    assert.throws(() => getSiteUrl(), /SITE_URL is required/);
  });
});

void describe('Given SITE_URL does not use https', () => {
  void it('When reading the site URL, Then it throws', () => {
    process.env['SITE_URL'] = 'http://example.com';
    assert.throws(() => getSiteUrl(), /must start with https/);
  });
});

void describe('Given a valid SITE_URL', () => {
  void it('When it has a trailing slash, Then the slash is removed', () => {
    process.env['SITE_URL'] = 'https://example.com/';
    assert.equal(getSiteUrl(), 'https://example.com');
  });

  void it('When it has a sub path, Then the path is kept', () => {
    process.env['SITE_URL'] = 'https://example.com/starter/';
    assert.equal(getSiteUrl(), 'https://example.com/starter');
  });
});
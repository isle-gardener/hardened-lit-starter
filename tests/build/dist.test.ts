import { before, describe, it } from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, readdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { pages } from '../../src/shared/pages.ts';
import { locales } from '../../src/shared/system-messages/supported-locales.ts';

const distDir = 'dist';
const scannedExtensions = ['.js', '.css', '.html'];

// Detects well-known credential formats by prefix and length, not by validity.
const secretPatterns: Record<string, RegExp> = {
  'AWS access key': /AKIA[0-9A-Z]{16}/,
  'GitHub token': /gh[pousr]_[A-Za-z0-9]{36,}/,
  'private key block': /-----BEGIN [A-Z ]*PRIVATE KEY-----/,
};

const files: string[] = [];

void before(() => {
  assert.ok(existsSync(distDir), `${distDir}/ not found, run pnpm build first`);
  for (const entry of readdirSync(distDir, { recursive: true, encoding: 'utf8' })) {
    if (scannedExtensions.some((ext) => entry.endsWith(ext))) files.push(join(distDir, entry));
  }
  assert.ok(files.length > 0, `${distDir}/ has no build output`);
});

void describe('Given a production build output', () => {
  void it('When checking the page registry, Then every locale has every page', () => {
    for (const locale of locales) {
      for (const { path } of pages) {
        assert.ok(existsSync(join(distDir, locale, path, 'index.html')), `${locale}/${path} is missing`);
      }
    }
  });

  for (const [name, pattern] of Object.entries(secretPatterns)) {
    void it(`When scanning all files, Then no ${name} is present`, () => {
      for (const file of files) {
        assert.ok(!pattern.test(readFileSync(file, 'utf8')), `${name} found in ${file}`);
      }
    });
  }
});
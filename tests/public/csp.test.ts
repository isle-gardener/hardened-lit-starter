import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

const html = readFileSync('public/index.html', 'utf8');
const csp = /http-equiv="Content-Security-Policy" content="([^"]*)"/.exec(html)?.[1] ?? '';
const directives = csp.split(';').map((directive) => directive.trim());

void describe('Given the Content Security Policy in index.html', () => {
  void it('When scripts run, Then Trusted Types is required', () => {
    assert.ok(directives.includes("require-trusted-types-for 'script'"));
  });

  void it('When a policy is created, Then only lit-html is allowed', () => {
    assert.ok(directives.includes('trusted-types lit-html'));
  });
});
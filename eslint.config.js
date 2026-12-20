import js from '@eslint/js';
import { defineConfig } from 'eslint/config';
import lit from 'eslint-plugin-lit';
import security from 'eslint-plugin-security';
import tseslint from 'typescript-eslint';

const unsafeLitImports = [
  { name: 'lit/directives/unsafe-html.js', message: 'Do not use unsafeHTML; it bypasses Lit escaping. Bind values in templates instead.' },
  { name: 'lit/directives/unsafe-svg.js', message: 'Do not use unsafeSVG; it bypasses Lit escaping. Bind values in templates instead.' },
  { name: 'lit/static-html.js', message: 'Do not use unsafeStatic; it injects raw strings into templates. Use regular template bindings.' },
];

export default defineConfig(
  {
    ignores: ['dist/**', 'public/bundle.js*'],
  },
  {
    linterOptions: {
      noInlineConfig: true,
      reportUnusedDisableDirectives: 'error',
    },
  },
  js.configs.recommended,
  tseslint.configs.recommendedTypeChecked,
  security.configs.recommended,
  lit.configs['flat/recommended'],
  {
    languageOptions: {
      parserOptions: {
        projectService: true,
        tsconfigRootDir: import.meta.dirname,
      },
    },
    rules: {
      'no-eval': 'error',
      'no-implied-eval': 'error',
      'no-new-func': 'error',
      'no-restricted-properties': [
        'error',
        { property: 'innerHTML', message: 'Do not assign to innerHTML; use Lit template bindings, which escape values automatically.' },
        { property: 'outerHTML', message: 'Do not use outerHTML; use Lit template bindings instead.' },
        { property: 'insertAdjacentHTML', message: 'Do not use insertAdjacentHTML; use Lit template bindings instead.' },
        { object: 'document', property: 'write', message: 'Do not use document.write; render through Lit templates instead.' },
        { object: 'document', property: 'writeln', message: 'Do not use document.writeln; render through Lit templates instead.' },
      ],
      'no-restricted-imports': ['error', { paths: unsafeLitImports }],
      '@typescript-eslint/ban-ts-comment': [
        'error',
        {
          'ts-expect-error': true,
          'ts-ignore': true,
          'ts-nocheck': true,
          'ts-check': false,
        },
      ],
      '@typescript-eslint/no-unsafe-type-assertion': 'error',
    },
  },
  // Outside each module, import only through its entry point.
  {
    files: ['src/**/*.ts', 'scripts/**/*.ts'],
    ignores: [
      'src/shared/system-messages/**',
      'src/shared/locales/**',
      'scripts/build-locale-pages.ts',
    ],
    rules: {
      'no-restricted-imports': [
        'error',
        {
          paths: unsafeLitImports,
          patterns: [
            {
              group: ['**/system-messages/**', '!**/system-messages/index.ts'],
              message: 'Import from src/shared/system-messages/index.ts instead.',
            },
            {
              group: ['**/locales/**', '!**/locales/index.ts'],
              message: 'Import from src/shared/locales/index.ts instead.',
            },
          ],
        },
      ],
    },
  },
  {
    files: ['eslint.config.js'],
    extends: [tseslint.configs.disableTypeChecked],
  },
  // Build-output scan reads paths from the build output directory, never from external input.
  {
    files: ['tests/build/**/*.ts'],
    rules: { 'security/detect-non-literal-fs-filename': 'off' },
  },
  // Build scripts read and write paths from build-config constants, never from external input.
  {
    files: ['scripts/**/*.ts'],
    rules: { 'security/detect-non-literal-fs-filename': 'off' },
  },
);
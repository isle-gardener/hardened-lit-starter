# Copilot Instructions

🌐 **English** | [臺灣正體中文](../docs/copilot-instructions.zh-TW.md)

> Maintainer preferences. If you created your repo from this template, edit or delete this file.

Follow [`AGENTS.md`](../AGENTS.md) for permissions, dependencies, security and Git rules. This file adds project conventions only and does not override it.

## Before Changes

- Read `AGENTS.md`, `CONTRIBUTING.md`, `docs/guides/architecture.md` and `docs/guides/guardrails.md`.
- Use the existing project structure and patterns. Do not introduce a framework or build system.
- Make focused changes that preserve existing behavior.

## Code

- Use Lit 3 components, Lit decorators and default template bindings.
- Keep application code in `src/`, build scripts in `scripts/`, static assets in `public/`, and mirrored tests in `tests/`.
- Import system messages and locales only through their `index.ts` entry points.
- Do not use unsafe APIs such as `unsafeHTML`, `innerHTML` or `eval`.
- Do not use `eslint-disable`, TypeScript suppression comments, or type assertions that bypass type checking.

## Components and UI

- Prefer small, reusable components with explicit properties.
- Put custom component styles in a neighboring `*.styles.ts` file.
- Add user-facing text to the system message catalogs instead of hard-coding it.
- Preserve responsive behavior and accessibility patterns.

## Testing

- Add or update tests for behavior changes, using `node:test` and Given / When / Then names.
- Run the smallest relevant test first, then `pnpm check` and `pnpm test` before asking to commit.
- Run `pnpm build` when build behavior or output is affected. It requires `SITE_URL` (see `.env.development.example`).

## Collaboration

- Work on only one branch at a time.
- When citing a rule, include the filename, section number and a brief description.
- Use Taiwan Traditional Chinese and Taiwan terminology when talking with the maintainer.

## Commits and Pull Requests

- Write the commit subject in English and the body in Traditional Chinese (Taiwan).
- Write the body as bullet points covering each change's purpose, use case or affected scenario.
- Write PR descriptions in Traditional Chinese (Taiwan).
- Prefer squash and merge. Use rebase and merge when the commits record important steps worth preserving.

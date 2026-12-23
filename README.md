# Hit-Agent-Guardrails

🌐 **English** | [臺灣正體中文](docs/README.zh-TW.md)

**Let AI write the code. Keep the security baseline in place.**

A front-end template built with [Lit](https://lit.dev/) and TypeScript, with container isolation, package controls, browser protections and AI collaboration rules already set up.

[![CI](https://github.com/isle-gardener/lit-agent-guardrails/actions/workflows/ci.yml/badge.svg)](https://github.com/isle-gardener/lit-agent-guardrails/actions/workflows/ci.yml)
[![CodeQL](https://github.com/isle-gardener/lit-agent-guardrails/actions/workflows/codeql.yml/badge.svg)](https://github.com/isle-gardener/lit-agent-guardrails/actions/workflows/codeql.yml)
[![License: MIT](https://img.shields.io/github/license/isle-gardener/lit-agent-guardrails)](LICENSE)
[![Release](https://img.shields.io/github/v/release/isle-gardener/lit-agent-guardrails)](https://github.com/isle-gardener/lit-agent-guardrails/releases)
[![OpenSSF Best Practices](https://www.bestpractices.dev/projects/18019/badge)](https://www.bestpractices.dev/en/projects/18019/passing)
[![OpenSSF Baseline](https://www.bestpractices.dev/projects/18019/baseline)](https://www.bestpractices.dev/en/projects/18019/baseline-2)

## Why Use It

An AI agent can install a package and change your code in seconds. Do you check every step?

You don't need to read a whole security guide first. Start from a project with safer defaults.

| Your concern | What the template already does |
| :--- | :--- |
| Installing a freshly published, compromised package | No installs until 7 days after release, exact version pinning, no trust downgrades |
| Scripts running during package installation | Install scripts are allowed for esbuild only |
| Too many dependencies to review | `lit` is the only direct runtime dependency |
| Cross-site scripting (XSS) | Strict CSP and Trusted Types |
| AI or dev tools affecting your machine | Dev Container runs as non-root with all capabilities dropped |
| AI following instructions hidden in issues or web pages | `AGENTS.md` requires external content to be treated as untrusted data |
| AI installing packages, committing or pushing on its own | `AGENTS.md` requires maintainer approval first |
| Secrets ending up in build output | A test scans `dist/` for common secret formats |
| Faulty code reaching `main` | Automated checks with CI and CodeQL |

See [Guardrails](docs/guides/guardrails.md) for the full list.

## Quick Start

**Requirements:**

- Docker or Podman (for Podman, set `dev.containers.dockerPath` to `podman` in VS Code)
- Visual Studio Code
- Dev Containers extension

### Local Development

1. Click **Use this template** to create your own repo
2. Clone the repo to your machine
3. Open the folder in VS Code
4. Run **Reopen in Container** and wait for dependencies to install
5. Run `pnpm dev` inside the container
6. Open http://127.0.0.1:8000

### Production Build

1. Copy `.env.development.example` to `.env.development`
2. Set `SITE_URL`
3. Run `pnpm build`

For GitHub Actions setup, see [Architecture](docs/guides/architecture.md#site-url).

## Commands

In the order you would run them:

| Command | Description |
| :--- | :--- |
| `pnpm dev` | Build and start the dev server at `127.0.0.1:8000` (no locale pages) |
| `pnpm check` | Type check and ESLint |
| `pnpm build` | Build to `dist/` (requires `SITE_URL`) |
| `pnpm preview` | Preview the build with language switching at http://127.0.0.1:8001/en/ |
| `pnpm test` | Unit tests |

Run individually:

| Command | Description |
| :--- | :--- |
| `pnpm typecheck` | TypeScript type check only |
| `pnpm lint` | ESLint only |
| `pnpm test:report` | Unit tests with a JUnit report in `docs/test-reports/` |

## Two Things to Do After Creating Your Repo

1. Set up protection rules for `main` in your repo (they are not copied from the template)
2. On the [template repo](https://github.com/isle-gardener/lit-agent-guardrails), select **Watch > Custom > Releases** to get notified of new versions. See [Releases](https://github.com/isle-gardener/lit-agent-guardrails/releases) for changes

The template reduces risk, but you should still review AI-generated code.

## For AI Agents

Before changing code, read the [Agent Guidelines](AGENTS.md), then see [Guardrails](docs/guides/guardrails.md) and [Architecture](docs/guides/architecture.md) as needed.

## Contributing

Help make the guardrails stronger. See [Contributing](CONTRIBUTING.md).

## License

[MIT](LICENSE)

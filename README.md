# Hardened-Lit-Starter

🌐 **English** | [臺灣正體中文](docs/README.zh-TW.md)

A minimal, security-first starter built with [Lit](https://lit.dev/) and TypeScript

[![CI](https://github.com/isle-gardener/hardened-lit-starter/actions/workflows/ci.yml/badge.svg)](https://github.com/isle-gardener/hardened-lit-starter/actions/workflows/ci.yml)
[![CodeQL](https://github.com/isle-gardener/hardened-lit-starter/actions/workflows/codeql.yml/badge.svg)](https://github.com/isle-gardener/hardened-lit-starter/actions/workflows/codeql.yml)
[![License: MIT](https://img.shields.io/github/license/isle-gardener/hardened-lit-starter)](LICENSE)
[![OpenSSF Best Practices](https://www.bestpractices.dev/projects/18019/badge)](https://www.bestpractices.dev/en/projects/18019/passing)
[![OpenSSF Baseline](https://www.bestpractices.dev/projects/18019/baseline)](https://www.bestpractices.dev/en/projects/18019/baseline-2)


## Features

- **Tech stack**:
    - Lit 3 + TypeScript (strict mode), bundled with esbuild
- **Package security**:
    - Third-party packages are kept to a minimum
    - Dependencies pinned to exact versions; packages must be at least 7 days old to install
    - Fetched from the npm registry with pnpm; CI does not allow changes to `pnpm-lock.yaml`
    - Install scripts disabled, except for esbuild
    - Updates and vulnerabilities tracked with Dependabot and `pnpm audit`
- **Content security**:
    - Strict Content Security Policy (CSP) to block unauthorized inline scripts
    - Trusted Types enforced to block XSS from raw HTML string injection
- **Code quality**: ESLint with type-aware, `security`, and `lit` rules
- **Dev environment**: Runs as non-root with all Linux capabilities dropped; processes cannot gain higher privileges at runtime


## How It Works

```mermaid
flowchart TD
  N[npm registry] -->|packages| P[pnpm]
  Dev[Developer] -->|source, SITE_URL| B[esbuild script]
  P -->|dependencies| B
  B -->|build output| D[dist/]
  D -->|serve| S[Dev server]
  U[User] -->|open page| Br[Browser: Lit app]
  S -->|HTML, JS, CSP| Br
```
GitHub Actions runs checks, tests, and the build on pushes and
pull requests to `main`.


## Releases

See [Releases](https://github.com/isle-gardener/hardened-lit-starter/releases) for changes in each version.

> [!IMPORTANT]
> Repos created from this template are not updated or notified automatically. To get notified of new releases, [watch the template repository](https://github.com/isle-gardener/hardened-lit-starter): **Watch > Custom > Releases**.


## Getting Started

**Requirements:**

- Docker or Podman
  - Set `"dev.containers.dockerPath": "podman"` | `"docker"` in VS Code
- Visual Studio Code 
- Dev Containers extension

**Steps:**

1. Click **Use this template** to create your own repo, then clone it
2. Open this repo in VS Code
3. Run **Reopen in Container** to reopen the project in the container
4. Dependencies install automatically; please wait
5. Copy `.env.development.example` to `.env.development`
6. Run `pnpm dev`, then open http://127.0.0.1:8000


## Site URL

Production builds (`pnpm build`) require `SITE_URL`, the public origin of your site, for example `https://example.com`. It is used for the canonical and hreflang links in each page. `pnpm dev` does not need it.

- **Local**: `.env.development.example` already contains a sample value; replace it with your own address before you deploy.
- **GitHub Actions**: add `SITE_URL` under **Settings > Secrets and variables > Actions > Variables**. Repository variables are not copied when you use this template, so add it to your own repo before the first CI run.


## Commands

| Command          | Description                                        |
| ---------------- | -------------------------------------------------- |
| `pnpm dev`       | Build and start the dev server on `127.0.0.1:8000` |
| `pnpm build`     | Build and output to `dist/`  (requiresSITE_URL)    |
| `pnpm typecheck` | Run the TypeScript type check                      |
| `pnpm lint`      | Run ESLint                                         |
| `pnpm check`     | Run the type check and ESLint                      |
| `pnpm test`      | Run the unit tests                                 |
| `pnpm test:report` | Run the unit tests and write a JUnit report to `docs/test-reports/` |


## Contributing

See [CONTRIBUTING](CONTRIBUTING.md).


## License

[MIT](LICENSE)

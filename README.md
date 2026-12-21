# Hardened-Lit-Starter

🌐 **English** | [臺灣正體中文](docs/README.zh-TW.md)

A zero-trust, sandboxed starter built with [Lit](https://lit.dev/) and TypeScript — providing deterministic guardrails for AI-assisted frontend development.

[![CI](https://github.com/isle-gardener/hardened-lit-starter/actions/workflows/ci.yml/badge.svg)](https://github.com/isle-gardener/hardened-lit-starter/actions/workflows/ci.yml)
[![CodeQL](https://github.com/isle-gardener/hardened-lit-starter/actions/workflows/codeql.yml/badge.svg)](https://github.com/isle-gardener/hardened-lit-starter/actions/workflows/codeql.yml)
[![License: MIT](https://img.shields.io/github/license/isle-gardener/hardened-lit-starter)](LICENSE)
[![OpenSSF Best Practices](https://www.bestpractices.dev/projects/18019/badge)](https://www.bestpractices.dev/en/projects/18019/passing)
[![OpenSSF Baseline](https://www.bestpractices.dev/projects/18019/baseline)](https://www.bestpractices.dev/en/projects/18019/baseline-2)


Letting AI agents write code shouldn't mean risking supply-chain poisoning, DOM XSS, or runaway shell commands. This template wraps a minimal, zero-glue **Lit 3 + TypeScript + esbuild** stack inside four layers of guardrails:

| Guardrail | Protection | Mechanism |
| :--- | :--- | :--- |
| **1. Sandbox** | Rootless container isolation | Non-root user, `--cap-drop=ALL`, `no-new-privileges`, SHA256-pinned base image (Docker & Podman). |
| **2. Supply Chain** | Zero-day package defense | Single runtime dependency (`lit`), exact versions, 7-day release cooldown, `no-downgrade` trust policy. |
| **3. Runtime & Lint** | DOM XSS immunity | Strict CSP (`default-src 'none'`), Trusted Types (`lit-html` only), zero `eslint-disable` (`noInlineConfig`). |
| **4. AI Governance** | Agent privilege control | `AGENTS.md` prompt-injection defenses, maintainer approval for high-risk actions, and automated secret scanning on `dist/`. |


## AI Agent Entry Point

Start with [AGENTS.md](AGENTS.md) for collaboration rules, then consult [Guardrails](docs/guides/guardrails.md) and [Architecture](docs/guides/architecture.md) before changing code.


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
6. Set `SITE_URL` before running `pnpm build` — not needed for `pnpm dev` (see [Architecture](docs/guides/architecture.md#site-url) for GitHub Actions)
7. Run `pnpm dev`, then open http://127.0.0.1:8000


**Quick setup inside the container (for terminal / AI agents):**

```bash
pnpm install --frozen-lockfile
cp .env.development.example .env.development
# Update SITE_URL in .env.development before running pnpm build
pnpm dev
```


## Commands

| Command          | Description                                        |
| ---------------- | -------------------------------------------------- |
| `pnpm dev`       | Build and start the dev server on `127.0.0.1:8000` |
| `pnpm build`     | Build and output to `dist/`  (requires `SITE_URL`)    |
| `pnpm typecheck` | Run the TypeScript type check                      |
| `pnpm lint`      | Run ESLint                                         |
| `pnpm check`     | Run the type check and ESLint                      |
| `pnpm test`      | Run the unit tests                                 |
| `pnpm test:report` | Run the unit tests and write a JUnit report to `docs/test-reports/` |


## Contributing

See [CONTRIBUTING](CONTRIBUTING.md).


## License

[MIT](LICENSE)

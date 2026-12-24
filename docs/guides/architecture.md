# Architecture

🌐 **English** | [臺灣正體中文](./architecture.zh-TW.md) | [Back to README](../../README.md)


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


## Site URL

Production builds (`pnpm build`) require `SITE_URL`, the public origin of your site, for example `https://example.com`. It is used for the canonical and hreflang links in each page. The build also uses it to write the root redirect (`index.html`), `sitemap.xml`, and `robots.txt` to `dist/`. `pnpm dev` does not need it.

- **Local**: `.env.development.example` already contains a sample value; replace it with your own address before you deploy.
- **GitHub Actions**: add `SITE_URL` under **Settings > Secrets and variables > Actions > Variables**. Repository variables are not copied when you use this template, so add it to your own repo before the first CI run.

<details>
<summary>Project Structure & Key Configuration Paths</summary>

```text
.
├── .devcontainer/          # Non-root container config (devcontainer.json, Dockerfile, podman/)
├── .github/                # CI, CodeQL, Scorecard workflows & dependabot.yml
├── docs/                   # Guides, test specs/reports, and zh-TW documentation
├── public/                 # Static HTML template (index.html) and global styles
├── scripts/                # Build pipeline (esbuild.config.ts, build-locale-pages.ts, site.env.ts, site.files.ts)
├── src/                    # Lit 3 application source (app-root.ts, components/, pages/)
│   └── shared/             # Locales (locales/) and system messages (system-messages/), page registry (pages.ts)
├── tests/                  # Unit tests (node:test)
├── AGENTS.md               # AI agent permissions, commit rules, and prompt-injection guardrails
├── eslint.config.js        # Type-aware, Lit, and security lint rules (noInlineConfig)
├── pnpm-workspace.yaml     # 7-day release cooldown and install-script allowlist
└── tsconfig.json           # Strict TypeScript configuration
```

</details>

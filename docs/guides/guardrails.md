# Guardrails

🌐 **English** | [臺灣正體中文](./guardrails.zh-TW.md) | [Back to README](../../README.md)

- **Package security**:
    - Third-party packages are kept to a minimum
    - Dependencies pinned to exact versions; packages must be at least 7 days old to install
    - The cooldown reduces risk but cannot stop malicious packages that stay undetected for more than 7 days
    - Fetched from the npm registry with pnpm; CI does not allow changes to `pnpm-lock.yaml`
    - Install scripts disabled, except for esbuild
    - Updates and vulnerabilities tracked with Dependabot and `pnpm audit`
- **Content security**:
    - Strict Content Security Policy (CSP) to block unauthorized inline scripts
    - Trusted Types enforced to block XSS from raw HTML string injection
- **Code quality**: ESLint with type-aware, `security`, and `lit` rules
- **Dev environment**: Runs as non-root with all Linux capabilities dropped; processes cannot gain higher privileges at runtime

> [!NOTE]
> If you use this template in a **private repository**, set `publish_results: false` and `fail_on_publish_error: false` in `.github/workflows/scorecard.yml` so the Scorecard workflow does not fail on public result uploads.

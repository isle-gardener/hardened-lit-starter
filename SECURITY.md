# Security Policy

🌐 **English** | [臺灣正體中文](docs/SECURITY.zh-TW.md)

## Supported Versions

This is a template repository. Only the latest state of the `main` branch is supported.

## Reporting a Vulnerability

Do not disclose vulnerability details in public GitHub issues to prevent exploitation before a fix is available.

Use GitHub's private vulnerability reporting feature: [Report a vulnerability](../../security/advisories/new). For instructions, see [Privately reporting a security vulnerability](https://docs.github.com/en/code-security/security-advisories/guidance-on-reporting-and-writing-information-about-vulnerabilities/privately-reporting-a-security-vulnerability).

Please include the following information where possible:

- Vulnerability type and affected files or dependencies, including their versions
- Steps to reproduce the issue or a proof of concept (PoC)
- Potential impact

Reports are acknowledged and assessed within 14 days, and confirmed vulnerabilities will be addressed promptly.

## Scope

- In scope: code and configuration maintained in this repository.
- Out of scope: vulnerabilities in upstream dependencies (e.g., `lit`). Please report these directly to the respective upstream projects.


## Security Assessment

Last reviewed: 2026-12-13

| Risk | Impact | Mitigation |
| --- | --- | --- |
| Malicious or vulnerable dependency | High | Exact versions, 7-day delay, restricted install scripts, Dependabot, `pnpm audit` |
| Cross-site scripting (XSS) | High | Strict CSP, Trusted Types |
| CI/CD compromise | High | Least-privilege permissions, actions pinned to commit SHA, CodeQL |
| Leaked secrets | High | Secret scanning push protection |

# Contributing

🌐 **English** | [臺灣正體中文](docs/CONTRIBUTING.zh-TW.md)

## 1. Getting Started

Read the [README](README.md) for development environment setup and license information.

## 2. Reporting Issues

- Bugs and feature suggestions: open an Issue.
- Security vulnerabilities: do not open a public Issue. See [SECURITY](SECURITY.md).

## 3. Before You Commit

Run the following commands locally before committing:

`pnpm check`  
`pnpm test`

Do not bypass checks (e.g., using `--no-verify`).

## 4. Testing

When you add major new functionality, add automated tests for it. Tests live in `tests/`, mirroring `src/`. Use `node:test` and Given / When / Then test names.

## 5. Git Workflow

- To contribute to this template, fork it and open a PR against `main`.
- Commit messages: follow [Conventional Commits](https://www.conventionalcommits.org/), using the format `type(scope): subject`.
- PR title: follow the commit message format.
- Automated checks: every PR runs CI and CodeQL code scanning. All required checks must pass before merging.


## 6. Maintainers

This project is currently maintained solely by the repository owner:

- Scope: Settings, Secrets and variables, Security Advisories, Releases
- Responsibilities: review, merge, release, dependency updates,
  vulnerability reports

Dependabot only opens update PRs. Interested in helping maintain
this project? Open an issue
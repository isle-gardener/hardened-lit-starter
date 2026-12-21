# Hardened-Lit-Starter

🌐 [English](../README.md) | **臺灣正體中文**

以 [Lit](https://lit.dev/) 與 TypeScript 建立的零信任安全隔離樣板——為 AI 輔助前端開發打造確定性的安全柵欄

[![CI](https://github.com/isle-gardener/hardened-lit-starter/actions/workflows/ci.yml/badge.svg)](https://github.com/isle-gardener/hardened-lit-starter/actions/workflows/ci.yml)
[![CodeQL](https://github.com/isle-gardener/hardened-lit-starter/actions/workflows/codeql.yml/badge.svg)](https://github.com/isle-gardener/hardened-lit-starter/actions/workflows/codeql.yml)
[![License: MIT](https://img.shields.io/github/license/isle-gardener/hardened-lit-starter)](../LICENSE)
[![OpenSSF Best Practices](https://www.bestpractices.dev/projects/18019/badge)](https://www.bestpractices.dev/en/projects/18019/passing)
[![OpenSSF Baseline](https://www.bestpractices.dev/projects/18019/baseline)](https://www.bestpractices.dev/en/projects/18019/baseline-2)

由 AI Agent 自動寫程式，不代表要承擔供應鏈投毒、DOM XSS 漏洞或終端機失控的風險。本樣板採用精簡、零冗餘相依的 **Lit 3 + TypeScript + esbuild** 技術架構，並透過四道安全柵欄防護：


## 安全柵欄

| 安全柵欄 | 防護目標 | 運作機制 |
| :--- | :--- | :--- |
| **1. 沙箱隔離** | 無 root 容器隔離 | Non-root 使用者、`--cap-drop=ALL`、`no-new-privileges`、基礎映像檔鎖定 SHA256 雜湊值（支援 Docker 與 Podman）。 |
| **2. 供應鏈防護** | 零時差惡意套件防護 | 執行期僅含單一官方相依套件（`lit`）、精確版本鎖定、新套件發布 7 天冷卻期、禁止信任度降級（`no-downgrade`）。 |
| **3. 執行期與靜態檢查** | DOM XSS 防護 | 嚴格 CSP（`default-src 'none'`）、強制 Trusted Types（僅白名單放行 `lit-html`）、禁止行內規則覆寫（`noInlineConfig`）。 |
| **4. AI 治理規範** | Agent 權限控管 | `AGENTS.md` 防止提示詞注入、高風險操作須經維護者同意，以及針對 `dist/` 建置產物的自動化金鑰洩漏掃描。 |


## AI Agent 閱讀入口

修改程式碼前，請先閱讀 [AI 助理守則](AGENTS.zh-TW.md) 確認協作規範，再依需求參閱[安全柵欄](guides/guardrails.zh-TW.md)與[架構說明](guides/architecture.zh-TW.md)。


## 版本紀錄

各版本差異請見 [Releases](https://github.com/isle-gardener/hardened-lit-starter/releases)。

> [!IMPORTANT]
> 由本樣板建立的 repo 不會自動更新，也不會主動通知你。要接收新版通知，請到[樣板 repo](https://github.com/isle-gardener/hardened-lit-starter) 選 **Watch > Custom > Releases**。


## 快速開始

**環境需求：**

- Docker or Podman
  - 在 VS Code 中設定 `"dev.containers.dockerPath": "podman"` | `"docker"`
- Visual Studio Code
- Dev Containers 擴充套件

**啟動步驟：**

1. 點選 **Use this template** 建立自己的 repo，再 clone 到本機
2. 使用 VS Code 開啟此 repo
3. 執行 **Reopen in Container** 在容器中重新開啟
4. 相依性套件會自動安裝，請稍待
5. 將 `.env.development.example` 複製為 `.env.development`
6. 執行 `pnpm build` 前請先設定 `SITE_URL`，僅執行 `pnpm dev` 本機開發則無需修改（GitHub Actions 設定請參閱[架構說明](guides/architecture.zh-TW.md#網站網址)）

7. 執行 `pnpm dev`，再開啟 http://127.0.0.1:8000


**容器內終端機快速初始化（適合 CLI / AI Agent 直接執行）：**

```bash
pnpm install --frozen-lockfile
cp .env.development.example .env.development
# 執行 pnpm build 前，請先在 .env.development 設定 SITE_URL
pnpm dev
```


## 常用指令

| 指令             | 說明                                 |
| ---------------- | ----------------------------------- |
| `pnpm dev`       | 建置並啟動開發伺服器 `127.0.0.1:8000` |
| `pnpm build`     | 建置並輸出至 `dist/` (需要 `SITE_URL` )  |
| `pnpm typecheck` | 執行 TypeScript 型別檢查             |
| `pnpm lint`      | 執行 ESLint                         |
| `pnpm check`     | 執行型別檢查與 ESLint                |
| `pnpm test`      | 執行單元測試                         |
| `pnpm test:report` | 執行單元測試，並輸出 JUnit 報告至 `docs/test-reports/` |


## 參與貢獻

請參閱 [參與貢獻](CONTRIBUTING.zh-TW.md)


## 授權

[MIT](../LICENSE)

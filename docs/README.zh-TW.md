# Hardened-Lit-Starter

🌐 [English](../README.md) | **臺灣正體中文**

以 [Lit](https://lit.dev/) 與 TypeScript 建立的最小化樣板，採用安全性優先的設計

[![CI](https://github.com/isle-gardener/hardened-lit-starter/actions/workflows/ci.yml/badge.svg)](https://github.com/isle-gardener/hardened-lit-starter/actions/workflows/ci.yml)
[![CodeQL](https://github.com/isle-gardener/hardened-lit-starter/actions/workflows/codeql.yml/badge.svg)](https://github.com/isle-gardener/hardened-lit-starter/actions/workflows/codeql.yml)
[![License: MIT](https://img.shields.io/github/license/isle-gardener/hardened-lit-starter)](../LICENSE)
[![OpenSSF Best Practices](https://www.bestpractices.dev/projects/18019/badge)](https://www.bestpractices.dev/en/projects/18019/passing)
[![OpenSSF Baseline](https://www.bestpractices.dev/projects/18019/baseline)](https://www.bestpractices.dev/en/projects/18019/baseline-2)

## 特色

- **技術架構**：
    - Lit 3 + TypeScript 嚴格模式，使用 esbuild Bundling
- **套件安全**：
    - 盡量少用第三方套件
    - 相依性套件鎖定精確版本號，至少發佈 7 天後才可安裝
    - 以 pnpm 從 npm registry 取得，CI 不允許變動 `pnpm-lock.yaml`
    - 停用套件安裝時自動執行的腳本 (Install Scripts)，僅允許 esbuild 執行
    - 以 Dependabot 與 `pnpm audit` 追蹤更新及漏洞
- **內容安全**：
    - 嚴格的內容安全政策 (CSP)，阻擋未授權的 inline script
    - 啟用 Trusted Types，阻擋以字串直接寫入 HTML 造成的 XSS
- **程式碼品質**：ESLint 啟用型別資訊, `security` 與 `lit` 規則
- **開發環境**：以非 root 執行並移除所有系統權限 (capabilities)，限制 Process 在執行期間取得比目前更高的權限


## 運作方式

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
推送或對 `main` 提交 PR 時，由 GitHub Actions 執行檢查、測試與建置。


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
6. 執行 `pnpm dev`，再開啟 http://127.0.0.1:8000


## 網站網址

正式建置 (`pnpm build`) 需要 `SITE_URL`，也就是網站對外的網址，例如 `https://example.com`，用於每個頁面的 `canonical` 與 `hreflang` 連結。`pnpm dev` 不需要。

- **本機**：`.env.development.example` 已有範例值，佈署前請改成你自己的網址。
- **GitHub Actions**：到 **Settings > Secrets and variables > Actions > Variables** 新增 `SITE_URL`。使用樣板建立 repo 時，repository variable 不會一併複製，請在第一次 CI 執行前先加上。


## 常用指令

| 指令             | 說明                                 |
| ---------------- | ----------------------------------- |
| `pnpm dev`       | 建置並啟動開發伺服器 `127.0.0.1:8000` |
| `pnpm build`     | 建置並輸出至 `dist/` (需要SITE_URL)  |
| `pnpm typecheck` | 執行 TypeScript 型別檢查             |
| `pnpm lint`      | 執行 ESLint                         |
| `pnpm check`     | 執行型別檢查與 ESLint                |
| `pnpm test`      | 執行單元測試                         |
| `pnpm test:report` | 執行單元測試，並輸出 JUnit 報告至 `docs/test-reports/` |


## 參與貢獻

請參閱 [參與貢獻](CONTRIBUTING.zh-TW.md)


## 授權

[MIT](../LICENSE)

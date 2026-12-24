# 架構說明

🌐 [English](./architecture.md) | **臺灣正體中文** | [回首頁](../README.zh-TW.md)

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
推送到 main，或對 main 提交 PR 時，由 GitHub Actions 執行檢查、測試與建置。

## 網站網址

正式建置 (`pnpm build`) 需要 `SITE_URL`，也就是網站對外的網址，例如 `https://example.com`，用於每個頁面的 `canonical` 與 `hreflang` 連結。建置也會依此網址在 `dist/` 產出根目錄轉址頁 (`index.html`)、`sitemap.xml` 與 `robots.txt`。`pnpm dev` 不需要。

- **本機**：`.env.development.example` 已有範例值，部署前請改成你自己的網址。
- **GitHub Actions**：到 **Settings > Secrets and variables > Actions > Variables** 新增 `SITE_URL`。使用樣板建立 repo 時，repository variable 不會一併複製，請在第一次 CI 執行前先加上。

<details>
<summary>專案目錄結構與關鍵設定位置</summary>

```text
.
├── .devcontainer/          # 非 root 容器設定（devcontainer.json、Dockerfile、podman/）
├── .github/                # CI、CodeQL、Scorecard 工作流程與 dependabot.yml
├── docs/                   # 開發指南、測試規格與報告、臺灣正體中文文件
├── public/                 # 靜態 HTML 樣板（index.html）與全域樣式
├── scripts/                # 建置流程（esbuild.config.ts、build-locale-pages.ts、site.env.ts、site.files.ts）
├── src/                    # Lit 3 應用程式原始碼（app-root.ts、components/、pages/）
│   └── shared/             # 語系 (locales/) 與系統訊息 (system-messages/)、頁面清單 (pages.ts)
├── tests/                  # 單元測試（node:test）
├── AGENTS.md               # AI Agent 執行權限、Commit 規範與防護提示詞注入
├── eslint.config.js        # 嚴格型別、Lit 與資安靜態檢查規則（noInlineConfig）
├── pnpm-workspace.yaml     # 新套件 7 天冷卻期與安裝腳本白名單
└── tsconfig.json           # 嚴格模式 TypeScript 設定
```

</details>

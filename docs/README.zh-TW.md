# Lit-Agent-Guardrails

🌐 [English](../README.md) | **臺灣正體中文**

**讓 AI 放手寫程式，安全底線由樣板先守著。**

以 [Lit](https://lit.dev/) 與 TypeScript 建立的前端樣板，把容器隔離、套件管制、瀏覽器防護與 AI 協作守則預先設定好。

[![CI](https://github.com/isle-gardener/lit-agent-guardrails/actions/workflows/ci.yml/badge.svg)](https://github.com/isle-gardener/lit-agent-guardrails/actions/workflows/ci.yml)
[![CodeQL](https://github.com/isle-gardener/lit-agent-guardrails/actions/workflows/codeql.yml/badge.svg)](https://github.com/isle-gardener/lit-agent-guardrails/actions/workflows/codeql.yml)
[![License: MIT](https://img.shields.io/github/license/isle-gardener/lit-agent-guardrails)](../LICENSE)
[![Release](https://img.shields.io/github/v/release/isle-gardener/lit-agent-guardrails)](https://github.com/isle-gardener/lit-agent-guardrails/releases)
[![OpenSSF Best Practices](https://www.bestpractices.dev/projects/18019/badge)](https://www.bestpractices.dev/en/projects/18019/passing)
[![OpenSSF Baseline](https://www.bestpractices.dev/projects/18019/baseline)](https://www.bestpractices.dev/en/projects/18019/baseline-2)

## 為什麼需要它

AI Agent 幾秒就能裝好一個套件、改好一段程式。問題是，你每一次都有看清楚嗎？

資安不必從讀完一整本指南開始。先從一個預設值就比較安全的專案開始。

| 你擔心的事 | 樣板預先做好的事 |
| :--- | :--- |
| 裝到剛發佈就被植入惡意程式的套件 | 發佈未滿 7 天不安裝，版本精確鎖定，信任度不可降級 |
| 安裝套件時被偷跑腳本 | Install Scripts 只允許 esbuild |
| 相依性套件多到無從檢查 | 執行期直接相依性套件只有 `lit` |
| 網頁被注入惡意指令碼 (XSS) | 嚴格 CSP 與 Trusted Types |
| AI 或開發工具影響到本機 | Dev Container 以非 root 執行，移除所有 capabilities |
| AI 被 Issue 或網頁裡的文字帶著走 | `AGENTS.md` 規定外部內容一律視為不可信資料 |
| AI 自行安裝套件、commit 或 push | `AGENTS.md` 要求先經維護者同意 |
| 金鑰混進建置產物 | 測試掃描 `dist/` 內的常見金鑰格式 |
| 有問題的程式混進 `main` | CI 與 CodeQL 自動檢查 |

完整機制請看[安全柵欄](guides/guardrails.zh-TW.md)。

## 快速開始

**環境需求：**

- Docker 或 Podman (使用 Podman 時，將 VS Code 的 `dev.containers.dockerPath` 設為 `podman`)
- Visual Studio Code
- Dev Containers 擴充套件

### 本機開發

1. 點選 **Use this template** 建立自己的 repo
2. 將 repo clone 到本機
3. 以 VS Code 開啟資料夾
4. 執行 **Reopen in Container**, 等相依性套件安裝完成
5. 在容器內執行 `pnpm dev`
6. 開啟 http://127.0.0.1:8000

### 正式建置

1. 將 `.env.development.example` 複製為 `.env.development`
2. 設定 `SITE_URL`
3. 執行 `pnpm build`

GitHub Actions 的設定方式請看[架構說明](guides/architecture.zh-TW.md#網站網址)。

## 常用指令

依執行順序排列：

| 指令 | 說明 |
| :--- | :--- |
| `pnpm dev` | 建置並啟動開發伺服器 `127.0.0.1:8000` (不含語系頁面) |
| `pnpm check` | 型別檢查與 ESLint |
| `pnpm build` | 建置到 `dist/` (需要 `SITE_URL`) |
| `pnpm preview` | 預覽建置結果 (可切換語言)，開啟 http://127.0.0.1:8001/en/ |
| `pnpm test` | 單元測試 |

個別執行：

| 指令 | 說明 |
| :--- | :--- |
| `pnpm typecheck` | 只做 TypeScript 型別檢查 |
| `pnpm lint` | 只執行 ESLint |
| `pnpm test:report` | 單元測試，JUnit 報告輸出到 `docs/test-reports/` |

## 建立後的兩件事

1. 在自己的 repo 設定 `main` 保護規則 (不會隨樣板複製)
2. 到[本樣板 repo](https://github.com/isle-gardener/lit-agent-guardrails) 選 **Watch > Custom > Releases** 接收新版通知，版本差異見 [Releases](https://github.com/isle-gardener/lit-agent-guardrails/releases)

樣板能降低風險，仍請 review AI 產出的程式。

## 給 AI Agent

修改程式前，先讀 [AI 助理守則](AGENTS.zh-TW.md)，再依需求參閱[安全柵欄](guides/guardrails.zh-TW.md)與[架構說明](guides/architecture.zh-TW.md)。

## 參與貢獻

歡迎一起把柵欄做得更穩，請參閱[參與貢獻](CONTRIBUTING.zh-TW.md)。

## 授權

[MIT](../LICENSE)

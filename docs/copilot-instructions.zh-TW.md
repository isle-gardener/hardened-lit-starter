# Copilot 專屬小本本

🌐 [English](../.github/copilot-instructions.md) | **臺灣正體中文**

> 本文件是維護者的個人偏好。使用樣板建立 repo 後，請自行修改或刪除。

執行權限、套件、資安與 Git 規則依 [`AGENTS.zh-TW.md`](AGENTS.zh-TW.md)。本文件只補充專案慣例，不覆蓋上述規則。

## 修改前

- 先閱讀 `AGENTS.md`、`CONTRIBUTING.md`、`docs/guides/architecture.md` 與 `docs/guides/guardrails.md`
- 沿用既有目錄結構與程式模式，不另行引入框架或建置系統
- 修改範圍保持聚焦，並保留既有行為

## 程式碼

- 使用 Lit 3 元件、Lit 裝飾器與預設樣板繫結
- 應用程式碼放 `src/`，建置腳本放 `scripts/`，靜態資產放 `public/`，測試放 `tests/` 並對應原始碼目錄
- 系統訊息與語系只能透過各自的 `index.ts` 入口匯入
- 禁止使用 `unsafeHTML`、`innerHTML`、`eval` 等不安全 API
- 禁止使用 `eslint-disable`、TypeScript 抑制註解，或以型別斷言繞過型別檢查

## 元件與介面

- 優先使用小型、可重用且屬性明確的元件
- 元件的自訂樣式放在相鄰的 `*.styles.ts`
- 使用者看得到的文字放入系統訊息字典，不寫死在程式碼
- 保留既有響應式行為與無障礙模式

## 測試

- 行為變更時新增或更新測試，使用 `node:test` 與 Given / When / Then 命名
- 先執行範圍最小的相關測試，提出 commit 前先執行 `pnpm check` 與 `pnpm test`
- 建置行為或輸出受影響時執行 `pnpm build`，需先設定 `SITE_URL` (參考 `.env.development.example`)

## 協作

- 同一時間只在一條分支上作業
- 引用規則時，附上檔名、章節編號與簡短說明
- 與維護者溝通使用臺灣正體中文及臺灣用語

## Commit 與 Pull Request

- Commit subject 使用英文，body 使用臺灣正體中文
- Body 以條列說明每項變更的目的、用途或使用情境
- PR 描述使用臺灣正體中文
- 預設 squash and merge；commits 記錄了值得保留的重要步驟時，改用 rebase and merge

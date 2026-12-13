# 參與貢獻

🌐 [English](../CONTRIBUTING.md) | **臺灣正體中文**

## 1. 開始之前

請先閱讀 [README](README.zh-TW.md)，了解開發環境設定與授權資訊

## 2. 回報問題

- 錯誤或功能建議：請開啟 Issue
- 資安漏洞：請勿開啟公開 Issue，請參閱 [SECURITY](SECURITY.zh-TW.md)

## 3. 提交前檢查

提交前，請先在本機執行：

`pnpm check`  
`pnpm test`

請勿跳過檢查（例如使用 `--no-verify`）

## 4. 測試

新增主要功能時，請同時為該功能新增自動化測試。放置在專案根目錄的 `tests/`，其目錄結構對應於 `src/`，以 `node:test` 執行。測試名稱採 Given / When / Then 寫法

## 5. Git 工作流程

- 貢獻本樣板請 fork 後提交 PR 至 `main`
- Commit 訊息：遵循 [Conventional Commits](https://www.conventionalcommits.org/)，格式為 `type(scope): subject`
- PR 標題：沿用 Commit 訊息格式
- 自動檢查：每個 PR 都會執行 CI 與 CodeQL 程式碼掃描，所有必要檢查通過後才會合併


## 6. 維護者

本專案目前由 repo 擁有者獨立維護：

- 管理範圍：Settings, Secrets and variables, Security Advisories, Releases
- 職責：審核、合併、發佈、更新相依性套件、處理漏洞回報

Dependabot 僅開啟更新 PR；有意協助維護者，請在 Issue 討論。
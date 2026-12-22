# 安全柵欄

🌐 [English](./guardrails.md) | **臺灣正體中文** | [回首頁](../README.zh-TW.md)


- **套件安全**：
    - 盡量少用第三方套件
    - 相依性套件鎖定精確版本號，至少發佈 7 天後才可安裝
    - 冷卻期可降低風險，但無法擋下潛伏超過 7 天的惡意套件
    - 以 pnpm 從 npm registry 取得，CI 不允許變動 `pnpm-lock.yaml`
    - 停用套件安裝時自動執行的腳本 (Install Scripts)，僅允許 esbuild 執行
    - 以 Dependabot 與 `pnpm audit` 追蹤更新及漏洞
- **內容安全**：
    - 嚴格的內容安全政策 (CSP)，阻擋未授權的 inline script
    - 啟用 Trusted Types，阻擋以字串直接寫入 HTML 造成的 XSS
- **程式碼品質**：ESLint 啟用型別資訊, `security` 與 `lit` 規則
- **開發環境**：以非 root 執行並移除所有系統權限 (capabilities)，禁止 Process 在執行期間取得比目前更高的權限

> [!NOTE]
> 若在 **Private repo** 使用本樣板，請將 `.github/workflows/scorecard.yml` 中的 `publish_results` 與 `fail_on_publish_error` 設為 `false`，避免因無法上傳公開評分結果而導致 CI 失敗。

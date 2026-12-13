# 安全性政策

🌐 [English](../SECURITY.md) | **臺灣正體中文**

## 支援版本

本 repo 為樣板專案，目前僅維護 `main` 分支的最新版本。

## 回報漏洞

請勿透過公開 Issue 揭露漏洞細節，以免在修補完成前遭到利用。

請透過 GitHub 的私人漏洞回報功能：[回報漏洞](../../../security/advisories/new)，操作說明請參閱 [GitHub 官方文件](https://docs.github.com/en/code-security/security-advisories/guidance-on-reporting-and-writing-information-about-vulnerabilities/privately-reporting-a-security-vulnerability)

回報時請盡可能提供以下資訊：

- 漏洞類型，以及受影響的檔案或相依性套件與版本
- 重現步驟（Steps to Reproduce）或概念驗證（Proof of Concept, PoC）
- 漏洞可能造成的影響

收到回報後，會在 14 天內回覆並進行評估；確認漏洞後將盡快著手修補。

## 回報範圍

- 範圍內：本 repo 維護的程式碼與設定。
- 範圍外：上游相依性套件（如 `lit`）本身的漏洞，請直接向對應的上游專案回報。


## 安全評估

最後檢視日期：2026-12-13

| 風險 | 影響 | 對策 |
| --- | --- | --- |
| 惡意或有漏洞的相依性套件 | 高 | 鎖定精確版本、發佈滿 7 天才安裝、限制 Install Scripts、Dependabot、`pnpm audit` |
| 跨網站指令碼 (XSS) | 高 | 嚴格的 CSP、Trusted Types |
| CI/CD 遭入侵 | 高 | 最小權限、Action 釘選 commit SHA、CodeQL |
| 機密外洩 | 高 | Secret Scanning Push Protection |

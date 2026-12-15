# CSP 行為規格

對應測試：`tests/public/csp.test.ts`。改測試名稱時，請同步更新本檔。

## Given the Content Security Policy in index.html
index.html 的內容安全政策

- When 執行 script，Then 強制啟用 Trusted Types
- When 建立 policy，Then 只允許 lit-html
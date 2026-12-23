# site files 行為規格

對應測試：`tests/scripts/site.files.test.ts`。改測試名稱時，請同步更新本檔。

## Given a site URL
已有網站網址

- When 產生根目錄頁面，Then 轉到預設語系
- When 產生根目錄頁面，Then CSP 封鎖所有資源、base URI 與表單送出
- When 產生 sitemap，Then 列出所有語系頁面
- When 產生 robots.txt，Then 指向 sitemap
- When 產生語系頁面，Then 包含 Open Graph 標籤
- When 產生語系頁面，Then og:locale 使用 language_TERRITORY 格式

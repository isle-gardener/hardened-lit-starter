# env 行為規格

對應測試：`tests/scripts/site.env.test.ts`。改測試名稱時，請同步更新本檔。

## Given SITE_URL is not set
未設定 SITE_URL

- When 讀取網站網址，Then 丟出錯誤

## Given SITE_URL does not use https
SITE_URL 不是 https

- When 讀取網站網址，Then 丟出錯誤

## Given a valid SITE_URL
有效的 SITE_URL

- When 結尾有斜線，Then 移除斜線
- When 含子路徑，Then 保留子路徑
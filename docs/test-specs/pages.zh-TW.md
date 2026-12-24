# pages 行為規格

對應測試：`tests/shared/pages.test.ts`。改測試名稱時，請同步更新本檔。

## Given the page registry
頁面清單

- When 檢查清單項目，Then name 與 path 不重複
- When 檢查 path，Then 為空字串，或以斜線結尾的小寫資料夾
- When 查詢不存在的 name，Then 回傳首頁
- When 計算巢狀頁面回到網站根目錄的相對前綴，Then 包含語系資料夾與頁面路徑中每層巢狀資料夾
- When 連到其他語系，Then 停留在同一頁

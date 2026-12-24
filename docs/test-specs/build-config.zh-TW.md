# build-config 行為規格

對應測試：`tests/scripts/build-config.test.ts`。改測試名稱時，請同步更新本檔。

## Given a template and the supported locales
一份樣板與支援語系

- When 產出頁面，Then 每個語系各有一份
- When 產出頁面，Then 每份放在各自的語系資料夾

## Given any rendered locale page
任一語系的頁面

- When 檢查各語系頁面的 lang，Then 等於語系代碼
- When 檢查各語系頁面的標題與說明，Then 取自該語系字典
- When 檢查各語系頁面的資源路徑，Then 相對路徑往上一層
- When 檢查各語系頁面的 canonical，Then 指向自己的完整網址
- When 檢查各語系頁面的 hreflang，Then 列出所有語系與 x-default

## Given a page in a nested folder
多層資料夾的頁面

- When 產出該頁，Then 資料夾、資源路徑、網址與標題都依該頁設定
- When 組合巢狀頁面的完整網址，Then 網址包含語系與頁面路徑

## Given a template missing a required tag
缺少必要標籤的樣板

- When 產出頁面，Then 丟出錯誤
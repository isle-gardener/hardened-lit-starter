# 建置產物行為規格

對應測試：`tests/build/dist.test.ts`。改測試名稱時，請同步更新本檔。

前置條件：需先執行 `pnpm build`，產出 `dist/`；`dist/` 不存在或沒有 js／css／html 檔時，測試直接失敗並提示。

## Given a production build output
正式建置產物

- When 掃描所有 js／css／html 檔，Then 不含 AWS access key
- When 掃描所有 js／css／html 檔，Then 不含 GitHub token
- When 掃描所有 js／css／html 檔，Then 不含 private key 區塊
- When 比對頁面清單，Then 每個語系都有每一頁

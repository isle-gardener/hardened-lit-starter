# system-messages 行為規格

對應測試：`tests/shared/system-messages/translate.test.ts`。改測試名稱時，請同步更新本檔。

## Given any supported locale
任一支援語系

- When 比對各語系字典與預設語系字典，Then key 完全一致
- When 檢查各語系字典，Then 每則訊息都是非空字串

## Given the current locale is zh-TW
目前語系是 zh-TW

- When 切換到不支援的 fr-FR，Then 整份字典退回預設語系（en），測試抽 ui.loading 一則驗證

## Given a message with a {displayName} placeholder
訊息含 {displayName} 佔位符

- When 傳入 displayName，Then 佔位符被取代
- When 沒傳參數，Then 保留原佔位符

## Given a key that does not exist
不存在的 key

- When 呼叫 t()，Then 回傳 key 本身（正常寫法會被型別擋下，這是萬一傳入未知 key 時的安全網）
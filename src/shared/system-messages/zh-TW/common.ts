import type { SYS_KEYS, KeysOf } from '../keys.ts';

type CommonKey =
  | KeysOf<typeof SYS_KEYS.UI>
  | KeysOf<typeof SYS_KEYS.META>
  | KeysOf<typeof SYS_KEYS.ERRORS>;

/**
 * @module zh-TW/common
 * @description Shared UI and error messages (Traditional Chinese, Taiwan).
 */
export const common: Record<CommonKey, string> = {
  'ui.loading':              '載入中…',
  'ui.welcome':              '哈囉，{displayName}',
  'ui.language_switch':      '語言',
  'meta.title':              'Lit Agent Guardrails - AI 輔助開發的資安護欄',
  'meta.description':        'Lit + TypeScript 樣板，讓 AI 協助開發時也有資安護欄。',
  'errors.invalid_argument': '提供的參數無效',
  'errors.unauthorized':     '執行此操作須取得授權',
  'errors.forbidden':        '您沒有所須的權限，或目前的環境不支援此功能',
  'errors.unknown':          '發生未知的錯誤',
  'errors.http_400':         '無法處理此要求',
  'errors.http_401':         '驗證失敗',
  'errors.http_403':         '您沒有權限存取此資源',
  'errors.http_429':         '操作過於頻繁，請稍後再試',
  'errors.http_500':         '伺服器發生錯誤',
  'errors.load_data':        '資料載入失敗',
  'errors.network_error':    '網路連線異常，請稍後再試',
  'errors.invalid_email':    '電子郵件信箱格式不正確'
};

import type { SYS_KEYS, KeysOf } from '../keys.ts';

/**
 * @module zh-TW/home
 * @description Home page messages (Traditional Chinese, Taiwan). Safe to delete with the home page.
 */
export const home: Record<KeysOf<typeof SYS_KEYS.HOME>, string> = {
  'home.title':                 '打造更安全的網頁應用程式',
  'home.tagline':               '為 AI 輔助開發設下資安護欄的 Lit + TypeScript 樣板。',
  'home.cta':                   '使用此樣板',
  'home.csp_title':             '內容安全政策',
  'home.csp_description':       '嚴格的預設政策有助於防止跨網站指令碼攻擊。',
  'home.tt_title':              'Trusted Types',
  'home.tt_description':        '確保傳入敏感 DOM 接收端的值經過安全處理。',
  'home.supply_title':          '供應鏈安全',
  'home.supply_description':    '妥善管理相依性套件與建置流程。',
  'home.container_title':       '隔離式開發環境',
  'home.container_description': '開發工作在受限制的容器裡進行，降低影響你電腦的風險。'
};

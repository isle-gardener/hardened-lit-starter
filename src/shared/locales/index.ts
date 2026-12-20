import type { Locale } from '../system-messages/supported-locales.ts';

const names: Record<Locale, string> = {
  'en': 'English',
  'zh-TW': '臺灣正體中文',
};

export const languageOptions = Object.entries(names).map(([code, label]) => ({ code, label }));
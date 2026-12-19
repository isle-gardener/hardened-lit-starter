export const locales = ['en', 'zh-TW'] as const;
export type Locale = (typeof locales)[number];

// hreflang="x-default" points here until the root URL is decided.
export const defaultLocale = 'en' satisfies Locale;

const names: Record<Locale, string> = {
  'en': 'English',
  'zh-TW': '臺灣正體中文',
};

export const languageOptions = Object.entries(names).map(([code, label]) => ({ code, label }));
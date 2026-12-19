export const locales = ['en', 'zh-TW'] as const;
export type Locale = (typeof locales)[number];

// hreflang="x-default" points here until the root URL is decided.
export const defaultLocale = 'en' satisfies Locale;
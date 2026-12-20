export const locales = ['en', 'zh-TW'] as const;
export type Locale = (typeof locales)[number];

// Fallback language for messages; hreflang="x-default" also points here until the root URL is decided.
export const defaultLocale = 'en' satisfies Locale;
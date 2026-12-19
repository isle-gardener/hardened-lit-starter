import { I18N_KEYS, type MessageKey } from './i18n-keys.ts';

const { UI } = I18N_KEYS;

export const locales = ['en', 'zh-TW'] as const;
export type Locale = (typeof locales)[number];

// hreflang="x-default" points here until the root URL is decided.
export const defaultLocale = 'en' satisfies Locale;

export const localeLabels: Record<Locale, MessageKey> = {
  'en': UI.LANGUAGES.EN,
  'zh-TW': UI.LANGUAGES.zhTW,
};
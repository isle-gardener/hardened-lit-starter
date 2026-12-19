// src/shared/system-messages/catalogs.ts
import type { Locale } from '../locales/language-options.ts';
import type { MessageKey } from './keys.ts';
import { en } from './en/index.ts';
import { zhTW } from './zh-TW/index.ts';

type Catalog = Record<MessageKey, string>;

const byLocale: Record<Locale, Catalog> = { 'en': en, 'zh-TW': zhTW };

export const catalogs: ReadonlyMap<string, Catalog> = new Map(Object.entries(byLocale));
import { SYS_KEYS, type MessageKey } from './keys.ts';
import { defaultLocale } from '../locales/language-options.ts';
import { catalogs } from './catalogs.ts';

export { SYS_KEYS as SYS_KEYS };
export type { MessageKey };

type Messages = ReadonlyMap<string, string>;

const toMessages = (catalog: Record<MessageKey, string>): Messages =>
  new Map(Object.entries(catalog));

const messagesByLocale = new Map<string, Messages>(
  [...catalogs].map(([locale, catalog]): [string, Messages] => [locale, toMessages(catalog)]),
);

const fallback = messagesByLocale.get(defaultLocale);
if (!fallback) throw new Error(`Missing messages for default locale: ${defaultLocale}`);
const defaultMessages: Messages = fallback;

let messages = defaultMessages;

export function setLang(lang: string): void {
  messages = messagesByLocale.get(lang) ?? defaultMessages;
}

export function t(key: MessageKey, params: Record<string, string> = {}): string {
  const values = new Map(Object.entries(params));
  return (messages.get(key) ?? key).replace(
    /\{(\w+)\}/g,
    (placeholder: string, name: string) => values.get(name) ?? placeholder,
  );
}

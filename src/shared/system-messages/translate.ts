import { SYS_KEYS, type MessageKey } from './keys.ts';
import { en } from './en/index.ts';
import { zhTW } from './zh-TW/index.ts';

export { SYS_KEYS };
export type { MessageKey };

type Messages = ReadonlyMap<string, string>;

const toMessages = (catalog: Record<MessageKey, string>): Messages =>
  new Map(Object.entries(catalog));

const defaultMessages = toMessages(en);

const catalogs = new Map<string, Messages>([
  ['en', defaultMessages],
  ['zh-TW', toMessages(zhTW)],
]);

let messages = defaultMessages;

export function setLang(lang: string): void {
  messages = catalogs.get(lang) ?? defaultMessages;
}

export function t(key: MessageKey, params: Record<string, string> = {}): string {
  const values = new Map(Object.entries(params));
  return (messages.get(key) ?? key).replace(
    /\{(\w+)\}/g,
    (placeholder: string, name: string) => values.get(name) ?? placeholder,
  );
}

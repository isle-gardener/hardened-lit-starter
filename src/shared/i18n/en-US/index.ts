import type { MessageKey } from '../i18n-keys.ts';
import { common } from './common.ts';
import { home } from './home.ts';

/**
 * @module en-US
 * @description English (United States) translation dictionary.
 */
export const enUS: Record<MessageKey, string> = {
  ...common,
  ...home
};

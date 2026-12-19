import type { MessageKey } from '../keys.ts';
import { common } from './common.ts';
import { home } from './home.ts';

/**
 * @module en
 * @description English translation dictionary.
 */
export const en: Record<MessageKey, string> = {
  ...common,
  ...home
};

import type { MessageKey } from '../keys.ts';
import { common } from './common.ts';
import { home } from './home.ts';

/**
 * @module zh-TW
 * @description Traditional Chinese (Taiwan) translation dictionary.
 */
export const zhTW: Record<MessageKey, string> = {
  ...common,
  ...home
};

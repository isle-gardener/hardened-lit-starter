import { SYS_KEYS, type MessageKey } from './system-messages/index.ts';

export interface PageDefinition {
  name: string;
  // Relative to the locale folder: '' for the home page, otherwise like 'about/' or 'docs/intro/'.
  path: string;
  titleKey: MessageKey;
  descriptionKey: MessageKey;
}

const home = {
  name: 'home',
  path: '',
  titleKey: SYS_KEYS.META.TITLE,
  descriptionKey: SYS_KEYS.META.DESCRIPTION,
} as const satisfies PageDefinition;

// Single source of truth for the site's pages. The first entry is the fallback.
export const pages = [home] as const satisfies readonly PageDefinition[];

export type PageName = (typeof pages)[number]['name'];

export const findPage = (name: string | undefined) => pages.find((page) => page.name === name) ?? home;

// From a page folder back to the site root: '' -> '../', 'about/' -> '../../'.
export const rootPrefix = (path: string): string => '../'.repeat(path.split('/').length);

// Link from a page to the same page in another locale.
export const localeHref = (locale: string, path: string): string => `${rootPrefix(path)}${locale}/${path}`;

// Obsolete: language is now set by <html lang>. Kept until SITE_URL replaces it.
const appLang = process.env['APP_LANG'] ?? 'en-US';

export const buildDefines = {
  __APP_LANG__: JSON.stringify(appLang)
} as const;

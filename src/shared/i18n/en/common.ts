import { I18N_KEYS, type KeysOf } from '../i18n-keys.ts';

type CommonKey =
  | KeysOf<typeof I18N_KEYS.UI>
  | KeysOf<typeof I18N_KEYS.META>
  | KeysOf<typeof I18N_KEYS.ERRORS>;

/**
 * @module en/common
 * @description Shared UI and error messages (English)
 */
export const common: Record<CommonKey, string> = {
  'ui.loading':              'Loading...',
  'ui.welcome':              'Hello, {displayName}',
  'ui.language_switch':      'Language',
  'ui.languages.en':         'English',
  'ui.languages.zhTW':       '臺灣正體中文',
  'meta.title':              'Hardened Lit Starter - Build more secure web applications',
  'meta.description':        'A secure and easy-to-use starting point for your next project.',
  'errors.invalid_argument': 'An invalid argument was provided.',
  'errors.unauthorized':     'Authorization is required to perform this action.',
  'errors.forbidden':        'You do not have the required permission, or this feature is not supported in the current environment.',
  'errors.unknown':          'An unknown error occurred.',
  'errors.http_400':         'The request could not be processed.',
  'errors.http_401':         'Authentication failed.',
  'errors.http_403':         'You are not allowed to access this resource.',
  'errors.http_429':         'Too many requests. Please try again later.',
  'errors.http_500':         'The server encountered an error.',
  'errors.load_data':        'Failed to load data.',
  'errors.network_error':    'Network error. Please try again later.',
  'errors.invalid_email':    'Invalid email format.'
};

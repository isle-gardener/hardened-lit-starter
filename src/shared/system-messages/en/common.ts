import { SYS_KEYS, type KeysOf } from '../keys.ts';

type CommonKey =
  | KeysOf<typeof SYS_KEYS.UI>
  | KeysOf<typeof SYS_KEYS.META>
  | KeysOf<typeof SYS_KEYS.ERRORS>;

/**
 * @module en/common
 * @description Shared UI and error messages (English)
 */
export const common: Record<CommonKey, string> = {
  'ui.loading':              'Loading...',
  'ui.welcome':              'Hello, {displayName}',
  'ui.language_switch':      'Language',
  'meta.title':              'Lit Agent Guardrails - Security guardrails for AI-assisted development',
  'meta.description':        'Security guardrails for AI-assisted Lit + TypeScript development.',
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

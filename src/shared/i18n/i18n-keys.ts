/**
 * i18n key constants.
 * Single source of truth for message keys; locale dictionaries are type-checked against it.
 */
export const I18N_KEYS = {
  UI: {
    LOADING: 'ui.loading',
    WELCOME: 'ui.welcome'
  },
  ERRORS: {
    // Common errors (numeric codes as http_<code>). Unmapped errors share UNKNOWN.
    INVALID_ARGUMENT: 'errors.invalid_argument',
    UNAUTHORIZED:     'errors.unauthorized',
    FORBIDDEN:        'errors.forbidden',
    UNKNOWN:          'errors.unknown',
    HTTP_400:         'errors.http_400',
    HTTP_401:         'errors.http_401',
    HTTP_403:         'errors.http_403',
    HTTP_429:         'errors.http_429',
    HTTP_500:         'errors.http_500',
    // Application errors
    LOAD_DATA:        'errors.load_data',
    NETWORK_ERROR:    'errors.network_error',
    INVALID_EMAIL:    'errors.invalid_email'
  }
} as const;

type ValueOf<T> = T extends string ? T : { [K in keyof T]: ValueOf<T[K]> }[keyof T];

export type MessageKey = ValueOf<typeof I18N_KEYS>;
export type KeysOf<T> = ValueOf<T>;

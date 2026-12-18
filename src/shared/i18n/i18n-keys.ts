/**
 * i18n key constants.
 * Single source of truth for message keys; locale dictionaries are type-checked against it.
 */
export const I18N_KEYS = {
  UI: {
    LOADING:               'ui.loading',
    WELCOME:               'ui.welcome',
    LANGUAGE_SWITCH:       'ui.language_switch',
    LANGUAGES: {
      EN:                  'ui.languages.en',
      zhTW:                'ui.languages.zhTW'
    }
  },
  META: {
    TITLE:                 'meta.title',
    DESCRIPTION:           'meta.description'
  },
  HOME: {
    TITLE:                 'home.title',
    TAGLINE:               'home.tagline',
    CTA:                   'home.cta',
    CSP_TITLE:             'home.csp_title',
    CSP_DESCRIPTION:       'home.csp_description',
    TT_TITLE:              'home.tt_title',
    TT_DESCRIPTION:        'home.tt_description',
    SUPPLY_TITLE:          'home.supply_title',
    SUPPLY_DESCRIPTION:    'home.supply_description',
    CONTAINER_TITLE:       'home.container_title',
    CONTAINER_DESCRIPTION: 'home.container_description'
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

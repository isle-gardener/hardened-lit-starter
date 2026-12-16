import type { I18N_KEYS, KeysOf } from '../i18n-keys.ts';

/**
 * @module en-US/home
 * @description Home page messages (English, United States). Safe to delete with the home page.
 */
export const home: Record<KeysOf<typeof I18N_KEYS.HOME>, string> = {
  'home.title':                 'Hardened Lit Starter',
  'home.tagline':               'Security-first Lit + TypeScript starter. Clone and start coding.',
  'home.cta':                   'Use this template',
  'home.csp_title':             'Strict CSP',
  'home.csp_description':       'Only your own scripts run; inline scripts are blocked.',
  'home.tt_title':              'Trusted Types',
  'home.tt_description':        'Raw strings cannot be written into the page as HTML.',
  'home.supply_title':          'Supply-chain safeguards',
  'home.supply_description':    'Exact versions, 7-day minimum age, install scripts disabled.',
  'home.container_title':       'Hardened dev container',
  'home.container_description': 'Runs as non-root with all capabilities dropped.'
};

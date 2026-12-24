import { LitElement, html, nothing } from 'lit';
import { customElement } from 'lit/decorators.js';
import { SYS_KEYS, t } from '../shared/system-messages/index.ts';
import { languageOptions } from '../shared/locales/index.ts';
import { languageSwitchStyles } from './language-switch.styles.ts';

import { findPage, localeHref } from '../shared/pages.ts';

const { UI } = SYS_KEYS;

@customElement('language-switch')
export class LanguageSwitch extends LitElement {
  static override styles = languageSwitchStyles;

  override render() {
    const { path } = findPage(document.documentElement.dataset['page']);

    return html`
      <nav class="lang" aria-label=${t(UI.LANGUAGE_SWITCH)}>
        ${languageOptions.map(
          ({ code, label }) => html`<a
            href=${localeHref(code, path)}
            lang=${code}
            hreflang=${code}
            aria-current=${code === document.documentElement.lang ? 'page' : nothing}
            >${label}</a
          >`,
        )}
      </nav>
    `;
  }
}
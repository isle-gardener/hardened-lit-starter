import { LitElement, html } from 'lit';
import { I18N_KEYS, setLang, t } from './shared/i18n/i18n.ts';

setLang(__APP_LANG__);

class AppRoot extends LitElement {
  static override properties = { name: { type: String } };
  declare name: string;

  constructor() {
    super();
    this.name = 'World';
  }

  override render() {
    return html`<h1>${t(I18N_KEYS.UI.WELCOME, { displayName: this.name })}</h1>`;
  }
}

customElements.define('app-root', AppRoot);

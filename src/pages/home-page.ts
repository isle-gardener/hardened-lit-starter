import { LitElement, html } from 'lit';
import { customElement, property } from 'lit/decorators.js';
import { I18N_KEYS, t } from '../shared/i18n/i18n.ts';

@customElement('home-page')
export class HomePage extends LitElement {
  @property({ type: String }) name = 'World';

  override render() {
    return html`<h1>${t(I18N_KEYS.UI.WELCOME, { displayName: this.name })}</h1>`;
  }
}
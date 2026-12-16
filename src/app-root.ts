import { LitElement, html } from 'lit';
import { customElement } from 'lit/decorators.js';
import './pages/home-page.ts';

@customElement('app-root')
export class AppRoot extends LitElement {
  override render() {
    return html`<home-page></home-page>`;
  }
}
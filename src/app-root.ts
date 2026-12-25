import { LitElement, html, type TemplateResult } from 'lit';
import { customElement } from 'lit/decorators.js';
import './features/guardrails/guardrails-page.ts';
import { findPage, type PageName } from './shared/pages.ts';

// A page listed in shared/pages.ts without a view here fails the type check.
const views: Record<PageName, () => TemplateResult> = {
  home: () => html`<guardrails-page></guardrails-page>`,
};

@customElement('app-root')
export class AppRoot extends LitElement {
  override render() {
    return views[findPage(document.documentElement.dataset['page']).name]();
  }
}
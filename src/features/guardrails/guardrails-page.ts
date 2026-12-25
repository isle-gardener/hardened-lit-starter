import { LitElement, html } from 'lit';
import { customElement } from 'lit/decorators.js';
import { SYS_KEYS, t, type MessageKey } from '../../shared/system-messages/index.ts';
import { homePageStyles } from './guardrails.styles.ts';
import '../../components/language-switch.ts';
import '../../components/feature-card.ts';

const { HOME } = SYS_KEYS;

const features: { title: MessageKey; description: MessageKey }[] = [
  { title: HOME.CSP_TITLE, description: HOME.CSP_DESCRIPTION },
  { title: HOME.TT_TITLE, description: HOME.TT_DESCRIPTION },
  { title: HOME.SUPPLY_TITLE, description: HOME.SUPPLY_DESCRIPTION },
  { title: HOME.CONTAINER_TITLE, description: HOME.CONTAINER_DESCRIPTION },
];

@customElement('guardrails-page')
export class HomePage extends LitElement {
  static override styles = homePageStyles;

  override render() {
    return html`
      <main>
        <language-switch></language-switch>
        <h1>${t(HOME.TITLE)}</h1>
        <p class="tagline">${t(HOME.TAGLINE)}</p>
        <a
          class="cta"
          href="https://github.com/isle-gardener/lit-agent-guardrails/generate"
          rel="noopener noreferrer"
          >${t(HOME.CTA)}</a
        >
        <div class="grid">
          ${features.map(
            (f) => html`<feature-card
              heading=${t(f.title)}
              description=${t(f.description)}
            ></feature-card>`,
          )}
        </div>
      </main>
    `;
  }
}
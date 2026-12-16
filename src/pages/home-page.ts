import { LitElement, html } from 'lit';
import { customElement } from 'lit/decorators.js';
import { I18N_KEYS, t, type MessageKey } from '../shared/i18n/i18n.ts';
import { homePageStyles } from './home-page.styles.ts';
import '../components/feature-card.ts';

const { HOME } = I18N_KEYS;

const features: { title: MessageKey; description: MessageKey }[] = [
  { title: HOME.CSP_TITLE, description: HOME.CSP_DESCRIPTION },
  { title: HOME.TT_TITLE, description: HOME.TT_DESCRIPTION },
  { title: HOME.SUPPLY_TITLE, description: HOME.SUPPLY_DESCRIPTION },
  { title: HOME.CONTAINER_TITLE, description: HOME.CONTAINER_DESCRIPTION },
];

@customElement('home-page')
export class HomePage extends LitElement {
  static override styles = homePageStyles;

  override render() {
    return html`
      <main>
        <h1>${t(I18N_KEYS.HOME.TITLE)}</h1>
        <p class="tagline">${t(I18N_KEYS.HOME.TAGLINE)}</p>
        <a
          class="cta"
          href="https://github.com/isle-gardener/hardened-lit-starter/generate"
          rel="noopener noreferrer"
          >${t(I18N_KEYS.HOME.CTA)}</a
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
import { LitElement, html, nothing } from 'lit';
import { customElement } from 'lit/decorators.js';
import { SYS_KEYS, t, type MessageKey } from '../shared/system-messages/translate.ts';
import { languageOptions } from '../shared/locales/language-options.ts';
import { homePageStyles } from './home-page.styles.ts';
import '../components/feature-card.ts';

const { HOME, UI } = SYS_KEYS;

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
        <nav class="lang" aria-label=${t(UI.LANGUAGE_SWITCH)}>
          ${languageOptions.map(
            ({ code, label }) => html`<a
              href="../${code}/"
              lang=${code}
              hreflang=${code}
              aria-current=${code === document.documentElement.lang ? 'page' : nothing}
              >${label}</a
            >`,
          )}
        </nav>
        <h1>${t(HOME.TITLE)}</h1>
        <p class="tagline">${t(HOME.TAGLINE)}</p>
        <a
          class="cta"
          href="https://github.com/isle-gardener/hardened-lit-starter/generate"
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
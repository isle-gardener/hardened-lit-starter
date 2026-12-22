import { LitElement, html } from 'lit';
import { customElement, property } from 'lit/decorators.js';
import { featureCardStyles } from './feature-card.styles';

@customElement('feature-card')
export class FeatureCard extends LitElement {
  static override styles = featureCardStyles;

  @property({ type: String }) accessor heading = '';
  @property({ type: String }) accessor description = '';

  override render() {
    return html`
      <section>
        <h2>${this.heading}</h2>
        <p>${this.description}</p>
      </section>
    `;
  }
}
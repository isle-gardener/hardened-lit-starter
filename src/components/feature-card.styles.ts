import { css } from 'lit';

export const featureCardStyles = css`
  :host {
    display: block;
  }

  section {
    box-sizing: border-box;
    height: 100%;
    padding: 1.75rem;
    border-radius: 0.75rem;
    background: linear-gradient(180deg, rgb(121 194 190 / 16%) 0%, rgb(121 194 190 / 8%) 100%);
    border: 1px solid rgb(121 194 190 / 60%);
    box-shadow: 0 8px 24px rgb(0 0 0 / 28%);
    color: #F4F4F5;
    text-align: left;
  }

  h2 {
    font-size: 1.05rem;
    font-weight: 600;
    letter-spacing: -0.01em;
    margin: 0 0 0.5rem;
    color: #79C2BE;
  }

  p {
    margin: 0;
    color: #A6ACBA;
    font-size: 0.925rem;
    line-height: 1.6;
  }
`;

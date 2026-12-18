import { css } from 'lit';

export const homePageStyles = css`
  :host {
    display: block;
    min-height: 100vh;
    min-height: 100dvh;
    font-family: system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
    background-color: #202124;
    background-image:
      linear-gradient(to right, rgb(255 255 255 / 3.5%) 1px, transparent 1px),
      linear-gradient(to bottom, rgb(255 255 255 / 3.5%) 1px, transparent 1px);
    background-size: 2.5rem 2.5rem;
    color: #F4F4F5;
  }

  main {
    box-sizing: border-box;
    max-width: 54rem;
    min-height: 100vh;
    min-height: 100dvh;
    margin: 0 auto;
    padding: 6rem 1.5rem 4rem;
    text-align: center;
    animation: fade-in 0.5s ease-out;
  }

  .lang {
    padding: 0.5rem 0;
    display: flex;
    justify-content: center;
    gap: 1rem;
    margin-bottom: 2.5rem;
    font-size: 0.9rem;
  }

  .lang a {
    padding-left: 1rem;
    border-left: 1px solid rgb(255 255 255 / 20%);
    color: #9AA0A6;
    text-decoration: none;
  }

  .lang a:hover {
    color: #F1F3F4;
  }

  .lang a[aria-current='page'] {
    color: #F2D69A;
    text-decoration: underline;
    text-underline-offset: 0.3em;  
    color: #F2D69A;
  }

  .lang a:focus-visible {
    outline: 2px solid #F2D69A;
    outline-offset: 3px;
  }

  h1 {
    font-size: clamp(2.25rem, 5vw, 3.25rem);
    font-weight: 700;
    letter-spacing: -0.03em;
    line-height: 1.15;
    margin: 0 0 1rem;
    color: #F1F3F4;
  }

  .tagline {
    max-width: 34rem;
    margin: 0 auto 2.25rem;
    color: #9AA0A6;
    font-size: 1.1rem;
    line-height: 1.6;
  }

  .cta {
    display: inline-flex;
    align-items: center;
    gap: 0.5rem;
    padding: 0.7rem 1.6rem;
    border-radius: 0.5rem;
    background: rgb(242 214 154 / 10%);
    border: 1px solid rgb(242 214 154 / 35%);
    color: #F2D69A;
    font-size: 0.95rem;
    font-weight: 500;
    text-decoration: none;
    transition:
      background-color 160ms ease,
      border-color 160ms ease,
      transform 160ms ease;
  }

  .cta:hover {
    background: rgb(242 214 154 / 18%);
    border-color: #F2D69A;
    transform: translateY(-1px);
  }

  .cta:focus-visible {
    outline: 2px solid #F2D69A;
    outline-offset: 3px;
  }

  .grid {
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 1.15rem;
    margin-top: 4.25rem;
  }

  @media (max-width: 640px) {
    .grid {
      grid-template-columns: minmax(0, 1fr);
    }
  }

  @keyframes fade-in {
    from {
      opacity: 0;
      transform: translateY(6px);
    }
    to {
      opacity: 1;
      transform: none;
    }
  }

  @media (prefers-reduced-motion: reduce) {
    main {
      animation: none;
    }
    .cta {
      transition: none;
    }
    .cta:hover {
      transform: none;
    }
  }
`;
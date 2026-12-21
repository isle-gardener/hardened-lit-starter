import { css } from 'lit';

export const languageSwitchStyles = css`
  :host {
    display: block;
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
`;
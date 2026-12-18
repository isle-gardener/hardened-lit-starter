/**
 * Origin where the site is published, used for canonical and hreflang links.
 * Read lazily so `pnpm dev` works without it; only production builds call this.
 */
export function getSiteUrl(): string {
  const value = process.env['SITE_URL'];
  if (!value) {
    throw new Error('SITE_URL is required for production builds. See .env.development.example.');
  }
  const url = new URL(value);
  if (url.protocol !== 'https:') {
    throw new Error('SITE_URL must start with https://');
  }
  return `${url.origin}${url.pathname.replace(/\/+$/, '')}`;
}
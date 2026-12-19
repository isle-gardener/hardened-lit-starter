export const escapeHtml = (text: string): string =>
  text.replaceAll('&', '&amp;').replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;').replaceAll('"', '&quot;');

export const replaceTag = (text: string, pattern: RegExp, replacement: string): string => {
  if (!pattern.test(text)) throw new Error(`Template is missing: ${pattern.source}`);
  // A function replacement keeps "$" in messages from being read as a pattern.
  return text.replace(pattern, () => replacement);
};

export const canonicalLink = (url: string): string =>
  `<link rel="canonical" href="${escapeHtml(url)}">`;

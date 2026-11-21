/**
 * Helper to prefix internal paths cleanly with Astro's configured BASE_URL.
 * Ensures links work seamlessly whether deployed at `/` or `/<repo-name>/`.
 */
export function withBase(path: string): string {
  const base = import.meta.env.BASE_URL || '/';
  if (path.startsWith('http://') || path.startsWith('https://') || path.startsWith('mailto:')) {
    return path;
  }
  const normalizedBase = base.endsWith('/') ? base : `${base}/`;
  const normalizedPath = path.startsWith('/') ? path.slice(1) : path;
  return `${normalizedBase}${normalizedPath}`;
}

export function formatDate(date: Date, style: 'long' | 'short' | 'monthYear' = 'long'): string {
  if (style === 'monthYear') {
    return date.toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      timeZone: 'UTC',
    });
  }
  if (style === 'short') {
    return date.toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      timeZone: 'UTC',
    });
  }
  return date.toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
    timeZone: 'UTC',
  });
}

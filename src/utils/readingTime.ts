/**
 * Estimates reading time in minutes from raw Markdown content.
 */
export function getReadingTime(content: string | undefined): number {
  if (!content) return 1;
  const plainText = content
    .replace(/```[\s\S]*?```/g, ' ')
    .replace(/`[^`]*`/g, ' ')
    .replace(/!\[.*?\]\(.*?\)/g, ' ')
    .replace(/\[([^\]]+)\]\([^)]+\)/g, '$1')
    .replace(/[#>*_~\-$\\]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();

  const words = plainText ? plainText.split(' ').length : 0;
  return Math.max(1, Math.ceil(words / 220));
}

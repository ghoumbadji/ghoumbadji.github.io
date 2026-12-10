export function stripMarkdown(content: string | undefined): string {
  if (!content) return '';
  return content
    .replace(/```[\s\S]*?```/g, ' ')
    .replace(/`[^`]*`/g, ' ')
    .replace(/!\[.*?\]\(.*?\)/g, ' ')
    .replace(/\[([^\]]+)\]\([^)]+\)/g, '$1')
    .replace(/[#>*_~\-$\\[\]()]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

export function getReadingTime(content: string | undefined, wordsPerMinute = 150): number {
  const plainText = stripMarkdown(content);
  const words = plainText ? plainText.split(' ').length : 0;
  return Math.max(1, Math.ceil(words / wordsPerMinute));
}

export function stripMarkdown(content: string | undefined): string {
  if (!content) return '';
  return content
    .replace(/(?:^|\r?\n)##\s+References\b[\s\S]*$/i, '')
    .replace(/<figure[\s\S]*?<\/figure>/gi, ' ')
    .replace(/<sup>[\s\S]*?<\/sup>/gi, '')
    .replace(/<\/?(?:aside|p|ul|ol|li)\b[^>]*>/gi, ' ')
    .replace(/```[\s\S]*?```/g, ' ')
    .replace(/`[^`]*`/g, ' ')
    .replace(/!\[.*?\]\(.*?\)/g, ' ')
    .replace(/\[([^\]]+)\]\([^)]+\)/g, '$1')
    .replace(/[#>*_~\-$\\[\]()]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

export function getReadingTime(content: string | undefined, wordsPerMinute = 180): number {
  const plainText = stripMarkdown(content);
  const words = plainText ? plainText.split(' ').length : 0;
  return Math.max(1, Math.ceil(words / wordsPerMinute));
}

export function formatDate(date: Date): string {
  return date.toLocaleDateString('zh-CN', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });
}

export function estimateReadingTime(markdownBody: string | undefined): number {
  if (!markdownBody) return 3;
  const chineseChars = (markdownBody.match(/[\u4e00-\u9fa5]/g) || []).length;
  const englishWords = (markdownBody.replace(/[\u4e00-\u9fa5]/g, ' ').match(/\b[a-zA-Z0-9]+\b/g) || []).length;
  const minutes = Math.ceil(chineseChars / 380 + englishWords / 220);
  return Math.max(1, minutes);
}

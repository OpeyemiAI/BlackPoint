export const yearsSince = (date: Date) => {
  const now = new Date();
  const years = now.getFullYear() - date.getFullYear();
  return now < new Date(date.setFullYear(now.getFullYear())) ? years - 1 : years;
};

export function formatDate(date: string | number | Date): string {
  return new Date(date).toLocaleDateString('en-US', {
    weekday: 'long',
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });
}

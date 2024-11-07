export const yearsSince = (date: Date) => {
  const now = new Date();
  const years = now.getFullYear() - date.getFullYear();
  return now < new Date(date.setFullYear(now.getFullYear())) ? years - 1 : years;
};

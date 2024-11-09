export const yearsSince = (date: Date) => {
  const now = new Date();
  const years = now.getFullYear() - date.getFullYear();
  return now < new Date(date.setFullYear(now.getFullYear())) ? years - 1 : years;
};

export const formatCurrency = (amount: number, currency: string = 'NGN') => {
  return new Intl.NumberFormat('en-NG', {
    style: 'currency',
    currency: currency,
  }).format(amount);
};

export const formatDate = (date: string) => {
  return new Intl.DateTimeFormat('en-GB', {
    dateStyle: 'medium',
    timeStyle: 'short',
  }).format(new Date(date));
};
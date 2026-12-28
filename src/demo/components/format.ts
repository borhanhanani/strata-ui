const money = new Intl.NumberFormat('en-US', {
  style: 'currency',
  currency: 'USD',
  maximumFractionDigits: 0,
});
// UTC on both server and client, so the rendered text always matches.
const date = new Intl.DateTimeFormat('en-US', { dateStyle: 'medium', timeZone: 'UTC' });

export const formatMoney = (value: number) => money.format(value);
export const formatDate = (iso: string) => date.format(new Date(iso));
export const formatPercent = (value: number) => `${Math.abs(value * 100).toFixed(1)}%`;

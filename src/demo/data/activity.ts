import { customers } from './customers';
import { createRandom } from './random';

const events = [
  'paid an invoice',
  'upgraded their plan',
  'added new seats',
  'started a trial',
  'had a payment fail',
  'updated billing details',
];
const times = [
  '12 minutes ago',
  '1 hour ago',
  '3 hours ago',
  '6 hours ago',
  'Yesterday',
  '2 days ago',
];

const random = createRandom(11);

export const activity = times.map((time, index) => ({
  id: index,
  company: random.pick(customers).company,
  event: random.pick(events),
  time,
}));

/** The last few invoices of one customer, derived from their id so they never change. */
export function invoicesFor(customerId: string) {
  const customer = customers.find((entry) => entry.id === customerId);
  if (!customer || customer.mrr === 0) return [];
  const number = Number(customerId.slice(4));
  return ['Dec 2026', 'Nov 2026', 'Oct 2026', 'Sep 2026'].map((period, index) => ({
    id: `INV-${2000 + number * 4 - index}`,
    period,
    amount: customer.mrr,
    status:
      index === 0 && customer.status === 'Past due' ? ('Past due' as const) : ('Paid' as const),
  }));
}

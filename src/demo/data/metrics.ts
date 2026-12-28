import { customers, plans, type Customer } from './customers';
import { createRandom } from './random';

const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

const total = (rows: Customer[]) => rows.reduce((sum, row) => sum + row.mrr, 0);

/** Twelve months that end exactly at today's recurring revenue. */
function revenueHistory(current: number) {
  const random = createRandom(7);
  const values = [current];
  for (let index = 1; index < months.length; index += 1) {
    values.unshift(Math.round(values[0]! / (1 + 0.015 + random.next() * 0.05)));
  }
  return months.map((month, index) => ({ month, revenue: values[index]! }));
}

export const revenue = revenueHistory(total(customers));

export const planBreakdown = plans.map((plan) => ({
  plan,
  revenue: total(customers.filter((customer) => customer.plan === plan)),
}));

const byStatus = (status: Customer['status']) =>
  customers.filter((customer) => customer.status === status);

const last = revenue.at(-1)!.revenue;
const previous = revenue.at(-2)!.revenue;

export const summary = {
  mrr: last,
  mrrChange: (last - previous) / previous,
  active: byStatus('Active').length,
  trials: byStatus('Trial').length,
  pastDue: total(byStatus('Past due')),
  pastDueCount: byStatus('Past due').length,
};

/** Made-up change since November for the numbers that have no history of their own. */
export const sinceLastMonth = { active: 4, trials: 0, pastDue: 0.024 };

import { createRandom } from './random';

export type Plan = 'Starter' | 'Growth' | 'Scale';
export type Status = 'Active' | 'Trial' | 'Past due' | 'Canceled';

export interface Customer {
  id: string;
  company: string;
  contact: string;
  email: string;
  plan: Plan;
  status: Status;
  seats: number;
  /** Monthly recurring revenue in US dollars. */
  mrr: number;
  /** ISO date. */
  joined: string;
}

export const plans: Plan[] = ['Starter', 'Growth', 'Scale'];
export const statuses: Status[] = ['Active', 'Trial', 'Past due', 'Canceled'];
export const seatPrice: Record<Plan, number> = { Starter: 9, Growth: 19, Scale: 32 };

// Invented words only. Emails use the reserved .example domain.
const starts = [
  'Quill',
  'Marrow',
  'Tindle',
  'Vantle',
  'Brisk',
  'Ombra',
  'Fenwick',
  'Lumo',
  'Saffra',
  'Crest',
  'Pebble',
  'Nimbra',
];
const ends = ['fern', 'stack', 'loop', 'forge', 'wharf', 'bloom', 'grid', 'lark', 'mint', 'vane'];
const kinds = ['Labs', 'Studio', 'Software', 'Apps', 'Works', 'Systems'];
const firstNames = [
  'Avery',
  'Rowan',
  'Sol',
  'Tamsin',
  'Idris',
  'Noor',
  'Pim',
  'Juno',
  'Arlo',
  'Mika',
  'Teo',
  'Linnea',
  'Ravi',
  'Oona',
];
const lastNames = [
  'Vale',
  'Marlowe',
  'Quist',
  'Harrow',
  'Ashby',
  'Ferrell',
  'Okafor',
  'Lindqvist',
  'Moreau',
  'Tanaka',
  'Brandt',
  'Ibarra',
];

export function generateCustomers(count = 120, seed = 42): Customer[] {
  const random = createRandom(seed);
  const used = new Set<string>();

  return Array.from({ length: count }, (_, index) => {
    let company = '';
    do {
      company = `${random.pick(starts)}${random.pick(ends)} ${random.pick(kinds)}`;
    } while (used.has(company));
    used.add(company);

    const first = random.pick(firstNames);
    const last = random.pick(lastNames);
    const domain = company.split(' ')[0]!.toLowerCase();

    const roll = random.next();
    const plan: Plan = roll < 0.5 ? 'Starter' : roll < 0.82 ? 'Growth' : 'Scale';
    const health = random.next();
    const status: Status =
      health < 0.72 ? 'Active' : health < 0.84 ? 'Trial' : health < 0.92 ? 'Past due' : 'Canceled';
    const seats =
      plan === 'Starter'
        ? random.int(2, 10)
        : plan === 'Growth'
          ? random.int(8, 40)
          : random.int(30, 120);
    const joined = new Date(Date.UTC(2024, random.int(0, 34), random.int(1, 28)));

    return {
      id: `cus_${String(index + 1).padStart(3, '0')}`,
      company,
      contact: `${first} ${last}`,
      email: `${first.toLowerCase()}@${domain}.example`,
      plan,
      status,
      seats,
      mrr: status === 'Canceled' || status === 'Trial' ? 0 : seats * seatPrice[plan],
      joined: joined.toISOString().slice(0, 10),
    };
  });
}

export const customers = generateCustomers();

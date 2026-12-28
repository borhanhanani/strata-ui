import { describe, expect, it } from 'vitest';
import { generateCustomers } from './customers';

describe('generateCustomers', () => {
  it('returns the same data for the same seed', () => {
    expect(generateCustomers(120, 42)).toEqual(generateCustomers(120, 42));
  });

  it('uses unique company names and only the reserved .example domain', () => {
    const rows = generateCustomers();
    expect(new Set(rows.map((row) => row.company)).size).toBe(rows.length);
    expect(rows.every((row) => row.email.endsWith('.example'))).toBe(true);
  });
});

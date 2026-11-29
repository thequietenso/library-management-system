import { calculateFine } from './fine-calculator';

describe('calculateFine', () => {
  const rate = 50;

  it('returns 0 for an on-time return', () => {
    const due = new Date('2026-11-20');
    const returned = new Date('2026-11-20');
    expect(calculateFine(due, returned, rate)).toBe(0);
  });

  it('returns 0 for an early return', () => {
    const due = new Date('2026-11-20');
    const returned = new Date('2026-11-18');
    expect(calculateFine(due, returned, rate)).toBe(0);
  });

  it('calculates fine for a late return (3 days)', () => {
    const due = new Date('2026-11-20');
    const returned = new Date('2026-11-23');
    // 3 days * 50 = 150
    expect(calculateFine(due, returned, rate)).toBe(150);
  });

  it('uses default rate of 50 when ratePerDay is omitted', () => {
    const due = new Date('2026-11-10');
    const returned = new Date('2026-11-12');
    expect(calculateFine(due, returned)).toBe(100);
  });
});

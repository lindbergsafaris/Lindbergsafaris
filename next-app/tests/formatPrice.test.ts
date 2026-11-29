import { formatPrice } from '../src/lib/formatPrice';

describe('formatPrice', () => {
  it('formats integer numbers with KES and commas', () => {
    expect(formatPrice(197800)).toBe('KES 197,800');
  });

  it('formats numeric strings with KES and commas', () => {
    expect(formatPrice('12500')).toBe('KES 12,500');
  });

  it('returns Contact us for null/undefined/empty', () => {
    expect(formatPrice(null)).toBe('Contact us');
    expect(formatPrice(undefined)).toBe('Contact us');
    expect(formatPrice('')).toBe('Contact us');
  });
});

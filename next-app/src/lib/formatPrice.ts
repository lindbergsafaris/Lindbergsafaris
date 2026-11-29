/**
 * Format a numeric or string tour price for display, e.g. `KES 197,800`.
 * Leaves unparseable non-empty strings trimmed and prefixed cleanly if needed.
 */
export function formatPrice(price: number | string | null | undefined): string {
  if (price === null || price === undefined) return 'Contact us';
  if (typeof price === 'number') {
    if (!Number.isFinite(price)) return 'Contact us';
    return `KES ${price.toLocaleString('en-US')}`;
  }
  const trimmed = String(price).trim();
  if (!trimmed) return 'Contact us';
  const digitsOnly = trimmed.replace(/[^0-9.]/g, '');
  const numeric = Number(digitsOnly);
  if (digitsOnly && Number.isFinite(numeric)) {
    return `KES ${numeric.toLocaleString('en-US')}`;
  }
  return trimmed;
}

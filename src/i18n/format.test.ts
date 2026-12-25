import { formatCurrency, formatDate, formatNumber } from './format';

describe('i18n format helpers', () => {
  it('formats numbers, currencies, and dates safely', () => {
    expect(formatNumber(1234, 'en')).toContain('1,234');
    expect(formatCurrency(10, 'USD', 'en')).toContain('10');
    expect(formatDate('2026-01-15T00:00:00.000Z', 'en')).toContain('2026');
    expect(formatDate('invalid-date', 'en')).toBe('');
  });
});

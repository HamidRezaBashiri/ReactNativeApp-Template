import type { SupportedLanguage } from './rtl';

const LOCALE_TAG: Record<SupportedLanguage, string> = {
  fa: 'fa-IR',
  en: 'en-US',
};

export function formatNumber(
  value: number,
  language: SupportedLanguage = 'fa',
  options?: Intl.NumberFormatOptions,
): string {
  try {
    return new Intl.NumberFormat(LOCALE_TAG[language], options).format(value);
  } catch {
    return String(value);
  }
}

export function formatCurrency(
  value: number,
  currency: string,
  language: SupportedLanguage = 'fa',
): string {
  try {
    return new Intl.NumberFormat(LOCALE_TAG[language], {
      style: 'currency',
      currency,
    }).format(value);
  } catch {
    return `${value} ${currency}`;
  }
}

export function formatDate(
  date: Date | number | string,
  language: SupportedLanguage = 'fa',
  options: Intl.DateTimeFormatOptions = { year: 'numeric', month: 'short', day: 'numeric' },
): string {
  const parsed = date instanceof Date ? date : new Date(date);
  if (Number.isNaN(parsed.getTime())) {
    return '';
  }
  try {
    return new Intl.DateTimeFormat(LOCALE_TAG[language], options).format(parsed);
  } catch {
    return parsed.toISOString().slice(0, 10);
  }
}

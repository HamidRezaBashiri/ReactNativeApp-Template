import type { notifications as EnNotifications } from '../en/notifications';

export const notifications: Record<keyof typeof EnNotifications, string> = {
  channelDefault: 'عمومی',
  channelReminders: 'یادآوری‌ها',
  channelAlerts: 'هشدارها',
  testTitle: 'تست اعلان محلی',
  testBody: 'برای باز کردن تنظیمات از طریق مسیریابی یکپارچه ضربه بزنید.',
  testButton: 'ارسال اعلان آزمایشی',
  testSentHint: 'یک اعلان محلی ارسال شد.',
};

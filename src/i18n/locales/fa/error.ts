import type { error as EnError } from '../en/error';

export const error: Record<keyof typeof EnError, string> = {
  network: 'خطای شبکه. اتصال خود را بررسی کنید و دوباره تلاش کنید.',
  unauthorized: 'نشست شما منقضی شده است. لطفاً دوباره وارد شوید.',
  forbidden: 'شما اجازه انجام این عملیات را ندارید.',
  notFound: 'منبع درخواستی یافت نشد.',
  validation: 'لطفاً مقادیر واردشده را بررسی کنید و دوباره تلاش کنید.',
  server: 'خطای سرور. لطفاً کمی بعد دوباره تلاش کنید.',
  notConfigured: 'این سرویس هنوز پیکربندی نشده است.',
  unknown: 'خطای غیرمنتظره‌ای رخ داد.',
  boundaryTitle: 'خطای غیرمنتظره در برنامه',
  boundaryDescription: 'برای ادامه، صفحه را دوباره راه‌اندازی کنید.',
};

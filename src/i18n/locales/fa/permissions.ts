import type { permissions as EnPermissions } from '../en/permissions';

export const permissions: Record<keyof typeof EnPermissions, string> = {
  rationaleTitle: 'نیاز به مجوز',
  blockedTitle: 'مجوز مسدود شده است',
  blockedMessage: 'برای ادامه، لطفاً این مجوز را در تنظیمات سیستم فعال کنید.',
  openSettings: 'باز کردن تنظیمات',
  notificationsRationale: 'برای دریافت هشدارها و یادآوری‌ها، مجوز اعلان‌ها را فعال کنید.',
  cameraRationale: 'برای اسکن یا ثبت تصویر، دسترسی به دوربین را مجاز کنید.',
  photoLibraryRationale: 'برای انتخاب تصویر، دسترسی به گالری را مجاز کنید.',
};

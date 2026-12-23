import type { settings as EnSettings } from '../en/settings';

export const settings: Record<keyof typeof EnSettings, string> = {
  title: 'تنظیمات',
  subtitle: 'ظاهر، زبان و جهت چیدمان را شخصی‌سازی کنید.',
  appearanceSection: 'ظاهر',
  themeSystem: 'سیستم',
  themeLight: 'روشن',
  themeDark: 'تیره',
  darkModeToggle: 'حالت تیره',
  darkModeDescription: 'جابه‌جایی بین پالت رنگی روشن و تیره.',
  languageSection: 'زبان و جهت',
  languageEnglish: 'English (LTR)',
  languagePersian: 'فارسی (RTL)',
  restartHint:
    'تغییر بین چپ‌به‌راست و راست‌به‌چپ برای اعمال چیدمان برنامه را مجدد راه‌اندازی می‌کند.',
  directionLabel: 'جهت فعلی',
  directionLtr: 'چپ به راست (LTR)',
  directionRtl: 'راست به چپ (RTL)',
  restartDialogTitle: 'نیاز به راه‌اندازی مجدد',
  restartDialogMessage: 'برای اعمال جهت جدید چیدمان، برنامه یک بار مجدد راه‌اندازی می‌شود.',
  restartDialogConfirm: 'راه‌اندازی مجدد',
};

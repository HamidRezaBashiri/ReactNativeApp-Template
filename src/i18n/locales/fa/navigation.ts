import type { navigation as EnNavigation } from '../en/navigation';

export const navigation: Record<keyof typeof EnNavigation, string> = {
  homeTab: 'خانه',
  settingsTab: 'تنظیمات',
  templateScreenTitle: 'قالب',
  settingsScreenTitle: 'تنظیمات',
  signInScreenTitle: 'ورود',
  signUpScreenTitle: 'ایجاد حساب',
  forgotPasswordScreenTitle: 'بازیابی رمز عبور',
};

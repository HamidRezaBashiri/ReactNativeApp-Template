import type { auth as EnAuth } from '../en/auth';

export const auth: Record<keyof typeof EnAuth, string> = {
  signInTitle: 'ورود',
  signInSubtitle: 'خوش آمدید. برای ادامه اطلاعات خود را وارد کنید.',
  emailLabel: 'ایمیل',
  emailPlaceholder: 'you@example.com',
  passwordLabel: 'رمز عبور',
  passwordPlaceholder: 'رمز عبور خود را وارد کنید',
  signInAction: 'ورود',
  signOutAction: 'خروج',
};

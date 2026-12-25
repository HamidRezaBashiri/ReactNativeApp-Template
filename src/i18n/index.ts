import { I18nManager } from 'react-native';
import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';
import { findBestLanguageTag } from 'react-native-localize';
import { STORAGE_KEYS, storage } from '@shared/storage';
import { en } from './locales/en';
import { fa } from './locales/fa';
import {
  type SupportedLanguage,
  applyRTLForLanguage,
  isLanguageRTL,
  willDirectionFlip,
} from './rtl';

export const DEFAULT_LANGUAGE: SupportedLanguage = 'fa';
export const SUPPORTED_LANGUAGES: readonly SupportedLanguage[] = ['fa', 'en'] as const;

export const resources = {
  fa,
  en,
} as const;

function isSupportedLanguage(value: string | undefined): value is SupportedLanguage {
  return value === 'en' || value === 'fa';
}

export function detectDeviceLanguage(): SupportedLanguage {
  const best = findBestLanguageTag(SUPPORTED_LANGUAGES);
  const tag = best?.languageTag;
  return isSupportedLanguage(tag) ? tag : DEFAULT_LANGUAGE;
}

export function detectInitialLanguage(): SupportedLanguage {
  const saved = storage.getString(STORAGE_KEYS.SETTINGS_LANGUAGE);
  if (isSupportedLanguage(saved)) {
    return saved;
  }

  return DEFAULT_LANGUAGE;
}

if (!i18n.isInitialized) {
  const initialLanguage = detectInitialLanguage();
  const shouldBeRTL = isLanguageRTL(initialLanguage);

  void i18n.use(initReactI18next).init({
    resources,
    lng: initialLanguage,
    fallbackLng: DEFAULT_LANGUAGE,
    defaultNS: 'common',
    ns: ['common', 'auth', 'navigation', 'error', 'notifications', 'permissions', 'settings'],
    interpolation: {
      escapeValue: false,
    },
  });

  if (storage.getString(STORAGE_KEYS.SETTINGS_LANGUAGE) === undefined) {
    storage.setString(STORAGE_KEYS.SETTINGS_LANGUAGE, initialLanguage);
  }

  // Sync native RTL flags without triggering restart during module bootstrap.
  I18nManager.allowRTL(shouldBeRTL);
  I18nManager.forceRTL(shouldBeRTL);
}

/**
 * Single entry point for switching app language.
 * When text direction flips (LTR <-> RTL), persists the selection and restarts
 * immediately without mutating live i18n text first (prevents double-flash).
 */
export async function changeAppLanguage(language: SupportedLanguage): Promise<boolean> {
  storage.setString(STORAGE_KEYS.SETTINGS_LANGUAGE, language);

  if (willDirectionFlip(language)) {
    return applyRTLForLanguage(language);
  }

  await i18n.changeLanguage(language);
  return false;
}

export { formatCurrency, formatDate, formatNumber } from './format';
export { applyRTLForLanguage, isLanguageRTL, willDirectionFlip } from './rtl';
export type { SupportedLanguage } from './rtl';
export { useDirection } from './useDirection';
export type { DirectionInfo } from './useDirection';

export default i18n;

import { I18nManager } from 'react-native';
import { restartApp } from './restart';

export type SupportedLanguage = 'en' | 'fa';

const RTL_LANGUAGES: ReadonlySet<SupportedLanguage> = new Set<SupportedLanguage>(['fa']);

export function isLanguageRTL(language: SupportedLanguage): boolean {
  return RTL_LANGUAGES.has(language);
}

export function willDirectionFlip(language: SupportedLanguage): boolean {
  return I18nManager.isRTL !== isLanguageRTL(language);
}

/**
 * Applies native layout direction for the target language.
 * Triggers an app restart ONLY when the direction actually flips (LTR <-> RTL).
 * Returns true if a restart was triggered.
 */
export function applyRTLForLanguage(language: SupportedLanguage): boolean {
  const shouldBeRTL = isLanguageRTL(language);
  const currentlyRTL = I18nManager.isRTL;

  I18nManager.allowRTL(shouldBeRTL);
  I18nManager.forceRTL(shouldBeRTL);

  if (currentlyRTL !== shouldBeRTL) {
    restartApp();
    return true;
  }

  return false;
}

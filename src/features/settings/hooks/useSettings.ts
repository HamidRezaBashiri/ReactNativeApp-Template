import { useCallback } from 'react';
import { Alert } from 'react-native';
import { useTranslation } from 'react-i18next';
import { UnistylesRuntime } from 'react-native-unistyles';
import {
  DEFAULT_LANGUAGE,
  type SupportedLanguage,
  changeAppLanguage,
  useDirection,
  willDirectionFlip,
} from '@i18n';
import { type AppThemeMode, darkTheme, lightTheme } from '@theme';
import { useSettingsStore } from '../store/useSettingsStore';

export function syncRootWindowBackground(): void {
  const isDark = UnistylesRuntime.themeName === 'dark';
  const canvas = isDark ? darkTheme.colors.surface.canvas : lightTheme.colors.surface.canvas;
  UnistylesRuntime.setRootViewBackgroundColor(canvas);
}

export function applyThemeMode(mode: AppThemeMode): void {
  if (mode === 'system') {
    UnistylesRuntime.setAdaptiveThemes(true);
  } else {
    UnistylesRuntime.setAdaptiveThemes(false);
    UnistylesRuntime.setTheme(mode);
  }
  syncRootWindowBackground();
}

export function useSettings() {
  const { t, i18n } = useTranslation(['settings', 'common']);
  const themeMode = useSettingsStore((s) => s.themeMode);
  const setThemeMode = useSettingsStore((s) => s.setThemeMode);
  const direction = useDirection();

  const resolved = i18n.resolvedLanguage ?? i18n.language;
  const language: SupportedLanguage =
    resolved === 'en' || resolved === 'fa' ? resolved : DEFAULT_LANGUAGE;

  const selectThemeMode = useCallback(
    (mode: AppThemeMode) => {
      setThemeMode(mode);
      applyThemeMode(mode);
    },
    [setThemeMode],
  );

  const selectLanguage = useCallback(
    async (nextLanguage: SupportedLanguage) => {
      if (nextLanguage === language) {
        return;
      }

      if (willDirectionFlip(nextLanguage)) {
        Alert.alert(t('settings:restartDialogTitle'), t('settings:restartDialogMessage'), [
          { text: t('common:cancel'), style: 'cancel' },
          {
            text: t('settings:restartDialogConfirm'),
            onPress: () => {
              void changeAppLanguage(nextLanguage);
            },
          },
        ]);
        return;
      }

      await changeAppLanguage(nextLanguage);
    },
    [language, t],
  );

  return {
    themeMode,
    language,
    isRTL: direction.isRTL,
    selectThemeMode,
    selectLanguage,
  };
}

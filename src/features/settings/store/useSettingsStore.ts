import { create } from 'zustand';
import { STORAGE_KEYS, storage } from '@shared/storage';
import type { AppThemeMode } from '@theme';

function readInitialThemeMode(): AppThemeMode {
  const saved = storage.getString(STORAGE_KEYS.SETTINGS_THEME_MODE);
  if (saved === 'light' || saved === 'dark' || saved === 'system') {
    return saved;
  }
  return 'system';
}

interface SettingsState {
  themeMode: AppThemeMode;
  setThemeMode: (mode: AppThemeMode) => void;
}

export const useSettingsStore = create<SettingsState>((set) => ({
  themeMode: readInitialThemeMode(),
  setThemeMode: (themeMode) => {
    storage.setString(STORAGE_KEYS.SETTINGS_THEME_MODE, themeMode);
    set({ themeMode });
  },
}));

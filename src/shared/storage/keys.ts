export const STORAGE_KEYS = {
  SETTINGS_LANGUAGE: 'settings.language',
  SETTINGS_THEME_MODE: 'settings.themeMode',
  AUTH_ACCESS_TOKEN: 'auth.accessToken',
  AUTH_REFRESH_TOKEN: 'auth.refreshToken',
  AUTH_BIOMETRIC_SECRET: 'auth.biometricSecret',
  AUTH_BIOMETRICS_ENABLED: 'auth.biometricsEnabled',
  ENCRYPTED_MMKV_KEY: 'storage.encryptedMmkvKey',
  SUPABASE_AUTH_PREFIX: 'supabase.auth',
  QUERY_CACHE: 'query.cache.v1',
  TEMPLATE_FILTER_STORE: 'template.filter.store',
} as const;

module.exports = {
  preset: '@react-native/jest-preset',
  setupFilesAfterEnv: ['<rootDir>/jest.setup.js'],
  moduleNameMapper: {
    '^@app/(.*)$': '<rootDir>/src/app/$1',
    '^@features/(.*)$': '<rootDir>/src/features/$1',
    '^@shared/(.*)$': '<rootDir>/src/shared/$1',
    '^@theme$': '<rootDir>/src/theme/index.ts',
    '^@theme/(.*)$': '<rootDir>/src/theme/$1',
    '^@i18n$': '<rootDir>/src/i18n/index.ts',
    '^@i18n/(.*)$': '<rootDir>/src/i18n/$1',
  },
  transformIgnorePatterns: [
    'node_modules/(?!(@react-native|react-native|@react-navigation|react-native-gesture-handler|react-native-safe-area-context|react-native-screens|react-native-unistyles|react-native-reanimated|react-native-worklets|react-native-mmkv|react-native-nitro-modules|react-native-keychain|react-native-localize|react-native-restart|react-native-config|react-native-keyboard-controller|react-native-permissions|react-native-notify-kit|react-native-bootsplash|@react-native-community|@sentry|@shopify/flash-list|@supabase|zod)/)',
  ],
  testPathIgnorePatterns: ['/node_modules/', '/android/', '/ios/', '/.maestro/'],
  collectCoverageFrom: [
    'src/shared/api/**/*.{ts,tsx}',
    'src/shared/logging/**/*.{ts,tsx}',
    'src/shared/permissions/**/*.{ts,tsx}',
    'src/features/auth/store/**/*.{ts,tsx}',
    'src/features/_template/store/**/*.{ts,tsx}',
    '!src/**/*.test.{ts,tsx}',
    '!src/**/index.ts',
  ],
};

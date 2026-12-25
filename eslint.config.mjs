import js from '@eslint/js';
import boundaries from 'eslint-plugin-boundaries';
import prettierConfig from 'eslint-config-prettier';
import prettierPlugin from 'eslint-plugin-prettier';
import reactHooks from 'eslint-plugin-react-hooks';
import globals from 'globals';
import tseslint from 'typescript-eslint';

const GLOBAL_RESTRICTED_IMPORTS = [
  'error',
  {
    paths: [
      {
        name: 'react-native',
        importNames: ['StyleSheet'],
        message: "Import StyleSheet from 'react-native-unistyles', not 'react-native'.",
      },
      {
        name: '@react-native-async-storage/async-storage',
        message: 'AsyncStorage is banned. Use @shared/storage (MMKV v4) instead.',
      },
    ],
    patterns: [
      {
        group: ['react-native/Libraries/*'],
        message:
          'Deep imports from react-native/Libraries/* violate the Strict TypeScript API. Import from root "react-native".',
      },
    ],
  },
];

const FEATURE_RESTRICTED_IMPORTS = [
  'error',
  {
    paths: [
      {
        name: 'react-native',
        importNames: ['StyleSheet'],
        message: "Import StyleSheet from 'react-native-unistyles', not 'react-native'.",
      },
      {
        name: '@react-native-async-storage/async-storage',
        message: 'AsyncStorage is banned. Use @shared/storage (MMKV v4) instead.',
      },
      {
        name: 'axios',
        message: 'Features must not import axios directly. Use @shared/api or @shared/services.',
      },
    ],
    patterns: [
      {
        group: ['react-native/Libraries/*'],
        message:
          'Deep imports from react-native/Libraries/* violate the Strict TypeScript API. Import from root "react-native".',
      },
      {
        group: ['@supabase/*', '@supabase/**'],
        message: 'Features must not import Supabase SDK directly. Use @shared/services.',
      },
      {
        group: ['@react-native-firebase/*', '@react-native-firebase/**'],
        message: 'Features must not import Firebase SDK directly. Use @shared/services.',
      },
    ],
  },
];

export default [
  {
    ignores: [
      'node_modules/**',
      'android/**',
      'ios/**',
      'coverage/**',
      '*.config.{js,mjs,cjs}',
      'babel.config.js',
      'metro.config.js',
      'jest.config.js',
      'jest.setup.js',
      '.prettierrc.js',
    ],
  },
  js.configs.recommended,
  ...tseslint.configs.recommended,
  {
    files: ['**/*.{ts,tsx,js,jsx}'],
    languageOptions: {
      ecmaVersion: 'latest',
      sourceType: 'module',
      globals: {
        ...globals.es2022,
        ...globals.jest,
        __DEV__: 'readonly',
      },
    },
    plugins: {
      'react-hooks': reactHooks,
      prettier: prettierPlugin,
      boundaries,
    },
    settings: {
      'import/resolver': {
        typescript: {
          alwaysTryTypes: true,
          project: './tsconfig.json',
        },
      },
      'boundaries/include': ['src/**/*.{ts,tsx}'],
      'boundaries/elements': [
        { type: 'app', pattern: 'src/app/**/*', partialMatch: false },
        {
          type: 'feature-public',
          pattern: 'src/features/*/index.{ts,tsx}',
          capture: ['feature'],
          partialMatch: false,
        },
        {
          type: 'feature',
          pattern: 'src/features/*/**/*',
          capture: ['feature'],
          partialMatch: false,
        },
        { type: 'shared', pattern: 'src/shared/**/*', partialMatch: false },
        { type: 'theme', pattern: 'src/theme/**/*', partialMatch: false },
        { type: 'i18n', pattern: 'src/i18n/**/*', partialMatch: false },
      ],
    },
    rules: {
      ...reactHooks.configs.recommended.rules,
      'prettier/prettier': 'error',
      'no-restricted-imports': GLOBAL_RESTRICTED_IMPORTS,
      'no-restricted-globals': [
        'error',
        {
          name: 'AsyncStorage',
          message: 'AsyncStorage is banned. Use @shared/storage (MMKV v4) instead.',
        },
      ],
      'no-restricted-syntax': [
        'error',
        {
          selector: "NewExpression[callee.name='MMKV']",
          message: 'Use createMMKV() from react-native-mmkv v4 instead of new MMKV().',
        },
      ],
      '@typescript-eslint/no-unused-vars': [
        'error',
        { argsIgnorePattern: '^_', varsIgnorePattern: '^_' },
      ],
      '@typescript-eslint/consistent-type-imports': [
        'error',
        { prefer: 'type-imports', fixStyle: 'inline-type-imports' },
      ],
      'boundaries/dependencies': [
        'error',
        {
          default: 'disallow',
          policies: [
            // App layer can compose public feature APIs and core layers
            {
              from: { element: { type: 'app' } },
              allow: {
                to: { element: { types: ['app', 'feature-public', 'shared', 'theme', 'i18n'] } },
              },
            },
            // Feature public barrels may re-export from their own internals and shared layers
            {
              from: { element: { type: 'feature-public' } },
              allow: [
                { to: { element: { type: 'shared' } } },
                { to: { element: { type: 'theme' } } },
                { to: { element: { type: 'i18n' } } },
                {
                  to: {
                    element: {
                      type: 'feature',
                      captured: { feature: '{{ from.element.captured.feature }}' },
                    },
                  },
                },
                {
                  to: {
                    element: {
                      type: 'feature-public',
                      captured: { feature: '{{ from.element.captured.feature }}' },
                    },
                  },
                },
              ],
            },
            // Features may access their own internals, other features' public index.ts, and core layers
            {
              from: { element: { type: 'feature' } },
              allow: [
                { to: { element: { types: ['shared', 'theme', 'i18n', 'feature-public'] } } },
                {
                  to: {
                    element: {
                      type: 'feature',
                      captured: { feature: '{{ from.element.captured.feature }}' },
                    },
                  },
                },
              ],
            },
            // Core layers MUST NOT depend on features or app
            {
              from: { element: { type: 'shared' } },
              allow: { to: { element: { types: ['shared', 'theme', 'i18n'] } } },
            },
            {
              from: { element: { type: 'theme' } },
              allow: { to: { element: { types: ['theme'] } } },
            },
            {
              from: { element: { type: 'i18n' } },
              allow: { to: { element: { types: ['i18n', 'shared'] } } },
            },
          ],
        },
      ],
    },
  },
  {
    files: ['src/features/**/*.{ts,tsx}'],
    rules: {
      'no-restricted-imports': FEATURE_RESTRICTED_IMPORTS,
    },
  },
  {
    files: ['src/**/*.test.{ts,tsx}'],
    rules: {
      'boundaries/dependencies': 'off',
    },
  },
  {
    files: ['scripts/**/*.{js,mjs}'],
    languageOptions: {
      globals: {
        ...globals.node,
      },
    },
  },
  {
    files: ['*.js', 'index.js'],
    languageOptions: {
      globals: {
        ...globals.node,
        ...globals.commonjs,
      },
    },
    rules: {
      '@typescript-eslint/no-require-imports': 'off',
      'boundaries/dependencies': 'off',
    },
  },
  prettierConfig,
];

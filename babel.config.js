module.exports = {
  presets: ['module:@react-native/babel-preset'],
  plugins: [
    [
      'module-resolver',
      {
        root: ['.'],
        extensions: ['.ios.ts', '.android.ts', '.native.ts', '.web.ts', '.ts', '.tsx', '.js', '.json'],
        alias: {
          '@app': './src/app',
          '@features': './src/features',
          '@shared': './src/shared',
          '@theme': './src/theme',
          '@i18n': './src/i18n',
        },
      },
    ],
    // Required by Zod v4 (`export * as core from ...`) under Metro + Babel 7.
    '@babel/plugin-transform-export-namespace-from',
    // IMPORTANT: `react-native-worklets/plugin` MUST remain last for Reanimated 4+.
    'react-native-worklets/plugin',
  ],
};

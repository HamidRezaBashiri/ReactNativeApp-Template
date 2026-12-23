import type { LinkingOptions } from '@react-navigation/native';
import type { RootStackParamList } from './types';

export const linking: LinkingOptions<RootStackParamList> = {
  prefixes: ['apptemplate://', 'https://app.example.com'],
  config: {
    screens: {
      Main: {
        screens: {
          HomeTab: 'home',
          SettingsTab: 'settings',
        },
      },
      Auth: {
        screens: {
          SignIn: 'sign-in',
        },
      },
    },
  },
};

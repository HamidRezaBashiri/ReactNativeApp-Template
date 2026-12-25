import type { LinkingOptions } from '@react-navigation/native';
import { env } from '@shared/api';
import type { RootStackParamList } from './types';

export const linking: LinkingOptions<RootStackParamList> = {
  prefixes: [`${env.DEEP_LINK_SCHEME}://`, `https://${env.APP_LINK_DOMAIN}`],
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
          SignUp: 'sign-up',
          ForgotPassword: 'forgot-password',
        },
      },
      BiometricLock: 'lock',
    },
  },
};

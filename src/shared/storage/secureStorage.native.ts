import * as Keychain from 'react-native-keychain';
import type { SecureStorage } from './types';

const SERVICE_PREFIX = 'com.apptemplate.secure.';

const serviceFor = (key: string): string => `${SERVICE_PREFIX}${key}`;

export const secureStorage: SecureStorage = {
  async setItem(key, value) {
    await Keychain.setGenericPassword(key, value, {
      service: serviceFor(key),
      accessible: Keychain.ACCESSIBLE.WHEN_UNLOCKED_THIS_DEVICE_ONLY,
    });
  },
  async getItem(key) {
    const credentials = await Keychain.getGenericPassword({
      service: serviceFor(key),
    });
    if (!credentials) {
      return null;
    }
    return credentials.password;
  },
  async removeItem(key) {
    await Keychain.resetGenericPassword({
      service: serviceFor(key),
    });
  },
};

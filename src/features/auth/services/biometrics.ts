import * as Keychain from 'react-native-keychain';
import { STORAGE_KEYS } from '@shared/storage';

const BIOMETRIC_SERVICE = `com.apptemplate.secure.${STORAGE_KEYS.AUTH_BIOMETRIC_SECRET}`;

export interface BiometricResult {
  success: boolean;
  cancelled?: boolean;
  invalidated?: boolean;
}

export async function isBiometricsAvailable(): Promise<boolean> {
  try {
    const type = await Keychain.getSupportedBiometryType();
    return type !== null && type !== undefined;
  } catch {
    return false;
  }
}

export async function enableBiometricSecret(): Promise<boolean> {
  try {
    await Keychain.setGenericPassword('biometric-unlock', 'unlocked', {
      service: BIOMETRIC_SERVICE,
      accessible: Keychain.ACCESSIBLE.WHEN_UNLOCKED_THIS_DEVICE_ONLY,
      accessControl: Keychain.ACCESS_CONTROL.BIOMETRY_ANY,
    });
    return true;
  } catch {
    return false;
  }
}

export async function disableBiometricSecret(): Promise<void> {
  try {
    await Keychain.resetGenericPassword({ service: BIOMETRIC_SERVICE });
  } catch {
    // Ignore reset failures if the biometric key was already invalidated.
  }
}

export async function authenticateWithBiometrics(promptTitle: string): Promise<BiometricResult> {
  try {
    const result = await Keychain.getGenericPassword({
      service: BIOMETRIC_SERVICE,
      authenticationPrompt: { title: promptTitle },
    });
    if (!result) {
      return { success: false, invalidated: true };
    }
    return { success: true };
  } catch (error) {
    const message =
      error instanceof Error ? error.message.toLowerCase() : String(error).toLowerCase();
    if (message.includes('cancel') || message.includes('user')) {
      return { success: false, cancelled: true };
    }
    if (message.includes('invalidated') || message.includes('permanently')) {
      return { success: false, invalidated: true };
    }
    return { success: false };
  }
}

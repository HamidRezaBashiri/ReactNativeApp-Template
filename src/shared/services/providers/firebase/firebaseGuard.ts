import { createNotConfiguredError, env } from '@shared/api';

/**
 * Ensures Firebase native modules are only invoked once explicitly enabled.
 * See docs/backends.md for installing @react-native-firebase/* and adding
 * google-services.json / GoogleService-Info.plist.
 */
export function assertFirebaseConfigured(capability: string): never {
  const hint = env.FIREBASE_ENABLED
    ? `firebase:${capability} (wire SDK in src/shared/services/providers/firebase/)`
    : `firebase:${capability} (set FIREBASE_ENABLED=true after native setup)`;
  throw createNotConfiguredError(hint);
}

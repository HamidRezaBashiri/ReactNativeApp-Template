import type { PushService } from '../../contracts';
import { assertFirebaseConfigured } from './firebaseGuard';

const noopUnsubscribe = () => {};

/**
 * Guarded Firebase Cloud Messaging adapter.
 * Fresh clones build without google-services.json / GoogleService-Info.plist.
 * See docs/backends.md for enabling @react-native-firebase/messaging v26+.
 */
export function createFirebasePushService(): PushService {
  return {
    providerName: 'firebase',
    async requestPermission() {
      return assertFirebaseConfigured('push.requestPermission');
    },
    async getToken() {
      return null;
    },
    async deleteToken() {
      return assertFirebaseConfigured('push.deleteToken');
    },
    onTokenRefresh() {
      return noopUnsubscribe;
    },
    onForegroundMessage() {
      return noopUnsubscribe;
    },
    onNotificationOpened() {
      return noopUnsubscribe;
    },
    async getInitialNotification() {
      return null;
    },
    registerBackgroundHandler() {
      // No-op until @react-native-firebase/messaging is installed and wired.
    },
    async subscribeToTopic() {
      return assertFirebaseConfigured('push.subscribeToTopic');
    },
    async unsubscribeFromTopic() {
      return assertFirebaseConfigured('push.unsubscribeFromTopic');
    },
  };
}

import type { PushService } from '../../contracts';
import { assertFirebaseConfigured } from './firebaseGuard';

export function createFirebasePushService(): PushService {
  return {
    providerName: 'firebase',
    async requestPermission() {
      return assertFirebaseConfigured('push.requestPermission');
    },
    async getToken() {
      return null;
    },
    async subscribeToTopic() {
      return assertFirebaseConfigured('push.subscribeToTopic');
    },
    async unsubscribeFromTopic() {
      return assertFirebaseConfigured('push.unsubscribeFromTopic');
    },
  };
}

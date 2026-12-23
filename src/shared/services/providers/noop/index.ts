import type { AnalyticsService, PushService } from '../../contracts';

export function createNoopPushService(): PushService {
  return {
    providerName: 'none',
    async requestPermission() {
      return false;
    },
    async getToken() {
      return null;
    },
    async subscribeToTopic() {},
    async unsubscribeFromTopic() {},
  };
}

export function createNoopAnalyticsService(): AnalyticsService {
  return {
    providerName: 'none',
    track() {},
    identify() {},
    reset() {},
  };
}

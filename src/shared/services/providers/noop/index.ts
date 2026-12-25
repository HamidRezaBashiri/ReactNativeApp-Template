import type { AnalyticsService, ErrorReporterService, PushService } from '../../contracts';

const noopUnsubscribe = () => {};

export function createNoopPushService(): PushService {
  return {
    providerName: 'none',
    async requestPermission() {
      return false;
    },
    async getToken() {
      return null;
    },
    async deleteToken() {},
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
    registerBackgroundHandler() {},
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

export function createNoopErrorReporter(): ErrorReporterService {
  return {
    providerName: 'none',
    init() {},
    captureException() {},
    captureMessage() {},
    setUser() {},
    addBreadcrumb() {},
  };
}

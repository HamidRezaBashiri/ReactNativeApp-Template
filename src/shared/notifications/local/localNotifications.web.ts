import type { LocalNotificationsService } from './types';

export const localNotifications: LocalNotificationsService = {
  async bootstrapChannels() {},
  async displayNotification(input) {
    return input.id ?? 'web-noop';
  },
  async scheduleNotification(input) {
    return input.id ?? 'web-noop';
  },
  async cancelNotification() {},
  async cancelAll() {},
  async listScheduledIds() {
    return [];
  },
  async setBadgeCount() {},
  async getInitialNotification() {
    return null;
  },
  onNotificationEvent() {
    return () => {};
  },
};

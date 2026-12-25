import type { PermissionsService } from './types';

interface WebNotificationAPI {
  permission: 'default' | 'granted' | 'denied';
  requestPermission(): Promise<'default' | 'granted' | 'denied'>;
}

function getWebNotification(): WebNotificationAPI | undefined {
  return (globalThis as { Notification?: WebNotificationAPI }).Notification;
}

export function promptOpenSettings(): void {}

export const permissions: PermissionsService = {
  async check(permission) {
    const api = getWebNotification();
    if (permission === 'notifications' && api) {
      if (api.permission === 'granted') {
        return 'granted';
      }
      if (api.permission === 'denied') {
        return 'blocked';
      }
      return 'denied';
    }
    return 'unavailable';
  },
  async request(permission) {
    const api = getWebNotification();
    if (permission === 'notifications' && api) {
      const result = await api.requestPermission();
      return result === 'granted' ? 'granted' : 'blocked';
    }
    return 'unavailable';
  },
  async openSettings() {},
};

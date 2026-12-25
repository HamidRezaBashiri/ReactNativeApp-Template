import { Linking } from 'react-native';
import { consumePendingLink, setPendingLink } from '../navigation/pendingLink';
import { localNotifications } from '@shared/notifications';
import {
  displayForegroundPush,
  resolveNotificationUrl,
  routeNotificationData,
} from './notificationRouter';

describe('notificationRouter', () => {
  beforeEach(() => {
    consumePendingLink();
    jest.clearAllMocks();
  });

  it('resolves valid deep-link URLs and route names', () => {
    expect(resolveNotificationUrl({ route: 'settings' })).toBe('apptemplate://settings');
    expect(resolveNotificationUrl({ url: 'apptemplate://home' })).toBe('apptemplate://home');
    expect(resolveNotificationUrl({ url: 'https://evil.example.com/phish' })).toBeNull();
    expect(resolveNotificationUrl({ route: 'unknown' })).toBeNull();
  });

  it('queues pending link when navigation is not ready or user is unauthenticated', async () => {
    const handled = await routeNotificationData(
      { route: 'settings' },
      { isNavigationReady: false, isAuthenticated: false },
    );
    expect(handled).toBe(true);
    expect(consumePendingLink()).toBe('apptemplate://settings');
  });

  it('opens URL immediately when authenticated and ready', async () => {
    const openSpy = jest.spyOn(Linking, 'openURL').mockResolvedValue(undefined);
    const handled = await routeNotificationData(
      { route: 'home' },
      { isNavigationReady: true, isAuthenticated: true },
    );
    expect(handled).toBe(true);
    expect(openSpy).toHaveBeenCalledWith('apptemplate://home');
    setPendingLink(null);
  });

  it('displays foreground push messages via localNotifications', async () => {
    const displaySpy = jest.spyOn(localNotifications, 'displayNotification');
    await displayForegroundPush({
      messageId: 'm1',
      title: 'Hello',
      body: 'World',
      data: { route: 'home' },
    });
    expect(displaySpy).toHaveBeenCalledWith(
      expect.objectContaining({
        id: 'm1',
        title: 'Hello',
        body: 'World',
        channelId: 'alerts',
      }),
    );
  });
});

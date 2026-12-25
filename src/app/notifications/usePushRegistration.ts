import { useEffect } from 'react';
import { Platform } from 'react-native';
import { useAuthStore } from '@features/auth';
import { logger } from '@shared/logging';
import { localNotifications } from '@shared/notifications';
import { services } from '@shared/services';
import { displayForegroundPush, routeNotificationData } from './notificationRouter';

export function usePushRegistration(isNavigationReady: boolean): void {
  const status = useAuthStore((s) => s.status);
  const userId = useAuthStore((s) => s.session?.user.id);
  const isAuthenticated = status === 'authenticated' || status === 'guest';

  useEffect(() => {
    void localNotifications.bootstrapChannels().catch((error: unknown) => {
      logger.warn('Failed to bootstrap notification channels', { error: String(error) });
    });

    const unsubscribeLocal = localNotifications.onNotificationEvent((event) => {
      void routeNotificationData(event.data, { isNavigationReady, isAuthenticated });
    });

    void localNotifications.getInitialNotification().then((initial) => {
      if (initial?.data) {
        void routeNotificationData(initial.data, { isNavigationReady, isAuthenticated });
      }
    });

    return () => {
      unsubscribeLocal();
    };
  }, [isAuthenticated, isNavigationReady]);

  useEffect(() => {
    if (status !== 'authenticated' || !userId || services.push.providerName === 'none') {
      return undefined;
    }

    let active = true;
    const registerToken = async (token: string) => {
      try {
        await services.data.create('device-tokens', {
          userId,
          token,
          platform: Platform.OS,
        });
      } catch (error) {
        logger.warn('Failed to register push token', { error: String(error) });
      }
    };

    const init = async () => {
      try {
        const granted = await services.push.requestPermission();
        if (!granted || !active) {
          return;
        }
        const token = await services.push.getToken();
        if (token && active) {
          await registerToken(token);
        }
        const initial = await services.push.getInitialNotification();
        if (initial && active) {
          await routeNotificationData(initial.message.data, {
            isNavigationReady,
            isAuthenticated: true,
          });
        }
      } catch (error) {
        logger.warn('Push registration skipped', { error: String(error) });
      }
    };

    void init();

    const unsubscribeToken = services.push.onTokenRefresh((nextToken) => {
      void registerToken(nextToken);
    });
    const unsubscribeForeground = services.push.onForegroundMessage((message) => {
      void displayForegroundPush(message);
    });
    const unsubscribeOpened = services.push.onNotificationOpened((event) => {
      void routeNotificationData(event.message.data, {
        isNavigationReady,
        isAuthenticated: true,
      });
    });

    return () => {
      active = false;
      unsubscribeToken();
      unsubscribeForeground();
      unsubscribeOpened();
    };
  }, [isNavigationReady, status, userId]);
}

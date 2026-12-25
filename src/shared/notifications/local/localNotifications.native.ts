import notifee, {
  AndroidImportance,
  EventType,
  TriggerType,
  type Event,
} from 'react-native-notify-kit';
import i18n from '@i18n';
import type { LocalNotificationPressEvent, LocalNotificationsService } from './types';

function extractStringData(raw?: Record<string, unknown>): Record<string, string> | undefined {
  if (!raw) {
    return undefined;
  }
  const result: Record<string, string> = {};
  for (const [key, value] of Object.entries(raw)) {
    if (typeof value === 'string') {
      result[key] = value;
    } else if (typeof value === 'number' || typeof value === 'boolean') {
      result[key] = String(value);
    }
  }
  return result;
}

function mapEvent(event: Event): LocalNotificationPressEvent | null {
  if (event.type !== EventType.PRESS && event.type !== EventType.ACTION_PRESS) {
    return null;
  }
  const data = extractStringData(event.detail.notification?.data);
  return {
    type: event.type === EventType.ACTION_PRESS ? 'action_press' : 'press',
    ...(event.detail.notification?.id ? { id: event.detail.notification.id } : {}),
    ...(event.detail.pressAction?.id ? { actionId: event.detail.pressAction.id } : {}),
    ...(data ? { data } : {}),
  };
}

export const localNotifications: LocalNotificationsService = {
  async bootstrapChannels() {
    await Promise.all([
      notifee.createChannel({
        id: 'default',
        name: i18n.t('notifications:channelDefault'),
        importance: AndroidImportance.DEFAULT,
      }),
      notifee.createChannel({
        id: 'reminders',
        name: i18n.t('notifications:channelReminders'),
        importance: AndroidImportance.HIGH,
      }),
      notifee.createChannel({
        id: 'alerts',
        name: i18n.t('notifications:channelAlerts'),
        importance: AndroidImportance.HIGH,
      }),
    ]);
  },

  async displayNotification(input) {
    const notification = {
      ...(input.id ? { id: input.id } : {}),
      title: input.title,
      body: input.body,
      ...(input.data ? { data: input.data } : {}),
      android: {
        channelId: input.channelId ?? 'default',
        pressAction: { id: 'default' },
      },
    };
    return notifee.displayNotification(notification);
  },

  async scheduleNotification(input) {
    return notifee.createTriggerNotification(
      {
        ...(input.id ? { id: input.id } : {}),
        title: input.title,
        body: input.body,
        ...(input.data ? { data: input.data } : {}),
        android: {
          channelId: input.channelId ?? 'reminders',
          pressAction: { id: 'default' },
        },
      },
      {
        type: TriggerType.TIMESTAMP,
        timestamp: input.timestampMs,
      },
    );
  },

  async cancelNotification(id) {
    await notifee.cancelNotification(id);
  },

  async cancelAll() {
    await notifee.cancelAllNotifications();
  },

  async listScheduledIds() {
    return notifee.getTriggerNotificationIds();
  },

  async setBadgeCount(count) {
    await notifee.setBadgeCount(Math.max(0, count));
  },

  async getInitialNotification() {
    const initial = await notifee.getInitialNotification();
    if (!initial) {
      return null;
    }
    const data = extractStringData(initial.notification.data);
    return {
      type: 'press',
      ...(initial.notification.id ? { id: initial.notification.id } : {}),
      ...(initial.pressAction?.id ? { actionId: initial.pressAction.id } : {}),
      ...(data ? { data } : {}),
    };
  },

  onNotificationEvent(listener) {
    return notifee.onForegroundEvent((event) => {
      const mapped = mapEvent(event);
      if (mapped) {
        listener(mapped);
      }
    });
  },
};

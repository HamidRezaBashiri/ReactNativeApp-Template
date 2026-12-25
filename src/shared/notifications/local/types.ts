export type NotificationChannelId = 'default' | 'reminders' | 'alerts';

export interface LocalNotificationInput {
  id?: string;
  title: string;
  body: string;
  channelId?: NotificationChannelId;
  data?: Record<string, string>;
}

export interface ScheduledNotificationInput extends LocalNotificationInput {
  timestampMs: number;
}

export interface LocalNotificationPressEvent {
  type: 'press' | 'action_press';
  id?: string;
  actionId?: string;
  data?: Record<string, string>;
}

export interface LocalNotificationsService {
  bootstrapChannels(): Promise<void>;
  displayNotification(input: LocalNotificationInput): Promise<string>;
  scheduleNotification(input: ScheduledNotificationInput): Promise<string>;
  cancelNotification(id: string): Promise<void>;
  cancelAll(): Promise<void>;
  listScheduledIds(): Promise<string[]>;
  setBadgeCount(count: number): Promise<void>;
  getInitialNotification(): Promise<LocalNotificationPressEvent | null>;
  onNotificationEvent(listener: (event: LocalNotificationPressEvent) => void): () => void;
}

export type NotificationData = Record<string, string>;

export interface PushMessage {
  messageId?: string;
  title?: string;
  body?: string;
  data?: NotificationData;
}

export interface NotificationOpenEvent {
  source: 'background' | 'quit';
  message: PushMessage;
}

export type UnsubscribeFn = () => void;

export interface PushService {
  readonly providerName: string;
  requestPermission(): Promise<boolean>;
  getToken(): Promise<string | null>;
  deleteToken(): Promise<void>;
  onTokenRefresh(listener: (token: string) => void): UnsubscribeFn;
  onForegroundMessage(listener: (message: PushMessage) => void): UnsubscribeFn;
  onNotificationOpened(listener: (event: NotificationOpenEvent) => void): UnsubscribeFn;
  getInitialNotification(): Promise<NotificationOpenEvent | null>;
  registerBackgroundHandler(handler: (message: PushMessage) => Promise<void>): void;
  subscribeToTopic(topic: string): Promise<void>;
  unsubscribeFromTopic(topic: string): Promise<void>;
}

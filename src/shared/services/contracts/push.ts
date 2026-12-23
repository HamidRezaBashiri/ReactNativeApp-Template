export interface PushService {
  readonly providerName: string;
  requestPermission(): Promise<boolean>;
  getToken(): Promise<string | null>;
  subscribeToTopic(topic: string): Promise<void>;
  unsubscribeFromTopic(topic: string): Promise<void>;
}

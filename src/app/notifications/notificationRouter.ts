import { Linking } from 'react-native';
import { z } from 'zod';
import { env } from '@shared/api';
import { logger } from '@shared/logging';
import { localNotifications } from '@shared/notifications';
import type { NotificationData, PushMessage } from '@shared/services';
import { setPendingLink } from '../navigation/pendingLink';

export const NotificationPayloadSchema = z.object({
  url: z.string().optional(),
  route: z.enum(['home', 'settings', 'sign-in']).optional(),
});

export type ParsedNotificationPayload = z.infer<typeof NotificationPayloadSchema>;

export function resolveNotificationUrl(data?: NotificationData): string | null {
  if (!data) {
    return null;
  }

  const parsed = NotificationPayloadSchema.safeParse(data);
  if (!parsed.success) {
    return null;
  }

  if (parsed.data.url && parsed.data.url.startsWith(`${env.DEEP_LINK_SCHEME}://`)) {
    return parsed.data.url;
  }

  if (parsed.data.url && parsed.data.url.startsWith(`https://${env.APP_LINK_DOMAIN}`)) {
    return parsed.data.url;
  }

  if (parsed.data.route) {
    return `${env.DEEP_LINK_SCHEME}://${parsed.data.route}`;
  }

  return null;
}

export interface RouteNotificationOptions {
  isNavigationReady: boolean;
  isAuthenticated: boolean;
}

export async function routeNotificationData(
  data: NotificationData | undefined,
  options: RouteNotificationOptions,
): Promise<boolean> {
  const url = resolveNotificationUrl(data);
  if (!url) {
    return false;
  }

  if (!options.isNavigationReady || !options.isAuthenticated) {
    setPendingLink(url);
    return true;
  }

  try {
    await Linking.openURL(url);
    return true;
  } catch (error) {
    logger.warn('Failed to open notification deep link', { url, error: String(error) });
    return false;
  }
}

export async function displayForegroundPush(message: PushMessage): Promise<void> {
  if (!message.title && !message.body) {
    return;
  }
  await localNotifications.displayNotification({
    ...(message.messageId ? { id: message.messageId } : {}),
    title: message.title ?? env.APP_NAME,
    body: message.body ?? '',
    channelId: 'alerts',
    ...(message.data ? { data: message.data } : {}),
  });
}

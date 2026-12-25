import * as Sentry from '@sentry/react-native';
import { env } from '@shared/api';
import { redactContext } from '@shared/logging';
import type { ErrorReporterService, ErrorReporterUser } from '../../contracts';

let initialized = false;

export function createSentryErrorReporter(): ErrorReporterService {
  return {
    providerName: 'sentry',
    init(): void {
      if (initialized || !env.SENTRY_DSN) {
        return;
      }
      Sentry.init({
        dsn: env.SENTRY_DSN,
        environment: env.APP_ENV,
        enableAutoSessionTracking: true,
        tracesSampleRate: env.APP_ENV === 'production' ? 0.2 : 1.0,
      });
      initialized = true;
    },
    captureException(error: unknown, context?: Record<string, unknown>): void {
      if (!initialized) {
        return;
      }
      const safeContext = redactContext(context);
      Sentry.captureException(error, safeContext ? { extra: safeContext } : undefined);
    },
    captureMessage(message: string, context?: Record<string, unknown>): void {
      if (!initialized) {
        return;
      }
      const safeContext = redactContext(context);
      Sentry.captureMessage(message, safeContext ? { extra: safeContext } : undefined);
    },
    setUser(user: ErrorReporterUser | null): void {
      if (!initialized) {
        return;
      }
      Sentry.setUser(user ? { id: user.id } : null);
    },
    addBreadcrumb(category: string, message: string, data?: Record<string, unknown>): void {
      if (!initialized) {
        return;
      }
      const safeData = redactContext(data);
      Sentry.addBreadcrumb({
        category,
        message,
        ...(safeData ? { data: safeData } : {}),
      });
    },
  };
}

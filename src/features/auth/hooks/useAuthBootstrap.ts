import { useEffect } from 'react';
import { env, queryClient, setAuthFailureHandler, setTokenRefreshHandler } from '@shared/api';
import { logger } from '@shared/logging';
import { services } from '@shared/services';
import {
  encryptedStorage,
  ensureEncryptedStorage,
  resetAllRegisteredStores,
} from '@shared/storage';
import { useAuthStore } from '../store/useAuthStore';

export async function performSignOut(): Promise<void> {
  try {
    await services.auth.signOut();
  } catch (error) {
    logger.warn('Sign out request failed; clearing local state', { error: String(error) });
  } finally {
    services.errorReporter.setUser(null);
    services.analytics.reset();
    queryClient.clear();
    encryptedStorage.clearAll();
    resetAllRegisteredStores();
    useAuthStore.getState().setSession(null, 'unauthenticated');
  }
}

export function useAuthBootstrap(): void {
  useEffect(() => {
    let active = true;

    setTokenRefreshHandler(async () => {
      const refreshed = await services.auth.refreshSession();
      if (!refreshed) {
        return null;
      }
      useAuthStore.getState().setSession(refreshed, 'authenticated');
      return refreshed.accessToken;
    });

    setAuthFailureHandler(async () => {
      await performSignOut();
    });

    const bootstrap = async () => {
      try {
        await ensureEncryptedStorage();
        const session = await services.auth.getSession();
        if (!active) {
          return;
        }
        if (session) {
          services.errorReporter.setUser({ id: session.user.id });
          services.analytics.identify(session.user.id);
          const locked = env.BIOMETRICS_ENABLED && useAuthStore.getState().biometricsEnabled;
          useAuthStore.getState().setSession(session, locked ? 'locked' : 'authenticated');
          return;
        }
        useAuthStore.getState().setSession(null, 'unauthenticated');
      } catch (error) {
        logger.error('Auth bootstrap failed', error);
        if (active) {
          useAuthStore.getState().setSession(null, 'unauthenticated');
        }
      }
    };

    void bootstrap();

    return () => {
      active = false;
      setTokenRefreshHandler(null);
      setAuthFailureHandler(null);
    };
  }, []);
}

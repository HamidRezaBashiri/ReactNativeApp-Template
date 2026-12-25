import { AppState, type AppStateStatus, Platform } from 'react-native';
import NetInfo from '@react-native-community/netinfo';
import { createSyncStoragePersister } from '@tanstack/query-sync-storage-persister';
import { QueryClient, focusManager, onlineManager } from '@tanstack/react-query';
import { STORAGE_KEYS, encryptedStorage } from '@shared/storage';
import { toAppError } from './errors';

export const QUERY_CACHE_BUSTER = '1';

export function createQueryClient(): QueryClient {
  return new QueryClient({
    defaultOptions: {
      queries: {
        staleTime: 60_000,
        gcTime: 24 * 60 * 60_000,
        retry: (failureCount, error) => {
          const appError = toAppError(error);
          return appError.retryable && failureCount < 2;
        },
        networkMode: 'offlineFirst',
      },
      mutations: {
        retry: false,
      },
    },
  });
}

export const queryClient = createQueryClient();

export const queryPersister = createSyncStoragePersister({
  key: STORAGE_KEYS.QUERY_CACHE,
  storage: {
    getItem: (key) => encryptedStorage.getString(key) ?? null,
    setItem: (key, value) => {
      encryptedStorage.setString(key, value);
    },
    removeItem: (key) => {
      encryptedStorage.remove(key);
    },
  },
});

export function setupQueryFocusManager(): () => void {
  if (Platform.OS === 'web') {
    return () => {};
  }

  const subscription = AppState.addEventListener('change', (status: AppStateStatus) => {
    focusManager.setFocused(status === 'active');
  });

  return () => {
    subscription.remove();
  };
}

export function setupQueryOnlineManager(): () => void {
  if (Platform.OS === 'web') {
    return () => {};
  }

  let unsubscribe: (() => void) | undefined;
  onlineManager.setEventListener((setOnline) => {
    unsubscribe = NetInfo.addEventListener((state) => {
      setOnline(Boolean(state.isConnected && state.isInternetReachable !== false));
    });
    return unsubscribe;
  });

  return () => {
    unsubscribe?.();
    unsubscribe = undefined;
  };
}

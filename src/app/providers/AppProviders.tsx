import { type ReactNode, useEffect } from 'react';
import { QueryClientProvider } from '@tanstack/react-query';
import { PersistQueryClientProvider } from '@tanstack/react-query-persist-client';
import { I18nextProvider } from 'react-i18next';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import { KeyboardProvider } from 'react-native-keyboard-controller';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { StyleSheet } from 'react-native-unistyles';
import { applyThemeMode, useSettingsStore } from '@features/settings';
import i18n from '@i18n';
import {
  QUERY_CACHE_BUSTER,
  env,
  queryClient,
  queryPersister,
  setupQueryFocusManager,
  setupQueryOnlineManager,
} from '@shared/api';
import { setErrorSink } from '@shared/logging';
import { services } from '@shared/services';

// Hydrate persisted theme mode synchronously before first render to avoid flashes.
applyThemeMode(useSettingsStore.getState().themeMode);

// Initialize optional crash reporter (no-op unless SENTRY_DSN is configured).
services.errorReporter.init();

export interface AppProvidersProps {
  children: ReactNode;
}

export function AppProviders({ children }: AppProvidersProps) {
  useEffect(() => {
    const cleanupFocus = setupQueryFocusManager();
    const cleanupOnline = setupQueryOnlineManager();
    setErrorSink((entry) => {
      if (entry.error !== undefined) {
        services.errorReporter.captureException(entry.error, {
          message: entry.message,
          ...(entry.context ?? {}),
        });
      }
    });

    return () => {
      cleanupFocus();
      cleanupOnline();
      setErrorSink(null);
    };
  }, []);

  const queryTree = env.ENABLE_OFFLINE_PERSISTENCE ? (
    <PersistQueryClientProvider
      client={queryClient}
      persistOptions={{
        persister: queryPersister,
        buster: QUERY_CACHE_BUSTER,
        dehydrateOptions: {
          shouldDehydrateQuery: (query) =>
            query.state.status === 'success' && query.meta?.persist !== false,
        },
      }}
    >
      {children}
    </PersistQueryClientProvider>
  ) : (
    <QueryClientProvider client={queryClient}>{children}</QueryClientProvider>
  );

  return (
    <GestureHandlerRootView style={styles.root}>
      <SafeAreaProvider>
        <KeyboardProvider>
          <I18nextProvider i18n={i18n}>{queryTree}</I18nextProvider>
        </KeyboardProvider>
      </SafeAreaProvider>
    </GestureHandlerRootView>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
  },
});

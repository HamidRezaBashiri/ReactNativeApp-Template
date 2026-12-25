import { useEffect, useState } from 'react';
import { StatusBar } from 'react-native';
import { QueryErrorResetBoundary } from '@tanstack/react-query';
import { useUnistyles } from 'react-native-unistyles';
import { useAuthBootstrap } from '@features/auth';
import { syncRootWindowBackground } from '@features/settings';
import { OfflineBanner } from '@shared/components';
import { ErrorBoundary } from './ErrorBoundary';
import { RootNavigator } from './navigation/RootNavigator';
import { usePushRegistration } from './notifications/usePushRegistration';
import { AppProviders } from './providers/AppProviders';

function AppContent() {
  const { rt } = useUnistyles();
  const [navReady, setNavReady] = useState(false);

  useAuthBootstrap();
  usePushRegistration(navReady);

  useEffect(() => {
    syncRootWindowBackground();
  }, [rt.themeName]);

  return (
    <>
      <StatusBar animated barStyle={rt.themeName === 'dark' ? 'light-content' : 'dark-content'} />
      <OfflineBanner />
      <QueryErrorResetBoundary>
        {({ reset }) => (
          <ErrorBoundary onReset={reset}>
            <RootNavigator onReady={() => setNavReady(true)} />
          </ErrorBoundary>
        )}
      </QueryErrorResetBoundary>
    </>
  );
}

export function App() {
  return (
    <AppProviders>
      <AppContent />
    </AppProviders>
  );
}

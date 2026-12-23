import { useEffect } from 'react';
import { StatusBar } from 'react-native';
import { useUnistyles } from 'react-native-unistyles';
import { syncRootWindowBackground } from '@features/settings';
import { ErrorBoundary } from './ErrorBoundary';
import { RootNavigator } from './navigation/RootNavigator';
import { AppProviders } from './providers/AppProviders';

function AppContent() {
  const { rt } = useUnistyles();

  useEffect(() => {
    syncRootWindowBackground();
  }, [rt.themeName]);

  return (
    <>
      <StatusBar animated barStyle={rt.themeName === 'dark' ? 'light-content' : 'dark-content'} />
      <ErrorBoundary>
        <RootNavigator />
      </ErrorBoundary>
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

import { Component, type ErrorInfo, type ReactNode } from 'react';
import { View } from 'react-native';
import { StyleSheet } from 'react-native-unistyles';
import i18n from '@i18n';
import { AppText, Button } from '@shared/components';

interface ErrorBoundaryProps {
  children: ReactNode;
}

interface ErrorBoundaryState {
  hasError: boolean;
}

export class ErrorBoundary extends Component<ErrorBoundaryProps, ErrorBoundaryState> {
  state: ErrorBoundaryState = {
    hasError: false,
  };

  static getDerivedStateFromError(): ErrorBoundaryState {
    return { hasError: true };
  }

  componentDidCatch(error: Error, errorInfo: ErrorInfo): void {
    if (__DEV__) {
      console.error('ErrorBoundary caught error:', error, errorInfo.componentStack);
    }
    // Route crash reporting through services.analytics / Crashlytics when enabled.
  }

  private handleReset = (): void => {
    this.setState({ hasError: false });
  };

  render(): ReactNode {
    if (this.state.hasError) {
      return (
        <View style={styles.container} testID="app-error-boundary">
          <AppText variant="title" tone="danger" style={styles.title}>
            {i18n.t('error:boundaryTitle')}
          </AppText>
          <AppText variant="body" tone="secondary" style={styles.description}>
            {i18n.t('error:boundaryDescription')}
          </AppText>
          <Button label={i18n.t('common:retry')} onPress={this.handleReset} />
        </View>
      );
    }

    return this.props.children;
  }
}

const styles = StyleSheet.create((theme) => ({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: theme.spacing.xl,
    backgroundColor: theme.colors.surface.canvas,
  },
  title: {
    textAlign: 'center',
    marginBottom: theme.spacing.sm,
  },
  description: {
    textAlign: 'center',
    marginBottom: theme.spacing.lg,
  },
}));

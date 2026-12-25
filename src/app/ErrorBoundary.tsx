import { Component, type ErrorInfo, type ReactNode } from 'react';
import { View } from 'react-native';
import { StyleSheet } from 'react-native-unistyles';
import i18n from '@i18n';
import { AppText, Button } from '@shared/components';
import { logger } from '@shared/logging';
import { services } from '@shared/services';

interface ErrorBoundaryProps {
  children: ReactNode;
  onReset?: () => void;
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
    logger.error('ErrorBoundary caught error', error, {
      componentStack: errorInfo.componentStack ?? undefined,
    });
    services.errorReporter.captureException(error, {
      componentStack: errorInfo.componentStack ?? undefined,
    });
  }

  private handleReset = (): void => {
    this.props.onReset?.();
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
          <Button
            label={i18n.t('common:retry')}
            onPress={this.handleReset}
            testID="app-error-boundary-retry"
          />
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

import { View } from 'react-native';
import { StyleSheet } from 'react-native-unistyles';
import { AppText } from './AppText';
import { Button } from './Button';

export interface ErrorStateProps {
  title: string;
  description: string;
  retryLabel: string;
  onRetry: () => void;
  accessibilityLabel?: string;
  testID?: string;
}

export function ErrorState({
  title,
  description,
  retryLabel,
  onRetry,
  accessibilityLabel,
  testID,
}: ErrorStateProps) {
  return (
    <View
      style={styles.container}
      testID={testID}
      accessibilityRole="alert"
      accessibilityLabel={accessibilityLabel ?? `${title}. ${description}`}
    >
      <AppText variant="subtitle" tone="danger" style={styles.title}>
        {title}
      </AppText>
      <AppText variant="body" tone="secondary" style={styles.description}>
        {description}
      </AppText>
      <Button
        label={retryLabel}
        variant="primary"
        size="sm"
        onPress={onRetry}
        testID={testID ? `${testID}-retry` : undefined}
        style={styles.button}
      />
    </View>
  );
}

const styles = StyleSheet.create((theme) => ({
  container: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: theme.spacing.xxxl,
    paddingHorizontal: theme.spacing.xl,
    borderRadius: theme.radii.lg,
    backgroundColor: theme.colors.status.dangerSoft,
  },
  title: {
    textAlign: 'center',
    marginBottom: theme.spacing.xs,
  },
  description: {
    textAlign: 'center',
  },
  button: {
    marginTop: theme.spacing.lg,
  },
}));

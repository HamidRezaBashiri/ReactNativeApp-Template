import { View } from 'react-native';
import { StyleSheet } from 'react-native-unistyles';
import { AppText } from './AppText';
import { Button } from './Button';

export interface EmptyStateProps {
  title: string;
  description?: string;
  actionLabel?: string;
  onAction?: () => void;
  accessibilityLabel?: string;
  testID?: string;
}

export function EmptyState({
  title,
  description,
  actionLabel,
  onAction,
  accessibilityLabel,
  testID,
}: EmptyStateProps) {
  return (
    <View
      style={styles.container}
      testID={testID}
      accessibilityRole="summary"
      accessibilityLabel={accessibilityLabel ?? (description ? `${title}. ${description}` : title)}
    >
      <AppText variant="subtitle" style={styles.title}>
        {title}
      </AppText>
      {description ? (
        <AppText variant="body" tone="secondary" style={styles.description}>
          {description}
        </AppText>
      ) : null}
      {actionLabel && onAction ? (
        <Button
          label={actionLabel}
          variant="secondary"
          size="sm"
          onPress={onAction}
          style={styles.button}
        />
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create((theme) => ({
  container: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: theme.spacing.xxxl,
    paddingHorizontal: theme.spacing.xl,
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

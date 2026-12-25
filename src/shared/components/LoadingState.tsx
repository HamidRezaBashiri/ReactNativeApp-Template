import { ActivityIndicator, View } from 'react-native';
import { StyleSheet, withUnistyles } from 'react-native-unistyles';
import { AppText } from './AppText';

const BrandIndicator = withUnistyles(ActivityIndicator, (theme) => ({
  color: theme.colors.brand.primary,
}));

export interface LoadingStateProps {
  label?: string;
  accessibilityLabel?: string;
  testID?: string;
}

export function LoadingState({ label, accessibilityLabel, testID }: LoadingStateProps) {
  return (
    <View
      style={styles.container}
      testID={testID}
      accessibilityRole="progressbar"
      accessibilityLabel={accessibilityLabel ?? label}
    >
      <BrandIndicator size="large" />
      {label ? (
        <AppText variant="body" tone="secondary" style={styles.label}>
          {label}
        </AppText>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create((theme) => ({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: theme.spacing.xxxl,
  },
  label: {
    marginTop: theme.spacing.md,
  },
}));

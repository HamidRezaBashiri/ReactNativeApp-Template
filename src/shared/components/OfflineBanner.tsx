import { View } from 'react-native';
import { useTranslation } from 'react-i18next';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { StyleSheet, useUnistyles } from 'react-native-unistyles';
import { useNetworkStatus } from '../hooks/useNetworkStatus';
import { AppText } from './AppText';

export interface OfflineBannerProps {
  forceVisible?: boolean;
  testID?: string;
}

export function OfflineBanner({
  forceVisible = false,
  testID = 'offline-banner',
}: OfflineBannerProps) {
  const { t } = useTranslation('common');
  const { isOffline } = useNetworkStatus();
  const insets = useSafeAreaInsets();
  const { theme } = useUnistyles();

  if (!forceVisible && !isOffline) {
    return null;
  }

  return (
    <View
      style={[styles.container, { paddingTop: Math.max(insets.top, theme.spacing.sm) }]}
      accessibilityRole="alert"
      accessibilityLabel={t('offlineBanner')}
      testID={testID}
    >
      <AppText variant="caption" tone="inverse" style={styles.text}>
        {t('offlineBanner')}
      </AppText>
    </View>
  );
}

const styles = StyleSheet.create((theme) => ({
  container: {
    backgroundColor: theme.colors.status.warning,
    paddingHorizontal: theme.spacing.md,
    paddingBottom: theme.spacing.sm,
    alignItems: 'center',
    justifyContent: 'center',
  },
  text: {
    textAlign: 'center',
  },
}));

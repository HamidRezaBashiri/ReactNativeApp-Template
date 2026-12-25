import { View } from 'react-native';
import { StyleSheet } from 'react-native-unistyles';
import { AppText } from './AppText';

export interface BadgeProps {
  label: string;
  tone?: 'neutral' | 'brand' | 'success' | 'warning' | 'danger' | 'info';
  accessibilityLabel?: string;
  testID?: string;
}

export function Badge({ label, tone = 'neutral', accessibilityLabel, testID }: BadgeProps) {
  const activeStyles = styles.useVariants({ tone });

  return (
    <View
      style={activeStyles.badge}
      accessibilityRole="text"
      accessibilityLabel={accessibilityLabel ?? label}
      testID={testID}
    >
      <AppText variant="caption" style={activeStyles.label}>
        {label}
      </AppText>
    </View>
  );
}

const styles = StyleSheet.create((theme) => ({
  badge: {
    paddingHorizontal: theme.spacing.sm,
    paddingVertical: theme.spacing.xxs,
    borderRadius: theme.radii.pill,
    alignSelf: 'flex-start',
    variants: {
      tone: {
        neutral: { backgroundColor: theme.colors.surface.subtle },
        brand: { backgroundColor: theme.colors.brand.soft },
        success: { backgroundColor: theme.colors.status.successSoft },
        warning: { backgroundColor: theme.colors.status.warningSoft },
        danger: { backgroundColor: theme.colors.status.dangerSoft },
        info: { backgroundColor: theme.colors.status.infoSoft },
      },
    },
  },
  label: {
    fontWeight: theme.typography.fontWeight.medium,
    variants: {
      tone: {
        neutral: { color: theme.colors.text.secondary },
        brand: { color: theme.colors.text.brand },
        success: { color: theme.colors.status.success },
        warning: { color: theme.colors.status.warning },
        danger: { color: theme.colors.status.danger },
        info: { color: theme.colors.status.info },
      },
    },
  },
}));

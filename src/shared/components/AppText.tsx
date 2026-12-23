import { Text, type TextProps } from 'react-native';
import { StyleSheet } from 'react-native-unistyles';

export interface AppTextProps extends TextProps {
  variant?: 'display' | 'title' | 'subtitle' | 'body' | 'caption' | 'label';
  tone?: 'primary' | 'secondary' | 'muted' | 'brand' | 'danger' | 'success' | 'inverse';
}

export function AppText({
  variant = 'body',
  tone = 'primary',
  style,
  children,
  ...rest
}: AppTextProps) {
  const activeStyles = styles.useVariants({ variant, tone });

  return (
    <Text style={[activeStyles.text, style]} {...rest}>
      {children}
    </Text>
  );
}

const styles = StyleSheet.create((theme) => ({
  text: {
    textAlign: 'auto',
    variants: {
      variant: {
        display: {
          fontSize: theme.typography.fontSize.display,
          lineHeight: theme.typography.lineHeight.display,
          fontWeight: theme.typography.fontWeight.bold,
        },
        title: {
          fontSize: theme.typography.fontSize.xl,
          lineHeight: theme.typography.lineHeight.xl,
          fontWeight: theme.typography.fontWeight.bold,
        },
        subtitle: {
          fontSize: theme.typography.fontSize.lg,
          lineHeight: theme.typography.lineHeight.lg,
          fontWeight: theme.typography.fontWeight.semibold,
        },
        body: {
          fontSize: theme.typography.fontSize.md,
          lineHeight: theme.typography.lineHeight.md,
          fontWeight: theme.typography.fontWeight.regular,
        },
        label: {
          fontSize: theme.typography.fontSize.sm,
          lineHeight: theme.typography.lineHeight.sm,
          fontWeight: theme.typography.fontWeight.semibold,
        },
        caption: {
          fontSize: theme.typography.fontSize.xs,
          lineHeight: theme.typography.lineHeight.xs,
          fontWeight: theme.typography.fontWeight.regular,
        },
      },
      tone: {
        primary: { color: theme.colors.text.primary },
        secondary: { color: theme.colors.text.secondary },
        muted: { color: theme.colors.text.muted },
        brand: { color: theme.colors.text.brand },
        danger: { color: theme.colors.status.danger },
        success: { color: theme.colors.status.success },
        inverse: { color: theme.colors.text.inverse },
      },
    },
  },
}));

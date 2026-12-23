import type { ReactNode } from 'react';
import { View, type ViewProps } from 'react-native';
import { StyleSheet } from 'react-native-unistyles';

export interface CardProps extends ViewProps {
  children: ReactNode;
  variant?: 'elevated' | 'outlined' | 'subtle';
  padding?: 'none' | 'sm' | 'md' | 'lg';
}

export function Card({
  children,
  variant = 'elevated',
  padding = 'lg',
  style,
  ...rest
}: CardProps) {
  const activeStyles = styles.useVariants({ variant, padding });

  return (
    <View style={[activeStyles.card, style]} {...rest}>
      {children}
    </View>
  );
}

const styles = StyleSheet.create((theme) => ({
  card: {
    borderRadius: theme.radii.lg,
    variants: {
      variant: {
        elevated: {
          backgroundColor: theme.colors.surface.elevated,
          borderWidth: theme.borderWidth.thin,
          borderColor: theme.colors.border.subtle,
          ...theme.shadows.sm,
        },
        outlined: {
          backgroundColor: theme.colors.surface.default,
          borderWidth: theme.borderWidth.thin,
          borderColor: theme.colors.border.default,
        },
        subtle: {
          backgroundColor: theme.colors.surface.subtle,
        },
      },
      padding: {
        none: { padding: theme.spacing.none },
        sm: { padding: theme.spacing.sm },
        md: { padding: theme.spacing.md },
        lg: { padding: theme.spacing.lg },
      },
    },
  },
}));

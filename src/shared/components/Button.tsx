import { ActivityIndicator, Pressable, type PressableProps, Text } from 'react-native';
import { StyleSheet, withUnistyles } from 'react-native-unistyles';

const PrimarySpinner = withUnistyles(ActivityIndicator, (theme) => ({
  color: theme.colors.brand.onPrimary,
}));

const SecondarySpinner = withUnistyles(ActivityIndicator, (theme) => ({
  color: theme.colors.brand.primary,
}));

export interface ButtonProps extends Omit<PressableProps, 'children'> {
  label: string;
  variant?: 'primary' | 'secondary' | 'ghost';
  size?: 'sm' | 'md';
  loading?: boolean;
  selected?: boolean;
  accessibilityLabel?: string;
}

export function Button({
  label,
  variant = 'primary',
  size = 'md',
  loading = false,
  selected = false,
  disabled = false,
  accessibilityLabel,
  style,
  testID,
  ...rest
}: ButtonProps) {
  const activeStyles = styles.useVariants({
    variant,
    size,
    selected,
    disabled: Boolean(disabled || loading),
  });

  const isDisabled = Boolean(disabled || loading);

  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={accessibilityLabel ?? label}
      accessibilityState={{ disabled: isDisabled, selected, busy: loading }}
      disabled={isDisabled}
      testID={testID}
      style={({ pressed }) => [
        activeStyles.base,
        pressed && !isDisabled && activeStyles.pressed,
        typeof style === 'function' ? style({ pressed }) : style,
      ]}
      {...rest}
    >
      {loading ? (
        variant === 'primary' ? (
          <PrimarySpinner size="small" />
        ) : (
          <SecondarySpinner size="small" />
        )
      ) : (
        <Text style={activeStyles.label}>{label}</Text>
      )}
    </Pressable>
  );
}

const styles = StyleSheet.create((theme) => ({
  base: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: theme.radii.md,
    borderWidth: theme.borderWidth.thin,
    borderColor: 'transparent',
    variants: {
      variant: {
        primary: {
          backgroundColor: theme.colors.brand.primary,
        },
        secondary: {
          backgroundColor: theme.colors.surface.default,
          borderColor: theme.colors.border.default,
        },
        ghost: {
          backgroundColor: 'transparent',
        },
      },
      size: {
        sm: {
          paddingHorizontal: theme.spacing.md,
          paddingVertical: theme.spacing.sm,
          minHeight: theme.controlHeight.sm,
        },
        md: {
          paddingHorizontal: theme.spacing.lg,
          paddingVertical: theme.spacing.md,
          minHeight: theme.controlHeight.md,
        },
      },
      selected: {
        true: {
          backgroundColor: theme.colors.brand.soft,
          borderColor: theme.colors.brand.primary,
        },
        false: {},
      },
      disabled: {
        true: {
          opacity: theme.opacity.disabled,
        },
        false: {
          opacity: 1,
        },
      },
    },
  },
  pressed: {
    opacity: theme.opacity.pressed,
  },
  label: {
    fontSize: theme.typography.fontSize.sm,
    lineHeight: theme.typography.lineHeight.sm,
    fontWeight: theme.typography.fontWeight.semibold,
    textAlign: 'center',
    variants: {
      variant: {
        primary: {
          color: theme.colors.brand.onPrimary,
        },
        secondary: {
          color: theme.colors.text.primary,
        },
        ghost: {
          color: theme.colors.text.brand,
        },
      },
      selected: {
        true: {
          color: theme.colors.text.brand,
        },
        false: {},
      },
    },
  },
}));

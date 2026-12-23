import { Pressable, type PressableProps, Text } from 'react-native';
import { StyleSheet } from 'react-native-unistyles';

export interface ChipProps extends Omit<PressableProps, 'children'> {
  label: string;
  selected?: boolean;
  accessibilityLabel?: string;
}

export function Chip({
  label,
  selected = false,
  disabled = false,
  accessibilityLabel,
  style,
  testID,
  ...rest
}: ChipProps) {
  const activeStyles = styles.useVariants({ selected, disabled: Boolean(disabled) });

  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={accessibilityLabel ?? label}
      accessibilityState={{ selected, disabled: Boolean(disabled) }}
      disabled={disabled}
      testID={testID}
      style={({ pressed }) => [
        activeStyles.chip,
        pressed && !disabled && activeStyles.pressed,
        typeof style === 'function' ? style({ pressed }) : style,
      ]}
      {...rest}
    >
      <Text style={activeStyles.label}>{label}</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create((theme) => ({
  chip: {
    paddingHorizontal: theme.spacing.md,
    paddingVertical: theme.spacing.sm,
    borderRadius: theme.radii.pill,
    borderWidth: theme.borderWidth.thin,
    alignItems: 'center',
    justifyContent: 'center',
    variants: {
      selected: {
        true: {
          backgroundColor: theme.colors.brand.soft,
          borderColor: theme.colors.brand.primary,
        },
        false: {
          backgroundColor: theme.colors.surface.default,
          borderColor: theme.colors.border.default,
        },
      },
      disabled: {
        true: { opacity: theme.opacity.disabled },
        false: { opacity: 1 },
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
    variants: {
      selected: {
        true: { color: theme.colors.text.brand },
        false: { color: theme.colors.text.primary },
      },
    },
  },
}));

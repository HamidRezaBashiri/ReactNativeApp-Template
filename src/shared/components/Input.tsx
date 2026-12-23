import { TextInput, type TextInputProps, View } from 'react-native';
import { StyleSheet, withUnistyles } from 'react-native-unistyles';
import { AppText } from './AppText';

const ThemedTextInput = withUnistyles(TextInput, (theme) => ({
  placeholderTextColor: theme.colors.text.muted,
}));

export interface InputProps extends TextInputProps {
  label?: string | undefined;
  error?: string | undefined;
}

export function Input({ label, error, style, accessibilityLabel, testID, ...rest }: InputProps) {
  const activeStyles = styles.useVariants({ hasError: Boolean(error) });

  return (
    <View style={activeStyles.wrapper}>
      {label ? (
        <AppText variant="label" tone="secondary" style={activeStyles.label}>
          {label}
        </AppText>
      ) : null}
      <ThemedTextInput
        accessibilityLabel={accessibilityLabel ?? label}
        testID={testID}
        style={[activeStyles.input, style]}
        {...rest}
      />
      {error ? (
        <AppText variant="caption" tone="danger" style={activeStyles.errorText}>
          {error}
        </AppText>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create((theme) => ({
  wrapper: {
    width: '100%',
  },
  label: {
    marginBottom: theme.spacing.xs,
  },
  input: {
    minHeight: theme.controlHeight.md,
    paddingHorizontal: theme.spacing.md,
    paddingVertical: theme.spacing.sm,
    borderRadius: theme.radii.md,
    borderWidth: theme.borderWidth.thin,
    backgroundColor: theme.colors.surface.default,
    color: theme.colors.text.primary,
    fontSize: theme.typography.fontSize.md,
    textAlign: 'auto',
    variants: {
      hasError: {
        true: {
          borderColor: theme.colors.border.danger,
        },
        false: {
          borderColor: theme.colors.border.default,
        },
      },
    },
  },
  errorText: {
    marginTop: theme.spacing.xs,
  },
}));

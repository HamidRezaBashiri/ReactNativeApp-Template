import { type ComponentRef, forwardRef, useState } from 'react';
import { Pressable, TextInput, type TextInputProps, View } from 'react-native';
import { useTranslation } from 'react-i18next';
import { StyleSheet, withUnistyles } from 'react-native-unistyles';
import { AppText } from './AppText';

export type InputRef = ComponentRef<typeof TextInput>;

const ThemedTextInput = withUnistyles(TextInput, (theme, rt) => ({
  placeholderTextColor: theme.colors.text.muted,
  keyboardAppearance: rt.themeName === 'dark' ? ('dark' as const) : ('light' as const),
}));

export interface InputProps extends TextInputProps {
  label?: string | undefined;
  error?: string | undefined;
  passwordToggle?: boolean | undefined;
}

export const Input = forwardRef<InputRef, InputProps>(function Input(
  {
    label,
    error,
    passwordToggle = false,
    secureTextEntry,
    style,
    accessibilityLabel,
    testID,
    ...rest
  },
  ref,
) {
  const { t } = useTranslation('common');
  const [hidden, setHidden] = useState(Boolean(secureTextEntry));
  const activeStyles = styles.useVariants({
    hasError: Boolean(error),
    hasToggle: passwordToggle,
  });

  const effectiveSecureEntry = passwordToggle ? hidden : secureTextEntry;

  return (
    <View style={activeStyles.wrapper}>
      {label ? (
        <AppText variant="label" tone="secondary" style={activeStyles.label}>
          {label}
        </AppText>
      ) : null}
      <View style={activeStyles.inputRow}>
        <ThemedTextInput
          ref={ref}
          accessibilityLabel={accessibilityLabel ?? label}
          secureTextEntry={effectiveSecureEntry}
          testID={testID}
          style={[activeStyles.input, style]}
          {...rest}
        />
        {passwordToggle ? (
          <Pressable
            onPress={() => setHidden((prev) => !prev)}
            accessibilityRole="button"
            accessibilityLabel={hidden ? t('showPassword') : t('hidePassword')}
            testID={testID ? `${testID}-toggle-visibility` : undefined}
            style={activeStyles.toggle}
          >
            <AppText variant="caption" tone="brand">
              {hidden ? t('show') : t('hide')}
            </AppText>
          </Pressable>
        ) : null}
      </View>
      {error ? (
        <AppText variant="caption" tone="danger" style={activeStyles.errorText}>
          {error}
        </AppText>
      ) : null}
    </View>
  );
});

const styles = StyleSheet.create((theme) => ({
  wrapper: {
    width: '100%',
  },
  label: {
    marginBottom: theme.spacing.xs,
  },
  inputRow: {
    position: 'relative',
    justifyContent: 'center',
  },
  input: {
    minHeight: theme.controlHeight.md,
    paddingStart: theme.spacing.md,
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
      hasToggle: {
        true: {
          paddingEnd: theme.spacing.xxxl,
        },
        false: {
          paddingEnd: theme.spacing.md,
        },
      },
    },
  },
  toggle: {
    position: 'absolute',
    end: theme.spacing.md,
    paddingVertical: theme.spacing.xs,
    paddingHorizontal: theme.spacing.xs,
  },
  errorText: {
    marginTop: theme.spacing.xs,
  },
}));

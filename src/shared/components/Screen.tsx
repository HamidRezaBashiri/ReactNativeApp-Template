import type { ReactNode } from 'react';
import { ScrollView, View, type ViewProps } from 'react-native';
import { KeyboardAwareScrollView, KeyboardAvoidingView } from 'react-native-keyboard-controller';
import { SafeAreaView, type Edge } from 'react-native-safe-area-context';
import { StyleSheet } from 'react-native-unistyles';

export interface ScreenProps extends ViewProps {
  children: ReactNode;
  scroll?: boolean;
  padded?: boolean;
  keyboardAvoiding?: boolean;
  footer?: ReactNode;
  edges?: readonly Edge[] | undefined;
}

/**
 * Standard screen container with safe-area, optional scroll, keyboard avoidance, and sticky footer.
 * Recommended `edges`:
 * - Tab screens with native header/tab bar: `['left', 'right']`
 * - Stack screens with header: `['left', 'right', 'bottom']`
 * - Headerless / auth screens: `['top', 'bottom', 'left', 'right']` (default)
 */
export function Screen({
  children,
  scroll = false,
  padded = true,
  keyboardAvoiding = false,
  footer,
  edges,
  style,
  testID,
  ...rest
}: ScreenProps) {
  const activeStyles = styles.useVariants({ padded });

  const body = scroll ? (
    keyboardAvoiding ? (
      <KeyboardAwareScrollView
        contentContainerStyle={activeStyles.scrollContent}
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}
      >
        <View style={[activeStyles.content, style]} {...rest}>
          {children}
        </View>
      </KeyboardAwareScrollView>
    ) : (
      <ScrollView
        contentContainerStyle={activeStyles.scrollContent}
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}
      >
        <View style={[activeStyles.content, style]} {...rest}>
          {children}
        </View>
      </ScrollView>
    )
  ) : (
    <View style={[activeStyles.content, activeStyles.flex, style]} {...rest}>
      {children}
    </View>
  );

  const inner = (
    <>
      <View style={activeStyles.flex}>{body}</View>
      {footer ? <View style={activeStyles.footer}>{footer}</View> : null}
    </>
  );

  return (
    <SafeAreaView style={activeStyles.safeArea} {...(edges ? { edges } : {})} testID={testID}>
      {keyboardAvoiding && !scroll ? (
        <KeyboardAvoidingView behavior="padding" style={activeStyles.flex}>
          {inner}
        </KeyboardAvoidingView>
      ) : (
        inner
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create((theme) => ({
  safeArea: {
    flex: 1,
    backgroundColor: theme.colors.surface.canvas,
  },
  flex: {
    flex: 1,
  },
  scrollContent: {
    flexGrow: 1,
  },
  footer: {
    paddingHorizontal: theme.spacing.lg,
    paddingTop: theme.spacing.sm,
    paddingBottom: theme.spacing.md,
    borderTopWidth: theme.borderWidth.hairline,
    borderTopColor: theme.colors.border.subtle,
    backgroundColor: theme.colors.surface.default,
  },
  content: {
    variants: {
      padded: {
        true: {
          paddingHorizontal: theme.spacing.lg,
          paddingVertical: theme.spacing.lg,
        },
        false: {
          paddingHorizontal: theme.spacing.none,
          paddingVertical: theme.spacing.none,
        },
      },
    },
  },
}));

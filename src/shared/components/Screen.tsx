import type { ReactNode } from 'react';
import { ScrollView, View, type ViewProps } from 'react-native';
import { SafeAreaView, type Edge } from 'react-native-safe-area-context';
import { StyleSheet } from 'react-native-unistyles';

export interface ScreenProps extends ViewProps {
  children: ReactNode;
  scroll?: boolean;
  padded?: boolean;
  edges?: readonly Edge[] | undefined;
}

export function Screen({
  children,
  scroll = false,
  padded = true,
  edges,
  style,
  testID,
  ...rest
}: ScreenProps) {
  const activeStyles = styles.useVariants({ padded });

  return (
    <SafeAreaView style={activeStyles.safeArea} {...(edges ? { edges } : {})} testID={testID}>
      {scroll ? (
        <ScrollView
          contentContainerStyle={activeStyles.scrollContent}
          keyboardShouldPersistTaps="handled"
          showsVerticalScrollIndicator={false}
        >
          <View style={[activeStyles.content, style]} {...rest}>
            {children}
          </View>
        </ScrollView>
      ) : (
        <View style={[activeStyles.content, activeStyles.flex, style]} {...rest}>
          {children}
        </View>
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

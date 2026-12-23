import type { ReactNode } from 'react';
import { View, type ViewProps } from 'react-native';
import { StyleSheet } from 'react-native-unistyles';

export type SpaceToken = 'none' | 'xs' | 'sm' | 'md' | 'lg' | 'xl' | 'xxl';

export interface StackProps extends ViewProps {
  children: ReactNode;
  gap?: SpaceToken;
}

export function Stack({ children, gap = 'md', style, ...rest }: StackProps) {
  const activeStyles = styles.useVariants({ gap });

  return (
    <View style={[activeStyles.stack, style]} {...rest}>
      {children}
    </View>
  );
}

const styles = StyleSheet.create((theme) => ({
  stack: {
    flexDirection: 'column',
    variants: {
      gap: {
        none: { gap: theme.spacing.none },
        xs: { gap: theme.spacing.xs },
        sm: { gap: theme.spacing.sm },
        md: { gap: theme.spacing.md },
        lg: { gap: theme.spacing.lg },
        xl: { gap: theme.spacing.xl },
        xxl: { gap: theme.spacing.xxl },
      },
    },
  },
}));

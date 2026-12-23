import type { ReactNode } from 'react';
import { View, type ViewProps } from 'react-native';
import { StyleSheet } from 'react-native-unistyles';
import type { SpaceToken } from './Stack';

export interface RowProps extends ViewProps {
  children: ReactNode;
  gap?: SpaceToken;
  align?: 'start' | 'center' | 'end' | 'stretch';
  justify?: 'start' | 'center' | 'end' | 'between';
  wrap?: boolean;
}

export function Row({
  children,
  gap = 'sm',
  align = 'center',
  justify = 'start',
  wrap = false,
  style,
  ...rest
}: RowProps) {
  const activeStyles = styles.useVariants({ gap, align, justify, wrap });

  return (
    <View style={[activeStyles.row, style]} {...rest}>
      {children}
    </View>
  );
}

const styles = StyleSheet.create((theme) => ({
  row: {
    flexDirection: 'row',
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
      align: {
        start: { alignItems: 'flex-start' },
        center: { alignItems: 'center' },
        end: { alignItems: 'flex-end' },
        stretch: { alignItems: 'stretch' },
      },
      justify: {
        start: { justifyContent: 'flex-start' },
        center: { justifyContent: 'center' },
        end: { justifyContent: 'flex-end' },
        between: { justifyContent: 'space-between' },
      },
      wrap: {
        true: { flexWrap: 'wrap' },
        false: { flexWrap: 'nowrap' },
      },
    },
  },
}));

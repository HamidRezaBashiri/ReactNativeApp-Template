import { View, type ViewProps } from 'react-native';
import { StyleSheet } from 'react-native-unistyles';

export interface DividerProps extends ViewProps {
  orientation?: 'horizontal' | 'vertical';
  spacing?: 'none' | 'sm' | 'md' | 'lg';
}

export function Divider({
  orientation = 'horizontal',
  spacing = 'none',
  style,
  ...rest
}: DividerProps) {
  const activeStyles = styles.useVariants({ orientation, spacing });

  return <View style={[activeStyles.divider, style]} {...rest} />;
}

const styles = StyleSheet.create((theme) => ({
  divider: {
    backgroundColor: theme.colors.border.subtle,
    variants: {
      orientation: {
        horizontal: {
          height: theme.borderWidth.thin,
          width: '100%',
        },
        vertical: {
          width: theme.borderWidth.thin,
          height: '100%',
        },
      },
      spacing: {
        none: {},
        sm: {},
        md: {},
        lg: {},
      },
    },
    compoundVariants: [
      { orientation: 'horizontal', spacing: 'sm', styles: { marginVertical: theme.spacing.sm } },
      { orientation: 'horizontal', spacing: 'md', styles: { marginVertical: theme.spacing.md } },
      { orientation: 'horizontal', spacing: 'lg', styles: { marginVertical: theme.spacing.lg } },
      { orientation: 'vertical', spacing: 'sm', styles: { marginHorizontal: theme.spacing.sm } },
      { orientation: 'vertical', spacing: 'md', styles: { marginHorizontal: theme.spacing.md } },
      { orientation: 'vertical', spacing: 'lg', styles: { marginHorizontal: theme.spacing.lg } },
    ],
  },
}));

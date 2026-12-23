import { Children, type ReactNode } from 'react';
import { View, type ViewProps } from 'react-native';
import { StyleSheet } from 'react-native-unistyles';

export interface ResponsiveGridProps extends ViewProps {
  children: ReactNode;
}

export function ResponsiveGrid({ children, style, ...rest }: ResponsiveGridProps) {
  const items = Children.toArray(children);

  return (
    <View style={[styles.grid, style]} {...rest}>
      {items.map((child, index) => (
        <View key={index} style={styles.cell}>
          {child}
        </View>
      ))}
    </View>
  );
}

const styles = StyleSheet.create((theme) => ({
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    marginHorizontal: -theme.spacing.xs,
  },
  cell: {
    paddingHorizontal: theme.spacing.xs,
    marginBottom: theme.spacing.sm,
    width: {
      xs: '100%',
      md: '50%',
      xl: '33.3333%',
    },
  },
}));

import type { ReactNode } from 'react';
import { View, type ViewProps } from 'react-native';
import { StyleSheet } from 'react-native-unistyles';

export interface ContainerProps extends ViewProps {
  children: ReactNode;
  size?: 'standard' | 'narrow' | 'full';
}

export function Container({ children, size = 'standard', style, ...rest }: ContainerProps) {
  const activeStyles = styles.useVariants({ size });

  return (
    <View style={[activeStyles.container, style]} {...rest}>
      {children}
    </View>
  );
}

const styles = StyleSheet.create((theme) => ({
  container: {
    width: '100%',
    alignSelf: 'center',
    variants: {
      size: {
        standard: {
          maxWidth: {
            xs: '100%',
            md: theme.layout.maxContentWidth,
          },
        },
        narrow: {
          maxWidth: {
            xs: '100%',
            md: theme.layout.maxFormWidth,
          },
        },
        full: {
          maxWidth: '100%',
        },
      },
    },
  },
}));

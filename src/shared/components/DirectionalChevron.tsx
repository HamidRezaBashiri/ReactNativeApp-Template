import { Text } from 'react-native';
import { StyleSheet } from 'react-native-unistyles';
import { useDirection } from '@i18n';

export interface DirectionalChevronProps {
  testID?: string;
}

export function DirectionalChevron({ testID }: DirectionalChevronProps) {
  const { chevronScaleX } = useDirection();

  return (
    <Text
      accessible={false}
      testID={testID}
      style={[styles.chevron, { transform: [{ scaleX: chevronScaleX }] }]}
    >
      {'›'}
    </Text>
  );
}

const styles = StyleSheet.create((theme) => ({
  chevron: {
    fontSize: theme.typography.fontSize.xl,
    lineHeight: theme.typography.lineHeight.xl,
    color: theme.colors.text.muted,
  },
}));

import { Switch, type SwitchProps } from 'react-native';
import { withUnistyles } from 'react-native-unistyles';

const ThemedSwitch = withUnistyles(Switch, (theme) => ({
  trackColor: {
    false: theme.colors.control.trackOff,
    true: theme.colors.control.trackOn,
  },
  thumbColor: theme.colors.control.thumb,
  ios_backgroundColor: theme.colors.control.trackOff,
}));

export interface AppSwitchProps extends SwitchProps {
  accessibilityLabel: string;
}

export function AppSwitch({ accessibilityLabel, testID, ...rest }: AppSwitchProps) {
  return (
    <ThemedSwitch
      accessibilityRole="switch"
      accessibilityLabel={accessibilityLabel}
      testID={testID}
      {...rest}
    />
  );
}

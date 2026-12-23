import { fireEvent, render } from '@testing-library/react-native';
import { I18nextProvider } from 'react-i18next';
import i18n from '@i18n';
import { AppSwitch } from './AppSwitch';
import { AppText } from './AppText';
import { Badge } from './Badge';
import { Card } from './Card';
import { Chip } from './Chip';
import { Divider } from './Divider';
import { ListItem } from './ListItem';

describe('shared UI components', () => {
  it('renders Card, Badge, Divider, and ListItem cleanly', async () => {
    const onPress = jest.fn();
    const { getByTestId, getByText } = await render(
      <I18nextProvider i18n={i18n}>
        <Card testID="card">
          <Badge label="Active" tone="success" testID="badge" />
          <Divider testID="divider" />
          <ListItem
            title="Item title"
            subtitle="Item subtitle"
            showChevron
            onPress={onPress}
            testID="list-item"
          />
          <AppText variant="caption">Caption</AppText>
        </Card>
      </I18nextProvider>,
    );

    expect(getByTestId('card')).toBeTruthy();
    expect(getByTestId('badge')).toBeTruthy();
    expect(getByTestId('divider')).toBeTruthy();
    expect(getByText('Item title')).toBeTruthy();

    await fireEvent.press(getByTestId('list-item'));
    expect(onPress).toHaveBeenCalledTimes(1);
  });

  it('handles Chip selection and AppSwitch toggle', async () => {
    const onChipPress = jest.fn();
    const onToggle = jest.fn();
    const { getByTestId } = await render(
      <>
        <Chip label="Filter" selected onPress={onChipPress} testID="chip" />
        <AppSwitch
          accessibilityLabel="Dark mode"
          value={false}
          onValueChange={onToggle}
          testID="switch"
        />
      </>,
    );

    await fireEvent.press(getByTestId('chip'));
    expect(onChipPress).toHaveBeenCalledTimes(1);

    await fireEvent(getByTestId('switch'), 'valueChange', true);
    expect(onToggle).toHaveBeenCalledWith(true);
  });
});

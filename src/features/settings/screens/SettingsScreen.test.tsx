import { Alert, I18nManager } from 'react-native';
import { fireEvent, render, waitFor } from '@testing-library/react-native';
import { I18nextProvider } from 'react-i18next';
import i18n, * as i18nModule from '@i18n';
import { useSettingsStore } from '../store/useSettingsStore';
import { SettingsScreen } from './SettingsScreen';

function renderSettings() {
  return render(
    <I18nextProvider i18n={i18n}>
      <SettingsScreen />
    </I18nextProvider>,
  );
}

describe('SettingsScreen', () => {
  beforeEach(() => {
    jest.restoreAllMocks();
    useSettingsStore.setState({ themeMode: 'system' });
    Object.defineProperty(I18nManager, 'isRTL', { value: true, configurable: true });
  });

  it('switches theme mode when user taps Dark chip', async () => {
    const { getByTestId } = await renderSettings();

    await fireEvent.press(getByTestId('settings-theme-dark'));

    expect(useSettingsStore.getState().themeMode).toBe('dark');
  });

  it('toggles dark mode via AppSwitch', async () => {
    const { getByTestId } = await renderSettings();

    await fireEvent(getByTestId('settings-dark-switch'), 'valueChange', true);
    expect(useSettingsStore.getState().themeMode).toBe('dark');

    await fireEvent(getByTestId('settings-dark-switch'), 'valueChange', false);
    expect(useSettingsStore.getState().themeMode).toBe('light');
  });

  it('prompts before restarting when flipping from Persian (RTL) to English (LTR)', async () => {
    const changeSpy = jest.spyOn(i18nModule, 'changeAppLanguage').mockResolvedValue(true);
    const alertSpy = jest.spyOn(Alert, 'alert').mockImplementation((_title, _msg, buttons) => {
      const confirmButton = buttons?.[1];
      confirmButton?.onPress?.();
    });

    const { getByTestId } = await renderSettings();
    await fireEvent.press(getByTestId('settings-language-en'));

    await waitFor(() => {
      expect(alertSpy).toHaveBeenCalledTimes(1);
      expect(changeSpy).toHaveBeenCalledWith('en');
    });
  });
});

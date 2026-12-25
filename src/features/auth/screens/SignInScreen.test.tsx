import { fireEvent, render, waitFor } from '@testing-library/react-native';
import { I18nextProvider } from 'react-i18next';
import i18n from '@i18n';
import { useAuthStore } from '../store/useAuthStore';
import { SignInScreen } from './SignInScreen';

describe('SignInScreen', () => {
  beforeEach(() => {
    useAuthStore.getState().reset();
  });

  it('shows validation errors on empty submit', async () => {
    const { getByTestId, findByText } = await render(
      <I18nextProvider i18n={i18n}>
        <SignInScreen />
      </I18nextProvider>,
    );

    fireEvent.press(getByTestId('signin-submit'));

    expect(await findByText(i18n.t('auth:errorInvalidEmail'))).toBeTruthy();
    expect(await findByText(i18n.t('auth:errorPasswordMin'))).toBeTruthy();
  });

  it('signs in cleanly in demo mode with valid credentials', async () => {
    const { getByTestId } = await render(
      <I18nextProvider i18n={i18n}>
        <SignInScreen />
      </I18nextProvider>,
    );

    fireEvent.changeText(getByTestId('signin-email-input'), 'dev@example.com');
    fireEvent.changeText(getByTestId('signin-password-input'), 'Password123!');
    fireEvent.press(getByTestId('signin-submit'));

    await waitFor(() => {
      expect(useAuthStore.getState().status).toBe('authenticated');
      expect(useAuthStore.getState().session?.user.email).toBe('dev@example.com');
    });
  });
});

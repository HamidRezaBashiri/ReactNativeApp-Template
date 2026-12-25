import { fireEvent, render, waitFor } from '@testing-library/react-native';
import { useAuthStore } from '@features/auth';
import App from '../App';

describe('App', () => {
  beforeEach(() => {
    useAuthStore.getState().reset();
  });

  it('gates unauthenticated users to SignIn and reveals Main after demo sign-in', async () => {
    const { getByTestId } = await render(<App />);

    await waitFor(() => {
      expect(getByTestId('signin-screen')).toBeTruthy();
    });

    fireEvent.changeText(getByTestId('signin-email-input'), 'dev@example.com');
    fireEvent.changeText(getByTestId('signin-password-input'), 'Password123!');
    fireEvent.press(getByTestId('signin-submit'));

    await waitFor(() => {
      expect(getByTestId('template-screen')).toBeTruthy();
      expect(getByTestId('template-list')).toBeTruthy();
    });
  });
});

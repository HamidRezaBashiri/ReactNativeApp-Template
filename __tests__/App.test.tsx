import { render, waitFor } from '@testing-library/react-native';
import { queryClient } from '@shared/api';
import App from '../App';

describe('App', () => {
  afterEach(() => {
    queryClient.clear();
  });

  it('renders cleanly without crashing', async () => {
    const { getByTestId } = await render(<App />);
    await waitFor(() => {
      expect(getByTestId('template-screen')).toBeTruthy();
      expect(getByTestId('template-list')).toBeTruthy();
    });
  });
});

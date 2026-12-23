import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { fireEvent, render, waitFor } from '@testing-library/react-native';
import { I18nextProvider } from 'react-i18next';
import i18n from '@i18n';
import { AppError } from '@shared/api';
import { useTemplateQuery } from '../api/useTemplateQuery';
import { useTemplateFilterStore } from '../store/useTemplateFilterStore';
import { TemplateScreen } from './TemplateScreen';

jest.mock('../api/useTemplateQuery', () => ({
  useTemplateQuery: jest.fn(),
}));

const mockedUseTemplateQuery = jest.mocked(useTemplateQuery);

function renderWithProviders() {
  const queryClient = new QueryClient({
    defaultOptions: {
      queries: { retry: false },
    },
  });

  return render(
    <I18nextProvider i18n={i18n}>
      <QueryClientProvider client={queryClient}>
        <TemplateScreen />
      </QueryClientProvider>
    </I18nextProvider>,
  );
}

describe('TemplateScreen', () => {
  beforeEach(() => {
    jest.clearAllMocks();
    useTemplateFilterStore.getState().reset();
  });

  it('renders populated state from query', async () => {
    mockedUseTemplateQuery.mockReturnValue({
      data: [
        {
          id: 'a1',
          title: 'Alpha',
          summary: 'First item',
          status: 'active',
        },
      ],
      isLoading: false,
      isRefetching: false,
      error: null,
      refetch: jest.fn(),
    } as unknown as ReturnType<typeof useTemplateQuery>);

    const { getByTestId, getByText } = await renderWithProviders();

    await waitFor(() => {
      expect(getByTestId('template-list')).toBeTruthy();
      expect(getByText('Alpha')).toBeTruthy();
    });
  });

  it('renders empty state when query returns no items', async () => {
    mockedUseTemplateQuery.mockReturnValue({
      data: [],
      isLoading: false,
      isRefetching: false,
      error: null,
      refetch: jest.fn(),
    } as unknown as ReturnType<typeof useTemplateQuery>);

    const { getByTestId } = await renderWithProviders();

    await waitFor(() => {
      expect(getByTestId('template-empty')).toBeTruthy();
    });
  });

  it('renders error state and allows retry', async () => {
    const refetch = jest.fn();
    mockedUseTemplateQuery.mockReturnValue({
      data: undefined,
      isLoading: false,
      isRefetching: false,
      error: new AppError({
        code: 'network',
        messageKey: 'error:network',
        retryable: true,
      }),
      refetch,
    } as unknown as ReturnType<typeof useTemplateQuery>);

    const { getByTestId } = await renderWithProviders();

    await waitFor(() => {
      expect(getByTestId('template-error')).toBeTruthy();
    });

    await fireEvent.press(getByTestId('template-error-retry'));
    expect(refetch).toHaveBeenCalledTimes(1);
  });
});

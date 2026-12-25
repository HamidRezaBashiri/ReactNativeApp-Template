import { fireEvent, render, waitFor } from '@testing-library/react-native';
import { Text } from 'react-native';
import { services } from '@shared/services';
import { ErrorBoundary } from './ErrorBoundary';

function Boom({ shouldThrow }: { shouldThrow: boolean }) {
  if (shouldThrow) {
    throw new Error('render crash');
  }
  return <Text testID="recovered-child">OK</Text>;
}

describe('ErrorBoundary', () => {
  it('captures exceptions, renders fallback, and resets cleanly', async () => {
    const consoleSpy = jest.spyOn(console, 'error').mockImplementation(() => {});
    const captureSpy = jest.spyOn(services.errorReporter, 'captureException');
    const onReset = jest.fn();

    const { getByTestId, rerender } = await render(
      <ErrorBoundary onReset={onReset}>
        <Boom shouldThrow />
      </ErrorBoundary>,
    );

    expect(getByTestId('app-error-boundary')).toBeTruthy();
    expect(captureSpy).toHaveBeenCalled();

    await rerender(
      <ErrorBoundary onReset={onReset}>
        <Boom shouldThrow={false} />
      </ErrorBoundary>,
    );

    fireEvent.press(getByTestId('app-error-boundary-retry'));
    expect(onReset).toHaveBeenCalledTimes(1);
    await waitFor(() => {
      expect(getByTestId('recovered-child')).toBeTruthy();
    });

    consoleSpy.mockRestore();
  });
});

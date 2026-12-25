import { redactContext, redactValue } from './redaction';
import { logger, setErrorSink, setLogLevel } from './logger';

describe('logger & redaction', () => {
  afterEach(() => {
    setErrorSink(null);
    setLogLevel('debug');
    jest.restoreAllMocks();
  });

  it('redacts sensitive fields recursively', () => {
    const result = redactContext({
      userId: 'u_1',
      password: 'secret-password',
      authToken: 'abc',
      nested: {
        authorization: 'Bearer xyz',
        email: 'user@example.com',
        safe: 'ok',
      },
    });

    expect(result).toEqual({
      userId: 'u_1',
      password: '[REDACTED]',
      authToken: '[REDACTED]',
      nested: {
        authorization: '[REDACTED]',
        email: '[REDACTED]',
        safe: 'ok',
      },
    });
    expect(redactValue(null)).toBeNull();
  });

  it('forwards errors to configured errorSink with redacted context', () => {
    const consoleSpy = jest.spyOn(console, 'error').mockImplementation(() => {});
    const sink = jest.fn();
    setErrorSink(sink);

    logger.error('Boom', new Error('fail'), { token: 'secret', step: 'boot' });

    expect(sink).toHaveBeenCalledWith(
      expect.objectContaining({
        level: 'error',
        message: 'Boom',
        context: { token: '[REDACTED]', step: 'boot' },
      }),
    );
    expect(consoleSpy).toHaveBeenCalled();
  });

  it('suppresses messages below the configured level', () => {
    const debugSpy = jest.spyOn(console, 'debug').mockImplementation(() => {});
    setLogLevel('error');

    logger.debug('hidden message');
    expect(debugSpy).not.toHaveBeenCalled();
  });
});

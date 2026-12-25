import { AxiosError, AxiosHeaders } from 'axios';
import { z } from 'zod';
import { AppError, fromStatusCode, toAppError } from './errors';

describe('errors', () => {
  it('maps HTTP status codes to normalized AppError instances', () => {
    expect(fromStatusCode(401).code).toBe('unauthorized');
    expect(fromStatusCode(403).code).toBe('forbidden');
    expect(fromStatusCode(404).code).toBe('not_found');
    expect(fromStatusCode(409).code).toBe('validation');
    expect(fromStatusCode(422).code).toBe('validation');

    const rateLimited = fromStatusCode(429, undefined, 5000);
    expect(rateLimited.code).toBe('server');
    expect(rateLimited.retryable).toBe(true);
    expect(rateLimited.retryAfterMs).toBe(5000);

    const server = fromStatusCode(503);
    expect(server.code).toBe('server');
    expect(server.retryable).toBe(true);
  });

  it('passes through AppError and converts ZodError to validation', () => {
    const existing = new AppError({
      code: 'forbidden',
      messageKey: 'error:forbidden',
      retryable: false,
    });
    expect(toAppError(existing)).toBe(existing);

    const parsed = z.string().min(3).safeParse('a');
    expect(parsed.success).toBe(false);
    if (!parsed.success) {
      expect(toAppError(parsed.error).code).toBe('validation');
    }
  });

  it('maps axios timeouts and missing responses to retryable network errors', () => {
    const timeoutError = new AxiosError('timeout', 'ECONNABORTED');
    const mapped = toAppError(timeoutError);
    expect(mapped.code).toBe('network');
    expect(mapped.retryable).toBe(true);

    const rateLimitAxios = new AxiosError(
      'Too Many Requests',
      'ERR_BAD_RESPONSE',
      undefined,
      undefined,
      {
        data: {},
        status: 429,
        statusText: 'Too Many Requests',
        headers: new AxiosHeaders({ 'retry-after': '12' }),
        config: { headers: new AxiosHeaders() },
      },
    );
    const mappedRateLimit = toAppError(rateLimitAxios);
    expect(mappedRateLimit.statusCode).toBe(429);
    expect(mappedRateLimit.retryAfterMs).toBe(12_000);
  });
});

import { isAxiosError } from 'axios';
import { ZodError } from 'zod';

export type ErrorCode =
  | 'network'
  | 'unauthorized'
  | 'forbidden'
  | 'not_found'
  | 'validation'
  | 'server'
  | 'not_configured'
  | 'unknown';

export type ErrorMessageKey =
  | 'error:network'
  | 'error:unauthorized'
  | 'error:forbidden'
  | 'error:notFound'
  | 'error:validation'
  | 'error:server'
  | 'error:notConfigured'
  | 'error:unknown';

export interface AppErrorOptions {
  code: ErrorCode;
  messageKey: ErrorMessageKey;
  retryable: boolean;
  statusCode?: number | undefined;
  retryAfterMs?: number | undefined;
  cause?: unknown;
}

export class AppError extends Error {
  readonly code: ErrorCode;
  readonly messageKey: ErrorMessageKey;
  readonly retryable: boolean;
  readonly statusCode: number | undefined;
  readonly retryAfterMs: number | undefined;
  readonly errorCause: unknown;

  constructor(options: AppErrorOptions) {
    super(options.code);
    this.name = 'AppError';
    this.code = options.code;
    this.messageKey = options.messageKey;
    this.retryable = options.retryable;
    this.statusCode = options.statusCode;
    this.retryAfterMs = options.retryAfterMs;
    this.errorCause = options.cause;
  }
}

export function createNotConfiguredError(provider: string): AppError {
  return new AppError({
    code: 'not_configured',
    messageKey: 'error:notConfigured',
    retryable: false,
    cause: `Provider "${provider}" is not configured.`,
  });
}

function parseRetryAfterMs(header: unknown): number | undefined {
  if (typeof header !== 'string' && typeof header !== 'number') {
    return undefined;
  }
  const seconds = Number(header);
  if (Number.isFinite(seconds) && seconds >= 0) {
    return seconds * 1000;
  }
  return undefined;
}

export function fromStatusCode(status: number, cause?: unknown, retryAfterMs?: number): AppError {
  if (status === 401) {
    return new AppError({
      code: 'unauthorized',
      messageKey: 'error:unauthorized',
      retryable: false,
      statusCode: status,
      cause,
    });
  }
  if (status === 403) {
    return new AppError({
      code: 'forbidden',
      messageKey: 'error:forbidden',
      retryable: false,
      statusCode: status,
      cause,
    });
  }
  if (status === 404) {
    return new AppError({
      code: 'not_found',
      messageKey: 'error:notFound',
      retryable: false,
      statusCode: status,
      cause,
    });
  }
  if (status === 400 || status === 409 || status === 422) {
    return new AppError({
      code: 'validation',
      messageKey: 'error:validation',
      retryable: false,
      statusCode: status,
      cause,
    });
  }
  if (status === 429) {
    return new AppError({
      code: 'server',
      messageKey: 'error:server',
      retryable: true,
      statusCode: status,
      retryAfterMs,
      cause,
    });
  }
  if (status >= 500) {
    return new AppError({
      code: 'server',
      messageKey: 'error:server',
      retryable: true,
      statusCode: status,
      cause,
    });
  }
  return new AppError({
    code: 'unknown',
    messageKey: 'error:unknown',
    retryable: false,
    statusCode: status,
    cause,
  });
}

export function toAppError(error: unknown): AppError {
  if (error instanceof AppError) {
    return error;
  }

  if (error instanceof ZodError) {
    return new AppError({
      code: 'validation',
      messageKey: 'error:validation',
      retryable: false,
      cause: error,
    });
  }

  if (isAxiosError(error)) {
    if (error.code === 'ECONNABORTED' || error.code === 'ETIMEDOUT' || !error.response) {
      return new AppError({
        code: 'network',
        messageKey: 'error:network',
        retryable: true,
        cause: error,
      });
    }
    const retryAfterHeader = error.response.headers?.['retry-after'];
    return fromStatusCode(error.response.status, error, parseRetryAfterMs(retryAfterHeader));
  }

  return new AppError({
    code: 'unknown',
    messageKey: 'error:unknown',
    retryable: false,
    cause: error,
  });
}

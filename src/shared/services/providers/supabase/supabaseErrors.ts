import { AppError, fromStatusCode } from '@shared/api';

interface SupabaseLikeError {
  message?: string;
  code?: string;
  status?: number;
}

export function mapSupabaseError(error: unknown): AppError {
  if (error instanceof AppError) {
    return error;
  }

  const candidate = (error ?? {}) as SupabaseLikeError;
  const code = candidate.code ?? '';
  const message = candidate.message ?? '';
  const status = candidate.status;

  if (typeof status === 'number' && status >= 400) {
    return fromStatusCode(status, error);
  }

  if (code === 'PGRST116') {
    return new AppError({
      code: 'not_found',
      messageKey: 'error:notFound',
      retryable: false,
      statusCode: 404,
      cause: error,
    });
  }

  if (code === '42501') {
    return new AppError({
      code: 'forbidden',
      messageKey: 'error:forbidden',
      retryable: false,
      statusCode: 403,
      cause: error,
    });
  }

  if (code === '22P02' || code === '23505' || code === '23502' || code === '23503') {
    return new AppError({
      code: 'validation',
      messageKey: 'error:validation',
      retryable: false,
      statusCode: 400,
      cause: error,
    });
  }

  if (
    /invalid.?credentials|invalid login|jwt expired|unauthorized/i.test(message) ||
    code === 'invalid_credentials'
  ) {
    return new AppError({
      code: 'unauthorized',
      messageKey: 'error:unauthorized',
      retryable: false,
      statusCode: 401,
      cause: error,
    });
  }

  if (/failed to fetch|network|timeout|econn/i.test(message)) {
    return new AppError({
      code: 'network',
      messageKey: 'error:network',
      retryable: true,
      cause: error,
    });
  }

  return new AppError({
    code: 'server',
    messageKey: 'error:server',
    retryable: true,
    cause: error,
  });
}

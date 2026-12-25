import { env, type LogLevel } from '@shared/api';
import { redactContext } from './redaction';
import type { ErrorSink, LogEntry, LogSeverity } from './types';

const LEVEL_RANK: Record<LogLevel, number> = {
  debug: 10,
  info: 20,
  warn: 30,
  error: 40,
  silent: 100,
};

let activeLevel: LogLevel = env.LOG_LEVEL;
let errorSink: ErrorSink | null = null;

export function setLogLevel(level: LogLevel): void {
  activeLevel = level;
}

export function setErrorSink(sink: ErrorSink | null): void {
  errorSink = sink;
}

function shouldLog(severity: LogSeverity): boolean {
  if (env.APP_ENV === 'production' && (severity === 'debug' || severity === 'info')) {
    return false;
  }
  return LEVEL_RANK[severity] >= LEVEL_RANK[activeLevel];
}

function emit(
  severity: LogSeverity,
  message: string,
  context?: Record<string, unknown>,
  error?: unknown,
): void {
  if (!shouldLog(severity)) {
    return;
  }

  const safeContext = redactContext(context);
  const entry: LogEntry = {
    level: severity,
    message,
    ...(safeContext ? { context: safeContext } : {}),
    ...(error !== undefined ? { error } : {}),
  };

  if (severity === 'error') {
    if (errorSink) {
      errorSink(entry);
    }
    console.error(`[${severity}] ${message}`, safeContext ?? '', error ?? '');
    return;
  }

  if (severity === 'warn') {
    console.warn(`[${severity}] ${message}`, safeContext ?? '');
    return;
  }

  if (severity === 'info') {
    console.info(`[${severity}] ${message}`, safeContext ?? '');
    return;
  }

  console.debug(`[${severity}] ${message}`, safeContext ?? '');
}

export const logger = {
  debug(message: string, context?: Record<string, unknown>): void {
    emit('debug', message, context);
  },
  info(message: string, context?: Record<string, unknown>): void {
    emit('info', message, context);
  },
  warn(message: string, context?: Record<string, unknown>): void {
    emit('warn', message, context);
  },
  error(message: string, error?: unknown, context?: Record<string, unknown>): void {
    emit('error', message, context, error);
  },
};

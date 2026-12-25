export type LogSeverity = 'debug' | 'info' | 'warn' | 'error';

export interface LogEntry {
  level: LogSeverity;
  message: string;
  context?: Record<string, unknown>;
  error?: unknown;
}

export type ErrorSink = (entry: LogEntry) => void;

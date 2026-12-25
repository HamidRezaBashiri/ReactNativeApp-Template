export interface ErrorReporterUser {
  id: string;
}

export interface ErrorReporterService {
  readonly providerName: string;
  init(): void;
  captureException(error: unknown, context?: Record<string, unknown>): void;
  captureMessage(message: string, context?: Record<string, unknown>): void;
  setUser(user: ErrorReporterUser | null): void;
  addBreadcrumb(category: string, message: string, data?: Record<string, unknown>): void;
}

import axios, {
  type AxiosInstance,
  type AxiosRequestConfig,
  type InternalAxiosRequestConfig,
} from 'axios';
import type { z } from 'zod';
import i18n from '@i18n';
import { STORAGE_KEYS, secureStorage } from '@shared/storage';
import { env } from './env';
import { AppError, fromStatusCode, toAppError } from './errors';

interface RetryableConfig extends InternalAxiosRequestConfig {
  _retry?: boolean;
}

export type TokenRefreshHandler = () => Promise<string | null>;
export type AuthFailureHandler = () => void | Promise<void>;

interface PendingRequest {
  resolve: (token: string | null) => void;
  reject: (error: unknown) => void;
}

let refreshHandler: TokenRefreshHandler | null = null;
let authFailureHandler: AuthFailureHandler | null = null;
let isRefreshing = false;
let pendingQueue: PendingRequest[] = [];
let requestCounter = 0;

export function setTokenRefreshHandler(handler: TokenRefreshHandler | null): void {
  refreshHandler = handler;
}

export function setAuthFailureHandler(handler: AuthFailureHandler | null): void {
  authFailureHandler = handler;
}

function nextRequestId(): string {
  requestCounter += 1;
  return `req_${Date.now().toString(36)}_${requestCounter.toString(36)}`;
}

function createUnauthorizedError(cause?: unknown): AppError {
  return new AppError({
    code: 'unauthorized',
    messageKey: 'error:unauthorized',
    retryable: false,
    statusCode: 401,
    cause,
  });
}

function flushPendingQueue(error: unknown, token: string | null): void {
  for (const request of pendingQueue) {
    if (error !== null) {
      request.reject(error);
    } else {
      request.resolve(token);
    }
  }
  pendingQueue = [];
}

async function performTokenRefresh(originalError: unknown): Promise<string> {
  if (!refreshHandler) {
    throw createUnauthorizedError(originalError);
  }

  if (isRefreshing) {
    const queuedToken = await new Promise<string | null>((resolve, reject) => {
      pendingQueue.push({ resolve, reject });
    });
    if (!queuedToken) {
      throw createUnauthorizedError(originalError);
    }
    return queuedToken;
  }

  isRefreshing = true;
  try {
    const nextToken = await refreshHandler();
    if (!nextToken) {
      await secureStorage.removeItem(STORAGE_KEYS.AUTH_ACCESS_TOKEN);
      await secureStorage.removeItem(STORAGE_KEYS.AUTH_REFRESH_TOKEN);
      const unauthorized = createUnauthorizedError(originalError);
      flushPendingQueue(unauthorized, null);
      if (authFailureHandler) {
        await authFailureHandler();
      }
      throw unauthorized;
    }
    await secureStorage.setItem(STORAGE_KEYS.AUTH_ACCESS_TOKEN, nextToken);
    flushPendingQueue(null, nextToken);
    return nextToken;
  } catch (refreshError) {
    flushPendingQueue(refreshError, null);
    if (refreshError instanceof AppError && refreshError.code === 'unauthorized') {
      throw refreshError;
    }
    throw toAppError(refreshError);
  } finally {
    isRefreshing = false;
  }
}

export const httpClient: AxiosInstance = axios.create({
  baseURL: env.API_BASE_URL,
  timeout: 15_000,
  headers: {
    Accept: 'application/json',
    'Content-Type': 'application/json',
  },
});

httpClient.interceptors.request.use(async (config) => {
  const token = await secureStorage.getItem(STORAGE_KEYS.AUTH_ACCESS_TOKEN);
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  if (!config.headers['Accept-Language'] && i18n.language) {
    config.headers['Accept-Language'] = i18n.language;
  }
  if (!config.headers['X-Request-Id']) {
    config.headers['X-Request-Id'] = nextRequestId();
  }
  return config;
});

httpClient.interceptors.response.use(
  (response) => response,
  async (error: unknown) => {
    const config = (error as { config?: RetryableConfig }).config;
    const status = (error as { response?: { status?: number } }).response?.status;

    if (status === 401 && config && !config._retry && refreshHandler) {
      config._retry = true;
      const nextToken = await performTokenRefresh(error);
      config.headers.Authorization = `Bearer ${nextToken}`;
      return httpClient(config);
    }

    return Promise.reject(toAppError(error));
  },
);

export async function httpGet<T>(
  url: string,
  config?: AxiosRequestConfig,
  schema?: z.ZodType<T>,
): Promise<T> {
  const { data } = await httpClient.get<unknown>(url, config);
  return schema ? schema.parse(data) : (data as T);
}

export async function httpPost<T, TBody = unknown>(
  url: string,
  body?: TBody,
  config?: AxiosRequestConfig,
  schema?: z.ZodType<T>,
): Promise<T> {
  const { data } = await httpClient.post<unknown>(url, body, config);
  return schema ? schema.parse(data) : (data as T);
}

export async function httpPatch<T, TBody = unknown>(
  url: string,
  body?: TBody,
  config?: AxiosRequestConfig,
  schema?: z.ZodType<T>,
): Promise<T> {
  const { data } = await httpClient.patch<unknown>(url, body, config);
  return schema ? schema.parse(data) : (data as T);
}

export async function httpDelete<T = void>(
  url: string,
  config?: AxiosRequestConfig,
  schema?: z.ZodType<T>,
): Promise<T> {
  const { data } = await httpClient.delete<unknown>(url, config);
  return schema ? schema.parse(data) : (data as T);
}

export async function fetchJson<T>(
  url: string,
  init?: RequestInit,
  hasRetried = false,
): Promise<T> {
  const token = await secureStorage.getItem(STORAGE_KEYS.AUTH_ACCESS_TOKEN);
  const headers = new Headers(init?.headers);
  if (!headers.has('Accept')) {
    headers.set('Accept', 'application/json');
  }
  if (!headers.has('Accept-Language') && i18n.language) {
    headers.set('Accept-Language', i18n.language);
  }
  if (!headers.has('X-Request-Id')) {
    headers.set('X-Request-Id', nextRequestId());
  }
  if (token && !headers.has('Authorization')) {
    headers.set('Authorization', `Bearer ${token}`);
  }

  try {
    const response = await fetch(url.startsWith('http') ? url : `${env.API_BASE_URL}${url}`, {
      ...init,
      headers,
    });

    if (response.status === 401 && !hasRetried && refreshHandler) {
      const nextToken = await performTokenRefresh(fromStatusCode(401));
      const retryHeaders = new Headers(headers);
      retryHeaders.set('Authorization', `Bearer ${nextToken}`);
      return fetchJson<T>(url, { ...init, headers: retryHeaders }, true);
    }

    if (!response.ok) {
      const retryAfter = response.headers.get('retry-after');
      const retryAfterMs =
        retryAfter !== null && Number.isFinite(Number(retryAfter))
          ? Number(retryAfter) * 1000
          : undefined;
      throw fromStatusCode(response.status, undefined, retryAfterMs);
    }

    return (await response.json()) as T;
  } catch (error) {
    throw toAppError(error);
  }
}

export type HttpRequestConfig = AxiosRequestConfig;

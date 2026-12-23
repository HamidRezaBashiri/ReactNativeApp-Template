import axios, {
  type AxiosInstance,
  type AxiosRequestConfig,
  type InternalAxiosRequestConfig,
} from 'axios';
import { STORAGE_KEYS, secureStorage } from '@shared/storage';
import { env } from './env';
import { AppError, fromStatusCode, toAppError } from './errors';

interface RetryableConfig extends InternalAxiosRequestConfig {
  _retry?: boolean;
}

export type TokenRefreshHandler = () => Promise<string | null>;

interface PendingRequest {
  resolve: (token: string | null) => void;
  reject: (error: unknown) => void;
}

let refreshHandler: TokenRefreshHandler | null = null;
let isRefreshing = false;
let pendingQueue: PendingRequest[] = [];

export function setTokenRefreshHandler(handler: TokenRefreshHandler | null): void {
  refreshHandler = handler;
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
  return config;
});

httpClient.interceptors.response.use(
  (response) => response,
  async (error: unknown) => {
    const config = (error as { config?: RetryableConfig }).config;
    const status = (error as { response?: { status?: number } }).response?.status;

    if (status === 401 && config && !config._retry && refreshHandler) {
      config._retry = true;

      if (isRefreshing) {
        const nextToken = await new Promise<string | null>((resolve, reject) => {
          pendingQueue.push({ resolve, reject });
        });
        if (!nextToken) {
          return Promise.reject(createUnauthorizedError(error));
        }
        config.headers.Authorization = `Bearer ${nextToken}`;
        return httpClient(config);
      }

      isRefreshing = true;
      try {
        const nextToken = await refreshHandler();
        if (!nextToken) {
          await secureStorage.removeItem(STORAGE_KEYS.AUTH_ACCESS_TOKEN);
          await secureStorage.removeItem(STORAGE_KEYS.AUTH_REFRESH_TOKEN);
          const unauthorized = createUnauthorizedError(error);
          flushPendingQueue(unauthorized, null);
          return Promise.reject(unauthorized);
        }
        await secureStorage.setItem(STORAGE_KEYS.AUTH_ACCESS_TOKEN, nextToken);
        config.headers.Authorization = `Bearer ${nextToken}`;
        flushPendingQueue(null, nextToken);
        return httpClient(config);
      } catch (refreshError) {
        flushPendingQueue(refreshError, null);
        return Promise.reject(toAppError(refreshError));
      } finally {
        isRefreshing = false;
      }
    }

    return Promise.reject(toAppError(error));
  },
);

export async function fetchJson<T>(url: string, init?: RequestInit): Promise<T> {
  const token = await secureStorage.getItem(STORAGE_KEYS.AUTH_ACCESS_TOKEN);
  const headers = new Headers(init?.headers);
  if (!headers.has('Accept')) {
    headers.set('Accept', 'application/json');
  }
  if (token && !headers.has('Authorization')) {
    headers.set('Authorization', `Bearer ${token}`);
  }

  try {
    const response = await fetch(url.startsWith('http') ? url : `${env.API_BASE_URL}${url}`, {
      ...init,
      headers,
    });

    if (!response.ok) {
      throw fromStatusCode(response.status);
    }

    return (await response.json()) as T;
  } catch (error) {
    throw toAppError(error);
  }
}

export type HttpRequestConfig = AxiosRequestConfig;

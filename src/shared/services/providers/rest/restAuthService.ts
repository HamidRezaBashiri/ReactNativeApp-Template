import { httpClient, toAppError } from '@shared/api';
import { STORAGE_KEYS, secureStorage } from '@shared/storage';
import type { AuthService, AuthSession, SignInCredentials } from '../../contracts';

export function createRestAuthService(): AuthService {
  return {
    providerName: 'rest',
    async signIn(credentials: SignInCredentials): Promise<AuthSession> {
      try {
        const { data } = await httpClient.post<AuthSession>('/auth/sign-in', credentials);
        await secureStorage.setItem(STORAGE_KEYS.AUTH_ACCESS_TOKEN, data.accessToken);
        if (data.refreshToken) {
          await secureStorage.setItem(STORAGE_KEYS.AUTH_REFRESH_TOKEN, data.refreshToken);
        }
        return data;
      } catch (error) {
        throw toAppError(error);
      }
    },
    async signOut(): Promise<void> {
      try {
        await httpClient.post('/auth/sign-out');
      } catch {
        // Always clear local credentials even if the server session already expired.
      } finally {
        await secureStorage.removeItem(STORAGE_KEYS.AUTH_ACCESS_TOKEN);
        await secureStorage.removeItem(STORAGE_KEYS.AUTH_REFRESH_TOKEN);
      }
    },
    async getSession(): Promise<AuthSession | null> {
      const token = await secureStorage.getItem(STORAGE_KEYS.AUTH_ACCESS_TOKEN);
      if (!token) {
        return null;
      }
      try {
        const { data } = await httpClient.get<AuthSession>('/auth/session');
        return data;
      } catch {
        return null;
      }
    },
    async refreshSession(): Promise<AuthSession | null> {
      const refreshToken = await secureStorage.getItem(STORAGE_KEYS.AUTH_REFRESH_TOKEN);
      if (!refreshToken) {
        return null;
      }
      try {
        const { data } = await httpClient.post<AuthSession>('/auth/refresh', { refreshToken });
        await secureStorage.setItem(STORAGE_KEYS.AUTH_ACCESS_TOKEN, data.accessToken);
        if (data.refreshToken) {
          await secureStorage.setItem(STORAGE_KEYS.AUTH_REFRESH_TOKEN, data.refreshToken);
        }
        return data;
      } catch (error) {
        throw toAppError(error);
      }
    },
  };
}

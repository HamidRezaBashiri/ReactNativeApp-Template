import { AppError, toAppError } from '@shared/api';
import type { AuthService, AuthSession, SignInCredentials } from '../../contracts';
import { getSupabaseClient } from './supabaseClient';

function mapSupabaseSession(session: {
  access_token: string;
  refresh_token: string;
  user: { id: string; email?: string; user_metadata?: { full_name?: unknown } };
}): AuthSession {
  const fullName = session.user.user_metadata?.full_name;
  return {
    accessToken: session.access_token,
    refreshToken: session.refresh_token,
    user: {
      id: session.user.id,
      email: session.user.email ?? '',
      ...(typeof fullName === 'string' ? { displayName: fullName } : {}),
    },
  };
}

export function createSupabaseAuthService(): AuthService {
  return {
    providerName: 'supabase',
    async signIn(credentials: SignInCredentials): Promise<AuthSession> {
      try {
        const supabase = getSupabaseClient();
        const { data, error } = await supabase.auth.signInWithPassword(credentials);
        if (error || !data.session) {
          throw new AppError({
            code: 'unauthorized',
            messageKey: 'error:unauthorized',
            retryable: false,
            cause: error,
          });
        }
        return mapSupabaseSession(data.session);
      } catch (error) {
        throw toAppError(error);
      }
    },
    async signOut(): Promise<void> {
      try {
        const supabase = getSupabaseClient();
        await supabase.auth.signOut();
      } catch (error) {
        throw toAppError(error);
      }
    },
    async getSession(): Promise<AuthSession | null> {
      try {
        const supabase = getSupabaseClient();
        const { data, error } = await supabase.auth.getSession();
        if (error || !data.session) {
          return null;
        }
        return mapSupabaseSession(data.session);
      } catch (error) {
        throw toAppError(error);
      }
    },
    async refreshSession(): Promise<AuthSession | null> {
      try {
        const supabase = getSupabaseClient();
        const { data, error } = await supabase.auth.refreshSession();
        if (error || !data.session) {
          return null;
        }
        return mapSupabaseSession(data.session);
      } catch (error) {
        throw toAppError(error);
      }
    },
  };
}

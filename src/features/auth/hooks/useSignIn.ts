import { useState } from 'react';
import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from 'react-hook-form';
import { type AppError, PLACEHOLDER_API_BASE_URL, env, toAppError } from '@shared/api';
import { type AuthSession, services } from '@shared/services';
import { useAuthStore } from '../store/useAuthStore';
import { type SignInInput, SignInSchema } from '../types/auth.schema';

export function isDemoAuthMode(): boolean {
  return env.AUTH_PROVIDER === 'rest' && env.API_BASE_URL === PLACEHOLDER_API_BASE_URL;
}

export function createDemoSession(email: string, name?: string): AuthSession {
  return {
    accessToken: 'demo-access-token',
    refreshToken: 'demo-refresh-token',
    user: {
      id: 'demo-user-1',
      email,
      ...(name ? { displayName: name } : {}),
    },
  };
}

export function useSignIn() {
  const setSession = useAuthStore((s) => s.setSession);
  const enterGuestMode = useAuthStore((s) => s.enterGuestMode);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<AppError | null>(null);

  const form = useForm<SignInInput>({
    resolver: zodResolver(SignInSchema),
    defaultValues: { email: '', password: '' },
  });

  const submit = form.handleSubmit(async (values) => {
    setIsSubmitting(true);
    setSubmitError(null);
    try {
      const session = isDemoAuthMode()
        ? createDemoSession(values.email)
        : await services.auth.signIn(values);
      services.errorReporter.setUser({ id: session.user.id });
      services.analytics.identify(session.user.id);
      services.analytics.track('auth_sign_in', { mode: isDemoAuthMode() ? 'demo' : 'live' });
      setSession(session, 'authenticated');
    } catch (error) {
      setSubmitError(toAppError(error));
    } finally {
      setIsSubmitting(false);
    }
  });

  return {
    form,
    submit,
    isSubmitting,
    submitError,
    isDemoMode: isDemoAuthMode(),
    allowGuest: !env.AUTH_REQUIRED,
    continueAsGuest: enterGuestMode,
  };
}

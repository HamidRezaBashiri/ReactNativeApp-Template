import { useState } from 'react';
import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from 'react-hook-form';
import { type AppError, httpPost, toAppError } from '@shared/api';
import { type AuthSession, services } from '@shared/services';
import { useAuthStore } from '../store/useAuthStore';
import { type SignUpInput, SignUpSchema } from '../types/auth.schema';
import { createDemoSession, isDemoAuthMode } from './useSignIn';

export function useSignUp() {
  const setSession = useAuthStore((s) => s.setSession);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<AppError | null>(null);

  const form = useForm<SignUpInput>({
    resolver: zodResolver(SignUpSchema),
    defaultValues: { name: '', email: '', password: '' },
  });

  const submit = form.handleSubmit(async (values) => {
    setIsSubmitting(true);
    setSubmitError(null);
    try {
      const session = isDemoAuthMode()
        ? createDemoSession(values.email, values.name)
        : await httpPost<AuthSession, SignUpInput>('/auth/sign-up', values);
      services.errorReporter.setUser({ id: session.user.id });
      services.analytics.identify(session.user.id);
      setSession(session, 'authenticated');
    } catch (error) {
      setSubmitError(toAppError(error));
    } finally {
      setIsSubmitting(false);
    }
  });

  return { form, submit, isSubmitting, submitError };
}

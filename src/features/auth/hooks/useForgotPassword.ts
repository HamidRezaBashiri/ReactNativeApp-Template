import { useState } from 'react';
import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from 'react-hook-form';
import { type AppError, httpPost, toAppError } from '@shared/api';
import { type ForgotPasswordInput, ForgotPasswordSchema } from '../types/auth.schema';
import { isDemoAuthMode } from './useSignIn';

export function useForgotPassword() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<AppError | null>(null);
  const [isSent, setIsSent] = useState(false);

  const form = useForm<ForgotPasswordInput>({
    resolver: zodResolver(ForgotPasswordSchema),
    defaultValues: { email: '' },
  });

  const submit = form.handleSubmit(async (values) => {
    setIsSubmitting(true);
    setSubmitError(null);
    try {
      if (!isDemoAuthMode()) {
        await httpPost('/auth/forgot-password', values);
      }
      setIsSent(true);
    } catch (error) {
      setSubmitError(toAppError(error));
    } finally {
      setIsSubmitting(false);
    }
  });

  return { form, submit, isSubmitting, submitError, isSent };
}

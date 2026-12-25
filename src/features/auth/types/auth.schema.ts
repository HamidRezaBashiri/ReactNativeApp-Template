import { z } from 'zod';
import { emailSchema, passwordSchema, requiredString } from '@shared/utils';

export const SignInSchema = z.object({
  email: emailSchema('auth:errorInvalidEmail'),
  password: passwordSchema(8, 'auth:errorPasswordMin'),
});

export const SignUpSchema = z.object({
  name: requiredString('auth:errorNameRequired'),
  email: emailSchema('auth:errorInvalidEmail'),
  password: passwordSchema(8, 'auth:errorPasswordMin'),
});

export const ForgotPasswordSchema = z.object({
  email: emailSchema('auth:errorInvalidEmail'),
});

export const AuthSessionSchema = z.object({
  accessToken: z.string().min(1),
  refreshToken: z.string().optional(),
  user: z.object({
    id: z.string().min(1),
    email: z.string(),
    displayName: z.string().optional(),
  }),
});

export type SignInInput = z.infer<typeof SignInSchema>;
export type SignUpInput = z.infer<typeof SignUpSchema>;
export type ForgotPasswordInput = z.infer<typeof ForgotPasswordSchema>;
export type AuthStatus = 'bootstrapping' | 'unauthenticated' | 'authenticated' | 'locked' | 'guest';

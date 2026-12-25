import { z } from 'zod';

export const requiredString = (messageKey = 'error:validation') =>
  z.string().trim().min(1, { message: messageKey });

export const emailSchema = (messageKey = 'auth:errorInvalidEmail') =>
  z.string().trim().email({ message: messageKey });

export const passwordSchema = (minLength = 8, messageKey = 'auth:errorPasswordMin') =>
  z.string().min(minLength, { message: messageKey });

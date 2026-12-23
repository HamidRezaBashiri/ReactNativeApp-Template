import { z } from 'zod';

const ProviderSchema = z.enum(['rest', 'supabase', 'firebase']);
const OptionalProviderSchema = z.enum(['none', 'firebase']);

const EnvSchema = z.object({
  APP_ENV: z.enum(['development', 'staging', 'production']).default('development'),
  API_BASE_URL: z.url().default('https://api.example.com'),
  AUTH_PROVIDER: ProviderSchema.default('rest'),
  DATA_PROVIDER: ProviderSchema.default('rest'),
  STORAGE_PROVIDER: ProviderSchema.default('rest'),
  PUSH_PROVIDER: OptionalProviderSchema.default('none'),
  ANALYTICS_PROVIDER: OptionalProviderSchema.default('none'),
  SUPABASE_URL: z.union([z.url(), z.literal('')]).default(''),
  SUPABASE_ANON_KEY: z.string().default(''),
  FIREBASE_ENABLED: z
    .enum(['true', 'false'])
    .default('false')
    .transform((value) => value === 'true'),
});

export type AppEnv = z.infer<typeof EnvSchema>;
export type CoreProviderKind = z.infer<typeof ProviderSchema>;
export type OptionalProviderKind = z.infer<typeof OptionalProviderSchema>;

function readRawEnv(): Record<string, string | undefined> {
  const proc = (globalThis as { process?: { env?: Record<string, string | undefined> } }).process;
  const source = proc?.env ?? {};

  return {
    APP_ENV: source.APP_ENV,
    API_BASE_URL: source.API_BASE_URL,
    AUTH_PROVIDER: source.AUTH_PROVIDER,
    DATA_PROVIDER: source.DATA_PROVIDER,
    STORAGE_PROVIDER: source.STORAGE_PROVIDER,
    PUSH_PROVIDER: source.PUSH_PROVIDER,
    ANALYTICS_PROVIDER: source.ANALYTICS_PROVIDER,
    SUPABASE_URL: source.SUPABASE_URL,
    SUPABASE_ANON_KEY: source.SUPABASE_ANON_KEY,
    FIREBASE_ENABLED: source.FIREBASE_ENABLED,
  };
}

export function parseEnv(raw: Record<string, string | undefined>): AppEnv {
  return EnvSchema.parse(raw);
}

export const env: AppEnv = parseEnv(readRawEnv());

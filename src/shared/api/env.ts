import Config from 'react-native-config';
import { z } from 'zod';

const ProviderSchema = z.enum(['rest', 'supabase', 'firebase']);
const OptionalProviderSchema = z.enum(['none', 'firebase']);
const LogLevelSchema = z.enum(['debug', 'info', 'warn', 'error', 'silent']);

const BooleanFlagSchema = (defaultValue: 'true' | 'false') =>
  z
    .enum(['true', 'false'])
    .default(defaultValue)
    .transform((value) => value === 'true');

const EnvSchema = z.object({
  APP_ENV: z.enum(['development', 'staging', 'production']).default('development'),
  APP_NAME: z.string().min(1).default('AppTemplate'),
  API_BASE_URL: z.url().default('https://api.example.com'),
  DEEP_LINK_SCHEME: z
    .string()
    .regex(/^[a-z][a-z0-9+.-]*$/)
    .default('apptemplate'),
  APP_LINK_DOMAIN: z.string().min(1).default('app.example.com'),
  AUTH_REQUIRED: BooleanFlagSchema('true'),
  BIOMETRICS_ENABLED: BooleanFlagSchema('true'),
  ENABLE_OFFLINE_PERSISTENCE: BooleanFlagSchema('true'),
  LOG_LEVEL: LogLevelSchema.default('debug'),
  AUTH_PROVIDER: ProviderSchema.default('rest'),
  DATA_PROVIDER: ProviderSchema.default('rest'),
  STORAGE_PROVIDER: ProviderSchema.default('rest'),
  PUSH_PROVIDER: OptionalProviderSchema.default('none'),
  ANALYTICS_PROVIDER: OptionalProviderSchema.default('none'),
  SUPABASE_URL: z.union([z.url(), z.literal('')]).default(''),
  SUPABASE_ANON_KEY: z.string().default(''),
  SENTRY_DSN: z.union([z.url(), z.literal('')]).default(''),
  FIREBASE_ENABLED: BooleanFlagSchema('false'),
});

export type AppEnv = z.infer<typeof EnvSchema>;
export type CoreProviderKind = z.infer<typeof ProviderSchema>;
export type OptionalProviderKind = z.infer<typeof OptionalProviderSchema>;
export type LogLevel = z.infer<typeof LogLevelSchema>;

export const PLACEHOLDER_API_BASE_URL = 'https://api.example.com';

function readRawEnv(): Record<string, string | undefined> {
  const proc = (globalThis as { process?: { env?: Record<string, string | undefined> } }).process;
  const nativeConfig: Record<string, string | undefined> =
    Config && typeof Config === 'object' ? (Config as Record<string, string | undefined>) : {};
  const source: Record<string, string | undefined> = {
    ...(proc?.env ?? {}),
    ...nativeConfig,
  };

  return {
    APP_ENV: source.APP_ENV,
    APP_NAME: source.APP_NAME,
    API_BASE_URL: source.API_BASE_URL,
    DEEP_LINK_SCHEME: source.DEEP_LINK_SCHEME,
    APP_LINK_DOMAIN: source.APP_LINK_DOMAIN,
    AUTH_REQUIRED: source.AUTH_REQUIRED,
    BIOMETRICS_ENABLED: source.BIOMETRICS_ENABLED,
    ENABLE_OFFLINE_PERSISTENCE: source.ENABLE_OFFLINE_PERSISTENCE,
    LOG_LEVEL: source.LOG_LEVEL,
    AUTH_PROVIDER: source.AUTH_PROVIDER,
    DATA_PROVIDER: source.DATA_PROVIDER,
    STORAGE_PROVIDER: source.STORAGE_PROVIDER,
    PUSH_PROVIDER: source.PUSH_PROVIDER,
    ANALYTICS_PROVIDER: source.ANALYTICS_PROVIDER,
    SUPABASE_URL: source.SUPABASE_URL,
    SUPABASE_ANON_KEY: source.SUPABASE_ANON_KEY,
    SENTRY_DSN: source.SENTRY_DSN,
    FIREBASE_ENABLED: source.FIREBASE_ENABLED,
  };
}

export interface ParseEnvOptions {
  strictProduction?: boolean;
}

export function assertValidProductionEnv(parsed: AppEnv): void {
  if (parsed.APP_ENV === 'production' && parsed.API_BASE_URL === PLACEHOLDER_API_BASE_URL) {
    throw new Error(
      'Invalid production config: API_BASE_URL must not use the placeholder https://api.example.com URL.',
    );
  }
}

export function parseEnv(
  raw: Record<string, string | undefined>,
  options: ParseEnvOptions = {},
): AppEnv {
  const parsed = EnvSchema.parse(raw);
  if (options.strictProduction) {
    assertValidProductionEnv(parsed);
  }
  return parsed;
}

export const env: AppEnv = parseEnv(readRawEnv());

if (env.APP_ENV === 'production' && env.API_BASE_URL === PLACEHOLDER_API_BASE_URL) {
  console.warn(
    '[env] Production build is using placeholder API_BASE_URL (https://api.example.com). Set API_BASE_URL in .env.production.',
  );
}

import { type AppEnv, env } from '@shared/api';
import type {
  AnalyticsService,
  AuthService,
  DataService,
  FileStorageService,
  PushService,
} from './contracts';
import {
  createFirebaseAnalyticsService,
  createFirebaseAuthService,
  createFirebaseDataService,
  createFirebasePushService,
  createFirebaseStorageService,
} from './providers/firebase';
import { createNoopAnalyticsService, createNoopPushService } from './providers/noop';
import {
  createRestAuthService,
  createRestDataService,
  createRestStorageService,
} from './providers/rest';
import {
  createSupabaseAuthService,
  createSupabaseDataService,
  createSupabaseStorageService,
} from './providers/supabase';

export interface ServiceRegistry {
  readonly auth: AuthService;
  readonly data: DataService;
  readonly storage: FileStorageService;
  readonly push: PushService;
  readonly analytics: AnalyticsService;
}

function resolveAuthService(config: AppEnv): AuthService {
  switch (config.AUTH_PROVIDER) {
    case 'supabase':
      return createSupabaseAuthService();
    case 'firebase':
      return createFirebaseAuthService();
    case 'rest':
    default:
      return createRestAuthService();
  }
}

function resolveDataService(config: AppEnv): DataService {
  switch (config.DATA_PROVIDER) {
    case 'supabase':
      return createSupabaseDataService();
    case 'firebase':
      return createFirebaseDataService();
    case 'rest':
    default:
      return createRestDataService();
  }
}

function resolveStorageService(config: AppEnv): FileStorageService {
  switch (config.STORAGE_PROVIDER) {
    case 'supabase':
      return createSupabaseStorageService();
    case 'firebase':
      return createFirebaseStorageService();
    case 'rest':
    default:
      return createRestStorageService();
  }
}

function resolvePushService(config: AppEnv): PushService {
  if (config.PUSH_PROVIDER === 'firebase' && config.FIREBASE_ENABLED) {
    return createFirebasePushService();
  }
  return createNoopPushService();
}

function resolveAnalyticsService(config: AppEnv): AnalyticsService {
  if (config.ANALYTICS_PROVIDER === 'firebase' && config.FIREBASE_ENABLED) {
    return createFirebaseAnalyticsService();
  }
  return createNoopAnalyticsService();
}

/**
 * Composition root resolving each backend capability independently.
 * Supports REST-only, Supabase-only, Firebase-only, or Hybrid setups.
 */
export function createServiceRegistry(config: AppEnv = env): ServiceRegistry {
  return {
    auth: resolveAuthService(config),
    data: resolveDataService(config),
    storage: resolveStorageService(config),
    push: resolvePushService(config),
    analytics: resolveAnalyticsService(config),
  };
}

export const services: ServiceRegistry = createServiceRegistry();

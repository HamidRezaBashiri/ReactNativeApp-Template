import { parseEnv } from '@shared/api';
import { createServiceRegistry } from './registry';

describe('createServiceRegistry', () => {
  it('defaults to REST adapters with noop push and analytics', () => {
    const registry = createServiceRegistry(parseEnv({}));

    expect(registry.auth.providerName).toBe('rest');
    expect(registry.data.providerName).toBe('rest');
    expect(registry.storage.providerName).toBe('rest');
    expect(registry.push.providerName).toBe('none');
    expect(registry.analytics.providerName).toBe('none');
  });

  it('supports hybrid Supabase + Firebase push/analytics composition', () => {
    const registry = createServiceRegistry(
      parseEnv({
        AUTH_PROVIDER: 'supabase',
        DATA_PROVIDER: 'supabase',
        STORAGE_PROVIDER: 'supabase',
        PUSH_PROVIDER: 'firebase',
        ANALYTICS_PROVIDER: 'firebase',
        FIREBASE_ENABLED: 'true',
      }),
    );

    expect(registry.auth.providerName).toBe('supabase');
    expect(registry.data.providerName).toBe('supabase');
    expect(registry.storage.providerName).toBe('supabase');
    expect(registry.push.providerName).toBe('firebase');
    expect(registry.analytics.providerName).toBe('firebase');
  });
});

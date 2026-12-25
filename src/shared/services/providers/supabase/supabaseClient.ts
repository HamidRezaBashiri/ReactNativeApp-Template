import { createClient, type SupabaseClient } from '@supabase/supabase-js';
import { createNotConfiguredError, env } from '@shared/api';
import { STORAGE_KEYS, secureStorage } from '@shared/storage';

let cachedClient: SupabaseClient | null = null;

const keyFor = (key: string): string => `${STORAGE_KEYS.SUPABASE_AUTH_PREFIX}.${key}`;

const supabaseSecureStorageAdapter = {
  getItem: (key: string): Promise<string | null> => secureStorage.getItem(keyFor(key)),
  setItem: async (key: string, value: string): Promise<void> => {
    await secureStorage.setItem(keyFor(key), value);
  },
  removeItem: async (key: string): Promise<void> => {
    await secureStorage.removeItem(keyFor(key));
  },
};

export function isSupabaseConfigured(): boolean {
  return env.SUPABASE_URL.length > 0 && env.SUPABASE_ANON_KEY.length > 0;
}

export function getSupabaseClient(): SupabaseClient {
  if (!isSupabaseConfigured()) {
    throw createNotConfiguredError('supabase');
  }

  if (!cachedClient) {
    cachedClient = createClient(env.SUPABASE_URL, env.SUPABASE_ANON_KEY, {
      auth: {
        storage: supabaseSecureStorageAdapter,
        autoRefreshToken: true,
        persistSession: true,
        detectSessionInUrl: false,
      },
    });
  }

  return cachedClient;
}

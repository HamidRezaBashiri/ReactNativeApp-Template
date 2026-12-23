import { createClient, type SupabaseClient } from '@supabase/supabase-js';
import { createNotConfiguredError, env } from '@shared/api';
import { storage } from '@shared/storage';

let cachedClient: SupabaseClient | null = null;

const supabaseStorageAdapter = {
  getItem: (key: string): string | null => storage.getString(key) ?? null,
  setItem: (key: string, value: string): void => {
    storage.setString(key, value);
  },
  removeItem: (key: string): void => {
    storage.remove(key);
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
        storage: supabaseStorageAdapter,
        autoRefreshToken: true,
        persistSession: true,
        detectSessionInUrl: false,
      },
    });
  }

  return cachedClient;
}

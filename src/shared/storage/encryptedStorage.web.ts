import type { KeyValueStorage } from './types';

// In-memory fallback for web/desktop until an OS keychain-backed encrypted store is wired.
const memoryStore = new Map<string, string | boolean | number>();
let ready = false;
let warned = false;

export async function ensureEncryptedStorage(): Promise<void> {
  ready = true;
  if (!warned) {
    warned = true;
    if (!__DEV__) {
      console.warn(
        '[encryptedStorage.web] Using volatile in-memory storage. Configure a secure desktop/web store before persisting sensitive data.',
      );
    }
  }
}

export function isEncryptedStorageReady(): boolean {
  return ready;
}

export const encryptedStorage: KeyValueStorage = {
  getString: (key) => {
    const value = memoryStore.get(key);
    return typeof value === 'string' ? value : undefined;
  },
  setString: (key, value) => {
    memoryStore.set(key, value);
  },
  getBoolean: (key) => {
    const value = memoryStore.get(key);
    return typeof value === 'boolean' ? value : undefined;
  },
  setBoolean: (key, value) => {
    memoryStore.set(key, value);
  },
  getNumber: (key) => {
    const value = memoryStore.get(key);
    return typeof value === 'number' ? value : undefined;
  },
  setNumber: (key, value) => {
    memoryStore.set(key, value);
  },
  remove: (key) => {
    memoryStore.delete(key);
  },
  contains: (key) => memoryStore.has(key),
  clearAll: () => {
    memoryStore.clear();
  },
};

export function resetEncryptedStorageForTest(): void {
  memoryStore.clear();
  ready = false;
}

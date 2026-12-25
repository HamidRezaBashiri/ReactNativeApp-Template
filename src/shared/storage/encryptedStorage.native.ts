import 'react-native-get-random-values';
import { createMMKV, type MMKV } from 'react-native-mmkv';
import { STORAGE_KEYS } from './keys';
import { secureStorage } from './secureStorage';
import type { KeyValueStorage } from './types';

let encryptedInstance: MMKV | null = null;
let initPromise: Promise<void> | null = null;

function generateHexKey(byteLength = 32): string {
  const bytes = new Uint8Array(byteLength);
  globalThis.crypto.getRandomValues(bytes);
  return Array.from(bytes, (b) => b.toString(16).padStart(2, '0')).join('');
}

async function initEncryptedStorage(): Promise<void> {
  if (encryptedInstance) {
    return;
  }

  let encryptionKey = await secureStorage.getItem(STORAGE_KEYS.ENCRYPTED_MMKV_KEY);
  if (!encryptionKey) {
    encryptionKey = generateHexKey(32);
    await secureStorage.setItem(STORAGE_KEYS.ENCRYPTED_MMKV_KEY, encryptionKey);
  }

  encryptedInstance = createMMKV({
    id: 'app-template-encrypted',
    encryptionKey,
  });
}

export function ensureEncryptedStorage(): Promise<void> {
  if (!initPromise) {
    initPromise = initEncryptedStorage().catch((error) => {
      initPromise = null;
      throw error;
    });
  }
  return initPromise;
}

export function isEncryptedStorageReady(): boolean {
  return encryptedInstance !== null;
}

function getInstance(): MMKV {
  if (!encryptedInstance) {
    throw new Error(
      'encryptedStorage accessed before initialization. Await ensureEncryptedStorage() during bootstrap.',
    );
  }
  return encryptedInstance;
}

export const encryptedStorage: KeyValueStorage = {
  getString: (key) => (encryptedInstance ? encryptedInstance.getString(key) : undefined),
  setString: (key, value) => {
    getInstance().set(key, value);
  },
  getBoolean: (key) => (encryptedInstance ? encryptedInstance.getBoolean(key) : undefined),
  setBoolean: (key, value) => {
    getInstance().set(key, value);
  },
  getNumber: (key) => (encryptedInstance ? encryptedInstance.getNumber(key) : undefined),
  setNumber: (key, value) => {
    getInstance().set(key, value);
  },
  remove: (key) => {
    if (encryptedInstance) {
      encryptedInstance.remove(key);
    }
  },
  contains: (key) => (encryptedInstance ? encryptedInstance.contains(key) : false),
  clearAll: () => {
    if (encryptedInstance) {
      encryptedInstance.clearAll();
    }
  },
};

export function resetEncryptedStorageForTest(): void {
  encryptedInstance = null;
  initPromise = null;
}

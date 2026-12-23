import type { KeyValueStorage } from './types';

const memoryStore = new Map<string, string>();

const getWebStorage = (): Storage | null => {
  try {
    const candidate = (globalThis as { localStorage?: Storage }).localStorage;
    return candidate ?? null;
  } catch {
    return null;
  }
};

const readRaw = (key: string): string | undefined => {
  const webStorage = getWebStorage();
  if (webStorage) {
    const value = webStorage.getItem(key);
    return value === null ? undefined : value;
  }
  return memoryStore.get(key);
};

const writeRaw = (key: string, value: string): void => {
  const webStorage = getWebStorage();
  if (webStorage) {
    webStorage.setItem(key, value);
    return;
  }
  memoryStore.set(key, value);
};

export const storage: KeyValueStorage = {
  getString: (key) => readRaw(key),
  setString: (key, value) => {
    writeRaw(key, value);
  },
  getBoolean: (key) => {
    const raw = readRaw(key);
    if (raw === 'true') {
      return true;
    }
    if (raw === 'false') {
      return false;
    }
    return undefined;
  },
  setBoolean: (key, value) => {
    writeRaw(key, String(value));
  },
  getNumber: (key) => {
    const raw = readRaw(key);
    if (raw === undefined) {
      return undefined;
    }
    const parsed = Number(raw);
    return Number.isNaN(parsed) ? undefined : parsed;
  },
  setNumber: (key, value) => {
    writeRaw(key, String(value));
  },
  remove: (key) => {
    const webStorage = getWebStorage();
    if (webStorage) {
      webStorage.removeItem(key);
      return;
    }
    memoryStore.delete(key);
  },
  contains: (key) => readRaw(key) !== undefined,
  clearAll: () => {
    const webStorage = getWebStorage();
    if (webStorage) {
      webStorage.clear();
      return;
    }
    memoryStore.clear();
  },
};

import type { SecureStorage } from './types';

// For production web/Tauri desktop shells, back this with an OS keychain plugin (e.g., tauri-plugin-stronghold).
const memoryVault = new Map<string, string>();

export const secureStorage: SecureStorage = {
  async setItem(key, value) {
    memoryVault.set(key, value);
  },
  async getItem(key) {
    return memoryVault.get(key) ?? null;
  },
  async removeItem(key) {
    memoryVault.delete(key);
  },
};

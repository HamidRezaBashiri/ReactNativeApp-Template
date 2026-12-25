import type { SecureStorage } from './types';

// For production web/Tauri desktop shells, back this with an OS keychain plugin (e.g., tauri-plugin-stronghold).
const memoryVault = new Map<string, string>();
let warned = false;

function warnInsecureWebVault(): void {
  if (warned) {
    return;
  }
  warned = true;
  if (!__DEV__) {
    console.warn(
      '[secureStorage.web] Using volatile in-memory storage. Configure an OS keychain adapter (e.g., tauri-plugin-stronghold) before storing production credentials on web/desktop.',
    );
  }
}

export const secureStorage: SecureStorage = {
  async setItem(key, value) {
    warnInsecureWebVault();
    memoryVault.set(key, value);
  },
  async getItem(key) {
    return memoryVault.get(key) ?? null;
  },
  async removeItem(key) {
    memoryVault.delete(key);
  },
};

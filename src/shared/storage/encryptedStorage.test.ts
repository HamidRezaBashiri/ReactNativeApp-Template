import {
  encryptedStorage,
  ensureEncryptedStorage,
  isEncryptedStorageReady,
  resetEncryptedStorageForTest,
} from './encryptedStorage.web';

describe('encryptedStorage', () => {
  beforeEach(() => {
    resetEncryptedStorageForTest();
  });

  it('initializes and stores typed values', async () => {
    expect(isEncryptedStorageReady()).toBe(false);
    await ensureEncryptedStorage();
    expect(isEncryptedStorageReady()).toBe(true);

    encryptedStorage.setString('secret.key', 'value');
    encryptedStorage.setBoolean('secret.flag', true);
    encryptedStorage.setNumber('secret.count', 42);

    expect(encryptedStorage.getString('secret.key')).toBe('value');
    expect(encryptedStorage.getBoolean('secret.flag')).toBe(true);
    expect(encryptedStorage.getNumber('secret.count')).toBe(42);
    expect(encryptedStorage.contains('secret.key')).toBe(true);

    encryptedStorage.remove('secret.key');
    expect(encryptedStorage.getString('secret.key')).toBeUndefined();

    encryptedStorage.clearAll();
    expect(encryptedStorage.contains('secret.flag')).toBe(false);
  });
});

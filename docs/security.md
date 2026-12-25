# Storage & Security Policy

## Storage Classification (`@shared/storage`)

| Tier | Backing Store | Allowed Data | Forbidden Data |
| :--- | :--- | :--- | :--- |
| **`secureStorage`** | iOS Keychain / Android Keystore (`react-native-keychain` v11, `WHEN_UNLOCKED_THIS_DEVICE_ONLY`) | Access & refresh tokens, Supabase session tokens, MMKV encryption key, biometric-gated secrets | Plaintext passwords, server private keys, raw payment card numbers / CVVs |
| **`encryptedStorage`** | AES-encrypted MMKV v4 keyed by a 32-byte CSPRNG key stored in `secureStorage` | Cached PII, user profile payloads, sensitive offline drafts, private persisted TanStack Query cache | Server private keys, plaintext passwords, raw payment card numbers |
| **`storage`** | Plain MMKV v4 (fast synchronous) | Theme mode, language code, non-sensitive UI filters/flags, onboarding flags, `biometricsEnabled` boolean | Auth tokens, session payloads, PII, private query cache |

## Rules

1. **Always await `ensureEncryptedStorage()`** during app bootstrap before reading/writing `encryptedStorage`.
2. **Never use `AsyncStorage`, `new MMKV()`, or MMKV `.delete()`.** Use `createMMKV()` and `.remove()`.
3. **Never store backend secrets or private API keys in `.env*` files.** Mobile binaries and JS bundles are extractable; `.env` is strictly for public client configuration.
4. **Always redact logs.** Use `logger` from `@shared/logging`, which automatically strips `password`, `token`, `authorization`, `cookie`, `secret`, and `email` keys before emitting or attaching breadcrumbs.
5. **Sign-out hygiene:** Clearing session clears `secureStorage` tokens, resets all registered Zustand stores (`resetAllRegisteredStores()`), clears TanStack Query cache, and clears `encryptedStorage`.
6. **Web / desktop note:** `secureStorage.web.ts` and `encryptedStorage.web.ts` use volatile in-memory maps and log warnings in production. Wire an OS keychain adapter (e.g., `tauri-plugin-stronghold`) before storing real credentials on web/desktop.

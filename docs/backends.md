# Backend Adapters & Hybrid Provider Architecture

All feature modules under `src/features/` are strictly isolated from networking and backend SDKs. Features consume contracts from `@shared/services` (`services.auth`, `services.data`, `services.storage`, `services.push`, `services.analytics`) or `@shared/api` (`httpClient`).

## Supported Modes

Configure each capability independently in `.env` (see `.env.example`):

| Variable | Allowed Values | Default |
| :--- | :--- | :--- |
| `APP_ENV` | `development` \| `staging` \| `production` | `development` |
| `API_BASE_URL` | Valid URL | `https://api.example.com` |
| `AUTH_PROVIDER` | `rest` \| `supabase` \| `firebase` | `rest` |
| `DATA_PROVIDER` | `rest` \| `supabase` \| `firebase` | `rest` |
| `STORAGE_PROVIDER` | `rest` \| `supabase` \| `firebase` | `rest` |
| `PUSH_PROVIDER` | `none` \| `firebase` | `none` |
| `ANALYTICS_PROVIDER` | `none` \| `firebase` | `none` |
| `SUPABASE_URL` | Valid URL (optional) | `""` |
| `SUPABASE_ANON_KEY` | String (optional) | `""` |
| `FIREBASE_ENABLED` | `true` \| `false` | `false` |

### Common Combinations

1. **REST-only (default):** `AUTH_PROVIDER=rest`, `DATA_PROVIDER=rest`, `STORAGE_PROVIDER=rest`, `PUSH_PROVIDER=none`, `ANALYTICS_PROVIDER=none`
2. **Supabase-only:** Set `SUPABASE_URL`, `SUPABASE_ANON_KEY`, and switch `AUTH_PROVIDER=supabase`, `DATA_PROVIDER=supabase`, `STORAGE_PROVIDER=supabase`
3. **Firebase-only:** Enable native Firebase setup below, set `FIREBASE_ENABLED=true`, and switch all providers to `firebase`
4. **Hybrid (recommended for many production apps):** e.g., `AUTH_PROVIDER=supabase`, `DATA_PROVIDER=supabase`, `STORAGE_PROVIDER=supabase`, `PUSH_PROVIDER=firebase`, `ANALYTICS_PROVIDER=firebase`

## Enabling Supabase

1. Set `SUPABASE_URL` and `SUPABASE_ANON_KEY` in `.env` (never commit `.env`).
2. Set `AUTH_PROVIDER=supabase`, `DATA_PROVIDER=supabase`, and/or `STORAGE_PROVIDER=supabase`.
3. The Supabase client in `src/shared/services/providers/supabase/supabaseClient.ts` initializes **lazily** on first use and persists sessions in `@shared/storage` (MMKV v4 on native, `localStorage` on web).
4. Optional: install `react-native-url-polyfill` only if your target runtime lacks standard `URL` globals.

## Enabling Firebase (Crash-Safe Blueprint)

This template intentionally omits Firebase native packages and config files (`google-services.json`, `GoogleService-Info.plist`) so fresh clones build without credentials.

1. Create a Firebase project and download:
   - Android: `android/app/google-services.json` (git-ignored)
   - iOS: `ios/AppTemplate/GoogleService-Info.plist` (git-ignored)
2. Install only the modules you need:
   ```bash
   pnpm add @react-native-firebase/app @react-native-firebase/auth @react-native-firebase/firestore @react-native-firebase/messaging @react-native-firebase/analytics
   ```
3. Configure Android Gradle plugins (`com.google.gms.google-services`) and iOS `Podfile` (per `@react-native-firebase` docs for RN 0.89+).
4. Run `cd ios && bundle exec pod install && cd ..`.
5. Wire the SDK calls inside `src/shared/services/providers/firebase/` (replacing the guarded runtime bridge stubs).
6. Set `FIREBASE_ENABLED=true` and choose `firebase` for the capabilities you want (`AUTH_PROVIDER`, `DATA_PROVIDER`, `PUSH_PROVIDER`, `ANALYTICS_PROVIDER`).

## Error Normalization

Every provider adapter converts SDK-specific errors into the shared `AppError` shape (`src/shared/api/errors.ts`):

- `network` (retryable)
- `unauthorized`
- `forbidden`
- `not_found`
- `validation`
- `server` (retryable)
- `not_configured`
- `unknown`

UI error states consume `error.messageKey` via `useTranslation()` so error messages remain fully localized in LTR and RTL.

## Adding a Custom Provider

1. Create `src/shared/services/providers/<provider>/` implementing one or more contracts from `src/shared/services/contracts/`.
2. Add the provider literal to `env.ts` Zod enums.
3. Register the factory in `src/shared/services/registry.ts`.
4. Feature modules require zero changes.

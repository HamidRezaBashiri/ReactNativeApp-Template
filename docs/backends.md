# Hybrid Backend Guide

This template resolves every backend capability independently in [registry.ts](file:///Users/hamid/Documents/Personal/work/ReactNativeApp-Template/src/shared/services/registry.ts). You can run **REST-only**, **Supabase-only**, **Firebase-only**, or **Hybrid** (for example, Supabase Auth + Data with REST storage and Sentry error reporting).

## Provider Configuration (`.env.*`)

| Variable | Allowed Values | Notes |
| :--- | :--- | :--- |
| `AUTH_PROVIDER` | `rest` \| `supabase` \| `firebase` | Auth service implementation |
| `DATA_PROVIDER` | `rest` \| `supabase` \| `firebase` | CRUD data service implementation |
| `STORAGE_PROVIDER` | `rest` \| `supabase` \| `firebase` | File storage adapter |
| `PUSH_PROVIDER` | `none` \| `firebase` | Remote push (requires `FIREBASE_ENABLED=true` + native setup) |
| `ANALYTICS_PROVIDER` | `none` \| `firebase` | Analytics adapter (requires `FIREBASE_ENABLED=true`) |
| `SENTRY_DSN` | URL or empty | Initializes `@sentry/react-native` conditionally when non-empty |
| `FIREBASE_ENABLED` | `true` \| `false` | Safety guard so fresh clones build without Firebase credentials |

## Local Notifications (Works Out of the Box)

Local notifications use `react-native-notify-kit` (maintained TurboModule-only Notifee fork) under `src/shared/notifications/local/`. Channels (`default`, `reminders`, `alerts`) are bootstrapped automatically on launch, and notification taps route through `src/app/notifications/notificationRouter.ts`.

## Enabling Firebase Cloud Messaging (Optional)

Firebase native SDKs are intentionally left **uninstalled** so fresh clones build cleanly without `google-services.json` or `GoogleService-Info.plist`.

1. Install native SDKs:
   ```bash
   pnpm add @react-native-firebase/app @react-native-firebase/messaging
   cd ios && bundle exec pod install && cd ..
   ```
2. Add `android/app/google-services.json` and `ios/AppTemplate/GoogleService-Info.plist` (both are gitignored).
3. Enable iOS **Push Notifications** and **Background Modes → Remote notifications** capabilities in Xcode.
4. Set `PUSH_PROVIDER=firebase` and `FIREBASE_ENABLED=true` in `.env.*`.
5. Replace the guarded stubs in `src/shared/services/providers/firebase/firebasePushService.ts` with real `@react-native-firebase/messaging` calls matching the `PushService` contract.

## Supabase Security Note

`supabaseClient.ts` persists auth sessions via `secureStorage` (iOS Keychain / Android Keystore) using the `STORAGE_KEYS.SUPABASE_AUTH_PREFIX` namespace. PostgREST and Auth errors are mapped via `supabaseErrors.ts` into normalized `AppError` instances.

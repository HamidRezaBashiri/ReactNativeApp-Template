# AppTemplate (React Native CLI Template)

A bare **React Native 0.89.1** starter template built on the **New Architecture** (Fabric / TurboModules / Nitro), **Hermes**, **React 19.3.0**, and strict **TypeScript 6.0.3**. It provides a feature-first modular architecture, ESLint-enforced layer boundaries, **RTL-first localization** (Persian `fa` default + English `en`), **Unistyles v3** theming, **MMKV v4 + Keychain** storage, and a **hybrid backend provider registry** supporting REST, Supabase, and Firebase (stubbed) independently per capability.

> For a deep-dive audit of every file, implemented vs. stubbed capabilities, and known issues (including agent customization findings), see [docs/PROJECT_OVERVIEW.md](docs/PROJECT_OVERVIEW.md).

---

## Table of Contents

- [Tech Stack](#tech-stack)
- [Project Structure](#project-structure)
- [Prerequisites & Setup](#prerequisites--setup)
- [Available Scripts](#available-scripts)
- [Architecture Overview](#architecture-overview)
- [Features & Implementation Status](#features--implementation-status)
- [Configuration & Environment](#configuration--environment)
- [Testing & Verification](#testing--verification)
- [Related Documentation](#related-documentation)
- [Next Steps](#next-steps)

---

## Tech Stack

| Category | Technology | Version |
| :--- | :--- | :--- |
| Runtime | React Native (CLI, New Architecture, Hermes) | `0.89.1` |
| UI Library | React | `19.3.0` |
| Language | TypeScript (`strict`, `noUncheckedIndexedAccess`, `exactOptionalPropertyTypes`) | `^6.0.3` |
| Package Manager | `pnpm` (hoisted linker via `.npmrc` & `pnpm-workspace.yaml`) | Node `>= 22.11.0` |
| Styling & Theme | `react-native-unistyles` v3 (`withUnistylesConfig` Metro plugin) | `^3.9.1` |
| Native Runtime | `react-native-nitro-modules` | `0.37.2` |
| Animation / Gestures | `react-native-reanimated`, `react-native-worklets`, `react-native-gesture-handler` | `^4.8.1` / `^0.14.2` / `^3.5.1` |
| Navigation | `@react-navigation/native`, `native-stack`, `bottom-tabs`, `react-native-screens`, `react-native-safe-area-context` | `^7.5.5` / `^7.22.0` / `^7.24.0` / `^4.31.0` / `^5.11.1` |
| Lists | `@shopify/flash-list` | `^2.3.3` |
| Server State | `@tanstack/react-query` | `^5.108.9` |
| Client State | `zustand` | `^5.1.1` |
| Forms & Validation | `react-hook-form`, `@hookform/resolvers`, `zod` (v4) | `^7.94.0` / `^7.0.25` / `^4.6.7` |
| Networking & Backends | `axios`, `@supabase/supabase-js` | `^1.22.0` / `^2.121.0` |
| Storage | `react-native-mmkv` v4, `react-native-keychain` v11 | `^4.3.2` / `^11.0.0` |
| Localization & RTL | `i18next`, `react-i18next`, `react-native-restart`, `react-native-localize` | `^27.2.16` / `^18.0.4` / `^0.0.30` / `^3.8.1` |
| Testing | Jest, `@testing-library/react-native`, `react-test-renderer` | `^29.6.3` / `^14.1.1` / `19.3.0` |
| Linting & Formatting | ESLint v9 flat config, `eslint-plugin-boundaries`, `typescript-eslint`, Prettier | `^9.39.5` / `^7.4.5` / `^8.77.0` / `3.10.3` |

---

## Project Structure

```text
.
├── App.tsx                     # Root wrapper importing @theme/unistyles, @i18n, and @app/App
├── index.js                    # RN entry point (initializes Unistyles & Gesture Handler first)
├── app.json                    # App name / displayName ("AppTemplate")
├── .env.example                # Environment variable reference (not loaded at runtime yet)
├── AGENTS.md                   # AI agent operating rules (always-on single source of truth)
├── CLAUDE.md                   # Claude Code pointer referencing @AGENTS.md and .agents/rules/
├── .agents/
│   ├── rules/                  # Scoped rule files (see note in docs/PROJECT_OVERVIEW.md)
│   └── skills/create-feature/  # Feature scaffolding skill instructions
├── __tests__/
│   └── App.test.tsx            # Smoke render test for <App />
├── android/                    # Native Android project (com.apptemplate, SDK 37, New Arch, edgeToEdge)
├── ios/                        # Native iOS project (CocoaPods, Podfile/Podfile.lock, SceneDelegate)
├── docs/
│   ├── PROJECT_OVERVIEW.md     # Full codebase inventory, status report, and issues audit
│   ├── backends.md             # REST / Supabase / Firebase / Hybrid adapter guide
│   └── desktop.md              # Tablet, Mac Catalyst, Web / Tauri portability guide
└── src/
    ├── app/                    # Composition shell: App.tsx, ErrorBoundary, providers, navigation
    ├── features/
    │   ├── _template/          # Reference feature (Query, Zod, Zustand, RHF, FlashList, RTL)
    │   └── settings/           # Theme mode (system/light/dark) & language/RTL switcher
    ├── i18n/                   # i18next bootstrap, RTL helpers, useDirection, restart adapters, en/fa locales
    ├── shared/
    │   ├── api/                # env.ts, AppError normalization, Axios httpClient, fetchJson, queryClient
    │   ├── components/         # 18 Unistyles v3 + RTL-ready UI primitives
    │   ├── hooks/              # useDebouncedValue
    │   ├── services/           # 5 service contracts + registry + REST, Supabase, Firebase (stub), Noop
    │   ├── storage/            # MMKV v4 (.native) / localStorage (.web), Keychain (.native) / memory (.web)
    │   └── utils/              # assertUnreachable, isDefined
    └── theme/                  # Design tokens, breakpoints, light/dark themes, Unistyles v3 setup
```

---

## Prerequisites & Setup

### Required Tools

- **Node.js**: `>= 22.11.0` (verified with `v24.16.0`)
- **pnpm**: Hoisted linker is preconfigured in both `.npmrc` (`node-linker=hoisted`) and `pnpm-workspace.yaml` (`nodeLinker: hoisted`) — do not remove it; Metro, Gradle, and CocoaPods rely on hoisted `node_modules`.
- **Android**: Android Studio, JDK, Android SDK (`compileSdkVersion = 37`, `targetSdkVersion = 37`, `minSdkVersion = 24`, `buildToolsVersion = "37.0.0"`, `ndkVersion = "28.2.13676358"`), and an emulator or device.
- **iOS (macOS only)**: Xcode (iOS deployment target `15.1`), Ruby (`>= 2.6.10`), Bundler, and CocoaPods.

### Installation

```bash
# 1. Install JS dependencies
pnpm install

# 2. (Optional) Copy environment template
cp .env.example .env

# 3. Install iOS native dependencies (CocoaPods)
bundle install
cd ios && bundle exec pod install && cd ..
```

> **Note on iOS dependency manager:** This project uses **CocoaPods** (`ios/Podfile`, `ios/Podfile.lock`, `ios/AppTemplate.xcworkspace`), **not** Swift Package Manager. Run `bundle exec pod install` inside `ios/` whenever native dependencies change.

### Running the App

```bash
# Start Metro bundler
pnpm start

# In a second terminal, launch Android or iOS
pnpm android
pnpm ios
```

If Xcode hits stale React Native prebuild caches:

```bash
pnpm ios:clear-prebuild-caches
```

---

## Available Scripts

All scripts are defined in `package.json`:

| Command | Underlying Command | Purpose |
| :--- | :--- | :--- |
| `pnpm start` | `react-native start` | Start Metro bundler |
| `pnpm android` | `react-native run-android` | Build and run on Android emulator/device |
| `pnpm ios` | `react-native run-ios` | Build and run on iOS simulator/device |
| `pnpm ios:clear-prebuild-caches` | `rm -rf $HOME/Library/Caches/ReactNative` | Clear cached iOS React Native prebuilds |
| `pnpm typecheck` | `tsc --noEmit` | Run strict TypeScript type checking |
| `pnpm lint` | `eslint . --max-warnings 0 && prettier --check "src/**/*.{ts,tsx}" App.tsx` | Run ESLint (with zero warnings allowed) and Prettier check |
| `pnpm format` | `prettier --write "src/**/*.{ts,tsx}" App.tsx` | Auto-format `src/` and `App.tsx` with Prettier |
| `pnpm test` | `jest` | Run Jest unit and component tests |
| `pnpm verify` | `pnpm typecheck && pnpm lint && pnpm test` | Full verification gate |

> **Tip:** `pnpm lint` checks Prettier on `src/**/*.{ts,tsx}` and `App.tsx` only; `__tests__/` is currently linted by ESLint but not covered by the standalone `prettier --check` glob.

---

## Architecture Overview

### Path Aliases

Configured across `tsconfig.json` and `babel.config.js` (and `jest.config.js` for subpath imports):

- `@app/*` → `./src/app/*`
- `@features/*` → `./src/features/*`
- `@shared/*` → `./src/shared/*`
- `@theme` / `@theme/*` → `./src/theme/index.ts` / `./src/theme/*`
- `@i18n` / `@i18n/*` → `./src/i18n/index.ts` / `./src/i18n/*`

### ESLint-Enforced Architectural Boundaries

`eslint.config.mjs` enforces strict unidirectional imports via `eslint-plugin-boundaries`:

- `src/app/` → may import `src/app/`, `src/features/*/index.{ts,tsx}` (public barrel only), `src/shared/`, `src/theme/`, `src/i18n/`.
- `src/features/<A>/` → may import its own internals, other features' public `index.ts` only, `src/shared/`, `src/theme/`, `src/i18n/`.
- `src/shared/` → may import `src/shared/`, `src/theme/`, `src/i18n/`.
- `src/i18n/` → may import `src/i18n/`, `src/shared/`.
- `src/theme/` → may import `src/theme/` only.

Additional ESLint restrictions:
- `StyleSheet` must be imported from `'react-native-unistyles'`, never `'react-native'`.
- `@react-native-async-storage/async-storage` and global `AsyncStorage` are banned (use `@shared/storage`).
- Deep imports from `react-native/Libraries/*` are banned.
- Inside `src/features/`, direct imports of `axios`, `@supabase/*`, and `@react-native-firebase/*` are banned.

### Key Architectural Patterns

- **State split:**
  - Server/async state → **TanStack Query** (`src/shared/api/queryClient.ts`, `src/features/<name>/api/`), with `staleTime: 60s`, `gcTime: 5m`, `networkMode: 'offlineFirst'`, and up to 2 retries for retryable `AppError`s.
  - Client/UI state → **Zustand** with atomic selectors (`useStore((s) => s.field)`).
- **Storage split (`@shared/storage`):**
  - Non-sensitive key-value preferences → `storage` (`react-native-mmkv` v4 on native via `createMMKV()`, `localStorage`/memory fallback on web).
  - Sensitive credentials/tokens → `secureStorage` (`react-native-keychain` v11 on native, in-memory fallback on web).
- **Hybrid backend registry (`@shared/services`):**
  - Defines 5 contracts: `auth`, `data`, `storage`, `push`, `analytics`.
  - Resolves each capability independently from `env.ts` (`rest`, `supabase`, `firebase`, or `none`).
  - See [docs/backends.md](docs/backends.md) for setup details.
- **Theming (`@theme`):**
  - Unistyles v3 configured via `withUnistylesConfig` in `metro.config.js` (initialized in `index.js`, `App.tsx`, and `jest.setup.js` before any `StyleSheet.create`).
  - Semantic light/dark palettes, typography, spacing, radii, shadows, z-index, and responsive breakpoints (`xs: 0`, `sm: 375`, `md: 768`, `lg: 1024`, `xl: 1280`).
  - Persisted theme mode (`system` | `light` | `dark`) is hydrated synchronously in `AppProviders.tsx` and root window background color is synced via `UnistylesRuntime.setRootViewBackgroundColor`.
- **RTL-first i18n (`@i18n`):**
  - Supports Persian (`fa`, RTL — **default**) and English (`en`, LTR) across 5 namespaces (`common`, `auth`, `navigation`, `error`, `settings`).
  - Compile-time key parity is enforced: every `fa` locale file is typed as `Record<keyof typeof En..., string>`.
  - Native one-time first-launch RTL initialization runs in both `android/app/src/main/java/com/apptemplate/MainActivity.kt` and `ios/AppTemplate/AppDelegate.swift`.
  - Switching languages across LTR ↔ RTL prompts the user and triggers an app restart (`react-native-restart` on native, `location.reload()` on web) without mutating live i18n strings first.
- **Navigation (`src/app/navigation/`):**
  - Typed `RootStack` (`Main` tabs + `Auth` stack), `MainTab` (`HomeTab`, `SettingsTab`), and `AuthStack` (`SignIn`).
  - `NavigationContainer` mirrors `direction={isRTL ? 'rtl' : 'ltr'}`, theme colors, and linking config (`apptemplate://`, `https://app.example.com`).

---

## Features & Implementation Status

| Area | Status | Details |
| :--- | :--- | :--- |
| App shell & `ErrorBoundary` | Implemented | Providers (`GestureHandlerRootView`, `SafeAreaProvider`, `I18nextProvider`, `QueryClientProvider`), synchronous theme hydration, `AppState` focus manager, localized crash fallback |
| Theme & Unistyles v3 | Implemented | Light/dark/system modes, semantic tokens, responsive breakpoints, `Container` max-width clamping |
| i18n & RTL switching | Implemented | Persian (`fa`, default RTL) + English (`en`, LTR), compile-time key parity, restart-on-flip flow |
| Shared UI primitives | Implemented | 18 components in `src/shared/components/` (`AppSwitch`, `AppText`, `Badge`, `Button`, `Card`, `Chip`, `Container`, `DirectionalChevron`, `Divider`, `EmptyState`, `ErrorState`, `Input`, `ListItem`, `LoadingState`, `ResponsiveGrid`, `Row`, `Screen`, `Stack`) |
| Storage adapters | Implemented | MMKV v4 + Keychain v11 (`.native.ts`), web fallbacks (`.web.ts`), Zustand persistence adapter |
| REST adapters | Implemented | `restAuthService`, `restDataService`, `restStorageService` built on Axios `httpClient` |
| Supabase adapters | Implemented | Lazy-initialized `supabaseClient` + `auth`, `data`, `storage` adapters (uses MMKV, not Keychain, for session storage) |
| Settings feature | Implemented | `SettingsScreen` + `useSettings` + `useSettingsStore` (theme mode switch/chips, language switch with RTL restart confirmation) |
| Reference `_template` feature | Implemented (demo data) | Full pattern demo (Query, Zod DTO mapping, Zustand persisted filter + local notes, React Hook Form, FlashList, 4 UI states); uses hardcoded sample items when `API_BASE_URL` is the default `https://api.example.com` and `DATA_PROVIDER=rest` |
| Push & Analytics (`noop`) | Stub / No-op | Default safe no-op implementations when provider is `none` |
| Firebase adapters | Stub / Guarded | `@react-native-firebase/*` packages are intentionally not installed; auth/data/storage/push throw `not_configured` (`getSession`/`getToken` return `null`); analytics methods are empty no-ops |
| Auth flow (`SignIn`) | Placeholder | `SignInPlaceholderScreen` in `RootNavigator.tsx` renders static title/subtitle only; no login form or auth gating |
| `.env` runtime loading | Not implemented | `.env.example` exists, and `env.ts` validates `process.env` with Zod, but no env loader (`react-native-config` or Babel inline env plugin) is installed |
| Native deep linking config | Partial | JS `linking.ts` and iOS `SceneDelegate.swift` forwarding exist; Android `<intent-filter>` and iOS `CFBundleURLTypes`/associated domains are missing |
| CI/CD, Git hooks, release signing | Not implemented | No `.github/`, `.husky/`, or release keystore; Android `release` build uses `debug.keystore` and `enableProguardInReleaseBuilds = false` |

---

## Configuration & Environment

Variables defined in `.env.example` and validated by Zod in `src/shared/api/env.ts`:

| Variable | Allowed Values | Default |
| :--- | :--- | :--- |
| `APP_ENV` | `development` \| `staging` \| `production` | `development` |
| `API_BASE_URL` | Valid URL | `https://api.example.com` |
| `AUTH_PROVIDER` | `rest` \| `supabase` \| `firebase` | `rest` |
| `DATA_PROVIDER` | `rest` \| `supabase` \| `firebase` | `rest` |
| `STORAGE_PROVIDER` | `rest` \| `supabase` \| `firebase` | `rest` |
| `PUSH_PROVIDER` | `none` \| `firebase` | `none` |
| `ANALYTICS_PROVIDER` | `none` \| `firebase` | `none` |
| `SUPABASE_URL` | Valid URL or `""` | `""` |
| `SUPABASE_ANON_KEY` | String | `""` |
| `FIREBASE_ENABLED` | `true` \| `false` | `false` |

> **Important:** Because bare React Native CLI does not load `.env` files into `process.env` automatically, and no `.env` plugin (`react-native-config` or similar) is currently installed, `src/shared/api/env.ts` will always fall back to the defaults above on Android/iOS builds until an env loader is wired in.

---

## Testing & Verification

Run the full check suite before finishing any change:

```bash
pnpm verify
```

Current status (verified):
- `pnpm typecheck`: passes with 0 errors
- `pnpm lint`: passes with 0 ESLint errors/warnings and clean Prettier check
- `pnpm test`: **7 test suites passed, 17 tests passed**
  - `__tests__/App.test.tsx`
  - `src/features/_template/screens/TemplateScreen.test.tsx`
  - `src/features/_template/store/useTemplateFilterStore.test.ts`
  - `src/features/settings/screens/SettingsScreen.test.tsx`
  - `src/i18n/rtl.test.ts`
  - `src/shared/components/components.test.tsx`
  - `src/shared/services/registry.test.ts`

Jest mocks for `react-native-unistyles`, `react-native-localize`, `react-native-restart`, `react-native-keychain`, `react-native-gesture-handler`, `react-native-reanimated`, `react-native-safe-area-context`, and `@shopify/flash-list` live in `jest.setup.js`.

---

## Related Documentation

- [docs/PROJECT_OVERVIEW.md](docs/PROJECT_OVERVIEW.md) — Exhaustive project report, module inventory, stub/placeholder breakdown, and issues audit
- [docs/backends.md](docs/backends.md) — REST, Supabase, Firebase, and Hybrid provider configuration guide
- [docs/desktop.md](docs/desktop.md) — Tablet, Mac Catalyst, Web, and Tauri portability guide
- [AGENTS.md](AGENTS.md) — Single source of truth for coding standards and architectural rules
- [CLAUDE.md](CLAUDE.md) — Claude Code workflow pointer
- [.agents/skills/create-feature/SKILL.md](.agents/skills/create-feature/SKILL.md) — Step-by-step skill for scaffolding a new feature

---

## Next Steps

1. **Wire `.env` loading** (e.g., `react-native-config` or a Babel inline-env plugin) so `src/shared/api/env.ts` reads real environment values on Android/iOS.
2. **Rename identifiers & configure release signing**: align iOS `PRODUCT_BUNDLE_IDENTIFIER` (currently `org.reactjs.native.example.$(PRODUCT_NAME:rfc1034identifier)`) with Android `com.apptemplate` and `secureStorage.native.ts`, add real app icons, configure Android release signing/ProGuard, and complete `Info.plist` usage descriptions.
3. **Implement authentication**: replace `SignInPlaceholderScreen` with a dedicated `src/features/auth/` module, connect `setTokenRefreshHandler`, gate navigation on session state, and move Supabase session persistence to `secureStorage` if encryption is required.
4. **Fix agent rule loading**: update `.agents/rules/*.md` frontmatter (currently `trigger: glob` with `globs:` arrays, which Antigravity does not auto-load) or consolidate/reference them so rules apply reliably.
5. **Add CI/CD & expand tests**: add GitHub Actions running `pnpm verify`, extend Prettier checks to `__tests__/`, and add unit tests for `httpClient`, `errors`, `env`, `storage`, and Supabase/REST adapters.
6. **Configure deep linking natively**: add Android `<intent-filter>` and iOS `CFBundleURLTypes` / Associated Domains matching `src/app/navigation/linking.ts`.
7. **Scaffold your product features**: copy the pattern in `src/features/_template/` (or follow `.agents/skills/create-feature/SKILL.md`) and remove `_template` once replaced by real features.

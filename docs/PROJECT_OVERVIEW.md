# Project Overview & Audit Report

**Repository:** `AppTemplate` (`ReactNativeApp-Template`)  
**Snapshot:** Commit `fed7e54` (`init`)  
**Verified Toolchain:** Node `v24.16.0`, `pnpm 12.30.1`, React Native `0.89.1`, React `19.3.0`, TypeScript `6.0.3`  
**Source Footprint:** 111 files under `src/`, 1 root smoke test in `__tests__/`, 7 test suites (17 tests)

---

## 1. Executive Summary

This repository is a freshly initialized, thoughtfully architected **bare React Native CLI template** targeting Android and iOS on the **New Architecture** (Hermes, Fabric, TurboModules, Nitro). Beyond the stock CLI skeleton, it already includes:

- Strict **TypeScript 6** (`strict`, `noUncheckedIndexedAccess`, `exactOptionalPropertyTypes`) and ESLint v9 flat config with `eslint-plugin-boundaries`.
- **Unistyles v3** theming (`withUnistylesConfig` Metro plugin), light/dark/system modes, semantic design tokens, and responsive breakpoints.
- **RTL-first localization** defaulting to **Persian (`fa`, RTL)** with English (`en`, LTR), compile-time key parity, native first-launch RTL initialization on both platforms, and restart-on-direction-flip handling.
- **18 shared UI primitives** built on Unistyles v3 and logical layout properties.
- **Storage abstraction** backed by **MMKV v4** and **Keychain v11** on native, with `.web.ts` fallbacks.
- **Backend adapter registry** defining 5 service contracts (`auth`, `data`, `storage`, `push`, `analytics`) with REST, Supabase, noop, and guarded Firebase stub implementations.
- **2 feature modules**: a reference `_template` module demonstrating the full stack, and a working `settings` module for theme and language/RTL switching.
- **Verification gate (`pnpm verify`) passes cleanly** (0 TypeScript errors, 0 ESLint errors/warnings, Prettier clean on `src/` & `App.tsx`, 7/7 Jest suites passing).

At the same time, several important gaps remain before shipping a production app: **`.env` files are not wired to runtime**, **authentication UI/flow is a placeholder**, **Firebase adapters are guarded stubs**, **CI/CD and release signing are unconfigured**, **iOS bundle ID does not match Android**, and **`.agents/rules/*.md` use frontmatter that is not auto-loaded by Antigravity**.

---

## 2. Complete Codebase Inventory

### 2.1 Entry Points

| File | Responsibility |
| :--- | :--- |
| [index.js](file:///Users/hamid/Documents/Personal/work/ReactNativeApp-Template/index.js) | Imports `./src/theme/unistyles` and `react-native-gesture-handler` first, then registers `App` under `app.json`'s `name` (`"AppTemplate"`). |
| [App.tsx](file:///Users/hamid/Documents/Personal/work/ReactNativeApp-Template/App.tsx) | Imports `@theme/unistyles` and `@i18n`, renders `RootApp` from `@app/App`. |
| [app.json](file:///Users/hamid/Documents/Personal/work/ReactNativeApp-Template/app.json) | Declares `name: "AppTemplate"`, `displayName: "AppTemplate"`. |

### 2.2 Application Shell (`src/app/`)

| File | Responsibility |
| :--- | :--- |
| [src/app/App.tsx](file:///Users/hamid/Documents/Personal/work/ReactNativeApp-Template/src/app/App.tsx) | Wraps `AppContent` in `AppProviders`, syncs `StatusBar` style and root window background (`syncRootWindowBackground`) on `rt.themeName` changes, mounts `ErrorBoundary` and `RootNavigator`. |
| [src/app/ErrorBoundary.tsx](file:///Users/hamid/Documents/Personal/work/ReactNativeApp-Template/src/app/ErrorBoundary.tsx) | Class error boundary rendering localized fallback UI (`i18n.t('error:boundaryTitle')` / `boundaryDescription`) with retry button. Logs to `console.error` in `__DEV__`; contains a comment noting future Crashlytics/analytics routing. |
| [src/app/providers/AppProviders.tsx](file:///Users/hamid/Documents/Personal/work/ReactNativeApp-Template/src/app/providers/AppProviders.tsx) | Synchronously calls `applyThemeMode(useSettingsStore.getState().themeMode)` at module load to avoid flashes; registers `setupQueryFocusManager()` in `useEffect`; composes `GestureHandlerRootView`, `SafeAreaProvider`, `I18nextProvider`, `QueryClientProvider`. |
| [src/app/navigation/types.ts](file:///Users/hamid/Documents/Personal/work/ReactNativeApp-Template/src/app/navigation/types.ts) | Defines `AuthStackParamList` (`SignIn`), `MainTabParamList` (`HomeTab`, `SettingsTab`), `RootStackParamList` (`Main`, `Auth`), and augments global `ReactNavigation.RootParamList`. |
| [src/app/navigation/linking.ts](file:///Users/hamid/Documents/Personal/work/ReactNativeApp-Template/src/app/navigation/linking.ts) | Deep-link map with prefixes `['apptemplate://', 'https://app.example.com']` routing `home`, `settings`, and `sign-in`. |
| [src/app/navigation/RootNavigator.tsx](file:///Users/hamid/Documents/Personal/work/ReactNativeApp-Template/src/app/navigation/RootNavigator.tsx) | Configures `NavigationContainer` (`direction={isRTL ? 'rtl' : 'ltr'}`, linking, theme), `RootStack` (`Main` + `Auth`), `MainTabNavigator` (`TemplateScreen`, `SettingsScreen`), and `AuthNavigator` (`SignInPlaceholderScreen`). |

### 2.3 Theme & Design System (`src/theme/`)

| File | Responsibility |
| :--- | :--- |
| [src/theme/tokens.ts](file:///Users/hamid/Documents/Personal/work/ReactNativeApp-Template/src/theme/tokens.ts) | Raw palette (neutrals/slate, indigo brand, emerald/amber/rose/sky status), `spacing`, `radii`, `borderWidth`, `opacity`, `iconSize`, `hitSlop`, `controlHeight`, `typography`, `shadows`, `zIndex`. |
| [src/theme/breakpoints.ts](file:///Users/hamid/Documents/Personal/work/ReactNativeApp-Template/src/theme/breakpoints.ts) | Breakpoints: `xs: 0`, `sm: 375`, `md: 768`, `lg: 1024`, `xl: 1280`. Layout caps: `maxContentWidth: 960`, `maxFormWidth: 520`. |
| [src/theme/themes.ts](file:///Users/hamid/Documents/Personal/work/ReactNativeApp-Template/src/theme/themes.ts) | `lightTheme`, `darkTheme`, `appThemes`, and `AppThemeMode = 'system' \| 'light' \| 'dark'`. Semantic color groups: `surface`, `text`, `brand`, `border`, `control`, `status`. |
| [src/theme/unistyles.ts](file:///Users/hamid/Documents/Personal/work/ReactNativeApp-Template/src/theme/unistyles.ts) | Module augmentation for `UnistylesThemes`/`UnistylesBreakpoints` and `StyleSheet.configure({ themes: appThemes, breakpoints, settings: { adaptiveThemes: true } })`. |
| [src/theme/index.ts](file:///Users/hamid/Documents/Personal/work/ReactNativeApp-Template/src/theme/index.ts) | Public barrel exporting tokens, breakpoints, layout, themes, and `AppThemeMode`. |

### 2.4 Localization & RTL (`src/i18n/`)

| File | Responsibility |
| :--- | :--- |
| [src/i18n/index.ts](file:///Users/hamid/Documents/Personal/work/ReactNativeApp-Template/src/i18n/index.ts) | `DEFAULT_LANGUAGE = 'fa'`, `SUPPORTED_LANGUAGES = ['fa', 'en']`. Reads saved language from MMKV (falls back to `'fa'`), initializes `i18next`, persists initial language if absent, calls `I18nManager.allowRTL`/`forceRTL` without restart at bootstrap. Exports `changeAppLanguage(language)` which restarts immediately on LTR ↔ RTL flip without live text mutation. |
| [src/i18n/rtl.ts](file:///Users/hamid/Documents/Personal/work/ReactNativeApp-Template/src/i18n/rtl.ts) | `SupportedLanguage = 'en' \| 'fa'`, `isLanguageRTL`, `willDirectionFlip`, `applyRTLForLanguage`. |
| [src/i18n/useDirection.ts](file:///Users/hamid/Documents/Personal/work/ReactNativeApp-Template/src/i18n/useDirection.ts) | Returns `{ isRTL, writingDirection, chevronScaleX }` sourced directly from `I18nManager.isRTL`. |
| [src/i18n/restart.ts](file:///Users/hamid/Documents/Personal/work/ReactNativeApp-Template/src/i18n/restart.ts), `.native.ts`, `.web.ts` | Platform-split restart adapter (`RNRestart.restart()` on native, `globalThis.location?.reload?.()` on web). |
| [src/i18n/i18next.d.ts](file:///Users/hamid/Documents/Personal/work/ReactNativeApp-Template/src/i18n/i18next.d.ts) | TypeScript module augmentation setting `defaultNS: 'common'` and `resources: AppResources` (imported from `locales/en`). |
| `src/i18n/locales/en/*.ts` & `fa/*.ts` | 5 namespaces each: `common`, `auth`, `navigation`, `error`, `settings`. Every `fa` file enforces compile-time parity via `Record<keyof typeof En..., string>`. |
| [src/i18n/rtl.test.ts](file:///Users/hamid/Documents/Personal/work/ReactNativeApp-Template/src/i18n/rtl.test.ts) | Tests default Persian RTL, direction detection, no-restart when unchanged, and restart-on-flip behavior. |

### 2.5 Shared UI Components (`src/shared/components/`)

18 components exported via [src/shared/components/index.ts](file:///Users/hamid/Documents/Personal/work/ReactNativeApp-Template/src/shared/components/index.ts):

- **Layout:** `Screen` (SafeAreaView + optional ScrollView + padding variant), `Container` (`standard`/`narrow`/`full` responsive max-width), `Stack` (vertical gap variants), `Row` (horizontal gap/align/justify/wrap variants), `ResponsiveGrid` (1 / 2 / 3 columns across `xs`/`md`/`xl`), `Divider` (horizontal/vertical line).
- **Typography & Display:** `AppText` (6 variants, 7 tones, `textAlign: 'auto'`), `Badge` (6 tone pills), `DirectionalChevron` (RTL-mirrored `›`).
- **Controls & Inputs:** `Button` (`primary`/`secondary`/`ghost`, `sm`/`md`, loading spinner, selected/disabled), `Chip` (selectable pill), `AppSwitch` (`withUnistyles` themed `Switch`), `Input` (`withUnistyles` `TextInput` with label/error), `ListItem` (optional leading/trailing/chevron, pressable when `onPress` provided), `Card` (`elevated`/`outlined`/`subtle`, padding variants).
- **Feedback States:** `LoadingState` (`progressbar`), `EmptyState` (`summary`, optional CTA), `ErrorState` (`alert`, retry button with `${testID}-retry`).
- **Tests:** [src/shared/components/components.test.tsx](file:///Users/hamid/Documents/Personal/work/ReactNativeApp-Template/src/shared/components/components.test.tsx) covers `Card`, `Badge`, `Divider`, `ListItem`, `AppText`, `Chip`, and `AppSwitch`.

### 2.6 Storage (`src/shared/storage/`)

| File | Responsibility |
| :--- | :--- |
| [src/shared/storage/keys.ts](file:///Users/hamid/Documents/Personal/work/ReactNativeApp-Template/src/shared/storage/keys.ts) | Centralized keys: `SETTINGS_LANGUAGE`, `SETTINGS_THEME_MODE`, `AUTH_ACCESS_TOKEN`, `AUTH_REFRESH_TOKEN`, `SUPABASE_AUTH_PREFIX` (unused), `TEMPLATE_FILTER_STORE`. |
| [src/shared/storage/types.ts](file:///Users/hamid/Documents/Personal/work/ReactNativeApp-Template/src/shared/storage/types.ts) | `KeyValueStorage` (sync) and `SecureStorage` (async) interfaces. |
| `storage.ts`, `storage.native.ts`, `storage.web.ts` | MMKV v4 (`createMMKV({ id: 'app-template-storage' })`, `.remove()`) on native; `localStorage` with `Map` memory fallback on web. |
| `secureStorage.ts`, `secureStorage.native.ts`, `secureStorage.web.ts` | `react-native-keychain` v11 (`service: 'com.apptemplate.secure.<key>'`, `WHEN_UNLOCKED_THIS_DEVICE_ONLY`) on native; in-memory `Map` on web. |
| [src/shared/storage/zustandStorage.ts](file:///Users/hamid/Documents/Personal/work/ReactNativeApp-Template/src/shared/storage/zustandStorage.ts) | Adapts `storage` to Zustand's `StateStorage` interface. |

### 2.7 Networking, Env & Query (`src/shared/api/`)

| File | Responsibility |
| :--- | :--- |
| [src/shared/api/env.ts](file:///Users/hamid/Documents/Personal/work/ReactNativeApp-Template/src/shared/api/env.ts) | Zod v4 schema validating 10 env vars (`APP_ENV`, `API_BASE_URL`, `AUTH_PROVIDER`, `DATA_PROVIDER`, `STORAGE_PROVIDER`, `PUSH_PROVIDER`, `ANALYTICS_PROVIDER`, `SUPABASE_URL`, `SUPABASE_ANON_KEY`, `FIREBASE_ENABLED`) from `globalThis.process?.env`. |
| [src/shared/api/errors.ts](file:///Users/hamid/Documents/Personal/work/ReactNativeApp-Template/src/shared/api/errors.ts) | `AppError` class with 8 codes (`network`, `unauthorized`, `forbidden`, `not_found`, `validation`, `server`, `not_configured`, `unknown`), localized `messageKey`, `retryable`, `statusCode`, `errorCause`. Includes `createNotConfiguredError`, `fromStatusCode`, `toAppError` (handles `AppError`, `ZodError`, `AxiosError`). |
| [src/shared/api/httpClient.ts](file:///Users/hamid/Documents/Personal/work/ReactNativeApp-Template/src/shared/api/httpClient.ts) | Axios instance (`timeout: 15_000`, `baseURL: env.API_BASE_URL`), Bearer token request interceptor, 401 refresh queue (`setTokenRefreshHandler`, `_retry`, `pendingQueue`), and separate `fetchJson<T>` helper. |
| [src/shared/api/queryClient.ts](file:///Users/hamid/Documents/Personal/work/ReactNativeApp-Template/src/shared/api/queryClient.ts) | TanStack `QueryClient` (`staleTime: 60_000`, `gcTime: 5 * 60_000`, `networkMode: 'offlineFirst'`, retry up to 2x if `AppError.retryable`, `mutations.retry: false`) and `setupQueryFocusManager()` using `AppState` (no-op on web). |

### 2.8 Service Contracts & Backend Providers (`src/shared/services/`)

- **Contracts (`contracts/`):** `AuthService`, `DataService`, `FileStorageService`, `PushService`, `AnalyticsService`.
- **Composition Root:** [src/shared/services/registry.ts](file:///Users/hamid/Documents/Personal/work/ReactNativeApp-Template/src/shared/services/registry.ts) resolves each of the 5 capabilities independently (`createServiceRegistry`, default singleton `services`). Note: `push` and `analytics` resolve to Firebase only when both `*_PROVIDER === 'firebase'` AND `FIREBASE_ENABLED === true`; otherwise they fall back to `noop`.
- **Providers:**
  - `providers/rest/`: `restAuthService` (`/auth/sign-in`, `/auth/sign-out`, `/auth/session`, `/auth/refresh` + Keychain tokens), `restDataService` (CRUD via `/${resource}`), `restStorageService` (`/storage/${bucket}/${path}`).
  - `providers/supabase/`: Lazy `getSupabaseClient()` (`autoRefreshToken: true`, `persistSession: true`, `detectSessionInUrl: false`, backed by plain MMKV `storage`), `supabaseAuthService`, `supabaseDataService`, `supabaseStorageService`.
  - `providers/firebase/`: Guarded stubs (`firebaseGuard.ts` throws `not_configured`). `auth`/`data`/`storage`/`push` throw via `assertFirebaseConfigured` except `getSession()` and `getToken()` which return `null`. `firebaseAnalyticsService` methods are empty no-ops.
  - `providers/noop/`: Safe no-op `PushService` and `AnalyticsService` (`providerName: 'none'`).
- **Tests:** [src/shared/services/registry.test.ts](file:///Users/hamid/Documents/Personal/work/ReactNativeApp-Template/src/shared/services/registry.test.ts) tests default REST+noop composition and hybrid Supabase+Firebase composition.

### 2.9 Hooks & Utilities (`src/shared/hooks/`, `src/shared/utils/`)

- `useDebouncedValue<T>(value, delayMs)` — generic debouncing hook (currently unused in app code).
- `assertUnreachable(value: never)` and `isDefined<T>(value)` — type guard helpers (currently unused in app code).

### 2.10 Features (`src/features/`)

#### `_template` (Reference Feature)
Demonstrates the full template pattern:
- `types/template.schema.ts`: Zod DTO schemas (`TemplateItemDtoSchema`, `TemplateItemListDtoSchema`), domain mapper (`mapTemplateItem`), form schema (`CreateTemplateNoteSchema`).
- `api/template.keys.ts`: Structured query key factory (`all`, `lists`, `list`, `detail`).
- `api/useTemplateQuery.ts`: Calls `services.data.list('template-items', ...)`, or returns 3 localized sample items when `env.API_BASE_URL === 'https://api.example.com' && env.DATA_PROVIDER === 'rest'`.
- `store/useTemplateFilterStore.ts`: Zustand store persisting only `filter` (`partialize`) to MMKV via `zustandStorage`; `localNotes` stays in-memory.
- `hooks/useTemplate.ts`: Combines Zustand store, TanStack Query, and React Hook Form (`zodResolver`).
- `components/TemplateItemCard.tsx`: Renders `Card`, `Row`, `AppText`, `Badge`.
- `screens/TemplateScreen.tsx`: **163 lines**. Renders header, filter chips, note form, and `loading`/`error`/`empty`/`populated` (`FlashList`) states.
- `index.ts`: Exports `useTemplate`, `TemplateScreen`, and public types only.
- Tests: `TemplateScreen.test.tsx` (populated, empty, error+retry) and `useTemplateFilterStore.test.ts`.

#### `settings`
- `store/useSettingsStore.ts`: Zustand store persisting `themeMode` (`system` | `light` | `dark`) directly to MMKV.
- `hooks/useSettings.ts`: `syncRootWindowBackground`, `applyThemeMode`, `useSettings` (shows `Alert.alert` confirmation before calling `changeAppLanguage` when `willDirectionFlip(nextLanguage)` is true).
- `screens/SettingsScreen.tsx`: **117 lines**. Renders dark mode `AppSwitch`, theme mode chips, language chips, direction `Badge`, and restart hint.
- `index.ts`: Exports `applyThemeMode`, `syncRootWindowBackground`, `useSettings`, `SettingsScreen`, `useSettingsStore`.
- Tests: `SettingsScreen.test.tsx` (theme chip, dark switch, RTL→LTR restart confirmation alert).

### 2.11 Native Projects (`android/` & `ios/`)

| Platform | Key Configuration |
| :--- | :--- |
| **Android** | `namespace` & `applicationId`: `com.apptemplate`, `versionCode 1`, `versionName "1.0"`. `minSdkVersion 24`, `compileSdkVersion 37`, `targetSdkVersion 37`, `buildToolsVersion "37.0.0"`, `ndkVersion "28.2.13676358"`, `kotlinVersion "2.3.21"`. `newArchEnabled=true`, `hermesEnabled=true`, `edgeToEdgeEnabled=true`, `android.builtInKotlin=false`, `android.newDsl=false`. `AndroidManifest.xml` sets `android:supportsRtl="true"`, `android:allowBackup="false"`. `MainActivity.kt` defaults fresh installs to RTL once via `SharedPreferences("app_template_prefs")`. `release` build uses `signingConfigs.debug` and `enableProguardInReleaseBuilds = false`. |
| **iOS** | **CocoaPods** (`ios/Podfile`, `ios/Podfile.lock`, `ios/AppTemplate.xcworkspace`; `Pods/` exists locally). `IPHONEOS_DEPLOYMENT_TARGET = 15.1`, `SWIFT_VERSION = 5.0`, `MARKETING_VERSION = 1.0`, `CURRENT_PROJECT_VERSION = 1`. `PRODUCT_BUNDLE_IDENTIFIER = "org.reactjs.native.example.$(PRODUCT_NAME:rfc1034identifier)"`. `Info.plist` sets `RCTNewArchEnabled = true`, `RCTUseAssetCatalog = true`, `CFBundleLocalizations = [en, fa]`, `UIApplicationSceneManifest` → `SceneDelegate`, portrait-only on iPhone / all 4 orientations on iPad, empty `NSLocationWhenInUseUsageDescription`. `AppDelegate.swift` defaults fresh installs to RTL once via `UserDefaults` (`"app_template_rtl_initialized"`). `SceneDelegate.swift` forwards `openURLContexts` and `continue userActivity` to `RCTLinkingManager`. `PrivacyInfo.xcprivacy` declares SystemBootTime, FileTimestamp, and UserDefaults reasons. `AppIcon.appiconset` contains only `Contents.json` (no icons). |

### 2.12 Tooling & Existing Docs

- **Package manager:** `pnpm` hoisted (`nodeLinker: hoisted` + `onlyBuiltDependencies` list in `pnpm-workspace.yaml`; `node-linker=hoisted`, `auto-install-peers=true`, `strict-peer-dependencies=false` in `.npmrc`).
- **Babel:** `module:@react-native/babel-preset`, `babel-plugin-module-resolver`, `@babel/plugin-transform-export-namespace-from` (for Zod v4), `react-native-worklets/plugin` (last, for Reanimated 4+).
- **Metro:** Wrapped with `withUnistylesConfig`.
- **TypeScript:** Extends `@react-native/typescript-config`, enables `strict`, `noUncheckedIndexedAccess`, `exactOptionalPropertyTypes`.
- **ESLint v9:** Flat config with `@eslint/js`, `typescript-eslint`, `eslint-plugin-react-hooks`, `eslint-plugin-prettier`, `eslint-plugin-boundaries`, restricted imports/globals.
- **Prettier:** `singleQuote: true`, `trailingComma: 'all'`, `semi: true`, `arrowParens: 'always'`, `printWidth: 100`.
- **Jest:** `@react-native/jest-preset`, `jest.setup.js` mocks 8 native modules + loads `./src/theme/unistyles`.
- **Ruby / Bundler:** `Gemfile` (`ruby ">= 2.6.10"`, CocoaPods, Ruby 3.4 stdlib gems) + `.bundle/config` (`BUNDLE_PATH: "vendor/bundle"`).
- **Existing Docs:** `docs/backends.md` (hybrid backend guide) and `docs/desktop.md` (tablet/Mac Catalyst/Web+Tauri guide).
- **Agent Customizations:** `AGENTS.md`, `CLAUDE.md`, `.agents/rules/{backend-and-data,feature-boundaries,native-and-builds,ui-design-system}.md`, `.agents/skills/create-feature/SKILL.md`.

---

## 3. What Has Been Done So Far

- Clean React Native `0.89.1` New Architecture project bootstrapped with CocoaPods (iOS) and Gradle/Kotlin (Android).
- Full modular `src/` architecture with enforced ESLint import boundaries and restricted SDK imports.
- Complete Unistyles v3 token system, light/dark/system themes, breakpoints, and 18 reusable RTL-friendly UI components.
- Complete Persian (`fa`, RTL default) and English (`en`, LTR) i18n setup with compile-time key parity and one-time native RTL bootstrap.
- Cross-platform storage abstraction (`.native.ts` MMKV v4 / Keychain v11 + `.web.ts` fallbacks) and Zustand adapter.
- Hybrid backend architecture (5 contracts, registry, REST adapters, lazy Supabase adapters, noop adapters, guarded Firebase stubs).
- Two working screens (`TemplateScreen` and `SettingsScreen`) plus root `ErrorBoundary` and `NavigationContainer` with typed params and linking config.
- Automated verification gate (`pnpm typecheck`, `pnpm lint`, `pnpm test`) passing cleanly with 7 suites / 17 tests.
- Initial developer documentation (`docs/backends.md`, `docs/desktop.md`) and AI agent guidance (`AGENTS.md`, `CLAUDE.md`, `.agents/`).

---

## 4. What Is Placeholder, Stub, or Not Yet Built

| Item | Current State | Location |
| :--- | :--- | :--- |
| Authentication UI & flow | Placeholder screen only (`SignInPlaceholderScreen`), no login/logout form, no session gate switching between `Auth` and `Main` | [RootNavigator.tsx](file:///Users/hamid/Documents/Personal/work/ReactNativeApp-Template/src/app/navigation/RootNavigator.tsx#L18-L28) |
| Firebase backend | Native SDKs omitted; `auth`/`data`/`storage`/`push` throw `not_configured` (except `getSession`/`getToken` returning `null`); analytics is silent no-op | `src/shared/services/providers/firebase/` |
| Default feature data | Hardcoded 3 sample items returned when `API_BASE_URL` is default `https://api.example.com` and `DATA_PROVIDER === 'rest'` | [useTemplateQuery.ts](file:///Users/hamid/Documents/Personal/work/ReactNativeApp-Template/src/features/_template/api/useTemplateQuery.ts#L37-L40) |
| Token refresh wiring | `setTokenRefreshHandler` exists and handles concurrent 401 queueing, but nothing registers a handler | [httpClient.ts](file:///Users/hamid/Documents/Personal/work/ReactNativeApp-Template/src/shared/api/httpClient.ts#L25-L27) |
| Crash reporting | Comment stub inside `ErrorBoundary.componentDidCatch` | [ErrorBoundary.tsx](file:///Users/hamid/Documents/Personal/work/ReactNativeApp-Template/src/app/ErrorBoundary.tsx#L28) |
| Web / Desktop shell | Only `.web.ts` adapters exist; no `react-native-web`, Vite/Webpack config, `web/` entry, or Tauri shell | — |
| `.env` runtime loader | No `react-native-config` or Babel env transform installed | `package.json`, `babel.config.js` |
| Native deep linking | JS `linking.ts` + iOS `SceneDelegate.swift` forwarding exist; Android `<intent-filter>` and iOS URL schemes / associated domains are not configured | `AndroidManifest.xml`, `Info.plist` |
| Production app branding | Default app name (`AppTemplate`), default iOS bundle ID, no app icon assets on iOS, default RN launch screen | `app.json`, `project.pbxproj`, `AppIcon.appiconset` |
| Android release security | Uses `debug.keystore` for release builds; `enableProguardInReleaseBuilds = false`; no custom `proguard-rules.pro` entries | `android/app/build.gradle`, `proguard-rules.pro` |
| CI/CD & Git hooks | No `.github/`, `.circleci/`, `.husky/`, or `.vscode/` configs | repo root |
| Test coverage depth | No unit tests yet for `httpClient`, `errors`, `env`, `storage`, `useTemplate`, `useTemplateQuery`, `useSettings`, REST/Supabase adapters, `ErrorBoundary`, or `RootNavigator` | — |

---

## 5. Issues & Inconsistencies Audit

### 5.1 Agent Rule & Customization Issues

| Severity | Finding | Evidence | Recommended Fix |
| :--- | :--- | :--- | :--- |
| **High** | **`.agents/rules/*.md` are not auto-loaded by Antigravity.** All 4 rule files use `trigger: glob` with a YAML `globs:` array. Antigravity's customization docs (`agy-customizations/docs/rules.md`) document standalone `GEMINI.md` / `AGENTS.md` directory-based rules (optional `description`/`summary` frontmatter only), and in this session **only `AGENTS.md` was injected into `<user_rules>`** — none of the 4 files under `.agents/rules/` were loaded. | `.agents/rules/backend-and-data.md`, `feature-boundaries.md`, `native-and-builds.md`, `ui-design-system.md` | Consolidate critical rules into `AGENTS.md` (keeping under 24 KB), or convert frontmatter to a supported format / reference them explicitly as on-demand docs. |
| **Medium** | **`CLAUDE.md` references `@AGENTS.md` and `.agents/rules/`.** Native Claude Code auto-loads `.claude/rules/` rather than `.agents/rules/` (though `@AGENTS.md` import works in Claude Code). | [CLAUDE.md](file:///Users/hamid/Documents/Personal/work/ReactNativeApp-Template/CLAUDE.md) | Mirror/symlink or explicitly instruct reading `.agents/rules/*.md` on demand when working in matching paths. |
| **Low** | **Stale/incomplete wording in `.agents/rules/`.** | `ui-design-system.md` lists only 8 of 18 shared components; `backend-and-data.md` omits `services.analytics`; `native-and-builds.md` writes `node-linker: hoisted` (actual key in `pnpm-workspace.yaml` is `nodeLinker: hoisted`, while `.npmrc` uses `node-linker=hoisted`) and says never commit `.keystore` (though `android/app/debug.keystore` is intentionally tracked). | Update the 3 rule files to match exact repo state. |
| **Low** | **Policy rules without automated enforcement.** | `AGENTS.md` forbids `new MMKV()` and `.delete()` (ESLint only bans `AsyncStorage`). `AGENTS.md` says "Always use path aliases" while `index.js` imports `'./src/theme/unistyles'` directly. | Document exceptions or add lint rules if strict enforcement is desired. |

### 5.2 Runtime, Architecture & Security Issues

| Severity | Finding | Evidence | Recommended Fix |
| :--- | :--- | :--- | :--- |
| **High** | **`.env` files are never loaded into React Native runtime.** `env.ts` reads `globalThis.process?.env`, but neither `react-native-config` nor a Babel env plugin is installed. On device/emulator builds, `env` always falls back to defaults. | [src/shared/api/env.ts](file:///Users/hamid/Documents/Personal/work/ReactNativeApp-Template/src/shared/api/env.ts#L26-L42), `package.json`, `babel.config.js` | Install and configure `react-native-config` (or build-time env injection) and update `env.ts` accordingly. |
| **High** | **Supabase sessions stored in unencrypted MMKV.** `supabaseClient.ts` persists auth tokens in `@shared/storage` (plain MMKV) rather than `@shared/storage`'s `secureStorage` (Keychain). Meanwhile `STORAGE_KEYS.SUPABASE_AUTH_PREFIX` is unused. | [supabaseClient.ts](file:///Users/hamid/Documents/Personal/work/ReactNativeApp-Template/src/shared/services/providers/supabase/supabaseClient.ts#L7-L15), [keys.ts](file:///Users/hamid/Documents/Personal/work/ReactNativeApp-Template/src/shared/storage/keys.ts#L6) | Use `secureStorage` (with an async adapter supported by Supabase) or MMKV encryption key stored in Keychain. |
| **Medium** | **Default `README.md` was inaccurate (fixed in this update).** Original README claimed iOS uses Swift Package Manager (SPM) and showed `npm`/`yarn` instead of `pnpm`. Actual project uses CocoaPods (`Podfile`, `Podfile.lock`, `Pods/`) and `pnpm`. | `README.md` (replaced) | Resolved by updated `README.md`. |
| **Medium** | **iOS bundle identifier does not match Android/Keychain prefix.** Android uses `com.apptemplate` and `secureStorage.native.ts` uses `com.apptemplate.secure.`, while Xcode still has `org.reactjs.native.example.$(PRODUCT_NAME:rfc1034identifier)`. | `ios/AppTemplate.xcodeproj/project.pbxproj`, `android/app/build.gradle`, `secureStorage.native.ts` | Align `PRODUCT_BUNDLE_IDENTIFIER`, `applicationId`, and `SERVICE_PREFIX` when renaming the template for a real app. |
| **Medium** | **Android `release` build uses debug signing & disables ProGuard.** | [android/app/build.gradle](file:///Users/hamid/Documents/Personal/work/ReactNativeApp-Template/android/app/build.gradle#L58-L106) | Configure proper release signing via env/CI secrets and enable minification + ProGuard rules before publishing. |
| **Medium** | **Deep linking missing native registration.** `linking.ts` defines `apptemplate://` and `https://app.example.com`, and `SceneDelegate.swift` forwards URLs, but `AndroidManifest.xml` has no `<intent-filter>` and `Info.plist` has no `CFBundleURLTypes` or Associated Domains. | `src/app/navigation/linking.ts`, `AndroidManifest.xml`, `Info.plist` | Add URL scheme and Universal Links / App Links config on both platforms. |
| **Medium** | **Coarse Supabase error mapping.** `supabaseDataService.ts` maps almost all errors to `code: 'server'` (or `not_found` for `getById`); `supabaseAuthService.ts` maps all sign-in errors to `unauthorized`, masking network/config errors and defeating automatic retry on transient failures. | `src/shared/services/providers/supabase/supabaseDataService.ts`, `supabaseAuthService.ts` | Inspect Supabase/PostgREST error status/codes before mapping to `AppError`. |
| **Low** | **Minor bug in `Divider.tsx`.** When `orientation="vertical"`, the `spacing` variant still applies `marginVertical` instead of `marginHorizontal`. | [src/shared/components/Divider.tsx](file:///Users/hamid/Documents/Personal/work/ReactNativeApp-Template/src/shared/components/Divider.tsx#L33-L38) | Scope vertical spacing to `marginVertical` (horizontal orientation) and `marginHorizontal` (vertical orientation). |
| **Low** | **`TemplateScreen.tsx` exceeds the 150-line guideline.** File is 163 lines (`AGENTS.md` and `feature-boundaries.md` specify `< 150 lines`). | [TemplateScreen.tsx](file:///Users/hamid/Documents/Personal/work/ReactNativeApp-Template/src/features/_template/screens/TemplateScreen.tsx) | Extract the filter bar or note input form into a sub-component in `components/`. |
| **Low** | **Unused dependency `react-native-localize`.** Installed in `package.json` and mocked in `jest.setup.js`, but never imported anywhere in `src/` (`detectInitialLanguage()` defaults straight to `'fa'`). | `package.json`, `jest.setup.js`, `src/i18n/index.ts` | Either wire device locale detection (if desired) or remove the unused native dependency. |
| **Low** | **Docs drift in `docs/desktop.md`.** Claims `secureStorage.web.ts` is `(warned in production)`, but `secureStorage.web.ts` emits no warning. | [docs/desktop.md](file:///Users/hamid/Documents/Personal/work/ReactNativeApp-Template/docs/desktop.md#L10), [secureStorage.web.ts](file:///Users/hamid/Documents/Personal/work/ReactNativeApp-Template/src/shared/storage/secureStorage.web.ts) | Add a dev/prod warning in `secureStorage.web.ts` or update `docs/desktop.md`. |
| **Low** | **`fetchJson` bypasses the 401 refresh queue.** Only Axios `httpClient` integrates with `setTokenRefreshHandler`. | [src/shared/api/httpClient.ts](file:///Users/hamid/Documents/Personal/work/ReactNativeApp-Template/src/shared/api/httpClient.ts#L113-L137) | Standardize on `httpClient` or share the refresh logic with `fetchJson`. |
| **Low** | **Inconsistent Firebase stub behavior.** `auth`/`data`/`storage`/`push` throw `not_configured`, while `getSession()`/`getToken()` return `null` and `firebaseAnalyticsService` silently no-ops even when `FIREBASE_ENABLED=true`. | `src/shared/services/providers/firebase/` | Document clearly or make all stubs consistent when wiring Firebase SDKs. |
| **Low** | **Unused exports / libraries.** `useDebouncedValue`, `ResponsiveGrid`, `DirectionalChevron` (only used by `ListItem`), `assertUnreachable`, `isDefined`, `fetchJson`, `setTokenRefreshHandler`, `STORAGE_KEYS.SUPABASE_AUTH_PREFIX`, and `react-native-reanimated` (no direct imports in `src/`) are ready-to-use scaffolding rather than dead errors. | Various | Expected in a starter template; remove anything unnecessary when trimming for production. |
| **Low** | **Minor tooling & accessibility gaps.** Prettier check in `package.json` `lint` skips `__tests__/`; `jest.config.js` lacks exact `^@theme$`/`^@i18n$` `moduleNameMapper` entries (works via Babel resolver today); `eslint.config.mjs` turns off `boundaries/dependencies` on `storage.native.ts` unnecessarily; `Badge` lacks `accessibilityRole`/`accessibilityLabel`; `LoadingState`/`EmptyState`/`ErrorState` lack explicit `accessibilityLabel`; `Info.plist` has an empty `NSLocationWhenInUseUsageDescription`. | `package.json`, `jest.config.js`, `eslint.config.mjs`, `src/shared/components/`, `Info.plist` | Tidy incrementally during project setup. |

---

## 6. Verification Gate Results

Executed `pnpm verify` (`pnpm typecheck && pnpm lint && pnpm test`) directly against the repository:

- **`tsc --noEmit`**: Passed (0 errors).
- **`eslint . --max-warnings 0`**: Passed (0 errors, 0 warnings).
- **`prettier --check "src/**/*.{ts,tsx}" App.tsx`**: All matched files formatted cleanly.
- **`jest`**: **7 passed, 7 total test suites | 17 passed, 17 total tests | 9.068 s**:
  - `PASS src/features/_template/store/useTemplateFilterStore.test.ts`
  - `PASS src/i18n/rtl.test.ts`
  - `PASS src/shared/services/registry.test.ts`
  - `PASS src/shared/components/components.test.tsx`
  - `PASS src/features/_template/screens/TemplateScreen.test.tsx`
  - `PASS src/features/settings/screens/SettingsScreen.test.tsx`
  - `PASS __tests__/App.test.tsx`

---

## 7. Recommended Roadmap

1. **Immediate (Template hygiene)**
   - Fix `.agents/rules/*.md` frontmatter / consolidate into `AGENTS.md` so agent rules load reliably in Antigravity (and align `CLAUDE.md` for Claude Code).
   - Install and wire a real `.env` loader (`react-native-config` or Babel inline env) into `src/shared/api/env.ts`.
   - Fix vertical `spacing` in `Divider.tsx`, split `TemplateScreen.tsx` under 150 lines, and align `docs/desktop.md` with `secureStorage.web.ts`.
   - Extend Prettier check to `__tests__/` and add exact `@theme`/`@i18n` entries to `jest.config.js`.
2. **Pre-Product (Branding & native readiness)**
   - Rename app, align iOS `PRODUCT_BUNDLE_IDENTIFIER` with Android `applicationId` and Keychain prefix.
   - Add iOS/Android app icons, splash screen, deep-link URL schemes / App Links, and remove unused `NSLocationWhenInUseUsageDescription` (or populate it).
   - Decide whether to keep or remove `react-native-localize` and `react-native-reanimated`.
   - Set up GitHub Actions CI running `pnpm verify`.
3. **Production Hardening**
   - Build `src/features/auth/`, wire `setTokenRefreshHandler`, gate `RootNavigator` on auth session, and move Supabase session storage to encrypted storage.
   - Improve Supabase error mapping to distinguish network/auth/validation/server failures.
   - Configure Android release signing and ProGuard, wire crash reporting in `ErrorBoundary`, and add tests for `httpClient`, `errors`, `env`, `storage`, and provider adapters.

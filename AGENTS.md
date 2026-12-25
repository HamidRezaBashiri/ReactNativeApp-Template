---
description: Single Source of Truth for architecture, tooling, Unistyles v3, MMKV v4, encryption, RTL, backends, native safety, and verification in this React Native CLI template.
---

# Project Operating Rules (Bare React Native CLI Template)

## 1. Stack & Architectural Boundaries
- **Runtime:** Bare React Native CLI (0.89+, New Architecture, Hermes, React 19+, Strict TypeScript API). Never deep-import `react-native/Libraries/*`.
- **Package Manager:** `pnpm` (hoisted linker in `pnpm-workspace.yaml` as `nodeLinker: hoisted` and `.npmrc` as `node-linker=hoisted`). Run all commands with `pnpm`. Do NOT remove hoisted resolution.
- **Modular Structure:** Feature-first architecture under `src/features/<feature-name>/`.
- **Unidirectional Dependency Rule (ESLint-enforced):**
  - `src/app/` -> may import `src/features/*` (public `index.ts` ONLY), `src/shared/`, `src/theme/`, `src/i18n/`.
  - `src/features/<A>/` -> may import its own internals, `src/shared/`, `src/theme/`, `src/i18n/`, and other features ONLY via their root `index.ts`.
  - `src/shared/`, `src/theme/`, `src/i18n/` -> MUST NEVER import from `src/features/` or `src/app/`.
- **Strict Public API:** Every feature exports ONLY screens, public hooks, or shared domain types from `index.ts`. Sub-components, internal helpers, and raw DTOs stay private.
- **Exemplar:** Before creating any new feature, inspect `src/features/_template/` and mirror its layout and naming.

## 2. UI, Unistyles v3, Design Tokens & RTL
- **Direct Import Only:** Always `import { StyleSheet } from 'react-native-unistyles'`. Never import `StyleSheet` from `'react-native'` or re-export it from barrels.
- **Metro Integration:** `metro.config.js` wraps config with `withUnistylesConfig` (never add the deprecated Babel plugin).
- **Never Spread Styles:** Write `style={[styles.a, active && styles.b]}`, NEVER `{...styles.a}` (breaks C++ Nitro proxy bindings). Raw token objects (e.g. `theme.shadows.sm`) are fine.
- **Zero-Re-render Pattern:** Prefer `StyleSheet.create((theme, rt) => ({ ... }))` over `useUnistyles()`.
- **Variants Contract:** Under `withUnistylesConfig`, always capture the returned object: `const activeStyles = styles.useVariants({ ... })`. Pass `{}` for defaults (never `undefined`).
- **Non-Style Props:** Use `withUnistyles(Component, (theme, rt) => ({ ... }))` for `color`, `placeholderTextColor`, `trackColor`, `keyboardAppearance`, etc.
- **Serializable Args:** Dynamic Unistyles style function args must be plain primitives or plain objects.
- **Init Order:** `src/theme/unistyles.ts` executes `StyleSheet.configure(...)` at entry before any `StyleSheet.create(...)`; `AppProviders` hydrates persisted theme mode synchronously before first render.
- **Zero Magic Values:** Always consume semantic tokens from `theme.colors`, `theme.spacing`, `theme.typography`, `theme.radii`, `theme.borderWidth`, `theme.opacity`.
- **Reuse Primitives:** Reuse `src/shared/components/` before creating new primitives. Use Unistyles breakpoints (`xs`, `sm`, `md`, `lg`, `xl`) and `Container` for tablet/desktop scaling.
- **4 Mandatory UI States:** Every async screen/section renders explicit `loading`, `error` (with retry), `empty`, and `populated` states.
- **Localization & RTL:** All user-facing text and accessibility labels use `useTranslation()` keys in `src/i18n/`. Use logical layout properties (`marginStart`, `marginEnd`, `paddingStart`, `paddingEnd`, `start`, `end`, `textAlign: 'auto'`). Flip directional icons with `useDirection().isRTL`.
- **Components & Performance:** Functional components, named exports, thin screens (< 150 lines), `FlashList` for dynamic lists, explicit `accessibilityRole` + `accessibilityLabel` + `testID`.

## 3. State, Storage, Security & Backend Isolation
- **State Split:** Server/async state -> TanStack Query (`src/features/<name>/api/`) with typed `<feature>Keys` factories. Client/UI state -> Zustand with atomic selectors (`useStore((s) => s.field)`). Never mirror server responses in Zustand.
- **Storage Classification (`@shared/storage`):**
  - Never use `AsyncStorage`, `new MMKV()`, or MMKV `.delete()`. Use `createMMKV()` and `.remove()`.
  - `secureStorage` (Keychain/Keystore): access/refresh tokens, Supabase session, MMKV encryption key, biometric-gated secrets.
  - `encryptedStorage` (AES-encrypted MMKV keyed via Keychain): cached PII, private offline query cache, sensitive drafts.
  - `storage` (plain MMKV): theme mode, language code, non-sensitive UI flags/filters.
  - Never persist plaintext passwords, server private keys, or payment card numbers on device.
- **Backend Isolation:** Features call `@shared/api` or `@shared/services` (`auth`, `data`, `storage`, `push`, `analytics`, `errorReporter`) only — never import `axios`, `@supabase/*`, or `@react-native-firebase/*` directly in `src/features/`.
- **Validate Every Boundary:** Parse external API/Supabase/Firebase/notification payloads through Zod schemas in `types/` and map DTOs to domain models.
- **Normalized Errors:** Convert all failures into `AppError` (`code`, `messageKey`, `retryable`, `statusCode`, `errorCause`).
- **Centralized Navigation:** Register every route in `src/app/navigation/types.ts` before navigating. Never cast route params with `as any`.
- **Imports:** Always use path aliases (`@app/*`, `@features/*`, `@shared/*`, `@theme`, `@theme/*`, `@i18n`, `@i18n/*`). Root entry `index.js` is the single intentional exception for bootstrap order.

## 4. Native, Nitro & Build Safety
- **Minimal Native Diffs:** Keep Gradle, Podfile, AndroidManifest, and Info.plist changes strictly necessary and summarize them in handoff.
- **New Arch & Nitro:** Confirm every native library supports New Architecture (Fabric / TurboModules / Nitro). Keep `react-native-nitro-modules` compatible with `react-native-unistyles` v3 and `react-native-mmkv` v4.
- **Android Edge-to-Edge:** Keep `edgeToEdgeEnabled=true` in `android/gradle.properties`; do not add deprecated `react-native-edge-to-edge`.
- **Secrets Hygiene:** Never commit `.env`, `.env.*` (except `.env*.example`), release `.keystore`/`.jks`, `google-services.json`, `GoogleService-Info.plist`, or signing passwords (`android/app/debug.keystore` is intentionally tracked for debug builds only).
- **Platform Isolation:** Wrap native-only APIs (`mmkv`, `keychain`, `restart`, `permissions`, `notifications`, `firebase`) in `.native.ts` with `.web.ts` fallbacks inside `src/shared/`.
- **Rebuild Steps:** Whenever native packages change, list exact rebuild commands (`pnpm install`, `cd ios && bundle exec pod install`, Android clean build).

## 5. On-Demand Reference Docs
- `.agents/rules/backend-and-data.md` — API, Query, Supabase/Firebase/REST adapter details
- `.agents/rules/feature-boundaries.md` — Feature layout, navigation & co-located tests
- `.agents/rules/native-and-builds.md` — Native config, Nitro, secrets & rebuild checklist
- `.agents/rules/ui-design-system.md` — Complete shared component list, Unistyles v3 & RTL guide
- `docs/security.md` — Storage classification, encryption key lifecycle & redaction rules
- `docs/backends.md` — Hybrid backend, Sentry, local notifications & optional Firebase guide
- `docs/renaming.md` — `pnpm rename`, splash/icon generation & Android release signing

## 6. Added Shared Capabilities
- **Env & Variants:** `react-native-config` + Zod (`src/shared/api/env.ts`, `.env*.example`).
- **Logging & Error Reporting:** `@shared/logging` (auto-redaction) + `services.errorReporter` (conditional `@sentry/react-native`).
- **Offline & Keyboard:** NetInfo `onlineManager`, encrypted persisted TanStack Query cache, `OfflineBanner`, `KeyboardProvider` + `Screen keyboardAvoiding` + `FormField`.
- **Auth, Permissions & Notifications:** `src/features/auth/` (demo mode on placeholder URL, biometrics via Keychain, protected nav + pending deep-link replay), `@shared/permissions`, `@shared/notifications` (`react-native-notify-kit`) + `src/app/notifications/notificationRouter.ts`.
- **E2E & Rename:** Maestro smoke flows in `.maestro/`; branding alignment via `pnpm rename`.

## 7. Mandatory Verification Gate
Before reporting any task complete, execute and pass:
- `pnpm verify` (runs `pnpm typecheck`, `pnpm lint`, and `pnpm test`)

Co-located `*.test.ts(x)` tests are expected for new hooks, stores, mappers, and critical screens (covering populated, empty, and error states). Never fabricate command output.

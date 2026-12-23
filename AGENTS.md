---
description: Single Source of Truth for architecture, tooling, Unistyles v3, MMKV v4, RTL, backends, and verification commands in this React Native CLI template.
---

# Project Operating Rules (Bare React Native CLI Template)

## 1. Stack & Architectural Boundaries
- **Runtime:** Bare React Native CLI (New Architecture, React 19+, Strict TypeScript API). Never deep-import `react-native/Libraries/*`.
- **Package Manager:** `pnpm` (hoisted linker). Run all commands with `pnpm`.
- **Modular Structure:** Feature-first architecture under `src/features/<feature-name>/`.
- **Unidirectional Dependency Rule (ESLint-enforced):**
  - `src/app/` -> may import `src/features/*` (public `index.ts` ONLY), `src/shared/`, `src/theme/`, `src/i18n/`.
  - `src/features/<A>/` -> may import `src/shared/`, `src/theme/`, `src/i18n/`, and other features ONLY via their root `index.ts` when unavoidable.
  - `src/shared/`, `src/theme/`, `src/i18n/` -> MUST NEVER import from `src/features/` or `src/app/`.
- **Exemplar:** Before creating any new feature, inspect `src/features/_template/` and mirror its exact layout and naming.

## 2. Core Engineering Standards
- **Styling:** `react-native-unistyles` v3 ONLY. Import `StyleSheet` directly from `'react-native-unistyles'`. Never use hardcoded colors/spacing or spread Unistyles objects. See `.agents/rules/ui-design-system.md`.
- **Localization & RTL:** All user-facing text must use `useTranslation()` keys in `src/i18n/`. Use logical layout properties (`marginStart`/`paddingEnd`) so LTR and RTL render cleanly.
- **State Split:**
  - Server/async state -> TanStack Query (`src/features/<name>/api/`). Never mirror server responses in Zustand.
  - Client/UI state -> Zustand with atomic selectors (`useStore((s) => s.field)`).
- **Storage:** Use `@shared/storage` (`react-native-mmkv` v4: `createMMKV()` and `.remove()`). Never use `AsyncStorage`, `new MMKV()`, or `.delete()`.
- **Backend Isolation:** Features call `@shared/api` or `@shared/services` contracts only—never import `axios`, Supabase, or Firebase SDKs directly inside `src/features/`.
- **Components & Performance:** Functional components, named exports, thin screens (under 150 lines), `FlashList` for dynamic lists, explicit `accessibilityRole` + `accessibilityLabel` + `testID`.
- **Imports:** Always use path aliases (`@app/*`, `@features/*`, `@shared/*`, `@theme/*`, `@i18n/*`).

## 3. Mandatory Verification Gate
Before reporting any task complete, execute and pass:
- `pnpm verify` (runs `pnpm typecheck`, `pnpm lint`, and `pnpm test`)

Never fabricate command output. If a check fails, fix it before handing off.

## 4. Working Agreement
- Present a brief plan before editing more than 3 files, changing navigation contracts, or touching native config.
- Keep diffs surgical—do not refactor unrelated modules.
- Never edit `android/` or `ios/` unless native work is explicitly requested.

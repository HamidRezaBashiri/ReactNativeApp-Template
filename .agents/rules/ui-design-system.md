---
trigger: glob
globs:
  - "src/theme/**"
  - "src/i18n/**"
  - "src/shared/components/**"
  - "src/features/**/components/**"
  - "src/features/**/screens/**"
description: Strict Unistyles v3, design tokens, responsive desktop/mobile breakpoints, and RTL localization rules.
---

# UI, Unistyles v3 & RTL Rules

## 1. Unistyles v3 Non-Negotiable Rules
- **Direct Import Only:** Always `import { StyleSheet } from 'react-native-unistyles'`. Never import `StyleSheet` from `'react-native'` and NEVER re-export `StyleSheet` from barrel files.
- **Metro Integration (`withUnistylesConfig`):** This project wraps `metro.config.js` with `withUnistylesConfig` (replacing the deprecated Babel plugin).
- **Never Spread Styles:** NEVER write `{...styles.container}` — spreading breaks C++ Nitro proxy bindings. Always use array syntax: `style={[styles.container, isActive && styles.active]}`.
- **Zero-Re-render Pattern:** Prefer `StyleSheet.create((theme, rt) => ({ ... }))` over `useUnistyles()`. Only call `useUnistyles()` when theme/runtime values are needed outside styles.
- **Variants Contract:** Under `withUnistylesConfig`, `styles.useVariants({ ... })` does NOT mutate in place — always capture and use the returned object: `const activeStyles = styles.useVariants({ ... })`. Pass an object (`{}` for defaults—never `undefined`).
- **Non-Style Props:** Use `withUnistyles(Component, (theme, rt) => ({ ... }))` for props like `color`, `placeholderTextColor`, `trackColor`, or `contentContainerStyle`.
- **Serializable Dynamic Args:** Parameters passed to dynamic Unistyles functions must be plain serializable primitives or plain objects (never functions, `Date`, `Map`, or class instances).
- **Initialization Order:** `src/theme/unistyles.ts` must execute `StyleSheet.configure(...)` at app entry before any `StyleSheet.create(...)`, and `AppProviders` hydrates the persisted theme mode synchronously before first render.

## 2. Design Tokens & Responsive Layouts
- **Zero Magic Values:** Never hardcode hex colors, raw spacing numbers, or font sizes. Consume semantic tokens from `theme.colors`, `theme.spacing`, `theme.typography`, and `theme.radii`.
- **Reuse Shared Primitives:** Check `src/shared/components/` (`Screen`, `Container`, `AppText`, `Button`, `Input`, `EmptyState`, `ErrorState`, `LoadingState`) before creating new primitives.
- **Desktop & Tablet Readiness:** Use Unistyles breakpoints (`xs`, `sm`, `md`, `lg`, `xl`) and the shared `Container` max-width wrapper so layouts scale cleanly from phones to tablets and desktop windows.

## 3. Complete States & RTL Localization
- **4 Mandatory UI States:** Every async screen/section must render explicit `loading`, `error` (with retry), `empty`, and `populated` states.
- **No Hardcoded Strings:** Every visible label, button, placeholder, alert, and accessibility label must come from `useTranslation()`.
- **RTL-First Layout:** Always use `marginStart`, `marginEnd`, `paddingStart`, `paddingEnd`, `start`, `end`, and `textAlign: 'auto'` instead of `Left`/`Right`. Flip directional icons (arrows, chevrons) using `useDirection().isRTL`.

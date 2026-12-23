# Desktop & Cross-Platform Portability Guide

This template prioritizes first-class **Android** and **iOS** builds on **React Native 0.89.1** while keeping the architecture ready for tablets, Apple Silicon macOS, and desktop web shells without downgrading core React Native.

## Built-In Portability Boundaries

1. **Platform-Split Adapters (`.native.ts` / `.web.ts`):**
   - `src/shared/storage/storage.native.ts` → `react-native-mmkv` v4 (`createMMKV()`, `.remove()`)
   - `src/shared/storage/storage.web.ts` → `localStorage` fallback with in-memory safety
   - `src/shared/storage/secureStorage.native.ts` → `react-native-keychain` v11
   - `src/shared/storage/secureStorage.web.ts` → in-memory / Web Crypto placeholder (warned in production)
   - `src/i18n/restart.native.ts` → `react-native-restart`
   - `src/i18n/restart.web.ts` → `window.location.reload()`
2. **Responsive Breakpoints (`src/theme/breakpoints.ts`):**
   - `xs: 0`, `sm: 375`, `md: 768`, `lg: 1024`, `xl: 1280`
   - Shared `Container` clamps content width cleanly on tablets, foldables, iPad/Catalyst, and desktop viewports.
3. **Logical RTL Styling:**
   - All shared primitives use `marginStart`/`marginEnd`/`paddingStart`/`paddingEnd`/`start`/`end`/`textAlign: 'auto'`.

## Option A: Apple Silicon macOS (iPad / Mac Catalyst Mode)

The simplest native macOS path that keeps React Native 0.89.1 unchanged:

1. Open `ios/AppTemplate.xcworkspace` in Xcode.
2. Under **AppTemplate → General → Supported Destinations**, add **Mac (Designed for iPad)** (or enable **Mac Catalyst** after setting `:mac_catalyst_enabled => true` in `ios/Podfile` and confirming all native pods build cleanly).
3. Test breakpoints (`md`, `lg`, `xl`) and keyboard/pointer accessibility on resizable windows.

## Option B: Web / Tauri Desktop Shell (Recommended for Windows, macOS & Linux)

Instead of pinning Android/iOS to older out-of-tree `react-native-macos` or `react-native-windows` releases:

1. Add `react-native-web` + Vite (or Webpack) in a sibling `web/` workspace entry reusing `src/` via the same path aliases (`@app/*`, `@features/*`, `@shared/*`, `@theme/*`, `@i18n/*`).
2. Metro/Vite automatically resolves `*.web.ts` implementations for storage, secure storage, and restart.
3. Wrap the built static `dist/` bundle in **Tauri v2** for lightweight native installers (`.dmg`, `.msi`, `.AppImage`) with OS-level keychain/updater plugins.

## Option C: Dedicated `react-native-macos` / `react-native-windows`

Only adopt out-of-tree RN forks when native AppKit/WinUI APIs are strictly required, and verify version alignment before upgrading core `react-native`.

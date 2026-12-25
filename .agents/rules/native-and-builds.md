# Native, Nitro & Build Safety Reference

> On-demand reference doc (core rules are always active in `AGENTS.md`).

1. **Minimal Native Diffs:** Do not modify Gradle, Podfile, AndroidManifest, or Info.plist unless explicitly required by a dependency, variant config, or build fix. Summarize every native change in your handoff.
2. **New Architecture & Nitro Compatibility:** Confirm every new native library supports React Native's New Architecture (Fabric / TurboModules / Nitro). Keep `react-native-nitro-modules` pinned to a version compatible with both `react-native-unistyles` v3 and `react-native-mmkv` v4.
3. **Android Edge-to-Edge:** Use `edgeToEdgeEnabled=true` in `android/gradle.properties`. Do not add deprecated `react-native-edge-to-edge`.
4. **Hoisted Linker Preservation:** Never remove `nodeLinker: hoisted` from `pnpm-workspace.yaml` or `node-linker=hoisted` from `.npmrc` — Metro, Gradle, and CocoaPods depend on hoisted resolution.
5. **Secrets & Config Hygiene:** Never commit `.env`, `.env.*` (except `.env*.example`), release `.keystore`/`.jks`, `google-services.json`, `GoogleService-Info.plist`, or signing passwords. Note: `android/app/debug.keystore` is intentionally tracked for debug builds only. Always update `.env*.example` when adding env vars.
6. **Platform Isolation for Desktop/Web:** Keep native-only APIs (`mmkv`, `keychain`, `restart`, `permissions`, `notifications`, `firebase`) wrapped in `.native.ts` files with clean `.web.ts` fallbacks inside `src/shared/`.
7. **Rebuild Instructions:** Whenever native packages change, explicitly list exact rebuild steps (`pnpm install`, `cd ios && bundle exec pod install`, Android clean build).

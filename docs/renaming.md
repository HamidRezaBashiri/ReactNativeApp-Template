# Renaming & Branding Guide

## Quick Rename Script

Run the built-in helper to update display name, bundle ID / `applicationId`, deep-link scheme, App Link domain, and Keychain service prefixes consistently:

```bash
pnpm rename --name "My App" --id "com.example.myapp" --scheme "myapp" --domain "app.example.com"
```

After running the script:
1. Update `APP_NAME`, `DEEP_LINK_SCHEME`, and `APP_LINK_DOMAIN` in your `.env.development`, `.env.staging`, and `.env.production` files.
2. Host deep-link verification files:
   - Android: `https://<domain>/.well-known/assetlinks.json`
   - iOS: `https://<domain>/.well-known/apple-app-site-association`
3. Link `ios/AppTemplate/AppTemplate.entitlements` under **Signing & Capabilities → Associated Domains** in Xcode.

## Generating Splash Screen & App Icons

- **Splash screen (`react-native-bootsplash`):**
  ```bash
  pnpm exec react-native-bootsplash generate path/to/logo.png \
    --platforms=android,ios \
    --background=FFFFFF \
    --logo-width=120 \
    --assets-output=assets/bootsplash
  ```
- **App icons:** Replace the 1024×1024 icon in `ios/AppTemplate/Images.xcassets/AppIcon.appiconset/` and Android adaptive icons under `android/app/src/main/res/mipmap-*/`.

## Android Release Signing

Provide signing credentials via `~/.gradle/gradle.properties` or CI secrets (never commit `.keystore`/`.jks` files or passwords):

```properties
RELEASE_STORE_FILE=/path/to/release.keystore
RELEASE_STORE_PASSWORD=***
RELEASE_KEY_ALIAS=***
RELEASE_KEY_PASSWORD=***
```

ProGuard/R8 is enabled (`enableProguardInReleaseBuilds = true`) with keep rules in `android/app/proguard-rules.pro`. Always smoke-test a real release APK/AAB before shipping.

## Rebuild Commands After Native Changes

```bash
pnpm install
cd ios && bundle exec pod install && cd ..
cd android && ./gradlew clean && cd ..
```

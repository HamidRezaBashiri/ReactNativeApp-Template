# Project ProGuard / R8 keep rules for React Native New Architecture release builds.

# React Native & Hermes
-keep class com.facebook.hermes.unicode.** { *; }
-keep class com.facebook.jni.** { *; }
-keepclassmembers class * extends com.facebook.react.bridge.JavaScriptModule { *; }
-keepclassmembers class * extends com.facebook.react.bridge.NativeModule { *; }

# Nitro / Unistyles v3 / MMKV v4
-keep class com.margelo.nitro.** { *; }
-keep class com.unistyles.** { *; }
-keep class com.tencent.mmkv.** { *; }

# Reanimated & Worklets
-keep class com.swmansion.reanimated.** { *; }
-keep class com.swmansion.worklets.** { *; }
-keep class com.swmansion.gesturehandler.** { *; }

# Keychain / Biometrics
-keep class com.oblador.keychain.** { *; }
-keep class androidx.biometric.** { *; }

# react-native-config
-keep class com.apptemplate.BuildConfig { *; }
-keep class com.lugg.RNCConfig.** { *; }

# react-native-notify-kit (Notifee fork)
-keep class app.notifee.** { *; }
-keep class io.invertase.notifee.** { *; }

# react-native-bootsplash & permissions & keyboard-controller
-keep class com.zoontek.rnbootsplash.** { *; }
-keep class com.zoontek.rnpermissions.** { *; }
-keep class com.reactnativekeyboardcontroller.** { *; }

# Sentry
-keepattributes LineNumberTable,SourceFile
-keep class io.sentry.** { *; }

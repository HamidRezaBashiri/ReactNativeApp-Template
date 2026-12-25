# UI, Unistyles v3 & RTL Reference

> On-demand reference doc (core rules are always active in `AGENTS.md`).

## 1. Unistyles v3 Rules
- **Direct Import Only:** Always `import { StyleSheet } from 'react-native-unistyles'`. Never import `StyleSheet` from `'react-native'` and NEVER re-export `StyleSheet` from barrel files.
- **Metro Integration (`withUnistylesConfig`):** `metro.config.js` uses `withUnistylesConfig` (replacing the deprecated Babel plugin).
- **Never Spread Style Refs:** Write `style={[styles.container, isActive && styles.active]}` instead of `{...styles.container}`. Raw design token objects (e.g., `theme.shadows.sm`) may be spread inside style definitions.
- **Zero-Re-render Pattern:** Prefer `StyleSheet.create((theme, rt) => ({ ... }))` over `useUnistyles()`. Only call `useUnistyles()` when theme/runtime values are needed outside styles.
- **Variants Contract:** Capture the return value: `const activeStyles = styles.useVariants({ ... })`. Always pass an object (`{}` for defaults).
- **Non-Style Props:** Use `withUnistyles(Component, (theme, rt) => ({ ... }))` for `color`, `placeholderTextColor`, `trackColor`, `keyboardAppearance`, or `contentContainerStyle`.
- **Serializable Dynamic Args:** Parameters passed to dynamic Unistyles functions must be plain serializable primitives or plain objects.
- **Initialization Order:** `src/theme/unistyles.ts` executes `StyleSheet.configure(...)` at entry before any `StyleSheet.create(...)`, and `AppProviders` hydrates persisted theme mode synchronously before first render.

## 2. Design Tokens & Shared Primitives
- **Zero Magic Values:** Never hardcode hex colors, raw spacing numbers, or font sizes. Consume semantic tokens from `theme.colors`, `theme.spacing`, `theme.typography`, `theme.radii`, `theme.borderWidth`, `theme.opacity`.
- **18+ Shared Primitives (`src/shared/components/`):**
  - Layout: `Screen`, `Container`, `Stack`, `Row`, `ResponsiveGrid`, `Divider`
  - Typography & Display: `AppText`, `Badge`, `DirectionalChevron`
  - Controls & Inputs: `Button`, `Chip`, `AppSwitch`, `Input`, `ListItem`, `Card`
  - Feedback States: `LoadingState`, `EmptyState`, `ErrorState`
- **Responsive Breakpoints:** `xs: 0`, `sm: 375`, `md: 768`, `lg: 1024`, `xl: 1280` with `Container` max-width clamping (`maxContentWidth: 960`, `maxFormWidth: 520`).

## 3. Complete States & RTL Localization
- **4 Mandatory UI States:** Every async screen/section renders explicit `loading`, `error` (with retry), `empty`, and `populated` states.
- **No Hardcoded Strings:** Every visible label, button, placeholder, alert, and accessibility label comes from `useTranslation()`.
- **RTL-First Layout:** Use `marginStart`, `marginEnd`, `paddingStart`, `paddingEnd`, `start`, `end`, and `textAlign: 'auto'`. Flip directional icons using `useDirection().isRTL`.

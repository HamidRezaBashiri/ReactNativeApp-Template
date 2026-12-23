---
name: create-feature
description: Scaffolds a new feature module under src/features/ matching all modular boundaries, Unistyles v3, RTL i18n, typed navigation, and tests.
---

# Skill: Create Feature Module

Follow these exact steps whenever asked to create a new feature `<feature-name>` (kebab-case):

1. **Inspect Exemplar:** Read `src/features/_template/` to match exact conventions, imports, and file layout.
2. **Scaffold Directory:** Create `src/features/<feature-name>/` with:
   - `types/<feature>.schema.ts` (Zod schemas & domain types)
   - `api/<feature>.keys.ts` & `api/use<Feature>Query.ts` (TanStack Query hooks calling `@shared/services` or `@shared/api`)
   - `hooks/use<Feature>.ts` (UI logic & state orchestration)
   - `components/` (presentational components using `react-native-unistyles` v3 & logical RTL styles)
   - `screens/<Feature>Screen.tsx` (thin screen < 150 lines handling `loading`, `error`, `empty`, `populated`)
   - `store/` (ONLY if client-only UI state is required; use Zustand atomic selectors)
   - `index.ts` (public barrel exporting ONLY screens, public hooks, and public types)
3. **Wire Localization:** Add typed keys for the feature to both `src/i18n/locales/en/` and `src/i18n/locales/fa/`.
4. **Wire Navigation:** Register screen routes and params in `src/app/navigation/types.ts` and attach to the appropriate navigator.
5. **Add Tests:** Create co-located Jest + RNTL tests covering populated, empty, and error states for the hook and screen.
6. **Verify:** Run `pnpm verify` and fix every TypeScript, ESLint boundary, and test issue until all checks pass with zero warnings.

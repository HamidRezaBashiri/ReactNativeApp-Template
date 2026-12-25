# Feature Module & Navigation Reference

> On-demand reference doc (core rules are always active in `AGENTS.md`).

1. **Strict Public API (`index.ts`):** Every feature must expose a root `index.ts` exporting ONLY its screens, public hooks, or shared domain types. Sub-components, internal helpers, and raw DTOs stay private.
2. **Thin Screens:** Files in `screens/` compose UI and connect hooks only (keep under 150 lines). Put TanStack Query hooks in `api/`, business transforms in `hooks/`, Zustand UI state in `store/`, and Zod schemas in `types/`.
3. **Centralized Typed Navigation:** Register every new screen in `src/app/navigation/types.ts` (and `linking.ts` if deep-linkable) before calling `navigation.navigate()`. Never cast route params with `as any`.
4. **Co-located Tests:** Every hook, store, mapper, and critical screen must include a sibling `*.test.ts(x)` testing populated, empty, and error states.
5. **No Cross-Feature Coupling:** If two features need the same UI primitive or helper, promote it to `src/shared/` instead of deep-importing across features.

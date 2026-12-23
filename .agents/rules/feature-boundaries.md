---
trigger: glob
globs:
  - "src/features/**"
  - "src/app/navigation/**"
description: Enforces modular feature isolation, public barrel contracts, thin screens, and co-located tests.
---

# Feature Module & Navigation Rules

1. **Strict Public API (`index.ts`):** Every feature must expose a root `index.ts` exporting ONLY its screens, public hooks, or shared domain types. Sub-components, internal helpers, and raw DTOs stay private.
2. **Thin Screens:** Files in `screens/` compose UI and connect hooks only (keep under 150 lines). Put TanStack Query hooks in `api/`, business transforms in `hooks/`, and Zod schemas in `types/`.
3. **Centralized Typed Navigation:** Register every new screen in `src/app/navigation/types.ts` before calling `navigation.navigate()`. Never cast route params with `as any`.
4. **Co-located Tests:** Every hook, store, mapper, and critical screen must include a sibling `*.test.ts(x)` testing populated, empty, and error states.
5. **No Cross-Feature Coupling:** If two features need the same UI primitive or helper, promote it to `src/shared/` instead of deep-importing across features.

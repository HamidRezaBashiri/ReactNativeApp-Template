---
trigger: glob
globs:
  - "src/shared/api/**"
  - "src/shared/services/**"
  - "src/features/**/api/**"
description: Enforces clean Axios/TanStack Query patterns, Zod validation, and provider-agnostic Supabase/Firebase/REST adapters.
---

# Networking, TanStack Query & Backend Adapter Rules

1. **Adapter Isolation:** Features consume `services.auth`, `services.data`, `services.storage`, `services.push`, or `httpClient`—never import `axios`, `@supabase/supabase-js`, or `@react-native-firebase/*` directly in `src/features/`.
2. **Validate Every Boundary:** Parse all external API/Supabase/Firebase payloads through Zod schemas in `types/` before returning data to UI hooks. Map raw DTOs into clean domain models.
3. **Structured Query Keys:** Define a typed `<feature>Keys` factory object in every feature's `api/` folder (`all`, `lists()`, `list(filters)`, `detail(id)`). Never use ad-hoc inline string arrays.
4. **Normalized Errors:** Convert Axios, Fetch, Supabase, and Firebase errors into the shared `AppError` shape (`code`, `messageKey`, `retryable`, `cause`) so UI error states stay localized and consistent.
5. **Hybrid Safety:** Keep Supabase and Firebase adapters lazily initialized and strictly guarded by typed `env.ts` flags so apps can run REST-only, Supabase-only, Firebase-only, or Hybrid without crashing when unused providers are unconfigured.

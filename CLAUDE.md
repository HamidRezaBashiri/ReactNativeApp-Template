# Claude Code Instructions

Follow all architecture rules, coding standards, and verification commands in @AGENTS.md and the scoped rules under `.agents/rules/`.

## Claude-Specific Workflow
- Enter Plan Mode first for tasks touching more than 3 files, navigation types, backend adapters, or native `android/` / `ios/` code.
- Always run `pnpm verify` before finishing and resolve all TypeScript, ESLint, and Jest failures.
- When introducing a new shared pattern or dependency, propose matching updates to `AGENTS.md` or `.agents/rules/`.

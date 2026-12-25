# Claude Code Instructions

Follow all architecture rules, coding standards, and verification commands in @AGENTS.md.
Scoped on-demand reference docs live under `.agents/rules/` (symlinked at `.claude/rules/`).

## Claude-Specific Workflow
- Enter Plan Mode first for tasks touching more than 3 files, navigation types, backend adapters, or native `android/` / `ios/` code.
- Always run `pnpm verify` before finishing and resolve all TypeScript, ESLint, and Jest failures.
- When introducing a new shared pattern or dependency, update `AGENTS.md` and the matching `.agents/rules/*.md` reference doc.

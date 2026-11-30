# Neurons · src/blocks-web

refreshed 2026-11-30 · 054de3c1e91d

- Public surface is `src/blocks-web/index.ts`; the entry point is `BlocksView` (`BlocksView.tsx` line 61), and it expects a ThemeProvider wrapped with the tank theme from `theme.ts`.
- `BlockView` (`BlocksView.tsx` line 27) switches on `block.kind.case`; a new kind is added there and in `src/blocks-native` in the same change.
- Every block component lives in `blocks.tsx` (about 1,110 lines); `BlockContext` (line 48) carries `resolveUser`, `resolveChannel` and the other per-render options.
- `GUARDRAIL_STATE` (line 551) and `planConflicts` (line 560) drive the guardrail checks on a plan card; keep them next to the card. A copy of `planConflicts` also lives in `src/blocks-native/blocks.tsx` (line 565), so change both.
- Run-state colours come from `RUN_TONE_MUI_COLOR` in `src/blocks/runTone.ts` (line 71); do not add a local map.
- `RichTextView.tsx` renders rich text: `ElementView` per element, tables through `TableView`.
- `Mark.tsx` renders the marks defined in `src/blocks/marks.ts`; keep the mark list shared with native.
- Tests run under jsdom (`vitest.config.ts` environmentMatchGlobs). Snapshot tests: `BlocksView.test.tsx` renders the `FIXTURE_NAMES` entries and matches `__snapshots__/BlocksView.test.tsx.snap`; update only on a deliberate visual change (`pnpm vitest run -u src/blocks-web`).

## Verified
- At 054de3c1e91d on node v22.23.5: `pnpm vitest run` 470 of 470 passed (whole repo, includes the blocks-web tests and snapshots); `pnpm typecheck` exit 0.

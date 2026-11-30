# Neurons · src/blocks-native

refreshed 2026-11-30 · 054de3c1e91d

- This folder is the only place `react-native` and `react-native-paper` may be imported; `src/exports.test.ts` enforces it (`CLAUDE.md`, hard prohibitions).
- Entry point is `BlocksViewNative` (`BlocksViewNative.tsx` line 62); `BlockViewNative` (line 24) switches on `block.kind.case`, so a new kind is added there and in `src/blocks-web` in the same change.
- Options flow through `BlockContext` in `context.ts` (line 31); `DEFAULT_CODE_FONT` (line 35) is the code font fallback.
- Every block component lives in `blocks.tsx` (about 1,100 lines); tones come from `RUN_TONE_PAPER_COLOR` in `src/blocks/runTone.ts`, not a local map.
- Trap: `planConflicts` is defined twice, here at `blocks.tsx` line 565 and in `src/blocks-web/blocks.tsx` line 560; a change to the guardrail rule must be made in both files.
- `RichTextViewNative.tsx` renders rich text through `ElementViewNative`; `StatusLine.tsx` and `Mark.tsx` sit beside it.
- Snapshot tests: `BlocksViewNative.test.tsx` renders the `FIXTURE_NAMES` entries and matches `__snapshots__/BlocksViewNative.test.tsx.snap`; update only on a deliberate visual change (`pnpm vitest run -u src/blocks-native`).
- Real `react-native` is a dev dependency for types only; tests run against the stand-ins in `src/test/mocks/` (`CLAUDE.md`, decided list).

## Verified
- At 054de3c1e91d on node v22.23.5: `pnpm vitest run` 470 of 470 passed (whole repo, includes the blocks-native tests and snapshots); `pnpm typecheck` exit 0.

# Neurons · src/blocks

refreshed 2026-11-30 · 054de3c1e91d

- `src/blocks/builders.ts` is the constructor surface: `blocks` (line 31), `header` (35), `section` (50), `context` (66), `divider` (71), `actions` (111), `planCard` (158), `diffPreview` (202), `ciStatus` (257), `approvalPrompt` (312), `toolLog` (369), `statusCard` (398); `index.ts` re-exports it.
- `src/blocks/types.ts` re-exports the generated `blocks_pb` and `richtext_pb` types; use these, not a new DTO.
- `normalizeBlocks()` in `src/blocks/normalize.ts` (line 289) is the write-side guard; `LIMITS` (line 6) names every cap.
- `validateBlocks()` in `src/blocks/normalize.ts` (line 316) returns issues without changing its input; use it in tests and when rejecting agent output.
- `runTone()` in `src/blocks/runTone.ts` (line 10) is the one `RunState` to `RunTone` map; `RUN_TONE_MUI_COLOR` (line 71) and `RUN_TONE_PAPER_COLOR` (line 81) in the same file are the colour maps both renderers use.
- Trap: `runTone` returns `cancelled` for both `CANCELLED` and `UNSPECIFIED`, and `failed` for `FAILED`, `BUDGET_EXHAUSTED`, `TIMED_OUT` and `APPROVAL_EXPIRED`; any other state falls through to `running`, so a new `RunState` needs an explicit case.
- `isTerminalRunState()` (line 33) is `done`, `failed` or `cancelled`; `runStatusPhrase()` (line 123) sits beside it, so read both before adding a state label anywhere else.
- `src/blocks/richtext.ts` builds rich text: `rt` (line 31), `richText` (59), `codeBlock` (70), `broadcastRange` (151); `richTextToPlain` (75) converts back for copy and plain previews.
- `src/blocks/plan.ts` has `planProgress` (line 55), `planFileName` (115) and `planMarkdown` (139); `src/blocks/marks.ts` `MARKS` (line 30) is the mark table shared with native.
- `src/blocks/reveal.ts` holds `ACTION_REVEAL_KEY` (line 7, `neural.key.reveal`), `REVEAL_COPIED` (10) and `REVEAL_GONE` (13) for the one-time key reveal; never log or store the revealed value.
- Tests: `blocks.test.ts`, `plan.test.ts`, `runTone.test.ts` and `localtime.test.ts` cover builders, plans, tone mapping and local time.

## Verified
- At 054de3c1e91d on node v22.23.5: `pnpm vitest run` 470 of 470 passed (whole repo, includes these tests); `pnpm typecheck` exit 0.

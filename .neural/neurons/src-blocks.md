# Neurons · src/blocks

refreshed 2026-12-14 · 4336aa3b3e61

- `src/blocks/builders.ts` is the constructor surface: blocks (line 31), header (35), section (50), context (66), divider (71), actions (111), planCard (158), diffPreview (202), ciStatus (257), approvalPrompt (312), toolLog (369), statusCard (398) and filePreview; `src/blocks/index.ts` is the barrel for `./blocks`.
- `src/blocks/types.ts` re-exports the generated `blocks_pb` and `richtext_pb` types; use these, not a new DTO.
- `normalizeBlocks()` (`src/blocks/normalize.ts` line 289) is the write-side guard; `validateBlocks()` (line 316) returns issues without changing its input, and `LIMITS` (line 6) holds the caps.
- `src/blocks/gate.ts` decides what an approval card may still offer, for both apps; `gateView()` (line 34) returns `decided`, `expired` or `open`, and `gateMoot()` (line 49) is true for an undecided card whose run has ended.
- `gateExpiryMs()` (`gate.ts` line 25) treats any time before 2001 as unset, so a zero or year-1 expiry is never drawn as a date (the header of `gate.ts` records the incident).
- `endedRunButton()` (`gate.ts` line 73) drops a run's own buttons once that run has ended; `ACTION_RUN_CANCEL` (`run.cancel`, line 67) and `GATE_EXPIRED` (line 64) are the shared names.
- `cardRunId()` (`gate.ts` line 58) reads the run id from a card's metadata; renderers pass it with an `isRunEnded` lookup.
- `withGitHubLinks()` (`gate.ts` line 123) turns pull request references in rich text into links; `githubRefLabel()` (line 90) and `splitGitHubRefs()` (line 102) do the parsing.
- `runTone()` (`src/blocks/runTone.ts` line 10) is the one `RunState` to `RunTone` map; the MUI and Paper colour maps (`RUN_TONE_MUI_COLOR` line 72, `RUN_TONE_PAPER_COLOR` line 82) sit beside it.
- Trap: `runTone` returns `cancelled` for both `CANCELLED` and `UNSPECIFIED`, and `failed` for `FAILED`, `BUDGET_EXHAUSTED`, `TIMED_OUT` and `APPROVAL_EXPIRED`.
- `isTerminalRunState()` (`runTone.ts` line 33) is `done`, `failed` or `cancelled`; read it with `runStateLabel()` (line 67) and `runStatusPhrase()` (line 127) before adding a state label anywhere else.
- `src/blocks/richtext.ts` builds rich text (`rt`, `richText`, `codeBlock`, `broadcastRange`); `richTextToPlain` converts back for copy and plain previews.

## Verified
- At 4336aa3b3e61 on node v22.23.5: `pnpm lint` exit 0; `pnpm typecheck` exit 0; `pnpm vitest run src/blocks/runTone.test.ts` passed.

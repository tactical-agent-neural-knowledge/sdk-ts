# Neurons · src/blocks

refreshed 2026-12-07 · c971fc643eb1

- `src/blocks/builders.ts` is the constructor surface: blocks, header, section, context, divider, actions, planCard, diffPreview, ciStatus, approvalPrompt, toolLog, statusCard and filePreview; `src/blocks/index.ts` is the barrel for `./blocks`.
- `src/blocks/types.ts` re-exports the generated `blocks_pb` and `richtext_pb` types; use these, not a new DTO.
- `normalizeBlocks()` in `src/blocks/normalize.ts` is the write-side guard; `validateBlocks()` in the same file returns issues without changing its input.
- `src/blocks/gate.ts` decides what an approval card may still offer, for both apps; `gateView()` (line 34) returns `decided`, `expired` or `open`.
- `gateExpiryMs()` (`gate.ts` line 25) treats any time before 2001 as unset, so a zero or year-1 expiry is never drawn as a date (the header of `gate.ts` records the incident).
- `endedRunButton()` (`gate.ts` line 73) drops a run's own buttons once that run has ended; `ACTION_RUN_CANCEL` (`run.cancel`, line 67) and `GATE_EXPIRED` (line 64) are the shared names.
- `cardRunId()` (`gate.ts` line 58) reads the run id from a card's metadata; renderers pass it with an `isRunEnded` lookup.
- `withGitHubLinks()` (`gate.ts` line 123) turns pull request references in rich text into links; `githubRefLabel()` and `splitGitHubRefs()` do the parsing.
- `runTone()` in `src/blocks/runTone.ts` is the one `RunState` to `RunTone` map; both colour maps (MUI and Paper) live beside it.
- Trap: `runTone` returns `cancelled` for both `CANCELLED` and `UNSPECIFIED`, and `failed` for `FAILED`, `BUDGET_EXHAUSTED`, `TIMED_OUT` and `APPROVAL_EXPIRED`.
- `isTerminalRunState()` (`runTone.ts`) is `done`, `failed` or `cancelled`; read it with `runStatusPhrase()` before adding a state label anywhere else.
- `src/blocks/richtext.ts` builds rich text (`rt`, `richText`, `codeBlock`, `broadcastRange`); `richTextToPlain` converts back for copy and plain previews.

## Verified
- At c971fc643eb1 on node v22.23.5: `pnpm lint` exit 0; `pnpm typecheck` exit 0; `pnpm vitest run` 544 of 544 passed.

# Neurons · src/blocks-web

refreshed 2026-12-07 · c971fc643eb1

- `src/blocks-web/BlocksView.tsx` is the entry component for MUI cards; `src/blocks-web/blocks.tsx` holds one renderer per block kind.
- Button rows drop a run's own buttons once that run has ended: `blocks.tsx` filters through `endedRunButton()` from `src/blocks/gate.ts`, with the `isRunEnded` lookup and `cardRunId` passed in the renderer context.
- Rich text goes through `withGitHubLinks()` before `RichTextView`, so pull request references link in web cards.
- Approval gates read `gateView()` and `gateExpiryMs()`: a decided gate shows its line, an expired gate shows `GATE_EXPIRED`, a gate with no expiry shows no date, and an undecided gate on an ended run draws no caption and no buttons.
- `src/blocks-web/theme.ts` is the MUI theme for the renderers; `RichTextView.tsx`, `StatusLine.tsx` and `Mark.tsx` are the leaf renderers.
- Snapshots live in `src/blocks-web/__snapshots__/`; update them only with a deliberate visual change: `pnpm vitest run -u src/blocks-web`.
- Renderer tests run under jsdom (`vitest.config.ts`), so `BlocksView.test.tsx` exercises the real DOM output.

## Verified
- At c971fc643eb1 on node v22.23.5: `pnpm lint` exit 0; `pnpm typecheck` exit 0; `pnpm vitest run` 544 of 544 passed.

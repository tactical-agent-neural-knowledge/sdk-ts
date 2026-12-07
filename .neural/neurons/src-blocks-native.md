# Neurons · src/blocks-native

refreshed 2026-12-07 · c971fc643eb1

- `src/blocks-native/blocks.tsx` is the react-native-paper renderer; it applies the same gate and ended-run rules as web, through `endedRunButton()`, `gateView()` and `withGitHubLinks()` in `src/blocks/gate.ts`.
- `src/blocks-native/context.ts` holds the renderer context (run-ended lookup and card run id); `BlocksViewNative.tsx` is the entry component.
- This folder is the only place `react-native` may be imported; `src/exports.test.ts` scans `src/` and `dist/` for it.
- Tests run against the Vitest stand-ins in `src/test/mocks/`; real `react-native` is a dev dependency for types only.
- Trap: the stand-ins accept props the real `react-native-paper` may reject, so a passing test here does not prove a screen on a phone; check that part on a device.
- Snapshots live in `src/blocks-native/__snapshots__/`; update only with a deliberate visual change: `pnpm vitest run -u src/blocks-native`.
- `RichTextViewNative.tsx`, `StatusLine.tsx` and `Mark.tsx` are the leaf renderers; `LocalTimeNative.test.tsx` covers the time rendering.

## Verified
- At c971fc643eb1 on node v22.23.5: `pnpm lint` exit 0; `pnpm typecheck` exit 0; `pnpm vitest run` 544 of 544 passed.

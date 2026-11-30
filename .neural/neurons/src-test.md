# Neurons · src/test

refreshed 2026-11-30 · 054de3c1e91d

- `src/test/fake-gateway.ts` `FakeGateway` (line 49) stands in for the realtime gateway: it records each connection's client frames and pushes `Event` frames to tests.
- `fakeMessage()` (line 301) builds a `Message` fixture with a fixed shape; `resetSeq()` (line 316) resets the gateway sequence counters between tests.
- `src/test/fixture-defs.ts` maps names to block builders (`fixtureDefs`, line 22); `FIXTURE_NAMES` (line 230) drives the snapshot tests in `blocks-web` and `blocks-native`, so editing a fixture changes snapshots.
- Regenerate the golden JSON in the repo-root `fixtures/` folder after editing a fixture with `UPDATE_FIXTURES=1 pnpm test` (`CLAUDE.md`, command vocabulary).
- `src/test/mocks/react-native.tsx`, `react-native-paper.tsx` and `react-native-svg.tsx` are the stand-ins Vitest aliases in; they are never built into `dist/`. Extend them only for what `src/blocks-native` touches.
- `src/test/richtext-markdown.ts` holds rich-text fixtures for the renderer tests.

## Verified
- At 054de3c1e91d on node v22.23.5: `pnpm vitest run` 470 of 470 passed (whole repo, includes the fixture-driven snapshot tests); `pnpm lint` exit 0.

# Neurons · src

refreshed 2026-12-21 · 1b0e147b766f

- `src/exports.test.ts` is the only file directly under `src/`; it guards the package export shape and the rule that `react-native` and `react-native-paper` are imported only in `src/blocks-native`.
- Its `SUBPATHS` array lists 8 subpaths, not the 11 in `package.json` `exports` (no `./topo`, `./contracts/*`, `./fixtures/*`, `./package.json`); add a new subpath to `package.json` and review this list too.
- Each folder is one subpath or internal module: `client` is `.`, `react` is `./react`, `topo`, `design`, `blocks`, `blocks-web`, `blocks-native`; `contracts` is vendored generated code, and `test` holds fakes and fixtures that never ship.
- Tests sit beside the code as `*.test.ts(x)`; `vitest.config.ts` picks them up from `src/**`.
- Renderer snapshots live in `__snapshots__/` beside the tests in `src/blocks-web` and `src/blocks-native`; update them only with `pnpm vitest run -u <dir>` for a deliberate visual change.
- `src/test/mocks/` holds the `react-native`, `react-native-paper` and `react-native-svg` stand-ins that Vitest aliases to; they are never built into `dist/`.

## Verified
- `pnpm exec vitest run src/exports.test.ts`: passes (part of the 33-test run in the root neuron file).

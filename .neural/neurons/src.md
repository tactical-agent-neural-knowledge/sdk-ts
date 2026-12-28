# Neurons · src

refreshed 2026-12-28 · 8905dabc3a21

- `src/exports.test.ts` is the only file directly under `src/`; it guards the package export shape and the rule that `react-native` and `react-native-paper` are imported only in `src/blocks-native`.
- Its `SUBPATHS` array lists 8 subpaths (`.`, `./react`, `./design`, `./blocks`, `./blocks-web`, `./blocks-native`, `./contracts`, `./contracts/message`), not the 10 in `package.json` `exports`; `./topo`, `./contracts/*`, `./fixtures/*` and `./package.json` are not in it. Add a new subpath to `package.json` and review this list too.
- `./contracts/message` is checked against the `./contracts/*` export entry, since the wildcard is the only entry that covers it.
- Each subfolder is one subpath or internal module: `client` is `.`, `react` is `./react`, `topo`, `design`, `blocks`, `blocks-web`, `blocks-native`, `contracts` is vendored generated code, and `test` holds fakes and fixtures that never ship.
- Tests sit beside the code as `*.test.ts(x)`; snapshot files live in `__snapshots__/` next to the renderer tests in `src/blocks-web` and `src/blocks-native`.
- Vitest aliases `react-native`, `react-native-paper` and `react-native-svg` to stand-ins in `src/test/mocks/`; those stand-ins are never built into `dist/`.

## Verified
- `pnpm exec vitest run src/exports.test.ts`: 4 passed in 1 file.
- `pnpm typecheck`: exit 0.

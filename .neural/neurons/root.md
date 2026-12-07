# Neurons · .

refreshed 2026-12-07 · c971fc643eb1

- The repo root is the npm package `@tactical-agent-neural-knowledge/sdk`; `package.json` has no `workspaces` field, and `pnpm-workspace.yaml` holds only pnpm 11 settings.
- `pnpm check` is the local gate: `pnpm lint && pnpm typecheck && pnpm test && pnpm build && git diff --exit-code --stat dist/` (`package.json` scripts.check).
- The CI gate is TANK's checks in `.tank/checks.yaml`, not a GitHub workflow; `CLAUDE.md` names the `dist/` diff as part of the same gate.
- `dist/` is committed and consumed as a git dependency by `web`, `mobile` and `agent-runner`; `build` is `rm -rf dist && tsc -p tsconfig.build.json` (`package.json`).
- `src/contracts/VERSION` pins the vendored contracts sha `cb258d0724aac7b87e794936527b7b35614b2f92`; bump it only through `pnpm sync-contracts <sha>`.
- Engines want `node >=24` (`package.json`); a local node 22 install warns "Unsupported engine" but runs.
- `tsconfig.json` is strict with `noUncheckedIndexedAccess`, `noUnusedLocals`, `verbatimModuleSyntax` and `module: NodeNext`.
- `vitest.config.ts` aliases `react-native`, `react-native-paper` and `react-native-svg` to `src/test/mocks/` and runs `src/blocks-web/**` under jsdom.
- Peer dependencies are optional (`CLAUDE.md`); a non-optional peer that the client subpath drags into node or mobile is a listed prohibition.
- Trap: a full `pnpm vitest run` runs for several minutes here and a 2-minute shell timeout kills it; run one test file while developing and run the whole suite in the background.

## Verified
- At c971fc643eb1 on node v22.23.5 (engines want 24): `pnpm lint` exit 0 with 4 warnings; `pnpm typecheck` exit 0; `pnpm vitest run` 544 of 544 tests in 59 files passed.

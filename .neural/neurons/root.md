# Neurons · .

refreshed 2026-11-30 · 054de3c1e91d

- The repo root is the npm package `@tactical-agent-neural-knowledge/sdk`; `package.json` has no `workspaces` field, and `pnpm-workspace.yaml` holds only pnpm 11 settings (`allowBuilds` for esbuild, `overrides` for tinypool and shell-quote).
- `pnpm check` is the local gate: `pnpm lint && pnpm typecheck && pnpm test && pnpm build && git diff --exit-code --stat dist/` (`package.json` scripts.check).
- The CI gate is TANK's checks in `.tank/checks.yaml`, not a GitHub workflow; its `check` job runs `pnpm install --frozen-lockfile`, lint, typecheck and test, and `CLAUDE.md` names the `dist/` diff as part of the same gate.
- `dist/` is committed and consumed as a git dependency by `web`, `mobile` and `agent-runner`; `build` is `rm -rf dist && tsc -p tsconfig.build.json` (`package.json`).
- `src/contracts/VERSION` pins the vendored contracts sha `fd390f9d9076bad8c1ea9de9aa99defcbcaf320a`; bump it only through `pnpm sync-contracts <sha>`.
- `sideEffects: false` and `files: ["dist", "fixtures", "src"]` in `package.json`: source ships alongside `dist/`.
- Engines say `node >=24` (`package.json`); a local node 22 install warns "Unsupported engine" but runs.
- `tsconfig.json` is strict with `noUncheckedIndexedAccess`, `noUnusedLocals`, `verbatimModuleSyntax` and `module: NodeNext`.
- `vitest.config.ts` aliases `react-native`, `react-native-paper` and `react-native-svg` to `src/test/mocks/`, and runs `src/blocks-web/**` under jsdom.
- Peer dependencies are optional (`CLAUDE.md`, Purpose + stack); a non-optional peer that the client subpath drags into node or mobile is a listed prohibition.

## Verified
- At 054de3c1e91d on node v22.23.5 (engines want 24): `pnpm install --frozen-lockfile` passed; `pnpm lint` exit 0 with 4 warnings (warnings do not fail it); `pnpm typecheck` exit 0; `pnpm vitest run` 470 of 470 passed.

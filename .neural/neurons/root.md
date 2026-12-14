# Neurons · .

refreshed 2026-12-14 · 4336aa3b3e61

- The repo root is the npm package `@tactical-agent-neural-knowledge/sdk`; `package.json` has no `workspaces` field, and `pnpm-workspace.yaml` holds only pnpm 11 settings (`allowBuilds` for esbuild, `overrides` for tinypool and shell-quote).
- `pnpm check` is the local gate: `pnpm lint && pnpm typecheck && pnpm test && pnpm build && git diff --exit-code --stat dist/` (`package.json` scripts.check).
- The CI gate is TANK's checks in `.tank/checks.yaml`, not a GitHub workflow; its `check` job runs `pnpm install --frozen-lockfile`, lint, typecheck, test, build and the `dist/` diff.
- `dist/` is committed and consumed as a git dependency by `web`, `mobile` and `agent-runner`; `build` is `rm -rf dist && tsc -p tsconfig.build.json` (`package.json`).
- `src/contracts/VERSION` pins the vendored contracts sha `8af1dd3a7b7a958f0d0418b3ad38ec3835aed8d5`; bump it only through `pnpm sync-contracts <sha>`.
- Engines want `node >=24` (`package.json`); a local node 22 install warns "Unsupported engine" but runs the gate commands.
- `package.json` exports carry `types`, `import` and `default` for each subpath; `./contracts/*` and `./fixtures/*` map by wildcard, and `./package.json` is exported.
- `tsconfig.json` is strict with `noUncheckedIndexedAccess`, `noUnusedLocals`, `verbatimModuleSyntax` and `module: NodeNext`.
- `vitest.config.ts` aliases `react-native`, `react-native-paper` and `react-native-svg` to `src/test/mocks/` and runs `src/blocks-web/**` under jsdom.
- Peer dependencies are optional (`CLAUDE.md`); a non-optional peer that the client subpath drags into node or mobile is a listed prohibition.
- Trap: a full `pnpm vitest run` takes several minutes and a 2-minute shell timeout kills it; run one test file while developing and run the whole suite in the background.

## Verified
- At 4336aa3b3e61 on node v22.23.5 (engines want 24): `pnpm lint` exit 0 with 4 warnings; `pnpm typecheck` exit 0; `pnpm vitest run src/client/guest.test.ts src/client/guide.test.ts src/blocks/runTone.test.ts` 29 of 29 passed.

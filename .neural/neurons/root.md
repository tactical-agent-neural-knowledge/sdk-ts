# Neurons · .

refreshed 2026-12-28 · 8905dabc3a21

- The repo root is the npm package `@tactical-agent-neural-knowledge/sdk`; `package.json` declares the subpaths in `exports` (`.`, `./react`, `./topo`, `./design`, `./blocks`, `./blocks-web`, `./blocks-native`, `./contracts`, `./contracts/*`, `./fixtures/*`, `./package.json`).
- `pnpm check` is the local gate: `pnpm lint && pnpm typecheck && pnpm test && pnpm build && git diff --exit-code --stat dist/` (`package.json` scripts.check).
- The CI gate is TANK's checks in `.tank/checks.yaml`, not a GitHub workflow; its single `check` job runs `pnpm install --frozen-lockfile`, lint, typecheck, test, build, then `git diff --exit-code --stat dist/` and a clean `git status --porcelain dist/`.
- `dist/` is committed and consumed as a git dependency by `web`, `mobile` and `agent-runner`; `build` is `rm -rf dist && tsc -p tsconfig.build.json`, so rebuild with `pnpm build` and never edit `dist/` by hand.
- `src/contracts/VERSION` pins the vendored contracts sha `07adb0b53a011bd21d7e902da3ba12ec709e997f`; bump it only through `pnpm sync-contracts <sha>`.
- `tsconfig.json` is strict with `noUncheckedIndexedAccess`, `noUnusedLocals`, `verbatimModuleSyntax` and `module: NodeNext`; ESM only.
- `biome.json` drives `pnpm lint` (`biome check .`); there is no ESLint or Prettier in this repo. `pnpm lint` exits 0 with 4 warnings and no errors.
- `vitest.config.ts` aliases `react-native`, `react-native-paper` and `react-native-svg` to `src/test/mocks/`, and runs `src/blocks-web/**` under jsdom; tests are picked up from `src/**/*.test.ts(x)`.
- `engines.node` is `>=24`; a shell on Node 22 prints "Unsupported engine" but `pnpm lint` and `pnpm typecheck` still run, so check the Node version before reading a failure as a code problem.
- `pnpm-workspace.yaml` holds pnpm 11 settings only (`allowBuilds` for esbuild, `overrides` for tinypool and shell-quote), not a workspace; `package.json` has no `workspaces` field.
- `CLAUDE.md` lists the hard prohibitions: no hand edits of `dist/` or `src/contracts/tank/`, no `react-native` import outside `src/blocks-native`, no `link:`/`file:` deps in a PR.

## Verified
- `pnpm lint` (biome check .): exit 0, 4 warnings, no errors.
- `pnpm typecheck` (tsc -p tsconfig.json --noEmit): exit 0.
- `pnpm exec vitest run src/exports.test.ts`: run in this refresh.

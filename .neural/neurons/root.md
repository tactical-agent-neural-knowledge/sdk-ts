# Neurons · .

refreshed 2026-12-21 · 1b0e147b766f

- The repo root is the npm package `@tactical-agent-neural-knowledge/sdk`; `package.json` declares the subpaths in `exports` (`.`, `./react`, `./topo`, `./design`, `./blocks`, `./blocks-web`, `./blocks-native`, `./contracts`, `./contracts/*`, `./fixtures/*`, `./package.json`).
- `pnpm check` is the local gate: `pnpm lint && pnpm typecheck && pnpm test && pnpm build && git diff --exit-code --stat dist/` (`package.json` scripts.check).
- The CI gate is TANK's checks in `.tank/checks.yaml`, not a GitHub workflow; its single `check` job runs `pnpm install --frozen-lockfile`, lint, typecheck, test, build, then `git diff --exit-code --stat dist/` and a clean `git status --porcelain dist/`.
- `dist/` is committed and consumed as a git dependency by `web`, `mobile` and `agent-runner`; `build` is `rm -rf dist && tsc -p tsconfig.build.json`, so rebuild with `pnpm build` and never edit `dist/` by hand.
- `src/contracts/VERSION` pins the vendored contracts sha `3fb3574257cce56e401ca48beb25bbe6d5ead529`; bump it only through `pnpm sync-contracts <sha>`.
- `tsconfig.json` is strict with `noUncheckedIndexedAccess`, `noUnusedLocals`, `verbatimModuleSyntax` and `module: NodeNext`; ESM only.
- `biome.json` drives `pnpm lint` (`biome check .`); there is no ESLint or Prettier in this repo. `pnpm lint` exits 0 with 4 warnings and no errors.
- `vitest.config.ts` aliases `react-native`, `react-native-paper` and `react-native-svg` to `src/test/mocks/`, and runs `src/blocks-web/**` under jsdom; tests are picked up from `src/**/*.test.ts(x)`.
- `engines.node` is `>=24`; `pnpm-workspace.yaml` holds pnpm settings, not a workspace, and `package.json` has no `workspaces` field.
- `CLAUDE.md` lists the hard prohibitions: no hand edits of `dist/` or `src/contracts/tank/`, no `react-native` import outside `src/blocks-native`, no `link:`/`file:` deps in a PR.

## Verified
- `pnpm lint` (biome check .): exit 0, 4 warnings, no errors.
- `pnpm exec vitest run src/exports.test.ts src/client/guide.test.ts src/react/history.test.ts src/blocks/runTone.test.ts`: 33 passed.
- `pnpm exec vitest run src/client/guide.test.ts src/react/hooks.test.tsx src/topo`: 41 passed.

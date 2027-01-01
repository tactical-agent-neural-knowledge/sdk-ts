# Neurons · src/contracts

refreshed 2026-12-28 · 8905dabc3a21

- `src/contracts/VERSION` pins the vendored sha `07adb0b53a011bd21d7e902da3ba12ec709e997f`; the generated tree under `src/contracts/tank/<pkg>/v1/*_pb.ts` must match it.
- Never edit `src/contracts/tank/` by hand; the change is `pnpm sync-contracts <sha>` (see `.neural/neurons/scripts.md`).
- `src/contracts/index.ts` is the namespaced barrel (`export * as agent from "./tank/agent/v1/agent_pb.js"`, and so on); it is hand-maintained because the sync script does not rewrite it, and it is what keeps same-named messages in different packages from colliding.
- Each vendored package also has a flat shim `src/contracts/<pkg>.ts` (for example `access.ts`, `agentops.ts`, `editor.ts`) that re-exports its `_pb.js`; the `./contracts/*` export resolves to these.
- `src/contracts/guestSharedAsset.test.ts` is a test that sits beside the shims rather than a generated file.
- The store's message types are the `@bufbuild/protobuf` v2 shapes from these files; do not add a parallel DTO next to them (`src/blocks/types.ts` re-exports the blocks types for the same reason).

## Verified
- `pnpm typecheck`: exit 0 with the vendored tree at `07adb0b53a01`.

## Learned in runs
- scripts/sync-contracts.sh writes the src/contracts/*.ts barrels unsorted and the formatter then sorts their exports, so dist must be rebuilt (rm -rf dist && npx tsc -p tsconfig.build.json) after formatting or the "dist is current" check fails. (learned 2027-01-01, run 397500056223593277)

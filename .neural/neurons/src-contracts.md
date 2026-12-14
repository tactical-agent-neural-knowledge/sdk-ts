# Neurons · src/contracts

refreshed 2026-12-14 · 4336aa3b3e61

- `src/contracts/VERSION` pins the vendored sha `8af1dd3a7b7a958f0d0418b3ad38ec3835aed8d5`; `tank/**` changes only through `pnpm sync-contracts <sha>` (`scripts/sync-contracts.sh`).
- `src/contracts/index.ts` is the namespaced barrel: `calendar` (line 9), `guide` (line 15) and `thinktank` (line 25) are namespace re-exports of their `*_pb.js` files.
- The thinktank namespace carries the guest surface: `GuestService` (`tank/thinktank/v1/thinktank_pb.ts`, generated from `tank.thinktank.v1.GuestService`) is the service `src/client/guest.ts` calls.
- Generated `*_pb.ts` files export `@bufbuild/protobuf` v2 `*Schema` values and message types; use them, never a parallel DTO.
- A sync rewrites many generated files at once; read the `VERSION` diff and the shim files first.
- Hand edits under `tank/**` are overwritten by the next sync (`CLAUDE.md`, hard prohibitions).
- `src/contracts/appTheme.test.ts` guards the app theme contract; `thinktankLive.test.ts` and `thinktankDebrief.test.ts` sit beside the namespace they check.
- Trap: `dist/` is committed and CI diffs it, so a contracts-only change still needs `pnpm build` and the rebuilt `dist/` in the same commit.

## Verified
- At 4336aa3b3e61 on node v22.23.5: `pnpm lint` exit 0; `pnpm typecheck` exit 0.

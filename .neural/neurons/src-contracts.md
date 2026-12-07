# Neurons · src/contracts

refreshed 2026-12-07 · c971fc643eb1

- `src/contracts/VERSION` pins the vendored sha `cb258d0724aac7b87e794936527b7b35614b2f92`; `tank/**` changes only through `pnpm sync-contracts <sha>` (`scripts/sync-contracts.sh`).
- Newly vendored namespaces: `tank/guide/v1` (`guide_pb.ts`), `tank/calendar/v1` and `tank/thinktank/v1`; the flat shims `src/contracts/guide.ts`, `calendar.ts` and `thinktank.ts` re-export them.
- `src/contracts/index.ts` is the namespaced barrel; `src/contracts/appTheme.test.ts` guards the app theme contract.
- Generated `*_pb.ts` files export `@bufbuild/protobuf` v2 `*Schema` values and message types; use them, never a parallel DTO.
- A sync rewrites many generated files at once; read the `VERSION` diff and the shim files first.
- Hand edits under `tank/**` are overwritten by the next sync (`CLAUDE.md`, hard prohibitions).
- Trap: `dist/` is committed and CI diffs it, so a contracts-only change still needs `pnpm build` and the rebuilt `dist/` in the same commit.

## Verified
- At c971fc643eb1 on node v22.23.5: `pnpm lint` exit 0; `pnpm typecheck` exit 0; `pnpm vitest run` 544 of 544 passed.

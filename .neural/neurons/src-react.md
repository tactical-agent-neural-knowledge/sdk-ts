# Neurons · src/react

refreshed 2026-11-30 · 054de3c1e91d

- `src/react/index.tsx` (about 945 lines) is the whole subpath; `TankProvider` (line 90) starts the client in an effect unless `autoStart={false}` (default `true`, line 90; effect guard at line 96).
- Every hook goes through the private `useCtx()` (line 105), so a hook used outside `TankProvider` fails there, not deeper in.
- `useTankSelector(select)` (line 116) is the generic store subscription; the named hooks are thin selectors over it.
- `PresenceRegistry` (line 51) ref-counts every presence set and batches the subscribe, so separate lists do not each open a subscription.
- Notifications, runs, files and agent status come from the store: `useRuns` (line 683), `useAgentStatus` (line 693) and `useFile`; no hook keeps a side store.
- Agent output per thread: `useAgentStream` (line 700) returns the stream entry for a thread root or channel.
- Run hooks: `useRun` (line 572) and `useThreadRun` (line 587) take `{ load }` to fetch on demand; `useTreadPlan` (line 625) reads the plan ledger for a channel.
- `history.ts` `recentOwn` (line 10) and `recallStep` (line 43) implement composer recall (up arrow): own real messages only.
- Tests: `hooks.test.tsx`, `index.test.tsx`, `taskAccess.test.tsx` and `history.test.ts`; the provider tests pass `autoStart={false}` so no socket opens.

## Verified
- At 054de3c1e91d on node v22.23.5: `pnpm vitest run` 470 of 470 passed (whole repo, includes these hook tests); `pnpm typecheck` exit 0.

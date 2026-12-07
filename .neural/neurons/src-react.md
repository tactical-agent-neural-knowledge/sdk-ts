# Neurons · src/react

refreshed 2026-12-07 · c971fc643eb1

- `TankProvider` (`src/react/index.tsx` line 101) is the one place the client is provided; `useTank()` (line 122) returns it.
- `useTankSelector(select)` (line 199) subscribes to a slice of the store; prefer it to reading the whole state.
- `useSidebarLayout(workspaceId)` (line 148) returns the layout and its edit functions; each edit goes through the pure functions in `src/client/sidebarLayout.ts` and is saved by the client.
- Topo hooks: `useTopoVisibility` (line 240), `useTopoMarks` (line 328) and `useWaitingOn` (line 370); message hooks: `useMessages` (line 424), `useThread` (line 475) and `useUnreads` (line 489).
- `useNotifications` (line 556) reads the store-owned notification list; the store, not the hook, decides what is unread.
- `src/react/history.ts` holds the recall helpers (`recallStep`, `recentOwn`, `noRecall`), re-exported from `index.tsx`.

## Verified
- At c971fc643eb1 on node v22.23.5: `pnpm lint` exit 0; `pnpm typecheck` exit 0; `pnpm vitest run` 544 of 544 passed.

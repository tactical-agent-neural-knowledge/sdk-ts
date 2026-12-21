# Neurons · src/react

refreshed 2026-12-21 · 1b0e147b766f

- `src/react/index.tsx` is the whole public surface of `./react`; `TankProvider` (line 107) puts a `TankClient` in context and `useTank` (line 128) reads it.
- `useTankSelector` (line 275) is the base hook: it reads `TankStore` with `useSyncExternalStore`; the feature hooks (`useMessages` 500, `useNotifications` 632, `useRun` 742, `useThreadRun` 757) are thin selectors over it.
- Sidebar and channel-group hooks (`useSidebarLayout` 154, `useWorkspaceChannelGroups` 225) return an API object for one workspace's layout.
- Topo hooks (`useTopoVisibility` 316, `useTopoMarks` 404) feed `./topo` visibility and marks into React; `useWaitingOn` (446) takes a direction argument.
- `useRun` and `useThreadRun` use `isTerminalRunState` from `../blocks/runTone.js`, so a run's end state means the same thing in the renderers and the hooks.
- `src/react/history.ts` holds the recall helpers (`recallStep`, `recentOwn`, `noRecall`) that `index.tsx` re-exports at line 65.
- `useTreadPlan` (795) and `useEntitlements` (722) are hooks whose tests live in `index.test.tsx`; read them before changing the store shape they depend on.

## Verified
- `pnpm exec vitest run src/react/hooks.test.tsx` ran as part of the 41 passed (`src/client/guide.test.ts`, `src/react/hooks.test.tsx`, `src/topo`).
- `pnpm exec vitest run src/react/history.test.ts` ran as part of the 33 passed.

# Neurons · src/client

refreshed 2026-12-21 · 1b0e147b766f

- `src/client/client.ts` `TankClient` (class at line 353) is the one entry point apps use; `createTankClient` at line 2263 builds it from `TankClientOptions`.
- Apps never dispatch raw store actions: `sendMessage`, `updateMessage`, `deleteMessage`, `joinChannel`, `leaveChannel`, `createChannel`, `setGoal`, `invite`, `markThreadRead` and `startProductTrial` update the store optimistically and roll back on error.
- `src/client/store.ts` owns the state: `TankState` (line 189), `initialState` (275) and the `Action` union (315); `AGENT_STATUS_TTL_MS` is 30 s (line 273) and `TYPING_TTL_MS` is 5 s (line 271).
- Notifications, agent runs (`runsById`, `runsByThread`), files (`filesById`) and thread read state (`threadReadStates`) live in the store, so web and mobile keep no side stores.
- `src/client/realtime.ts` `RealtimeClient` (line 145) owns the websocket session; its "back online" signal is injected through `OnlineSignal` (line 103), defaulting to `browserOnlineSignal` (line 106).
- `src/client/upload.ts` `putUpload` (line 85) does the PUT with XHR progress and a fetch fallback; `UploadError` (line 43) is the error class it defines.
- `src/client/storage.ts` defines `TankStorage` as a string key/value store; `MemoryStorage` is for tests, `storage-idb.ts` `IndexedDbStorage` is for web.
- `src/client/guide.ts` holds the Guide words (`GUIDE_WORDS`, line 29) and `TANK_APP_ID` (`"tank"`, line 85); `src/client/models.ts` holds the Neural model choices.
- Tests sit beside the code (about 42 `*.test.ts` files); the store and client tests live in `store.test.ts` and `client.test.ts`.

## Verified
- `pnpm exec vitest run src/client/guide.test.ts src/react/hooks.test.tsx src/topo`: 41 passed.
- `pnpm exec vitest run src/client/guide.test.ts` (with `src/exports.test.ts`, `src/react/history.test.ts`, `src/blocks/runTone.test.ts`): part of the 33 passed.

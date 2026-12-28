# Neurons · src/client

refreshed 2026-12-28 · 8905dabc3a21

- `src/client/index.ts` is the barrel for the `.` subpath; it re-exports `TankClient`, `createTankClient` and the option types from `client.ts`, plus the helper modules (receipts, reactions, codefile, capture and others). Add new public names there, not in the consumers.
- `src/client/client.ts` holds `class TankClient` (line 355) and the factory `createTankClient` (line 2274); `channelOfSubject` (line 2279) is the one place that maps a subject to its channel.
- `src/client/store.ts` owns the state: `TankState` (line 189), the closed `Action` union (line 315) and `initialState()` (line 275). Apps never dispatch raw actions; the client helpers update the store optimistically and roll back on error.
- Time-based state in the store has fixed TTLs: `TYPING_TTL_MS` is 5 s (line 271) and `AGENT_STATUS_TTL_MS` is 30 s (line 273); change them there, not in renderers.
- Keys for the store maps are built by helpers in `store.ts`: `preparationKey` (line 166), `threadLiveStreamKey` (line 267), `typingKey` (line 762), `notificationPagingKey` (line 478); use them rather than concatenating strings.
- `src/client/upload.ts` holds `putUpload` (line 85), which PUTs with XHR for progress and falls back to fetch; `UploadError` (line 43) is the error type it throws. `uploadFile` in the client runs CreateUpload, then this PUT, then CompleteUpload.
- `src/client/storage.ts` is the `TankStorage` string key/value interface; `storage-idb.ts` is the IndexedDB adapter used on web. Mobile supplies SQLite and tests use memory.
- Message bodies (`text`) live only in the store; no logging of them anywhere in `src/client`.
- `src/client/realtime.ts` and `transport.ts` are the Connect and realtime layers; the "back online" signal is injected through `realtime.onlineSignal`, so tests should inject it rather than rely on the browser.
- Tests for each helper sit beside it (for example `store.test.ts` and `client.test.ts`); run the single file you change, not the whole folder.

## Verified
- `pnpm typecheck`: exit 0 across the whole package in this refresh.

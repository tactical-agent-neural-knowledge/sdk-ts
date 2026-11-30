# Neurons · src/client

refreshed 2026-11-30 · 054de3c1e91d

- `createTankClient(opts)` (`client.ts` line 1955) is the entry point; all methods live on the `TankClient` class (line 313, file about 1,975 lines), and `index.ts` is the barrel for the `.` subpath.
- Apps never dispatch raw store actions: `sendMessage`, `updateMessage`, `deleteMessage`, `joinChannel`, `leaveChannel`, `createChannel`, `setGoal`, `invite` and `markThreadRead` update the store optimistically and roll back on error (`CLAUDE.md`, decided list).
- `sendMessage` mints the UUIDv7 `clientMsgId` at `client.ts` line 760 with `uuidv7(this.now(), this.randomBytes)`; `randomBytes` is injectable (option at line 120, default at line 373); the id generator is `src/client/uuidv7.ts` line 40.
- Send retries are capped by `MAX_SEND_ATTEMPTS` (6, `client.ts` line 291) with `SEND_TIMEOUT_MS` (15 s, line 293).
- Trap: a persisted store is a first paint, not a sync point; the first open of a channel goes through `loadChannelTail` (`client.ts` line 689, reached at line 642) so it takes the newest page instead of paging before a stale row.
- Thread live output is per thread: `setThreadLiveStream` (line 523) and `refreshAgentStreamTail` (line 501) drive it; the store key is `threadLiveStreamKey(channelId, threadRootId)` (`store.ts` line 255).
- `store.ts` is the only state: `reduce(state, action)` (line 747) is the one transition function, `envelopeToActions` (line 1488) turns gateway envelopes into actions, `TankState` (line 182) holds every slice, and `AGENT_STATUS_TTL_MS` (30 s, line 261) expires agent status.
- `EventPayload` (`store.ts` line 1477) is a closed union; an unrecognised event arrives as `{ $typeName: "unknown", typeUrl, value }` (`CLAUDE.md`, decided list), so `switch` narrowing keeps working.
- `realtime.ts` `RealtimeClient` (line 145) takes an injectable `onlineSignal` (type at line 99, default `browserOnlineSignal` at line 106).
- Storage is string key/value through `TankStorage`: `MemoryStorage` (`storage.ts` line 17) for tests, `IndexedDbStorage` (`storage-idb.ts` line 16) for web; `storageKeys` (`storage.ts` line 36) names every key.
- `upload.ts` PUTs to the presigned URL with XHR progress (`XMLHttpRequest` option at line 38) and a fetch fallback; failures throw `UploadError` (line 43).
- Tests: `client.test.ts`, `realtime.test.ts`, `thread-live-stream.test.ts` and `helpers.test.ts` (upload) drive the client through the fake gateway in `src/test/fake-gateway.ts`.

## Verified
- At 054de3c1e91d on node v22.23.5: `pnpm vitest run` 470 of 470 passed (whole repo, includes the src/client tests); `pnpm typecheck` exit 0.

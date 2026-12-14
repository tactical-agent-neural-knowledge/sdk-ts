# Neurons · src/client

refreshed 2026-12-14 · 4336aa3b3e61

- `createTankClient(opts)` (`client.ts` line 2105) is the entry point; every method lives on the `TankClient` class (line 334), and `index.ts` is the barrel for the `.` subpath.
- Apps never dispatch raw store actions: `sendMessage`, `updateMessage`, `deleteMessage`, `joinChannel`, `leaveChannel`, `createChannel`, `setGoal`, `invite` and `markThreadRead` update the store optimistically and roll back on error.
- `sendMessage` (line 809) mints the UUIDv7 `clientMsgId` at line 810 with `uuidv7(this.now(), this.randomBytes)`; `randomBytes` is injectable.
- Send retries are capped by `MAX_SEND_ATTEMPTS` (6, `client.ts` line 295) with `SEND_TIMEOUT_MS` (15 s, line 297).
- Trap: a persisted store is a first paint, not a sync point; the first open of a channel goes through `loadChannelTail` (line 724) so it takes the newest page instead of whatever was persisted.
- `store.ts` holds all state: `TankState` (line 186) is the shape, `reduce(state, action)` (line 765) is the one transition function, and `unpackEnvelope()` (line 1521) turns a gateway envelope into an event payload.
- `EventPayload` (`store.ts` line 1518) is a closed union; an unrecognised event arrives as `{ $typeName: "unknown", typeUrl, value }`, so `switch` narrowing keeps working.
- `setSidebarLayout()` (`client.ts` line 1239) saves only the sidebar field, so a stale preferences save cannot reset it; the header of `sidebarLayout.ts` records that the layout rolls back when the server refuses.
- `src/client/sidebarLayout.ts` is pure functions over `SidebarLayoutData` (`createGroup`, `renameGroup`, `deleteGroup`, `mergeGroups`, `moveChannel`, `toggleCollapsed`, `pruneLayout`); `MAX_CHANNEL_GROUPS` (30, line 21) and `MAX_GROUP_NAME` (40, line 22) are the limits, and `SIDEBAR_SECTIONS` (line 7) is the fixed section list.
- `src/client/guest.ts` is the client for a guest from outside the workspace: `createGuestClient()` sends no cookie and no Authorization header, since every call carries the token from the guest's emailed link (`guestTokenFromPath()`).
- `guest.ts` also parses and shapes guest invites: `parseGuestEmails()`, `guestInvites()`, `guestStateText()`; `GUEST_ADMISSION_POLL_MS` (2000) is the admission poll interval.
- `src/client/guide.ts` holds every Guide sentence in `GUIDE_WORDS` (line 29); the server decides the steps, and copy is changed only in that file (its header).
- `src/client/guide.ts` also does the placement arithmetic: `guideBox()` (line 242) and `guideRing()` (line 262) put a step's ring on the page; `getGuideSettings` (line 145) and `setGuideSettings` (line 150) persist guide preferences.
- `src/client/deploy.ts` holds `DEPLOY_COPY` (line 15), `RELEASE_SECRETS_COPY` (line 47), `releaseSecretNameOk()` (line 74) and the `ReleaseState` type (line 79).
- `src/client/uuidv7.ts` is `uuidv7(now, randomBytes)` (line 40) and `uuidv7Time()` (line 78); `cryptoRandomBytes` is the default source.

## Verified
- At 4336aa3b3e61 on node v22.23.5: `pnpm lint` exit 0; `pnpm typecheck` exit 0; `pnpm vitest run src/client/guest.test.ts src/client/guide.test.ts` passed.

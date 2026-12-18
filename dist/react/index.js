import { jsx as _jsx } from "react/jsx-runtime";
import { create } from "@bufbuild/protobuf";
import { Code, ConnectError } from "@connectrpc/connect";
import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState, useSyncExternalStore, } from "react";
import { isTerminalRunState } from "../blocks/runTone.js";
import { createGroup, deleteGroup, EMPTY_SIDEBAR_LAYOUT, mergeGroups, moveChannel, renameGroup, toggleCollapsed, } from "../client/sidebarLayout.js";
import { notificationPagingKey, } from "../client/store.js";
import { effectiveView, readyToCheckCount } from "../client/tasks.js";
import { cryptoRandomBytes, uuidv7 } from "../client/uuidv7.js";
import { PreferencesSchema, PreparationState, TopoPreferencesSchema, } from "../contracts/tank/workspace/v1/workspace_pb.js";
import { visibleMarkTypes } from "../topo/visibility.js";
import { recentOwn } from "./history.js";
export { noRecall, recallStep, recentOwn } from "./history.js";
/** Ref-counted union of every usePresence() set, so one gateway subscription covers all visible lists. */
class PresenceRegistry {
    client;
    counts = new Map();
    timer;
    constructor(client) {
        this.client = client;
    }
    add(ids) {
        for (const id of ids)
            this.counts.set(id, (this.counts.get(id) ?? 0) + 1);
        this.flush();
    }
    remove(ids) {
        for (const id of ids) {
            const n = (this.counts.get(id) ?? 0) - 1;
            if (n <= 0)
                this.counts.delete(id);
            else
                this.counts.set(id, n);
        }
        this.flush();
    }
    flush() {
        if (this.timer)
            return;
        this.timer = setTimeout(() => {
            this.timer = undefined;
            this.client.realtime.presenceSubscribe(Array.from(this.counts.keys()));
        }, 0);
    }
}
const TankContext = createContext(null);
export function TankProvider({ client, autoStart = true, children }) {
    const value = useMemo(() => ({ client, presence: new PresenceRegistry(client) }), [client]);
    useEffect(() => {
        if (!autoStart)
            return;
        void client.start();
        return () => {
            void client.stop();
        };
    }, [client, autoStart]);
    return _jsx(TankContext.Provider, { value: value, children: children });
}
function useCtx() {
    const ctx = useContext(TankContext);
    if (!ctx)
        throw new Error("TANK hooks must be used inside <TankProvider>");
    return ctx;
}
export function useTank() {
    return useCtx().client;
}
/**
 * How the person arranged their sidebar: channel groups and which sections are folded. Saved to
 * their account, so the phone and the laptop agree. Edits show at once and go back if the server
 * refuses; every edit is a read of the current layout, so two quick edits do not overwrite each other.
 */
export function useSidebarLayout(workspaceId) {
    const client = useTank();
    const subscribe = useCallback((fn) => client.onSidebarLayout(fn), [client]);
    const get = useCallback(() => client.sidebarLayout(workspaceId), [client, workspaceId]);
    const saved = useSyncExternalStore(subscribe, get, get);
    const [loaded, setLoaded] = useState(false);
    useEffect(() => {
        if (!workspaceId)
            return;
        let live = true;
        setLoaded(false);
        client
            .loadSidebarLayout(workspaceId)
            .catch(() => {
            // The sidebar still draws, ungrouped and unfolded.
        })
            .finally(() => {
            if (live)
                setLoaded(true);
        });
        return () => {
            live = false;
        };
    }, [client, workspaceId]);
    const layout = saved ?? EMPTY_SIDEBAR_LAYOUT;
    const edit = useCallback((fn) => client.editSidebarLayout(workspaceId, fn), [client, workspaceId]);
    return useMemo(() => ({
        layout,
        loading: !loaded && !saved,
        isCollapsed: (key) => layout.collapsed.includes(key),
        toggle: (key, collapsed) => edit((l) => toggleCollapsed(l, key, collapsed)),
        createGroup: async (name, channelIds = []) => {
            const id = uuidv7(Date.now(), cryptoRandomBytes);
            await edit((l) => createGroup(l, id, name, channelIds));
            return id;
        },
        renameGroup: (id, name) => edit((l) => renameGroup(l, id, name)),
        deleteGroup: (id) => edit((l) => deleteGroup(l, id)),
        mergeGroups: (fromId, intoId) => edit((l) => mergeGroups(l, fromId, intoId)),
        moveChannel: (channelId, groupId) => edit((l) => moveChannel(l, channelId, groupId)),
    }), [layout, loaded, saved, edit]);
}
const NO_GROUPS = [];
/**
 * The workspace's channel groups: arranged by its owners and admins, the same for everyone (each
 * sees only the channels they can see), and refreshed live when an admin changes them. Personal
 * groups (useSidebarLayout) show below them; folding a workspace group is personal and goes
 * through useSidebarLayout's toggle with the group's id.
 */
export function useWorkspaceChannelGroups(workspaceId) {
    const client = useTank();
    const subscribe = useCallback((fn) => client.onSidebarLayout(fn), [client]);
    const get = useCallback(() => client.workspaceChannelGroups(workspaceId), [client, workspaceId]);
    const saved = useSyncExternalStore(subscribe, get, get);
    const [loaded, setLoaded] = useState(false);
    useEffect(() => {
        if (!workspaceId)
            return;
        let live = true;
        setLoaded(false);
        client
            .loadWorkspaceChannelGroups(workspaceId)
            .catch(() => {
            // The sidebar still draws, with personal groups only.
        })
            .finally(() => {
            if (live)
                setLoaded(true);
        });
        return () => {
            live = false;
        };
    }, [client, workspaceId]);
    const groups = saved ?? NO_GROUPS;
    const edit = useCallback((fn) => client.editWorkspaceChannelGroups(workspaceId, (g) => fn({ groups: g, collapsed: [] }).groups), [client, workspaceId]);
    return useMemo(() => ({
        groups,
        loading: !loaded && !saved,
        createGroup: async (name, channelIds = []) => {
            const id = uuidv7(Date.now(), cryptoRandomBytes);
            await edit((l) => createGroup(l, id, name, channelIds));
            return id;
        },
        renameGroup: (id, name) => edit((l) => renameGroup(l, id, name)),
        deleteGroup: (id) => edit((l) => deleteGroup(l, id)),
        mergeGroups: (fromId, intoId) => edit((l) => mergeGroups(l, fromId, intoId)),
        moveChannel: (channelId, groupId) => edit((l) => moveChannel(l, channelId, groupId)),
    }), [groups, loaded, saved, edit]);
}
/** Subscribe to a memoized slice of the store. `select` must return a stable reference for unchanged input. */
export function useTankSelector(select) {
    const { client } = useCtx();
    const get = useCallback(() => select(client.store), [client, select]);
    return useSyncExternalStore(client.store.subscribe, get, get);
}
export function useConnectionState() {
    return useTankSelector(useCallback((s) => s.getState().connection, []));
}
export function useWorkspace(id) {
    return useTankSelector(useCallback((s) => s.getState().workspaces[id], [id]));
}
export function useChannels(workspaceId) {
    return useTankSelector(useCallback((s) => s.selectChannels(workspaceId), [workspaceId]));
}
export function useChannel(id) {
    return useTankSelector(useCallback((s) => s.getState().channels[id], [id]));
}
/**
 * The person's Topo preferences: which mark families to draw, and how the axis is scaled.
 *
 * Stored per workspace on the server rather than per device, so the strip looks the same on the
 * phone as on the laptop.
 *
 * Every write is read-modify-write: UpdatePreferences replaces the whole Preferences message, so
 * sending only the Topo part would quietly reset somebody's notification and theme settings.
 */
export function useTopoVisibility(workspaceId) {
    const client = useTank();
    const [prefs, setPrefs] = useState();
    const [loading, setLoading] = useState(true);
    useEffect(() => {
        if (!workspaceId)
            return;
        let live = true;
        client.workspaces
            .getPreferences({ workspaceId })
            .then((res) => {
            if (live) {
                setPrefs(res.preferences);
                setLoading(false);
            }
        })
            .catch(() => {
            // The strip still draws, on the defaults. Preferences failing to load is not a reason to
            // show somebody an empty map.
            if (live)
                setLoading(false);
        });
        return () => {
            live = false;
        };
    }, [client, workspaceId]);
    const save = useCallback(async (topo) => {
        const current = prefs ?? (await client.workspaces.getPreferences({ workspaceId })).preferences;
        // Built with create() rather than by spreading: a spread keeps the outer message's $typeName
        // while the nested object has none, and protobuf-es rejects that mix. The save then fails and
        // the toggle silently does nothing, which reads as the feature being broken.
        const merged = create(PreferencesSchema, {
            ...current,
            $typeName: undefined,
            topo: create(TopoPreferencesSchema, topo),
        });
        setPrefs(merged);
        const res = await client.workspaces.updatePreferences({ workspaceId, preferences: merged });
        setPrefs(res.preferences);
    }, [client, workspaceId, prefs]);
    const topo = prefs?.topo;
    const visible = useMemo(() => visibleMarkTypes(topo), [topo]);
    const toggle = useCallback(async (type) => {
        const next = new Set(visible);
        if (next.has(type))
            next.delete(type);
        else
            next.add(type);
        // configured flips on the first change, which is what lets "everything off" survive instead
        // of reading as "never chosen".
        await save({ configured: true, visible: [...next], timeAxis: topo?.timeAxis ?? false });
    }, [save, visible, topo]);
    const setTimeAxis = useCallback(async (on) => {
        await save({
            configured: topo?.configured ?? false,
            visible: topo?.visible ?? [...visible],
            timeAxis: on,
        });
    }, [save, visible, topo]);
    return { visible, timeAxis: topo?.timeAxis ?? false, loading, toggle, setTimeAxis };
}
/**
 * The marks for a channel's Topo strip.
 *
 * Refetches when the channel's `lastSeq` moves, which is the one signal that can add, move or
 * retire a derived mark — a new message, a new mention, or the read horizon advancing. Marks are
 * not in the normalized store, so this owns the small amount of state a strip needs. A stale
 * response from a channel the user has already left is dropped rather than rendered.
 */
export function useTopoMarks(channelId) {
    const client = useTank();
    const channel = useChannel(channelId);
    const seq = channel?.lastSeq ?? 0n;
    const [state, setState] = useState({ marks: [], lastSeq: 0n, loading: true });
    // biome-ignore lint/correctness/useExhaustiveDependencies: `seq` is the refetch trigger, not a read
    useEffect(() => {
        if (!channelId)
            return;
        let live = true;
        setState((s) => ({ ...s, loading: true }));
        client
            .listMarks(channelId)
            .then((r) => {
            if (live)
                setState({ marks: r.marks, lastSeq: r.lastSeq, loading: false });
        })
            .catch(() => {
            // A strip is an aid, not the conversation: if it cannot be drawn, the Tread still reads.
            if (live)
                setState({ marks: [], lastSeq: 0n, loading: false });
        });
        return () => {
            live = false;
        };
    }, [client, channelId, seq]);
    return state;
}
/**
 * One side of the waiting-on relationship: what is owed to you, or what you owe.
 *
 * Re-reads whenever a stored mark changes anywhere in the workspace. That is coarser than tracking
 * which mark moved, and deliberately so — the queues hold a handful of rows, and a wrong
 * invalidation rule here shows somebody an obligation they have already discharged.
 */
export function useWaitingOn(workspaceId, direction) {
    const client = useTank();
    const [items, setItems] = useState([]);
    const [loading, setLoading] = useState(true);
    const [nonce, setNonce] = useState(0);
    const reload = useCallback(() => setNonce((n) => n + 1), []);
    // biome-ignore lint/correctness/useExhaustiveDependencies: `nonce` is the refetch trigger
    useEffect(() => {
        if (!workspaceId)
            return;
        let live = true;
        setLoading(true);
        client.topo
            .listWaitingOn({ workspaceId, direction })
            .then((res) => {
            if (live) {
                setItems(res.items);
                setLoading(false);
            }
        })
            .catch(() => {
            if (live) {
                setItems([]);
                setLoading(false);
            }
        });
        return () => {
            live = false;
        };
    }, [client, workspaceId, direction, nonce]);
    // A mark changing anywhere means somebody's queue moved; the cheapest correct answer is a re-read.
    useEffect(() => client.onMarkUpdated(reload), [client, reload]);
    return { items, loading, reload };
}
/** Messages for a channel in channel_seq order (optimistic sends trail), with paging. */
export function useMessages(channelId, opts = {}) {
    const { client } = useCtx();
    const view = opts.view ?? true;
    const messages = useTankSelector(useCallback((s) => s.selectChannelMessages(channelId), [channelId]));
    const paging = useTankSelector(useCallback((s) => s.getState().channelPaging[channelId], [channelId]));
    const loadOlder = useCallback(() => client.loadChannel(channelId, {
        direction: "before",
        ...(opts.pageSize ? { limit: opts.pageSize } : {}),
    }), [client, channelId, opts.pageSize]);
    useEffect(() => {
        if (!view || !channelId)
            return;
        client.viewChannel(channelId);
        if (!client.store.getState().channelPaging[channelId]?.loaded)
            void loadOlder().catch(() => undefined);
        // Loaded earlier this session: ask for what was posted while this screen was closed.
        else
            void client.catchUpChannel(channelId).catch(() => undefined);
        return () => client.realtime.unsubscribe({ channelIds: [channelId] });
    }, [client, channelId, view, loadOlder]);
    return {
        messages,
        loading: paging?.loading ?? false,
        hasMoreBefore: paging?.loaded ? paging.hasMoreBefore : false,
        loadOlder,
    };
}
/**
 * Your own recent messages where you are typing, newest first: what the composer puts
 * back on ↑ so a message can be sent again. In a thread that is your replies there; in
 * a Tread, your messages in it. See recentOwn for what counts.
 */
export function useMyRecentMessages(channelId, threadRootId) {
    const me = useTankSelector(useCallback((s) => s.getState().me, []));
    const list = useTankSelector(useCallback((s) => threadRootId ? s.selectThread(threadRootId).replies : s.selectChannelMessages(channelId), [channelId, threadRootId]));
    return useMemo(() => recentOwn(list, me?.id), [list, me?.id]);
}
/** A thread's root and replies; subscribes and loads on mount. */
export function useThread(rootId, opts = {}) {
    const { client } = useCtx();
    const view = opts.view ?? true;
    const thread = useTankSelector(useCallback((s) => s.selectThread(rootId), [rootId]));
    useEffect(() => {
        if (!view || !rootId)
            return;
        client.viewThread(rootId);
        void client.loadThread(rootId).catch(() => undefined);
        return () => client.leaveThread(rootId);
    }, [client, rootId, view]);
    return thread;
}
/** Channel unreads for a workspace, with thread unreads counted separately in `threads` / `byThread`. */
export function useUnreads(workspaceId) {
    return useTankSelector(useCallback((s) => s.selectUnreads(workspaceId), [workspaceId]));
}
/** Read receipts for a Tread: user id → last read channel_seq. Load with `client.loadReadPositions`. */
export function useReadPositions(channelId) {
    return useTankSelector(useCallback((s) => s.selectReadPositions(channelId), [channelId]));
}
/** Read receipts for a thread: user id → last read thread_seq. */
export function useThreadReadPositions(rootId) {
    return useTankSelector(useCallback((s) => s.selectThreadReadPositions(rootId), [rootId]));
}
/** Unread replies in one thread (root reply_count minus my last read thread_seq). */
export function useThreadUnread(rootId) {
    return useTankSelector(useCallback((s) => s.selectThreadUnread(rootId), [rootId]));
}
/** Presence for a set of users; keeps the gateway presence subscription in sync while mounted. */
export function usePresence(userIds) {
    const { presence } = useCtx();
    const key = userIds.join(",");
    const stable = useMemo(() => key.split(",").filter(Boolean), [key]);
    useEffect(() => {
        presence.add(stable);
        return () => presence.remove(stable);
    }, [presence, stable]);
    return useTankSelector(useCallback((s) => s.selectPresence(stable), [stable]));
}
/** User ids currently typing in a channel (or thread), excluding me. */
export function useTyping(channelId, threadRootId = "") {
    return useTankSelector(useCallback((s) => s.selectTyping(channelId, threadRootId), [channelId, threadRootId]));
}
/** A list with more pages may simply not have reached the older unread rows yet. */
function hasMorePages(paging) {
    return paging?.loaded === true && paging.hasMore;
}
/** A workspace's notifications (unread or all), loading the first page on mount. */
export function useNotifications(workspaceId, opts = {}) {
    const { client } = useCtx();
    const unreadOnly = opts.unreadOnly ?? false;
    const load = opts.load ?? true;
    const mode = unreadOnly ? "unread" : "all";
    const notifications = useTankSelector(useCallback((s) => s.selectNotifications(workspaceId, unreadOnly), [workspaceId, unreadOnly]));
    const paging = useTankSelector(useCallback((s) => s.getState().notificationPaging[notificationPagingKey(workspaceId, mode)], [workspaceId, mode]));
    const loadMore = useCallback(() => {
        const cur = client.store.getState().notificationPaging[notificationPagingKey(workspaceId, mode)];
        if (cur?.loading || (cur?.loaded && !cur.hasMore))
            return Promise.resolve(undefined);
        return client.loadNotifications({
            workspaceId,
            unreadOnly,
            ...(cur?.loaded ? { cursor: cur.cursor } : {}),
            ...(opts.pageSize ? { limit: opts.pageSize } : {}),
        });
    }, [client, workspaceId, unreadOnly, mode, opts.pageSize]);
    const markRead = useCallback((ids) => client.markNotificationsRead(workspaceId, ids), [client, workspaceId]);
    // The first page again, from the server, whatever was loaded before.
    const refresh = useCallback(() => {
        const cur = client.store.getState().notificationPaging[notificationPagingKey(workspaceId, mode)];
        if (cur?.loading)
            return Promise.resolve(undefined);
        return client.loadNotifications({
            workspaceId,
            unreadOnly,
            ...(opts.pageSize ? { limit: opts.pageSize } : {}),
        });
    }, [client, workspaceId, unreadOnly, mode, opts.pageSize]);
    // Every time the list is shown, not only the first: a notification that arrived while
    // the socket was away (another account on the device, an app in the background) still
    // raised the badge through the bootstrap, and a list loaded once never fetched it, so
    // the badge said "2 unread" over an empty list (Robby, 2026-11-05).
    useEffect(() => {
        if (!load || !workspaceId)
            return;
        void refresh().catch(() => undefined);
    }, [load, workspaceId, refresh]);
    // And whenever the badge counts more unread rows than the list holds.
    const unreadCount = useTankSelector(useCallback((s) => s.getState().unreadNotificationCount[workspaceId] ?? 0, [workspaceId]));
    const heldUnread = notifications.filter((n) => n.readAt === undefined).length;
    // Once per count: a list with more pages may not have reached the older rows yet, and a
    // count the server still disagrees with after a refresh is not asked about again.
    const behind = load && unreadCount > heldUnread && !hasMorePages(paging);
    const askedFor = useRef(-1);
    useEffect(() => {
        if (!behind || askedFor.current === unreadCount)
            return;
        const t = setTimeout(() => {
            askedFor.current = unreadCount;
            void refresh().catch(() => undefined);
        }, 500);
        return () => clearTimeout(t);
    }, [behind, unreadCount, refresh]);
    return {
        notifications,
        loading: paging?.loading ?? false,
        hasMore: paging?.loaded ? paging.hasMore : false,
        loadMore,
        markRead,
        refresh,
    };
}
/** The workspace's unread notification badge (bootstrap count + live deltas). */
export function useUnreadNotificationCount(workspaceId) {
    return useTankSelector(useCallback((s) => s.getState().unreadNotificationCount[workspaceId] ?? 0, [workspaceId]));
}
// ---------------------------------------------------------------- entitlements
/**
 * What this workspace's plan allows. Absent until bootstrap lands, and absent from an older server,
 * so a caller treats `undefined` as "assume free and let the server decide" rather than unlocking.
 */
export function useEntitlements(workspaceId) {
    return useTankSelector(useCallback((s) => s.getState().entitlements[workspaceId], [workspaceId]));
}
// ---------------------------------------------------------------- setup
/**
 * Guide's tailored setup for this workspace: where the conversation stands, the pieces built so
 * far and the trials running. Undefined for a workspace that never went through setup (and until
 * bootstrap lands); it updates live as each `workspace_setup.updated` arrives.
 */
export function useWorkspaceSetup(workspaceId) {
    return useTankSelector(useCallback((s) => s.getState().setup[workspaceId], [workspaceId]));
}
// ---------------------------------------------------------------- agent runs
/** One run by id; fetched with `GetRun` on mount when the store does not have it. */
export function useRun(runId, opts = {}) {
    const { client } = useCtx();
    const load = opts.load ?? true;
    const run = useTankSelector(useCallback((s) => s.getState().runsById[runId], [runId]));
    useEffect(() => {
        if (!load || !runId || client.store.getState().runsById[runId])
            return;
        void client.getRun(runId).catch(() => undefined);
    }, [client, runId, load]);
    return run;
}
/**
 * The newest run in a thread; seeds from `ListRuns` on mount when none is known. `agent.run.updated`
 * is fanned out on the thread subject, so keep `useThread(rootId)` mounted for live updates.
 */
export function useThreadRun(rootId, opts = {}) {
    const { client } = useCtx();
    const load = opts.load ?? true;
    const run = useTankSelector(useCallback((s) => s.getState().runsByThread[rootId], [rootId]));
    useEffect(() => {
        if (!load || !rootId || client.store.getState().runsByThread[rootId])
            return;
        void client.listRuns({ threadRootId: rootId }).catch(() => undefined); // agent:read may be missing
    }, [client, rootId, load]);
    // A run chip spins while the run is live, so a missed agent.run.updated
    // leaves it spinning forever and lying about a run that finished minutes
    // ago. Realtime stays the fast path; this is the reconciliation that makes
    // the chip eventually honest. It stops as soon as the run is terminal.
    const live = run !== undefined && !isTerminalRunState(run.state);
    useEffect(() => {
        if (!load || !rootId || !live)
            return;
        const id = setInterval(() => {
            void client.listRuns({ threadRootId: rootId }).catch(() => undefined);
        }, RUN_REFRESH_MS);
        return () => clearInterval(id);
    }, [client, rootId, load, live]);
    return run;
}
/** How often a Tread's plan is re-read while a run in it is working: runs update it mid-run. */
const PLAN_REFRESH_MS = 60_000;
/**
 * The Tread's plan ledger, for the progress bar under the goal (Robby, 2026-10-25). Re-read
 * when a run in the Tread changes, and every minute while one is working; a Tread with no
 * plan has `plan` undefined.
 */
export function useTreadPlan(channelId) {
    const client = useTank();
    const runs = useTankSelector(useCallback((s) => Object.values(s.getState().runsById)
        .filter((r) => r.channelId === channelId)
        .map((r) => `${r.id}:${r.state}`)
        .sort()
        .join(","), [channelId]));
    const working = useTankSelector(useCallback((s) => Object.values(s.getState().runsById).some((r) => r.channelId === channelId && !isTerminalRunState(r.state)), [channelId]));
    const [plan, setPlan] = useState(undefined);
    const [loading, setLoading] = useState(true);
    const [tick, setTick] = useState(0);
    const reload = useCallback(() => setTick((t) => t + 1), []);
    // biome-ignore lint/correctness/useExhaustiveDependencies: `runs` and `tick` are refetch triggers
    useEffect(() => {
        if (!channelId)
            return;
        let live = true;
        client.agent
            .getTreadPlan({ channelId })
            .then((r) => {
            if (live) {
                setPlan(r.plan);
                setLoading(false);
            }
        })
            .catch(() => {
            // The bar is an aid; a Tread still reads without it.
            if (live)
                setLoading(false);
        });
        return () => {
            live = false;
        };
    }, [client, channelId, runs, tick]);
    useEffect(() => {
        if (!working)
            return;
        const t = setInterval(reload, PLAN_REFRESH_MS);
        return () => clearInterval(t);
    }, [working, reload]);
    return { plan, loading, reload };
}
/** How often a live run is re-fetched when no event has corrected it. */
const RUN_REFRESH_MS = 15_000;
/** Runs in a workspace, newest first (whatever `ListRuns` pages and events have put in the store). */
export function useRuns(workspaceId) {
    return useTankSelector(useCallback((s) => s.selectRuns(workspaceId), [workspaceId]));
}
/**
 * Whether a run has ended, by id: what `BlocksView`'s `isRunEnded` takes, so a card's Cancel
 * is not offered under a run that is over. A run the store does not know is not ended.
 */
export function useIsRunEnded() {
    const runs = useTankSelector(useCallback((s) => s.getState().runsById, []));
    return useCallback((runId) => {
        const r = runs[runId];
        return r !== undefined && isTerminalRunState(r.state);
    }, [runs]);
}
/** The whole thread root id → run map (stable reference); message lists index it per row. */
export function useRunsByThread() {
    return useTankSelector(useCallback((s) => s.getState().runsByThread, []));
}
/** The live `agent_status` frame for a thread root id (or channel id); `undefined` once it expires (30 s). */
export function useAgentStatus(threadRootIdOrChannelId) {
    return useTankSelector(useCallback((s) => s.selectAgentStatus(threadRootIdOrChannelId), [threadRootIdOrChannelId]));
}
/** The live agent output for a thread root id (or channel id): streamed text and status line; `undefined` when none is flowing. */
export function useAgentStream(threadRootIdOrChannelId) {
    return useTankSelector(useCallback((s) => s.selectAgentStream(threadRootIdOrChannelId), [threadRootIdOrChannelId]));
}
/** The live-output toggle for one thread (channel id plus thread root id), synced across the person's devices. */
export function useThreadLiveStream(channelId, threadRootId) {
    const client = useTank();
    const enabled = useTankSelector(useCallback((s) => s.selectThreadLiveStream(channelId, threadRootId), [channelId, threadRootId]));
    const workspaceId = useChannel(channelId)?.workspaceId ?? "";
    const setEnabled = useCallback((next) => client.setThreadLiveStream({ workspaceId, channelId, threadRootId, enabled: next }), [client, workspaceId, channelId, threadRootId]);
    return { enabled, setEnabled };
}
/** Every live `agent_status` frame in a channel (its threads included). */
export function useAgentStatuses(channelId) {
    return useTankSelector(useCallback((s) => s.selectAgentStatuses(channelId), [channelId]));
}
/**
 * The agent the server offers on this composer's draft (`threadRootId` empty = the channel
 * composer), or undefined. See `OFFER_COPY` and `withOfferedMention` in the client.
 */
export function useOffer(channelId, threadRootId) {
    return useTankSelector(useCallback((s) => s.selectOffer(channelId, threadRootId), [channelId, threadRootId]));
}
const NO_AGENT_IDS = [];
/**
 * The composer's early-run indicator. Shows while a preparation is PREPARING; READY, EXPIRED and
 * CANCELLED_* clear it. Flips to not preparing on its own when `expiresAt` passes.
 */
export function usePreparation(channelId, threadRootId) {
    const { client } = useCtx();
    const entry = useTankSelector(useCallback((s) => s.selectPreparation(channelId, threadRootId), [channelId, threadRootId]));
    const live = entry?.state === PreparationState.PREPARING;
    const expiresAt = entry?.expiresAt;
    useEffect(() => {
        if (!live || expiresAt === undefined)
            return;
        const timer = setTimeout(
        // A timer can fire a millisecond early; this one is for expiresAt, so never expire with an earlier clock.
        () => client.store.dispatch({ type: "preparation/expire", now: Math.max(Date.now(), expiresAt) }), Math.max(0, expiresAt - Date.now()));
        return () => clearTimeout(timer);
    }, [client, live, expiresAt]);
    return useMemo(() => ({
        state: entry?.state ?? PreparationState.UNSPECIFIED,
        isPreparing: live && (expiresAt === undefined || expiresAt > Date.now()),
        agentIds: entry?.agentIds ?? NO_AGENT_IDS,
        expiresAt,
    }), [entry, live, expiresAt]);
}
// ---------------------------------------------------------------- files
/** A file the store knows about (from an upload or a `file.ready` event). */
export function useFile(fileId) {
    return useTankSelector(useCallback((s) => s.getState().filesById[fileId], [fileId]));
}
/** The known `File`s a message references, in `file_ids` order. */
export function useMessageFiles(messageId) {
    return useTankSelector(useCallback((s) => s.selectMessageFiles(messageId), [messageId]));
}
export { TankStore } from "../client/store.js";
/**
 * Load tasks once per key and again whenever the gateway comes back (events missed while
 * away are not replayed for every Tread); task.changed events keep the store current between.
 */
function useTaskLoad(key, load) {
    const client = useTank();
    const connection = useConnectionState();
    const [loading, setLoading] = useState(true);
    const [hasAgent, setHasAgent] = useState(false);
    const [error, setError] = useState(false);
    const [tick, setTick] = useState(0);
    const reload = useCallback(() => setTick((t) => t + 1), []);
    const ready = connection === "ready";
    // biome-ignore lint/correctness/useExhaustiveDependencies: `tick` and `ready` are refetch triggers; `load` is keyed by `key`
    useEffect(() => {
        if (!key)
            return;
        let live = true;
        load(client)
            .then((r) => {
            if (!live)
                return;
            setHasAgent(r.hasAgent);
            setError(false);
            setLoading(false);
        })
            .catch(() => {
            if (!live)
                return;
            setError(true);
            setLoading(false);
        });
        return () => {
            live = false;
        };
    }, [client, key, tick, ready]);
    return { loading, hasAgent, error, reload };
}
/** One Tread's tasks, live (the strip in a Tread, both views). */
export function useTasks(workspaceId, channelId) {
    const tasks = useTankSelector(useCallback((s) => s.selectChannelTasks(channelId), [channelId]));
    const meta = useTaskLoad(channelId && workspaceId ? `${workspaceId}:${channelId}` : "", (c) => c.listTasks({ workspaceId, channelId }));
    return { tasks, ...meta };
}
/** Every task in every Tread the person can see, live (Command on Home). */
export function useWorkspaceTasks(workspaceId) {
    const tasks = useTankSelector(useCallback((s) => s.selectTasks(workspaceId), [workspaceId]));
    const meta = useTaskLoad(workspaceId ? `ws:${workspaceId}` : "", (c) => c.listTasks({ workspaceId }));
    const readyToCheck = useMemo(() => readyToCheckCount(tasks), [tasks]);
    return { tasks, readyToCheck, ...meta };
}
/** One task from the store, fetched when it is not there yet. */
export function useTask(taskId) {
    const client = useTank();
    const task = useTankSelector(useCallback((s) => s.getState().tasksById[taskId], [taskId]));
    const missing = !task;
    useEffect(() => {
        if (!taskId || !missing)
            return;
        void client.getTask(taskId).catch(() => undefined);
    }, [client, taskId, missing]);
    return task;
}
export function useTaskAccess(taskId) {
    const client = useTank();
    const task = useTankSelector(useCallback((s) => s.getState().tasksById[taskId], [taskId]));
    const [refused, setRefused] = useState(null);
    useEffect(() => {
        if (!taskId)
            return;
        let live = true;
        setRefused(null);
        client.getTask(taskId).catch((err) => {
            if (!live)
                return;
            const code = ConnectError.from(err).code;
            setRefused({
                id: taskId,
                state: code === Code.PermissionDenied ? "not_in_tread" : code === Code.NotFound ? "gone" : "error",
            });
        });
        return () => {
            live = false;
        };
    }, [client, taskId]);
    if (!taskId)
        return { state: "loading" };
    if (refused?.id === taskId)
        return { state: refused.state };
    if (task)
        return { state: "ready", task };
    return { state: "loading" };
}
/** The view this person reads a Tread in (their pick, else the Tread's default, else Builder). */
export function useChannelView(channelId) {
    const channel = useTankSelector(useCallback((s) => s.getState().channels[channelId], [channelId]));
    const readState = useTankSelector(useCallback((s) => s.getState().readStates[channelId], [channelId]));
    return effectiveView(channel, readState);
}

import { create, type MessageInitShape } from "@bufbuild/protobuf";
import { Code, ConnectError } from "@connectrpc/connect";
import {
  createContext,
  type ReactNode,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
  useSyncExternalStore,
} from "react";
import { isTerminalRunState } from "../blocks/runTone.js";
import type { TankClient } from "../client/client.js";
import {
  createGroup,
  deleteGroup,
  EMPTY_SIDEBAR_LAYOUT,
  mergeGroups,
  moveChannel,
  renameGroup,
  type SidebarGroup,
  type SidebarLayoutData,
  toggleCollapsed,
} from "../client/sidebarLayout.js";
import {
  type AgentStreamEntry,
  type ChannelPaging,
  type ConnectionState,
  type NotificationPaging,
  notificationPagingKey,
  type OfferEntry,
  type PendingMessage,
  type TankState,
  type TankStore,
  type ThreadView,
  type Unreads,
} from "../client/store.js";
import { effectiveView, readyToCheckCount } from "../client/tasks.js";
import { cryptoRandomBytes, uuidv7 } from "../client/uuidv7.js";
import type { Run, TreadPlan } from "../contracts/tank/agent/v1/agent_pb.js";
import type { Channel, ChannelView } from "../contracts/tank/channel/v1/channel_pb.js";
import type { AgentStatus } from "../contracts/tank/events/v1/events_pb.js";
import type { File } from "../contracts/tank/files/v1/files_pb.js";
import type { Message } from "../contracts/tank/message/v1/message_pb.js";
import type { Notification } from "../contracts/tank/notification/v1/notification_pb.js";
import type { Presence } from "../contracts/tank/presence/v1/presence_pb.js";
import type { Task } from "../contracts/tank/task/v1/task_pb.js";
import type { Mark, MarkType, WaitingDirection, WaitingOnItem } from "../contracts/tank/topo/v1/topo_pb.js";
import type {
  Entitlements,
  Preferences,
  Workspace,
  WorkspaceSetup,
} from "../contracts/tank/workspace/v1/workspace_pb.js";
import {
  PreferencesSchema,
  PreparationState,
  TopoPreferencesSchema,
} from "../contracts/tank/workspace/v1/workspace_pb.js";
import { visibleMarkTypes } from "../topo/visibility.js";
import { recentOwn } from "./history.js";

export { noRecall, type Recall, type RecallStep, recallStep, recentOwn } from "./history.js";

/** Ref-counted union of every usePresence() set, so one gateway subscription covers all visible lists. */
class PresenceRegistry {
  private counts = new Map<string, number>();
  private timer: ReturnType<typeof setTimeout> | undefined;
  constructor(private readonly client: TankClient) {}
  add(ids: readonly string[]): void {
    for (const id of ids) this.counts.set(id, (this.counts.get(id) ?? 0) + 1);
    this.flush();
  }
  remove(ids: readonly string[]): void {
    for (const id of ids) {
      const n = (this.counts.get(id) ?? 0) - 1;
      if (n <= 0) this.counts.delete(id);
      else this.counts.set(id, n);
    }
    this.flush();
  }
  private flush(): void {
    if (this.timer) return;
    this.timer = setTimeout(() => {
      this.timer = undefined;
      this.client.realtime.presenceSubscribe(Array.from(this.counts.keys()));
    }, 0);
  }
}

interface TankContextValue {
  client: TankClient;
  presence: PresenceRegistry;
}

const TankContext = createContext<TankContextValue | null>(null);

export interface TankProviderProps {
  client: TankClient;
  /** Call client.start() on mount and stop() on unmount. Default true. */
  autoStart?: boolean;
  children?: ReactNode;
}

export function TankProvider({ client, autoStart = true, children }: TankProviderProps) {
  const value = useMemo<TankContextValue>(
    () => ({ client, presence: new PresenceRegistry(client) }),
    [client],
  );
  useEffect(() => {
    if (!autoStart) return;
    void client.start();
    return () => {
      void client.stop();
    };
  }, [client, autoStart]);
  return <TankContext.Provider value={value}>{children}</TankContext.Provider>;
}

function useCtx(): TankContextValue {
  const ctx = useContext(TankContext);
  if (!ctx) throw new Error("TANK hooks must be used inside <TankProvider>");
  return ctx;
}

export function useTank(): TankClient {
  return useCtx().client;
}

export interface SidebarLayoutApi {
  layout: SidebarLayoutData;
  /** True until the saved layout has been read (if that fails, the sidebar shows the default). */
  loading: boolean;
  isCollapsed: (key: string) => boolean;
  toggle: (key: string, collapsed?: boolean) => Promise<void>;
  /** Makes a group (optionally holding channels) and resolves to its id. */
  createGroup: (name: string, channelIds?: readonly string[]) => Promise<string>;
  renameGroup: (id: string, name: string) => Promise<void>;
  /** Its channels go back to being ungrouped. */
  deleteGroup: (id: string) => Promise<void>;
  /** Every channel of `fromId` joins `intoId`; `fromId` goes away. */
  mergeGroups: (fromId: string, intoId: string) => Promise<void>;
  /** `null` takes the channel out of its group. */
  moveChannel: (channelId: string, groupId: string | null) => Promise<void>;
}

/**
 * How the person arranged their sidebar: channel groups and which sections are folded. Saved to
 * their account, so the phone and the laptop agree. Edits show at once and go back if the server
 * refuses; every edit is a read of the current layout, so two quick edits do not overwrite each other.
 */
export function useSidebarLayout(workspaceId: string): SidebarLayoutApi {
  const client = useTank();
  const subscribe = useCallback((fn: () => void) => client.onSidebarLayout(fn), [client]);
  const get = useCallback(() => client.sidebarLayout(workspaceId), [client, workspaceId]);
  const saved = useSyncExternalStore(subscribe, get, get);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    if (!workspaceId) return;
    let live = true;
    setLoaded(false);
    client
      .loadSidebarLayout(workspaceId)
      .catch(() => {
        // The sidebar still draws, ungrouped and unfolded.
      })
      .finally(() => {
        if (live) setLoaded(true);
      });
    return () => {
      live = false;
    };
  }, [client, workspaceId]);

  const layout = saved ?? EMPTY_SIDEBAR_LAYOUT;
  const edit = useCallback(
    (fn: (l: SidebarLayoutData) => SidebarLayoutData) => client.editSidebarLayout(workspaceId, fn),
    [client, workspaceId],
  );

  return useMemo<SidebarLayoutApi>(
    () => ({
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
    }),
    [layout, loaded, saved, edit],
  );
}

export interface WorkspaceGroupsApi {
  /** The workspace's own groups, shown to everyone above their personal groups. */
  groups: SidebarGroup[];
  loading: boolean;
  /** Owners and admins only; the server refuses anyone else. Resolves to the new group's id. */
  createGroup: (name: string, channelIds?: readonly string[]) => Promise<string>;
  renameGroup: (id: string, name: string) => Promise<void>;
  deleteGroup: (id: string) => Promise<void>;
  mergeGroups: (fromId: string, intoId: string) => Promise<void>;
  /** `null` takes the channel out of the workspace's groups. */
  moveChannel: (channelId: string, groupId: string | null) => Promise<void>;
}

const NO_GROUPS: SidebarGroup[] = [];

/**
 * The workspace's channel groups: arranged by its owners and admins, the same for everyone (each
 * sees only the channels they can see), and refreshed live when an admin changes them. Personal
 * groups (useSidebarLayout) show below them; folding a workspace group is personal and goes
 * through useSidebarLayout's toggle with the group's id.
 */
export function useWorkspaceChannelGroups(workspaceId: string): WorkspaceGroupsApi {
  const client = useTank();
  const subscribe = useCallback((fn: () => void) => client.onSidebarLayout(fn), [client]);
  const get = useCallback(() => client.workspaceChannelGroups(workspaceId), [client, workspaceId]);
  const saved = useSyncExternalStore(subscribe, get, get);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    if (!workspaceId) return;
    let live = true;
    setLoaded(false);
    client
      .loadWorkspaceChannelGroups(workspaceId)
      .catch(() => {
        // The sidebar still draws, with personal groups only.
      })
      .finally(() => {
        if (live) setLoaded(true);
      });
    return () => {
      live = false;
    };
  }, [client, workspaceId]);

  const groups = saved ?? NO_GROUPS;
  const edit = useCallback(
    (fn: (l: SidebarLayoutData) => SidebarLayoutData) =>
      client.editWorkspaceChannelGroups(workspaceId, (g) => fn({ groups: g, collapsed: [] }).groups),
    [client, workspaceId],
  );

  return useMemo<WorkspaceGroupsApi>(
    () => ({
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
    }),
    [groups, loaded, saved, edit],
  );
}

/** Subscribe to a memoized slice of the store. `select` must return a stable reference for unchanged input. */
export function useTankSelector<T>(select: (store: TankStore) => T): T {
  const { client } = useCtx();
  const get = useCallback(() => select(client.store), [client, select]);
  return useSyncExternalStore(client.store.subscribe, get, get);
}

export function useConnectionState(): ConnectionState {
  return useTankSelector(useCallback((s: TankStore) => s.getState().connection, []));
}

export function useWorkspace(id: string): Workspace | undefined {
  return useTankSelector(useCallback((s: TankStore) => s.getState().workspaces[id], [id]));
}

export function useChannels(workspaceId: string): Channel[] {
  return useTankSelector(useCallback((s: TankStore) => s.selectChannels(workspaceId), [workspaceId]));
}

export function useChannel(id: string): Channel | undefined {
  return useTankSelector(useCallback((s: TankStore) => s.getState().channels[id], [id]));
}

export interface TopoVisibility {
  /** The families the strip should draw, already accounting for the defaults. */
  visible: Set<MarkType>;
  /** Message-indexed (false) or time-indexed (true) axis. */
  timeAxis: boolean;
  loading: boolean;
  toggle: (type: MarkType) => Promise<void>;
  setTimeAxis: (on: boolean) => Promise<void>;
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
export function useTopoVisibility(workspaceId: string): TopoVisibility {
  const client = useTank();
  const [prefs, setPrefs] = useState<Preferences | undefined>();
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!workspaceId) return;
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
        if (live) setLoading(false);
      });
    return () => {
      live = false;
    };
  }, [client, workspaceId]);

  const save = useCallback(
    async (topo: MessageInitShape<typeof TopoPreferencesSchema>) => {
      const current = prefs ?? (await client.workspaces.getPreferences({ workspaceId })).preferences;
      // Built with create() rather than by spreading: a spread keeps the outer message's $typeName
      // while the nested object has none, and protobuf-es rejects that mix. The save then fails and
      // the toggle silently does nothing, which reads as the feature being broken.
      const merged = create(PreferencesSchema, {
        ...current,
        $typeName: undefined,
        topo: create(TopoPreferencesSchema, topo),
      } as MessageInitShape<typeof PreferencesSchema>);
      setPrefs(merged);
      const res = await client.workspaces.updatePreferences({ workspaceId, preferences: merged });
      setPrefs(res.preferences);
    },
    [client, workspaceId, prefs],
  );

  const topo = prefs?.topo;
  const visible = useMemo(() => visibleMarkTypes(topo), [topo]);

  const toggle = useCallback(
    async (type: MarkType) => {
      const next = new Set(visible);
      if (next.has(type)) next.delete(type);
      else next.add(type);
      // configured flips on the first change, which is what lets "everything off" survive instead
      // of reading as "never chosen".
      await save({ configured: true, visible: [...next], timeAxis: topo?.timeAxis ?? false });
    },
    [save, visible, topo],
  );

  const setTimeAxis = useCallback(
    async (on: boolean) => {
      await save({
        configured: topo?.configured ?? false,
        visible: topo?.visible ?? [...visible],
        timeAxis: on,
      });
    },
    [save, visible, topo],
  );

  return { visible, timeAxis: topo?.timeAxis ?? false, loading, toggle, setTimeAxis };
}

export interface TopoMarks {
  marks: Mark[];
  /** The channel's newest seq, which is the strip's axis length. */
  lastSeq: bigint;
  loading: boolean;
}

/**
 * The marks for a channel's Topo strip.
 *
 * Refetches when the channel's `lastSeq` moves, which is the one signal that can add, move or
 * retire a derived mark — a new message, a new mention, or the read horizon advancing. Marks are
 * not in the normalized store, so this owns the small amount of state a strip needs. A stale
 * response from a channel the user has already left is dropped rather than rendered.
 */
export function useTopoMarks(channelId: string): TopoMarks {
  const client = useTank();
  const channel = useChannel(channelId);
  const seq = channel?.lastSeq ?? 0n;
  const [state, setState] = useState<TopoMarks>({ marks: [], lastSeq: 0n, loading: true });

  // biome-ignore lint/correctness/useExhaustiveDependencies: `seq` is the refetch trigger, not a read
  useEffect(() => {
    if (!channelId) return;
    let live = true;
    setState((s) => ({ ...s, loading: true }));
    client
      .listMarks(channelId)
      .then((r) => {
        if (live) setState({ marks: r.marks, lastSeq: r.lastSeq, loading: false });
      })
      .catch(() => {
        // A strip is an aid, not the conversation: if it cannot be drawn, the Tread still reads.
        if (live) setState({ marks: [], lastSeq: 0n, loading: false });
      });
    return () => {
      live = false;
    };
  }, [client, channelId, seq]);

  return state;
}

export interface WaitingOn {
  items: WaitingOnItem[];
  loading: boolean;
  /** Refetch. The queues are small and read rarely; a re-read beats an invalidation rule. */
  reload: () => void;
}

/**
 * One side of the waiting-on relationship: what is owed to you, or what you owe.
 *
 * Re-reads whenever a stored mark changes anywhere in the workspace. That is coarser than tracking
 * which mark moved, and deliberately so — the queues hold a handful of rows, and a wrong
 * invalidation rule here shows somebody an obligation they have already discharged.
 */
export function useWaitingOn(workspaceId: string, direction: WaitingDirection): WaitingOn {
  const client = useTank();
  const [items, setItems] = useState<WaitingOnItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [nonce, setNonce] = useState(0);
  const reload = useCallback(() => setNonce((n) => n + 1), []);

  // biome-ignore lint/correctness/useExhaustiveDependencies: `nonce` is the refetch trigger
  useEffect(() => {
    if (!workspaceId) return;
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

export interface UseMessagesResult {
  messages: Message[];
  /** A page is being fetched (including the first one). */
  loading: boolean;
  /** Whether older messages exist. `false` until the first page has loaded. */
  hasMoreBefore: boolean;
  /** Page older messages in. */
  loadOlder: () => Promise<boolean>;
}

export interface UseMessagesOptions {
  /** Subscribe + focus the channel on the gateway and load the first page. Default true. */
  view?: boolean;
  pageSize?: number;
}

/** Messages for a channel in channel_seq order (optimistic sends trail), with paging. */
export function useMessages(channelId: string, opts: UseMessagesOptions = {}): UseMessagesResult {
  const { client } = useCtx();
  const view = opts.view ?? true;
  const messages = useTankSelector(
    useCallback((s: TankStore) => s.selectChannelMessages(channelId), [channelId]),
  );
  const paging = useTankSelector(
    useCallback((s: TankStore) => s.getState().channelPaging[channelId], [channelId]),
  );
  const loadOlder = useCallback(
    () =>
      client.loadChannel(channelId, {
        direction: "before",
        ...(opts.pageSize ? { limit: opts.pageSize } : {}),
      }),
    [client, channelId, opts.pageSize],
  );
  useEffect(() => {
    if (!view || !channelId) return;
    client.viewChannel(channelId);
    if (!client.store.getState().channelPaging[channelId]?.loaded) void loadOlder().catch(() => undefined);
    // Loaded earlier this session: ask for what was posted while this screen was closed.
    else void client.catchUpChannel(channelId).catch(() => undefined);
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
export function useMyRecentMessages(channelId: string, threadRootId?: string): Message[] {
  const me = useTankSelector(useCallback((s: TankStore) => s.getState().me, []));
  const list = useTankSelector(
    useCallback(
      (s: TankStore) =>
        threadRootId ? s.selectThread(threadRootId).replies : s.selectChannelMessages(channelId),
      [channelId, threadRootId],
    ),
  );
  return useMemo(() => recentOwn(list, me?.id), [list, me?.id]);
}

/** A thread's root and replies; subscribes and loads on mount. */
export function useThread(rootId: string, opts: { view?: boolean } = {}): ThreadView {
  const { client } = useCtx();
  const view = opts.view ?? true;
  const thread = useTankSelector(useCallback((s: TankStore) => s.selectThread(rootId), [rootId]));
  useEffect(() => {
    if (!view || !rootId) return;
    client.viewThread(rootId);
    void client.loadThread(rootId).catch(() => undefined);
    return () => client.leaveThread(rootId);
  }, [client, rootId, view]);
  return thread;
}

/** Channel unreads for a workspace, with thread unreads counted separately in `threads` / `byThread`. */
export function useUnreads(workspaceId: string): Unreads {
  return useTankSelector(useCallback((s: TankStore) => s.selectUnreads(workspaceId), [workspaceId]));
}

/** Read receipts for a Tread: user id → last read channel_seq. Load with `client.loadReadPositions`. */
export function useReadPositions(channelId: string): Record<string, bigint> {
  return useTankSelector(useCallback((s: TankStore) => s.selectReadPositions(channelId), [channelId]));
}

/** Read receipts for a thread: user id → last read thread_seq. */
export function useThreadReadPositions(rootId: string): Record<string, bigint> {
  return useTankSelector(useCallback((s: TankStore) => s.selectThreadReadPositions(rootId), [rootId]));
}

/** Unread replies in one thread (root reply_count minus my last read thread_seq). */
export function useThreadUnread(rootId: string): number {
  return useTankSelector(useCallback((s: TankStore) => s.selectThreadUnread(rootId), [rootId]));
}

/** Presence for a set of users; keeps the gateway presence subscription in sync while mounted. */
export function usePresence(userIds: readonly string[]): Record<string, Presence> {
  const { presence } = useCtx();
  const key = userIds.join(",");
  const stable = useMemo(() => key.split(",").filter(Boolean), [key]);
  useEffect(() => {
    presence.add(stable);
    return () => presence.remove(stable);
  }, [presence, stable]);
  return useTankSelector(useCallback((s: TankStore) => s.selectPresence(stable), [stable]));
}

/** User ids currently typing in a channel (or thread), excluding me. */
export function useTyping(channelId: string, threadRootId = ""): string[] {
  return useTankSelector(
    useCallback((s: TankStore) => s.selectTyping(channelId, threadRootId), [channelId, threadRootId]),
  );
}

// ---------------------------------------------------------------- notifications

export interface UseNotificationsOptions {
  /** Only unread rows. Default false. */
  unreadOnly?: boolean;
  /** Load the first page on mount when it has not been loaded yet. Default true. */
  load?: boolean;
  pageSize?: number;
}

export interface UseNotificationsResult {
  /** Newest first. */
  notifications: Notification[];
  loading: boolean;
  /** `false` until the first page has landed, then the server's paging flag. */
  hasMore: boolean;
  loadMore: () => Promise<unknown>;
  /** Mark rows read (no ids = every unread one in the workspace). Optimistic. */
  markRead: (notificationIds?: string[]) => Promise<void>;
  /** Fetch the first page again from the server (a screen coming back into view). */
  refresh: () => Promise<unknown>;
}

/** A list with more pages may simply not have reached the older unread rows yet. */
function hasMorePages(paging: NotificationPaging | undefined): boolean {
  return paging?.loaded === true && paging.hasMore;
}

/** A workspace's notifications (unread or all), loading the first page on mount. */
export function useNotifications(
  workspaceId: string,
  opts: UseNotificationsOptions = {},
): UseNotificationsResult {
  const { client } = useCtx();
  const unreadOnly = opts.unreadOnly ?? false;
  const load = opts.load ?? true;
  const mode = unreadOnly ? "unread" : "all";
  const notifications = useTankSelector(
    useCallback((s: TankStore) => s.selectNotifications(workspaceId, unreadOnly), [workspaceId, unreadOnly]),
  );
  const paging = useTankSelector(
    useCallback(
      (s: TankStore): NotificationPaging | undefined =>
        s.getState().notificationPaging[notificationPagingKey(workspaceId, mode)],
      [workspaceId, mode],
    ),
  );
  const loadMore = useCallback(() => {
    const cur = client.store.getState().notificationPaging[notificationPagingKey(workspaceId, mode)];
    if (cur?.loading || (cur?.loaded && !cur.hasMore)) return Promise.resolve(undefined);
    return client.loadNotifications({
      workspaceId,
      unreadOnly,
      ...(cur?.loaded ? { cursor: cur.cursor } : {}),
      ...(opts.pageSize ? { limit: opts.pageSize } : {}),
    });
  }, [client, workspaceId, unreadOnly, mode, opts.pageSize]);
  const markRead = useCallback(
    (ids?: string[]) => client.markNotificationsRead(workspaceId, ids),
    [client, workspaceId],
  );
  // The first page again, from the server, whatever was loaded before.
  const refresh = useCallback(() => {
    const cur = client.store.getState().notificationPaging[notificationPagingKey(workspaceId, mode)];
    if (cur?.loading) return Promise.resolve(undefined);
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
    if (!load || !workspaceId) return;
    void refresh().catch(() => undefined);
  }, [load, workspaceId, refresh]);
  // And whenever the badge counts more unread rows than the list holds.
  const unreadCount = useTankSelector(
    useCallback((s: TankStore) => s.getState().unreadNotificationCount[workspaceId] ?? 0, [workspaceId]),
  );
  const heldUnread = notifications.filter((n) => n.readAt === undefined).length;
  // Once per count: a list with more pages may not have reached the older rows yet, and a
  // count the server still disagrees with after a refresh is not asked about again.
  const behind = load && unreadCount > heldUnread && !hasMorePages(paging);
  const askedFor = useRef(-1);
  useEffect(() => {
    if (!behind || askedFor.current === unreadCount) return;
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
export function useUnreadNotificationCount(workspaceId: string): number {
  return useTankSelector(
    useCallback((s: TankStore) => s.getState().unreadNotificationCount[workspaceId] ?? 0, [workspaceId]),
  );
}

// ---------------------------------------------------------------- entitlements

/**
 * What this workspace's plan allows. Absent until bootstrap lands, and absent from an older server,
 * so a caller treats `undefined` as "assume free and let the server decide" rather than unlocking.
 */
export function useEntitlements(workspaceId: string): Entitlements | undefined {
  return useTankSelector(
    useCallback((s: TankStore) => s.getState().entitlements[workspaceId], [workspaceId]),
  );
}

// ---------------------------------------------------------------- setup

/**
 * Guide's tailored setup for this workspace: where the conversation stands, the pieces built so
 * far and the trials running. Undefined for a workspace that never went through setup (and until
 * bootstrap lands); it updates live as each `workspace_setup.updated` arrives.
 */
export function useWorkspaceSetup(workspaceId: string): WorkspaceSetup | undefined {
  return useTankSelector(useCallback((s: TankStore) => s.getState().setup[workspaceId], [workspaceId]));
}

// ---------------------------------------------------------------- agent runs

/** One run by id; fetched with `GetRun` on mount when the store does not have it. */
export function useRun(runId: string, opts: { load?: boolean } = {}): Run | undefined {
  const { client } = useCtx();
  const load = opts.load ?? true;
  const run = useTankSelector(useCallback((s: TankStore) => s.getState().runsById[runId], [runId]));
  useEffect(() => {
    if (!load || !runId || client.store.getState().runsById[runId]) return;
    void client.getRun(runId).catch(() => undefined);
  }, [client, runId, load]);
  return run;
}

/**
 * The newest run in a thread; seeds from `ListRuns` on mount when none is known. `agent.run.updated`
 * is fanned out on the thread subject, so keep `useThread(rootId)` mounted for live updates.
 */
export function useThreadRun(rootId: string, opts: { load?: boolean } = {}): Run | undefined {
  const { client } = useCtx();
  const load = opts.load ?? true;
  const run = useTankSelector(useCallback((s: TankStore) => s.getState().runsByThread[rootId], [rootId]));
  useEffect(() => {
    if (!load || !rootId || client.store.getState().runsByThread[rootId]) return;
    void client.listRuns({ threadRootId: rootId }).catch(() => undefined); // agent:read may be missing
  }, [client, rootId, load]);

  // A run chip spins while the run is live, so a missed agent.run.updated
  // leaves it spinning forever and lying about a run that finished minutes
  // ago. Realtime stays the fast path; this is the reconciliation that makes
  // the chip eventually honest. It stops as soon as the run is terminal.
  const live = run !== undefined && !isTerminalRunState(run.state);
  useEffect(() => {
    if (!load || !rootId || !live) return;
    const id = setInterval(() => {
      void client.listRuns({ threadRootId: rootId }).catch(() => undefined);
    }, RUN_REFRESH_MS);
    return () => clearInterval(id);
  }, [client, rootId, load, live]);
  return run;
}

export interface TreadPlanState {
  plan: TreadPlan | undefined;
  loading: boolean;
  reload: () => void;
}

/** How often a Tread's plan is re-read while a run in it is working: runs update it mid-run. */
const PLAN_REFRESH_MS = 60_000;

/**
 * The Tread's plan ledger, for the progress bar under the goal (Robby, 2026-10-25). Re-read
 * when a run in the Tread changes, and every minute while one is working; a Tread with no
 * plan has `plan` undefined.
 */
export function useTreadPlan(channelId: string): TreadPlanState {
  const client = useTank();
  const runs = useTankSelector(
    useCallback(
      (s: TankStore) =>
        Object.values(s.getState().runsById)
          .filter((r) => r.channelId === channelId)
          .map((r) => `${r.id}:${r.state}`)
          .sort()
          .join(","),
      [channelId],
    ),
  );
  const working = useTankSelector(
    useCallback(
      (s: TankStore) =>
        Object.values(s.getState().runsById).some(
          (r) => r.channelId === channelId && !isTerminalRunState(r.state),
        ),
      [channelId],
    ),
  );
  const [plan, setPlan] = useState<TreadPlan | undefined>(undefined);
  const [loading, setLoading] = useState(true);
  const [tick, setTick] = useState(0);
  const reload = useCallback(() => setTick((t) => t + 1), []);
  // biome-ignore lint/correctness/useExhaustiveDependencies: `runs` and `tick` are refetch triggers
  useEffect(() => {
    if (!channelId) return;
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
        if (live) setLoading(false);
      });
    return () => {
      live = false;
    };
  }, [client, channelId, runs, tick]);
  useEffect(() => {
    if (!working) return;
    const t = setInterval(reload, PLAN_REFRESH_MS);
    return () => clearInterval(t);
  }, [working, reload]);
  return { plan, loading, reload };
}

/** How often a live run is re-fetched when no event has corrected it. */
const RUN_REFRESH_MS = 15_000;

/** Runs in a workspace, newest first (whatever `ListRuns` pages and events have put in the store). */
export function useRuns(workspaceId: string): Run[] {
  return useTankSelector(useCallback((s: TankStore) => s.selectRuns(workspaceId), [workspaceId]));
}

/**
 * Whether a run has ended, by id: what `BlocksView`'s `isRunEnded` takes, so a card's Cancel
 * is not offered under a run that is over. A run the store does not know is not ended.
 */
export function useIsRunEnded(): (runId: string) => boolean {
  const runs = useTankSelector(useCallback((s: TankStore) => s.getState().runsById, []));
  return useCallback(
    (runId: string) => {
      const r = runs[runId];
      return r !== undefined && isTerminalRunState(r.state);
    },
    [runs],
  );
}

/** The whole thread root id → run map (stable reference); message lists index it per row. */
export function useRunsByThread(): Record<string, Run> {
  return useTankSelector(useCallback((s: TankStore) => s.getState().runsByThread, []));
}

/** The live `agent_status` frame for a thread root id (or channel id); `undefined` once it expires (30 s). */
export function useAgentStatus(threadRootIdOrChannelId: string): AgentStatus | undefined {
  return useTankSelector(
    useCallback((s: TankStore) => s.selectAgentStatus(threadRootIdOrChannelId), [threadRootIdOrChannelId]),
  );
}

/** The live agent output for a thread root id (or channel id): streamed text and status line; `undefined` when none is flowing. */
export function useAgentStream(threadRootIdOrChannelId: string): AgentStreamEntry | undefined {
  return useTankSelector(
    useCallback((s: TankStore) => s.selectAgentStream(threadRootIdOrChannelId), [threadRootIdOrChannelId]),
  );
}

/** The person's live agent output setting for one thread, and how to change it. Off until turned on. */
export interface ThreadLiveStreamState {
  enabled: boolean;
  /** Optimistic: `enabled` changes at once and reverts if the server refuses. Resolves to the stored setting. */
  setEnabled: (enabled: boolean) => Promise<boolean>;
}

/** The live-output toggle for one thread (channel id plus thread root id), synced across the person's devices. */
export function useThreadLiveStream(channelId: string, threadRootId: string): ThreadLiveStreamState {
  const client = useTank();
  const enabled = useTankSelector(
    useCallback(
      (s: TankStore) => s.selectThreadLiveStream(channelId, threadRootId),
      [channelId, threadRootId],
    ),
  );
  const workspaceId = useChannel(channelId)?.workspaceId ?? "";
  const setEnabled = useCallback(
    (next: boolean) => client.setThreadLiveStream({ workspaceId, channelId, threadRootId, enabled: next }),
    [client, workspaceId, channelId, threadRootId],
  );
  return { enabled, setEnabled };
}

/** Every live `agent_status` frame in a channel (its threads included). */
export function useAgentStatuses(channelId: string): AgentStatus[] {
  return useTankSelector(useCallback((s: TankStore) => s.selectAgentStatuses(channelId), [channelId]));
}

/**
 * The agent the server offers on this composer's draft (`threadRootId` empty = the channel
 * composer), or undefined. See `OFFER_COPY` and `withOfferedMention` in the client.
 */
export function useOffer(channelId: string, threadRootId: string): OfferEntry | undefined {
  return useTankSelector(
    useCallback((s: TankStore) => s.selectOffer(channelId, threadRootId), [channelId, threadRootId]),
  );
}

/** The early-run "getting ready" state for a composer (`threadRootId` empty = the channel composer). */
export interface Preparation {
  /** The latest `PreparationState`; UNSPECIFIED when the store holds nothing for this composer. */
  state: PreparationState;
  /** True while a sandbox is warming and has not expired. */
  isPreparing: boolean;
  /** The agents the draft tags (from `Draft.mentioned_agent_ids`). */
  agentIds: string[];
  /** ms since epoch when an unused preparation gives its sandbox back, if known. */
  expiresAt: number | undefined;
}

const NO_AGENT_IDS: string[] = [];

/**
 * The composer's early-run indicator. Shows while a preparation is PREPARING; READY, EXPIRED and
 * CANCELLED_* clear it. Flips to not preparing on its own when `expiresAt` passes.
 */
export function usePreparation(channelId: string, threadRootId: string): Preparation {
  const { client } = useCtx();
  const entry = useTankSelector(
    useCallback((s: TankStore) => s.selectPreparation(channelId, threadRootId), [channelId, threadRootId]),
  );
  const live = entry?.state === PreparationState.PREPARING;
  const expiresAt = entry?.expiresAt;
  useEffect(() => {
    if (!live || expiresAt === undefined) return;
    const timer = setTimeout(
      // A timer can fire a millisecond early; this one is for expiresAt, so never expire with an earlier clock.
      () => client.store.dispatch({ type: "preparation/expire", now: Math.max(Date.now(), expiresAt) }),
      Math.max(0, expiresAt - Date.now()),
    );
    return () => clearTimeout(timer);
  }, [client, live, expiresAt]);
  return useMemo<Preparation>(
    () => ({
      state: entry?.state ?? PreparationState.UNSPECIFIED,
      isPreparing: live && (expiresAt === undefined || expiresAt > Date.now()),
      agentIds: entry?.agentIds ?? NO_AGENT_IDS,
      expiresAt,
    }),
    [entry, live, expiresAt],
  );
}

// ---------------------------------------------------------------- files

/** A file the store knows about (from an upload or a `file.ready` event). */
export function useFile(fileId: string): File | undefined {
  return useTankSelector(useCallback((s: TankStore) => s.getState().filesById[fileId], [fileId]));
}

/** The known `File`s a message references, in `file_ids` order. */
export function useMessageFiles(messageId: string): File[] {
  return useTankSelector(useCallback((s: TankStore) => s.selectMessageFiles(messageId), [messageId]));
}

export { TankStore } from "../client/store.js";
export type {
  ChannelPaging,
  ConnectionState,
  NotificationPaging,
  PendingMessage,
  TankState,
  ThreadView,
  Unreads,
};

// ------------------------------------------------------------ tasks

export interface TasksState {
  tasks: Task[];
  loading: boolean;
  /** The workspace has an agent, so Start does something. */
  hasAgent: boolean;
  /** The last load failed (the list may be what the store already had). */
  error: boolean;
  reload: () => void;
}

/**
 * Load tasks once per key and again whenever the gateway comes back (events missed while
 * away are not replayed for every Tread); task.changed events keep the store current between.
 */
function useTaskLoad(
  key: string,
  load: (client: TankClient) => Promise<{ hasAgent: boolean }>,
): Omit<TasksState, "tasks"> {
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
    if (!key) return;
    let live = true;
    load(client)
      .then((r) => {
        if (!live) return;
        setHasAgent(r.hasAgent);
        setError(false);
        setLoading(false);
      })
      .catch(() => {
        if (!live) return;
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
export function useTasks(workspaceId: string, channelId: string): TasksState {
  const tasks = useTankSelector(useCallback((s: TankStore) => s.selectChannelTasks(channelId), [channelId]));
  const meta = useTaskLoad(channelId && workspaceId ? `${workspaceId}:${channelId}` : "", (c) =>
    c.listTasks({ workspaceId, channelId }),
  );
  return { tasks, ...meta };
}

export interface WorkspaceTasksState extends TasksState {
  /** Ready to check across the workspace, for Home's count. */
  readyToCheck: number;
}

/** Every task in every Tread the person can see, live (Command on Home). */
export function useWorkspaceTasks(workspaceId: string): WorkspaceTasksState {
  const tasks = useTankSelector(useCallback((s: TankStore) => s.selectTasks(workspaceId), [workspaceId]));
  const meta = useTaskLoad(workspaceId ? `ws:${workspaceId}` : "", (c) => c.listTasks({ workspaceId }));
  const readyToCheck = useMemo(() => readyToCheckCount(tasks), [tasks]);
  return { tasks, readyToCheck, ...meta };
}

/** One task from the store, fetched when it is not there yet. */
export function useTask(taskId: string): Task | undefined {
  const client = useTank();
  const task = useTankSelector(useCallback((s: TankStore) => s.getState().tasksById[taskId], [taskId]));
  const missing = !task;
  useEffect(() => {
    if (!taskId || !missing) return;
    void client.getTask(taskId).catch(() => undefined);
  }, [client, taskId, missing]);
  return task;
}

/**
 * Whether this person may open a task: `not_in_tread` when the server says it is in a Tread
 * they're not in (a task link handed to somebody outside it), `gone` when there is no such
 * task for them, else the task. It always asks the server once per id, and a refusal wins
 * over whatever the store holds, so a link never shows a task its Tread would not.
 */
export type TaskAccess =
  | { state: "loading"; task?: undefined }
  | { state: "ready"; task: Task }
  | { state: "not_in_tread" | "gone" | "error"; task?: undefined };

export function useTaskAccess(taskId: string): TaskAccess {
  const client = useTank();
  const task = useTankSelector(useCallback((s: TankStore) => s.getState().tasksById[taskId], [taskId]));
  const [refused, setRefused] = useState<{ id: string; state: "not_in_tread" | "gone" | "error" } | null>(
    null,
  );
  useEffect(() => {
    if (!taskId) return;
    let live = true;
    setRefused(null);
    client.getTask(taskId).catch((err: unknown) => {
      if (!live) return;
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
  if (!taskId) return { state: "loading" };
  if (refused?.id === taskId) return { state: refused.state };
  if (task) return { state: "ready", task };
  return { state: "loading" };
}

/** The view this person reads a Tread in (their pick, else the Tread's default, else Builder). */
export function useChannelView(channelId: string): ChannelView.BUILDER | ChannelView.SIMPLE {
  const channel = useTankSelector(
    useCallback((s: TankStore) => s.getState().channels[channelId], [channelId]),
  );
  const readState = useTankSelector(
    useCallback((s: TankStore) => s.getState().readStates[channelId], [channelId]),
  );
  return effectiveView(channel, readState);
}

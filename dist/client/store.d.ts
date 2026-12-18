import { type Timestamp } from "@bufbuild/protobuf/wkt";
import type { Run } from "../contracts/tank/agent/v1/agent_pb.js";
import type { Principal } from "../contracts/tank/auth/v1/auth_pb.js";
import type { Channel, ChannelReadState, ThreadReadState } from "../contracts/tank/channel/v1/channel_pb.js";
import { type AgentRunUpdated, type AgentStatus, type AgentStreamDelta, type AppCommand, type BoardChanged, type BoardObjectsChanged, type BookmarkChanged, type CanvasBlockChanged, type CanvasChanged, type CardAction, type ChannelDeleted, type ChannelMembershipChanged, type ChannelPreferenceUpdated, type ChannelUpdated, type DraftUpdated, type EmojiChanged, type Envelope, type FileDeleted, type FileReady, type HuddleEnded, type HuddleParticipantsChanged, type HuddleStarted, type MemberUpdated, type MessageCreated, type MessageDeleted, type MessageEphemeral, type MessageUpdated, type MonitorWidgetUpdated, type NotificationCreated, type NotificationsRead, type PinChanged, type PreferencesUpdated, type PreparationUpdate, type PresenceChanged, type ReactionAdded, type ReactionRemoved, type ReadStateUpdated, type ScheduledMessageSent, type TaskChanged, type ThinkTankEnded, type ThinkTankParticipantsChanged, type ThinkTankRemoved, type ThinkTankStarted, type ThreadDeleted, type ThreadLiveStreamUpdated, type TopoMarkUpdated, type Typing, type UserGroupUpdated, type WorkspaceChannelGroupsUpdated, type WorkspaceSetupUpdated } from "../contracts/tank/events/v1/events_pb.js";
import type { File } from "../contracts/tank/files/v1/files_pb.js";
import type { Message, ReadPosition } from "../contracts/tank/message/v1/message_pb.js";
import { type Notification } from "../contracts/tank/notification/v1/notification_pb.js";
import type { Presence } from "../contracts/tank/presence/v1/presence_pb.js";
import type { Task } from "../contracts/tank/task/v1/task_pb.js";
import { type Draft, type Entitlements, type Member, PreparationState, type ThreadLiveStream, type Workspace, type WorkspaceSetup } from "../contracts/tank/workspace/v1/workspace_pb.js";
export type ConnectionState = "idle" | "connecting" | "open" | "ready" | "reconnecting" | "closed";
export interface PendingMessage {
    clientMsgId: string;
    channelId: string;
    status: "sending" | "failed";
    attempts: number;
    error?: string;
    createdAt: number;
}
export interface ChannelPaging {
    loading: boolean;
    /** When `loading` was set, so a fetch that never came back cannot hold the channel forever. */
    loadingSince?: number;
    /** True once at least one page has been fetched for this channel in this session. */
    loaded: boolean;
    hasMoreBefore: boolean;
    hasMoreAfter: boolean;
    /** Oldest seq loaded; 0n when the beginning was reached. */
    oldestSeq: bigint;
}
export interface NotificationPaging {
    loading: boolean;
    /** True once the first page for this (workspace, mode) has landed. */
    loaded: boolean;
    hasMore: boolean;
    /** Opaque cursor for the next page ("" when there is none). */
    cursor: string;
}
export type NotificationMode = "unread" | "all";
export interface AgentStatusEntry {
    status: AgentStatus;
    /** ms since epoch after which the frame is stale and dropped by `agentStatus/expire`. */
    expiresAt: number;
}
/** The agent's live output for one thread: appended text chunks plus the latest status line. */
export interface AgentStreamEntry {
    runId: string;
    text: string;
    status: string;
    /**
     * The status lines so far, oldest first, the newest last (it equals `status`): what the agent
     * has been doing, for a client that shows more than the one line. At most
     * `AGENT_STREAM_STEPS`; a line repeated straight after itself is kept once. Starts again
     * from the newest when the text was dropped, because the lines before it were missed too.
     */
    steps: string[];
    /** Highest `seq` applied. Deltas at or below it are duplicates. */
    lastSeq: bigint;
    /**
     * Text was dropped (a gap in `seq`, a reconnect, or the person opened the thread mid-run) and
     * `text` cannot be trusted until `agentStream/tail` replaces it from `getRunStreamTail`.
     */
    stale: boolean;
}
/**
 * The sandbox being prepared for a composer draft (one channel composer or one thread composer).
 * `state` is the latest `PreparationState`; `expiresAt` (ms) is when an unused preparation gives
 * its sandbox back, and `agentIds` are the agents the draft tags (`Draft.mentioned_agent_ids`).
 */
export interface PreparationEntry {
    channelId: string;
    threadRootId: string;
    preparationId: string;
    state: PreparationState;
    agentIds: string[];
    expiresAt: number | undefined;
}
/**
 * The agent the server offers on a composer draft that tags none but reads like work
 * (`Draft.offered_agent_id`). A client that shows the offer, and is not told otherwise by the
 * person, sends the message with `agentUserId` among its mention ids, which starts the work
 * exactly as a typed mention would.
 */
export interface OfferEntry {
    channelId: string;
    threadRootId: string;
    agentId: string;
    agentUserId: string;
}
/** Key for `TankState.preparationByThread`: one composer per (channel, thread root); an empty root is the channel composer. */
export declare function preparationKey(channelId: string, threadRootId: string): string;
export interface TankState {
    me: Principal | undefined;
    workspaces: Record<string, Workspace>;
    /** workspaceId → principalId → Member */
    members: Record<string, Record<string, Member>>;
    channels: Record<string, Channel>;
    /** workspaceId → channel ids (public/private first, then DMs; each group by name). */
    channelOrder: Record<string, string[]>;
    messages: Record<string, Message>;
    /** channelId → message ids ordered by channel_seq; optimistic (seq 0) ids trail by creation time. */
    messageIdsByChannel: Record<string, string[]>;
    /** thread root id → reply ids ordered by thread_seq; optimistic trail. */
    threadIds: Record<string, string[]>;
    channelPaging: Record<string, ChannelPaging>;
    readStates: Record<string, ChannelReadState>;
    /** thread root id → my last read thread_seq (from ReadStateUpdated events and markRead). */
    threadReadStates: Record<string, bigint>;
    /** Read receipts: channel id → user id → that member's last read channel_seq. Loaded per Tread, moved by read_position.updated. */
    readPositions: Record<string, Record<string, bigint>>;
    /** Read receipts in a thread: root id → user id → last read thread_seq. */
    threadReadPositions: Record<string, Record<string, bigint>>;
    presence: Record<string, Presence>;
    /** typing key (channelId or channelId/threadRootId) → userId → expiry (ms since epoch). */
    typing: Record<string, Record<string, number>>;
    /** keyed by thread root id when set, else channel id. Same frames as `agentStatusByThread`, kept for compatibility. */
    agentStatus: Record<string, AgentStatus>;
    /** Live `agent_status` frames keyed by thread root id (or channel id); each expires `AGENT_STATUS_TTL_MS` after arrival. */
    agentStatusByThread: Record<string, AgentStatusEntry>;
    /** Live agent output keyed like `agentStatusByThread`: thread root id, else channel id. Ephemeral, never persisted. */
    agentStream: Record<string, AgentStreamEntry>;
    /**
     * The caller's live agent output setting per thread, keyed by `threadLiveStreamKey(channelId, threadRootId)`.
     * A key is present (true) only while the thread is on: off is the absence of the key. Seeded from
     * bootstrap `threadLiveStreams` and synced by `thread_live_stream.updated`. Agent stream frames and
     * partial text for a thread that is not on are dropped.
     */
    threadLiveStreams: Record<string, boolean>;
    /**
     * What a thread the person has not set takes, from bootstrap `threadLiveStreamDefault`: true
     * since live output became the default everywhere (2026-11-24), false against a server from
     * before that.
     */
    threadLiveStreamDefault: boolean;
    /** Early-run "getting ready" state keyed by `preparationKey(channelId, threadRootId)`. */
    preparationByThread: Record<string, PreparationEntry>;
    /** The agent offered on a draft, keyed like `preparationByThread`. Absent when there is no offer. */
    offerByThread: Record<string, OfferEntry>;
    /** client_msg_id → outbox status. */
    pending: Record<string, PendingMessage>;
    connection: ConnectionState;
    /** workspaceId → last applied gateway cursor (decimal string; bigint-safe for JSON). */
    cursors: Record<string, string>;
    /** notification id → Notification. */
    notifications: Record<string, Notification>;
    /** workspaceId → notification ids, newest first (every notification the store knows about). */
    notificationIds: Record<string, string[]>;
    /** workspaceId → unread total (`GetBootstrap.unread_notification_count` + live deltas), independent of paging. */
    unreadNotificationCount: Record<string, number>;
    /** What each workspace's plan allows, from `GetBootstrap`. A hint for the UI; the server still decides. */
    entitlements: Record<string, Entitlements>;
    /**
     * workspaceId → Guide's tailored setup (`GetBootstrap.setup`, replaced whole by `workspace_setup.updated`).
     * Absent for a workspace Guide never set up, which shows everything as it always did.
     */
    workspaceSetup: Record<string, WorkspaceSetup>;
    /** `${workspaceId}:${mode}` → paging state for `loadNotifications`. */
    notificationPaging: Record<string, NotificationPaging>;
    /** run id → Run (from `AgentRunUpdated` events, `ListRuns` and `GetRun`). */
    runsById: Record<string, Run>;
    /** thread root id → the newest run in that thread (by started_at; a run's own update always wins). */
    runsByThread: Record<string, Run>;
    /** file id → File (from `FileReady` events and upload responses). */
    filesById: Record<string, File>;
    /** task id → Task (from `TaskChanged` events and every TaskService response). */
    tasksById: Record<string, Task>;
}
/** The key of one thread's live-output setting: a thread is identified by its channel and root message. */
export declare function threadLiveStreamKey(channelId: string, threadRootId: string): string;
export declare const TYPING_TTL_MS = 5000;
/** How long an `agent_status` frame stays live without a newer one. */
export declare const AGENT_STATUS_TTL_MS = 30000;
export declare function initialState(): TankState;
export type Action = {
    type: "bootstrap";
    workspace: Workspace;
    me: Member | undefined;
    channels: Channel[];
    readStates: ChannelReadState[];
    /** `GetBootstrap.thread_read_states`: where this person has read to in the threads they follow. Only ever raises. */
    threadReadStates?: ThreadReadState[];
    members: Member[];
    /** `GetBootstrap.unread_notification_count`; seeds `unreadNotificationCount[workspace.id]`. */
    unreadNotificationCount?: number;
    /** `GetBootstrap.entitlements`; absent on an older server, which the UI reads as "assume free". */
    entitlements?: Entitlements | undefined;
    /**
     * Set on a bootstrap fresh from the server (never on a cached snapshot): the ids of this
     * workspace's channels the store held when the request went out. Any of them the server
     * no longer lists, and that the store does not know to be archived, is gone and is
     * dropped. Without it a bootstrap only ever added: a Tread deleted while this client
     * missed the `ChannelDeleted` event stayed in the list for good (lidl-trek, 2026-11-13:
     * two #general Treads on web and phone, the deleted one with its old name).
     */
    pruneIfAbsent?: string[];
    /**
     * `GetBootstrap.thread_live_streams`: the caller's stored live-output settings. Replaces the whole
     * set when present (only enabled rows are stored); absent on an older server, which leaves it alone.
     */
    threadLiveStreams?: ThreadLiveStream[];
    threadLiveStreamDefault?: boolean;
    /**
     * `GetBootstrap.setup`. `null` clears it (a fresh bootstrap of a workspace Guide never set up);
     * `undefined` leaves it alone (a cached snapshot from before the field existed).
     */
    setup?: WorkspaceSetup | null;
} | {
    type: "workspaceSetup/set";
    workspaceId: string;
    setup: WorkspaceSetup | null;
} | {
    type: "workspaces/upsert";
    workspaces: Workspace[];
} | {
    type: "members/upsert";
    workspaceId: string;
    members: Member[];
} | {
    type: "channels/upsert";
    channels: Channel[];
} | {
    type: "channels/remove";
    channelId: string;
} | {
    type: "messages/upsert";
    messages: Message[];
}
/** Replace a channel's timeline with a freshly fetched page, dropping rows the server no longer
 *  returns. Unsent optimistic rows survive; the `messages` map keeps its entries so threads that
 *  still reference them are unaffected. */
 | {
    type: "messages/resetChannel";
    channelId: string;
    messages: Message[];
} | {
    type: "messages/created";
    message: Message;
} | {
    type: "messages/updated";
    message: Message;
} | {
    type: "messages/deleted";
    messageId: string;
    channelId: string;
    threadRootId: string;
} | {
    type: "threads/deleted";
    threadRootId: string;
    channelId: string;
} | {
    type: "reactions/added";
    messageId: string;
    userId: string;
    emoji: string;
} | {
    type: "reactions/removed";
    messageId: string;
    userId: string;
    emoji: string;
} | {
    type: "readStates/upsert";
    readStates: ChannelReadState[];
} | {
    type: "readPositions/upsert";
    channelId?: string;
    threadRootId?: string;
    positions: ReadPosition[];
} | {
    type: "readPositions/updated";
    channelId: string;
    userId: string;
    seq: bigint;
    threadRootId?: string;
} | {
    type: "readStates/updated";
    channelId: string;
    lastReadSeq: bigint;
    userId: string;
    /** When set, this is a thread read state: `lastReadThreadSeq` applies to `threadRootId`. */
    threadRootId?: string;
    lastReadThreadSeq?: bigint;
} | {
    type: "membership/changed";
    channelId: string;
    userId: string;
    joined: boolean;
} | {
    type: "presence/changed";
    presence: Presence;
} | {
    type: "presence/upsert";
    presences: Presence[];
} | {
    type: "presence/remove";
    userId: string;
} | {
    type: "typing";
    typing: Typing;
    now: number;
} | {
    type: "typing/expire";
    now: number;
}
/** `now` defaults to `Date.now()`; an empty `status.status` clears the entry. */
 | {
    type: "agentStatus";
    status: AgentStatus;
    now?: number;
} | {
    type: "agentStatus/expire";
    now: number;
}
/** One live `AgentStreamDelta`: TEXT appends (a `reset` starts over), STATUS replaces the status line, END drops the entry. */
 | {
    type: "agentStream";
    delta: AgentStreamDelta;
}
/**
 * The server's tail for a run, applied after a gap or when opening a thread mid-run. Ignored if
 * the run moved on. With `since` (what the store held for `key` when the request was sent), an
 * entry that has not moved since then takes the server's answer whatever it is: an empty tail
 * (the run has no live line now) drops the entry, and a lower `lastSeq` or another run replaces it.
 */
 | {
    type: "agentStream/tail";
    key: string;
    /** The thread's channel: the tail applies only while the person has that thread on. */
    channelId: string;
    runId: string;
    text: string;
    status: string;
    lastSeq: bigint;
    /** The entry under `key` when the tail was asked for: its run and `lastSeq`, or null for none. */
    since?: {
        runId: string;
        lastSeq: bigint;
    } | null;
}
/** Mark every entry stale (a reconnect lost frames): text is hidden until a tail arrives. */
 | {
    type: "agentStream/stale";
} | {
    type: "agentStream/clear";
    key: string;
}
/**
 * The caller's live-output setting for one thread changed (optimistic, a server answer, or
 * `thread_live_stream.updated`). Turning it off also drops that thread's partial text.
 */
 | {
    type: "threadLiveStream/set";
    channelId: string;
    threadRootId: string;
    enabled: boolean;
}
/** A `preparation.updated` frame. PREPARING shows; READY, EXPIRED and CANCELLED_* clear the indicator. */
 | {
    type: "preparation";
    update: PreparationUpdate;
}
/** A saved draft (a PutDraft or GetDraft response): seeds its tagged agents and any live preparation. */
 | {
    type: "preparation/seed";
    draft: Draft;
}
/** Marks PREPARING entries whose `expiresAt` has passed as EXPIRED. */
 | {
    type: "preparation/expire";
    now: number;
} | {
    type: "notifications/upsert";
    workspaceId: string;
    notifications: Notification[];
    unreadCount?: number;
}
/** A `NotificationCreated` event: builds the row (user = me) and bumps the unread count when it is new. */
 | {
    type: "notifications/created";
    workspaceId: string;
    event: NotificationCreated;
    occurredAt?: Timestamp;
}
/** Flip rows to read (empty ids = every notification in the workspace) and drop the unread count accordingly. */
 | {
    type: "notifications/read";
    workspaceId: string;
    notificationIds: string[];
    readAt: Timestamp;
}
/** Put rows back (rollback of an optimistic read) and reset the unread count. */
 | {
    type: "notifications/restore";
    workspaceId: string;
    notifications: Notification[];
    unreadCount: number;
}
/**
 * The server's complete unread list for a workspace (a first page with nothing after it):
 * a row held here as unread that the server does not list was read somewhere this client
 * never heard about, so it is read here too.
 */
 | {
    type: "notifications/settle";
    workspaceId: string;
    unreadIds: string[];
    readAt: Timestamp;
} | {
    type: "unreadNotificationCount/set";
    workspaceId: string;
    count: number;
} | {
    type: "entitlements/set";
    workspaceId: string;
    entitlements: Entitlements;
} | {
    type: "notificationPaging/set";
    workspaceId: string;
    mode: NotificationMode;
    paging: Partial<NotificationPaging>;
} | {
    type: "runs/upsert";
    runs: Run[];
} | {
    type: "files/upsert";
    files: File[];
} | {
    type: "tasks/upsert";
    tasks: Task[];
} | {
    type: "files/deleted";
    fileId: string;
    messageIds: string[];
} | {
    type: "pending/add";
    message: Message;
    now: number;
} | {
    type: "pending/failed";
    clientMsgId: string;
    error: string;
} | {
    type: "pending/retry";
    clientMsgId: string;
} | {
    type: "pending/resolve";
    clientMsgId: string;
    message: Message;
} | {
    type: "pending/discard";
    clientMsgId: string;
} | {
    type: "paging/set";
    channelId: string;
    paging: Partial<ChannelPaging>;
} | {
    type: "connection";
    state: ConnectionState;
} | {
    type: "cursor";
    workspaceId: string;
    cursor: bigint;
} | {
    type: "cursors/reset";
} | {
    type: "hydrate";
    patch: Partial<TankState>;
};
export declare function tsMs(t: Timestamp | undefined): number;
export declare function notificationPagingKey(workspaceId: string, mode: NotificationMode): string;
export declare function typingKey(channelId: string, threadRootId?: string): string;
/** How many status lines an `AgentStreamEntry` keeps. */
export declare const AGENT_STREAM_STEPS = 6;
export declare function reduce(state: TankState, action: Action): TankState;
/** Every `tank.events.v1` payload this SDK's vendored contracts know how to decode. */
export type KnownEventPayload = MessageCreated | MessageUpdated | MessageDeleted | ThreadDeleted | ReactionAdded | ReactionRemoved | ReadStateUpdated | ChannelUpdated | ChannelDeleted | ChannelMembershipChanged | ChannelPreferenceUpdated | MemberUpdated | PinChanged | BookmarkChanged | DraftUpdated | EmojiChanged | PreferencesUpdated | ScheduledMessageSent | UserGroupUpdated | WorkspaceChannelGroupsUpdated | WorkspaceSetupUpdated | HuddleStarted | HuddleParticipantsChanged | HuddleEnded | ThinkTankStarted | ThinkTankParticipantsChanged | ThinkTankEnded | ThinkTankRemoved | CardAction | AppCommand | PresenceChanged | Typing | AgentStatus | FileReady | FileDeleted | MessageEphemeral | NotificationsRead | AgentRunUpdated | NotificationCreated | TopoMarkUpdated | MonitorWidgetUpdated | CanvasBlockChanged | CanvasChanged | BoardObjectsChanged | BoardChanged | TaskChanged | ThreadLiveStreamUpdated;
/**
 * A payload whose type is not in the vendored contracts (a newer event than this SDK build). The
 * `$typeName` is the literal `"unknown"` so a `switch ($typeName)` still narrows every known case and
 * can be exhaustive; the raw Any is kept for logging or forward-compatible decoding.
 */
export interface UnknownEventPayload {
    $typeName: "unknown";
    /** The Any's type URL, e.g. `type.googleapis.com/tank.events.v1.PinChanged`. */
    typeUrl: string;
    value: Uint8Array;
}
export type EventPayload = KnownEventPayload | UnknownEventPayload;
/** Decode an envelope's Any payload into one of the tank.events.v1 messages (or an `UnknownEventPayload`). */
export declare function unpackEnvelope(env: Envelope): EventPayload | undefined;
/** Reduce a gateway envelope into the store. Unknown payload types are ignored. */
export declare function envelopeToActions(env: Envelope, now: number): Action[];
export type { AgentRunUpdated, AgentStatus, Envelope, FileReady, MessageEphemeral, NotificationCreated, NotificationsRead, PresenceChanged, Typing, };
export type Listener = () => void;
export interface Unreads {
    /** Unread channel messages across the workspace (threads excluded). */
    total: number;
    mentions: number;
    byChannel: Record<string, {
        unread: number;
        mentions: number;
    }>;
    /** Unread thread replies across followed threads (see `TankStore.selectThreadUnread`). */
    threads: number;
    /** thread root id → unread replies; only threads with unread > 0. */
    byThread: Record<string, number>;
}
export interface ThreadView {
    root: Message | undefined;
    replies: Message[];
}
/**
 * Holds the state, notifies subscribers synchronously after each dispatch, and
 * memoizes derived views so `useSyncExternalStore` selectors return stable
 * references when nothing they depend on changed.
 */
export declare class TankStore {
    private state;
    private listeners;
    private actionListeners;
    private memo;
    constructor(state?: TankState);
    getState: () => TankState;
    subscribe: (listener: Listener) => (() => void);
    /** Called with every action the store applied, after its listeners. */
    onAction: (listener: (action: Action) => void) => (() => void);
    dispatch(action: Action): void;
    applyEnvelope(env: Envelope, now?: number): void;
    /** Cache keyed by name+args; recomputes only when `deps` change; keeps the old array when contents are identical. */
    private memoize;
    selectChannelMessages: (channelId: string) => Message[];
    selectThread: (rootId: string) => ThreadView;
    selectChannels: (workspaceId: string) => Channel[];
    /**
     * Unread replies in a thread: the root's reply_count (or the newest loaded
     * reply's thread_seq) minus my last read thread_seq. 0 when the root is unknown.
     */
    /** Read receipts for a Tread: user id → last read channel_seq. Stable empty object when none are loaded. */
    selectReadPositions: (channelId: string) => Record<string, bigint>;
    /** Read receipts for a thread: user id → last read thread_seq. */
    selectThreadReadPositions: (rootId: string) => Record<string, bigint>;
    selectThreadUnread: (rootId: string) => number;
    /**
     * Channel unreads (total/mentions/byChannel) plus thread unreads counted
     * separately. Threads counted: every root with a known thread read state, and
     * every loaded root I authored or replied in (`followedThreads`).
     */
    selectUnreads: (workspaceId: string) => Unreads;
    selectTyping: (channelId: string, threadRootId?: string) => string[];
    /** A workspace's notifications newest first; `unreadOnly` keeps only rows without `read_at`. */
    selectNotifications: (workspaceId: string, unreadOnly?: boolean) => Notification[];
    /** Tasks in a workspace (every Tread the store has seen them for), oldest first. */
    selectTasks: (workspaceId: string) => Task[];
    /** One Tread's tasks, oldest first. */
    selectChannelTasks: (channelId: string) => Task[];
    /** Runs in a workspace, newest first (by started_at). */
    selectRuns: (workspaceId: string) => Run[];
    /** The live `agent_status` frame for a thread root id (or a channel id, for channel-level frames). */
    selectAgentStream: (key: string) => AgentStreamEntry | undefined;
    /** Whether the person has live agent output on in this thread. */
    selectThreadLiveStream: (channelId: string, threadRootId: string) => boolean;
    selectAgentStatus: (key: string) => AgentStatus | undefined;
    /** The agent offered on a composer's draft (empty `threadRootId` = the channel composer), if any. */
    selectOffer: (channelId: string, threadRootId: string) => OfferEntry | undefined;
    /** The early-run preparation for a composer (empty `threadRootId` = the channel composer), if the store has one. */
    selectPreparation: (channelId: string, threadRootId: string) => PreparationEntry | undefined;
    /** Every live `agent_status` frame in a channel (channel-level and per-thread). */
    selectAgentStatuses: (channelId: string) => AgentStatus[];
    /** The `File`s a message references that the store knows about (from uploads and `file.ready`). */
    selectMessageFiles: (messageId: string) => File[];
    selectPresence: (userIds: readonly string[]) => Record<string, Presence>;
}
export interface ReadReceipt {
    /** Members other than the author who have read past this message, as user ids. */
    readBy: string[];
    /** Everyone expected to see it has: every other member of the Tread, or every other participant of the thread. */
    everyone: boolean;
}
/**
 * Who has read a message, from the positions the server serves. `seq` is the message's
 * channel_seq (Tread positions) or thread_seq (thread positions). `expected` is how many
 * other people should see it: the Tread's member count minus the author; for a thread,
 * everyone with a position minus the author. The server owns the positions; this only
 * compares them, the same way on web and mobile.
 */
export declare function readReceipt(input: {
    seq: bigint;
    authorId: string;
    positions: Record<string, bigint>;
    expected?: number;
}): ReadReceipt;

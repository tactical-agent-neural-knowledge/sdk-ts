import { type ReactNode } from "react";
import type { TankClient } from "../client/client.js";
import { type SidebarGroup, type SidebarLayoutData } from "../client/sidebarLayout.js";
import { type AgentStreamEntry, type ChannelPaging, type ConnectionState, type NotificationPaging, type OfferEntry, type PendingMessage, type TankState, type TankStore, type ThreadView, type Unreads } from "../client/store.js";
import type { Run, TreadPlan } from "../contracts/tank/agent/v1/agent_pb.js";
import type { Channel, ChannelView } from "../contracts/tank/channel/v1/channel_pb.js";
import type { AgentStatus } from "../contracts/tank/events/v1/events_pb.js";
import type { File } from "../contracts/tank/files/v1/files_pb.js";
import type { Message } from "../contracts/tank/message/v1/message_pb.js";
import type { Notification } from "../contracts/tank/notification/v1/notification_pb.js";
import type { Presence } from "../contracts/tank/presence/v1/presence_pb.js";
import type { Task } from "../contracts/tank/task/v1/task_pb.js";
import type { Mark, MarkType, WaitingDirection, WaitingOnItem } from "../contracts/tank/topo/v1/topo_pb.js";
import type { Entitlements, Workspace, WorkspaceSetup } from "../contracts/tank/workspace/v1/workspace_pb.js";
import { PreparationState } from "../contracts/tank/workspace/v1/workspace_pb.js";
export { noRecall, type Recall, type RecallStep, recallStep, recentOwn } from "./history.js";
export interface TankProviderProps {
    client: TankClient;
    /** Call client.start() on mount and stop() on unmount. Default true. */
    autoStart?: boolean;
    children?: ReactNode;
}
export declare function TankProvider({ client, autoStart, children }: TankProviderProps): import("react").JSX.Element;
export declare function useTank(): TankClient;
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
export declare function useSidebarLayout(workspaceId: string): SidebarLayoutApi;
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
/**
 * The workspace's channel groups: arranged by its owners and admins, the same for everyone (each
 * sees only the channels they can see), and refreshed live when an admin changes them. Personal
 * groups (useSidebarLayout) show below them; folding a workspace group is personal and goes
 * through useSidebarLayout's toggle with the group's id.
 */
export declare function useWorkspaceChannelGroups(workspaceId: string): WorkspaceGroupsApi;
/** Subscribe to a memoized slice of the store. `select` must return a stable reference for unchanged input. */
export declare function useTankSelector<T>(select: (store: TankStore) => T): T;
export declare function useConnectionState(): ConnectionState;
export declare function useWorkspace(id: string): Workspace | undefined;
export declare function useChannels(workspaceId: string): Channel[];
export declare function useChannel(id: string): Channel | undefined;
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
export declare function useTopoVisibility(workspaceId: string): TopoVisibility;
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
export declare function useTopoMarks(channelId: string): TopoMarks;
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
export declare function useWaitingOn(workspaceId: string, direction: WaitingDirection): WaitingOn;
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
export declare function useMessages(channelId: string, opts?: UseMessagesOptions): UseMessagesResult;
/**
 * Your own recent messages where you are typing, newest first: what the composer puts
 * back on ↑ so a message can be sent again. In a thread that is your replies there; in
 * a Tread, your messages in it. See recentOwn for what counts.
 */
export declare function useMyRecentMessages(channelId: string, threadRootId?: string): Message[];
/** A thread's root and replies; subscribes and loads on mount. */
export declare function useThread(rootId: string, opts?: {
    view?: boolean;
}): ThreadView;
/** Channel unreads for a workspace, with thread unreads counted separately in `threads` / `byThread`. */
export declare function useUnreads(workspaceId: string): Unreads;
/** Read receipts for a Tread: user id → last read channel_seq. Load with `client.loadReadPositions`. */
export declare function useReadPositions(channelId: string): Record<string, bigint>;
/** Read receipts for a thread: user id → last read thread_seq. */
export declare function useThreadReadPositions(rootId: string): Record<string, bigint>;
/** Unread replies in one thread (root reply_count minus my last read thread_seq). */
export declare function useThreadUnread(rootId: string): number;
/** Presence for a set of users; keeps the gateway presence subscription in sync while mounted. */
export declare function usePresence(userIds: readonly string[]): Record<string, Presence>;
/** User ids currently typing in a channel (or thread), excluding me. */
export declare function useTyping(channelId: string, threadRootId?: string): string[];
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
/** A workspace's notifications (unread or all), loading the first page on mount. */
export declare function useNotifications(workspaceId: string, opts?: UseNotificationsOptions): UseNotificationsResult;
/** The workspace's unread notification badge (bootstrap count + live deltas). */
export declare function useUnreadNotificationCount(workspaceId: string): number;
/**
 * What this workspace's plan allows. Absent until bootstrap lands, and absent from an older server,
 * so a caller treats `undefined` as "assume free and let the server decide" rather than unlocking.
 */
export declare function useEntitlements(workspaceId: string): Entitlements | undefined;
/**
 * Guide's tailored setup for this workspace: where the conversation stands, the pieces built so
 * far and the trials running. Undefined for a workspace that never went through setup (and until
 * bootstrap lands); it updates live as each `workspace_setup.updated` arrives.
 */
export declare function useWorkspaceSetup(workspaceId: string): WorkspaceSetup | undefined;
/** One run by id; fetched with `GetRun` on mount when the store does not have it. */
export declare function useRun(runId: string, opts?: {
    load?: boolean;
}): Run | undefined;
/**
 * The newest run in a thread; seeds from `ListRuns` on mount when none is known. `agent.run.updated`
 * is fanned out on the thread subject, so keep `useThread(rootId)` mounted for live updates.
 */
export declare function useThreadRun(rootId: string, opts?: {
    load?: boolean;
}): Run | undefined;
export interface TreadPlanState {
    plan: TreadPlan | undefined;
    loading: boolean;
    reload: () => void;
}
/**
 * The Tread's plan ledger, for the progress bar under the goal (Robby, 2026-10-25). Re-read
 * when a run in the Tread changes, and every minute while one is working; a Tread with no
 * plan has `plan` undefined.
 */
export declare function useTreadPlan(channelId: string): TreadPlanState;
/** Runs in a workspace, newest first (whatever `ListRuns` pages and events have put in the store). */
export declare function useRuns(workspaceId: string): Run[];
/**
 * Whether a run has ended, by id: what `BlocksView`'s `isRunEnded` takes, so a card's Cancel
 * is not offered under a run that is over. A run the store does not know is not ended.
 */
export declare function useIsRunEnded(): (runId: string) => boolean;
/** The whole thread root id → run map (stable reference); message lists index it per row. */
export declare function useRunsByThread(): Record<string, Run>;
/** The live `agent_status` frame for a thread root id (or channel id); `undefined` once it expires (30 s). */
export declare function useAgentStatus(threadRootIdOrChannelId: string): AgentStatus | undefined;
/** The live agent output for a thread root id (or channel id): streamed text and status line; `undefined` when none is flowing. */
export declare function useAgentStream(threadRootIdOrChannelId: string): AgentStreamEntry | undefined;
/** The person's live agent output setting for one thread, and how to change it. Off until turned on. */
export interface ThreadLiveStreamState {
    enabled: boolean;
    /** Optimistic: `enabled` changes at once and reverts if the server refuses. Resolves to the stored setting. */
    setEnabled: (enabled: boolean) => Promise<boolean>;
}
/** The live-output toggle for one thread (channel id plus thread root id), synced across the person's devices. */
export declare function useThreadLiveStream(channelId: string, threadRootId: string): ThreadLiveStreamState;
/** Every live `agent_status` frame in a channel (its threads included). */
export declare function useAgentStatuses(channelId: string): AgentStatus[];
/**
 * The agent the server offers on this composer's draft (`threadRootId` empty = the channel
 * composer), or undefined. See `OFFER_COPY` and `withOfferedMention` in the client.
 */
export declare function useOffer(channelId: string, threadRootId: string): OfferEntry | undefined;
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
/**
 * The composer's early-run indicator. Shows while a preparation is PREPARING; READY, EXPIRED and
 * CANCELLED_* clear it. Flips to not preparing on its own when `expiresAt` passes.
 */
export declare function usePreparation(channelId: string, threadRootId: string): Preparation;
/** A file the store knows about (from an upload or a `file.ready` event). */
export declare function useFile(fileId: string): File | undefined;
/** The known `File`s a message references, in `file_ids` order. */
export declare function useMessageFiles(messageId: string): File[];
export { TankStore } from "../client/store.js";
export type { ChannelPaging, ConnectionState, NotificationPaging, PendingMessage, TankState, ThreadView, Unreads, };
export interface TasksState {
    tasks: Task[];
    loading: boolean;
    /** The workspace has an agent, so Start does something. */
    hasAgent: boolean;
    /** The last load failed (the list may be what the store already had). */
    error: boolean;
    reload: () => void;
}
/** One Tread's tasks, live (the strip in a Tread, both views). */
export declare function useTasks(workspaceId: string, channelId: string): TasksState;
export interface WorkspaceTasksState extends TasksState {
    /** Ready to check across the workspace, for Home's count. */
    readyToCheck: number;
}
/** Every task in every Tread the person can see, live (Command on Home). */
export declare function useWorkspaceTasks(workspaceId: string): WorkspaceTasksState;
/** One task from the store, fetched when it is not there yet. */
export declare function useTask(taskId: string): Task | undefined;
/**
 * Whether this person may open a task: `not_in_tread` when the server says it is in a Tread
 * they're not in (a task link handed to somebody outside it), `gone` when there is no such
 * task for them, else the task. It always asks the server once per id, and a refusal wins
 * over whatever the store holds, so a link never shows a task its Tread would not.
 */
export type TaskAccess = {
    state: "loading";
    task?: undefined;
} | {
    state: "ready";
    task: Task;
} | {
    state: "not_in_tread" | "gone" | "error";
    task?: undefined;
};
export declare function useTaskAccess(taskId: string): TaskAccess;
/** The view this person reads a Tread in (their pick, else the Tread's default, else Builder). */
export declare function useChannelView(channelId: string): ChannelView.BUILDER | ChannelView.SIMPLE;

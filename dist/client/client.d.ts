import { type Client, type Interceptor, type Transport } from "@connectrpc/connect";
import { AgentService, type Run } from "../contracts/tank/agent/v1/agent_pb.js";
import { AiService } from "../contracts/tank/ai/v1/ai_pb.js";
import { AssetsService } from "../contracts/tank/assets/v1/assets_pb.js";
import { NeuralCameraService } from "../contracts/tank/assets/v1/neural_camera_pb.js";
import { NeuralEditService } from "../contracts/tank/assets/v1/neural_edit_pb.js";
import { NeuralLibraryService, NeuralStudioService } from "../contracts/tank/assets/v1/neural_studio_pb.js";
import { ScreenStudioService } from "../contracts/tank/assets/v1/screen_studio_pb.js";
import { AuthService } from "../contracts/tank/auth/v1/auth_pb.js";
import { BillingService } from "../contracts/tank/billing/v1/billing_pb.js";
import type { BlockAction } from "../contracts/tank/blocks/v1/blocks_pb.js";
import { CaptureDeviceService, CaptureService } from "../contracts/tank/capture/v1/capture_pb.js";
import { ChannelBreakoutService } from "../contracts/tank/channel/v1/breakout_pb.js";
import { type Channel, ChannelService, ChannelType, type ChannelView, type TreadGoal } from "../contracts/tank/channel/v1/channel_pb.js";
import { ChannelConnectionService } from "../contracts/tank/channel/v1/connections_pb.js";
import { CommandService } from "../contracts/tank/command/v1/command_pb.js";
import { EnvironmentService } from "../contracts/tank/environment/v1/environment_pb.js";
import { EnvVarService } from "../contracts/tank/envvars/v1/envvars_pb.js";
import { type File, FilesService } from "../contracts/tank/files/v1/files_pb.js";
import { MediaService } from "../contracts/tank/files/v1/media_pb.js";
import { FlowService } from "../contracts/tank/flow/v1/flow_pb.js";
import { GuideService } from "../contracts/tank/guide/v1/guide_pb.js";
import { HostingService } from "../contracts/tank/hosting/v1/hosting_pb.js";
import { ChatService, type Message, MessageKind, type PostMessageRequest } from "../contracts/tank/message/v1/message_pb.js";
import { MonitorService, type Widget } from "../contracts/tank/monitor/v1/monitor_pb.js";
import { type Notification, NotificationService } from "../contracts/tank/notification/v1/notification_pb.js";
import { type DescribeStatusResponse, type Presence, PresenceService, type PresenceStatus } from "../contracts/tank/presence/v1/presence_pb.js";
import { PublicResultCatalogService, ResultCatalogService } from "../contracts/tank/results/v1/results_pb.js";
import { CollabService } from "../contracts/tank/review/v1/collab_pb.js";
import { NeuralReviewService } from "../contracts/tank/review/v1/neural_pb.js";
import { ReviewService } from "../contracts/tank/review/v1/review_pb.js";
import { type CheckReason, type ListTasksResponse, type Task, TaskSort as TaskListSort, TaskService, type TaskStage, type TaskSurface } from "../contracts/tank/task/v1/task_pb.js";
import { type Mark, type MarkType, TopoService } from "../contracts/tank/topo/v1/topo_pb.js";
import { ReconstructService } from "../contracts/tank/vision/v1/vision_pb.js";
import { type Draft, type GetBootstrapResponse, type Invite, type Member, type PendingInvite, type ProductTrial, Role, type Workspace, WorkspaceService } from "../contracts/tank/workspace/v1/workspace_pb.js";
import { Emitter } from "./emitter.js";
import { RealtimeClient, type RealtimeOptions, type WebSocketCtor } from "./realtime.js";
import { type SidebarGroup, type SidebarLayoutData } from "./sidebarLayout.js";
import { type TankStorage } from "./storage.js";
import { TankStore } from "./store.js";
import { type TankAuth } from "./transport.js";
import { type UploadInput, type XhrCtor } from "./upload.js";
import { type RandomBytes } from "./uuidv7.js";
export interface TankClientOptions {
    /** How long one attempt at posting a message may take before it is retried. Default 15 s. */
    sendTimeoutMs?: number;
    /** API origin, e.g. `https://api.tank.chat`. */
    baseUrl: string;
    /** Gateway origin, e.g. `wss://gw.tank.chat`. */
    wsUrl: string;
    auth: TankAuth;
    /** Persistence for cursors, the outbox and recent channel caches. Default: in-memory. */
    storage?: TankStorage;
    fetch?: typeof globalThis.fetch;
    WebSocket?: WebSocketCtor;
    /** For `uploadFile` progress. Default: `globalThis.XMLHttpRequest` when present, else `fetch` (no byte progress). */
    XMLHttpRequest?: XhrCtor;
    interceptors?: Interceptor[];
    /** Replace the Connect transport entirely (tests, React Native, node). `baseUrl`/`auth`/`fetch` are then unused. */
    transport?: Transport;
    /**
     * Which of the device's signed-in accounts this client acts as. One device holds several — the
     * same person often belongs to workspaces under different email addresses — and each gets its own
     * client, its own store and its own socket, so unread counts stay live in all of them at once.
     * Give each one its own `storage` namespace or they will overwrite each other's cache.
     */
    actAsUserId?: string;
    realtime?: Pick<RealtimeOptions, "heartbeatMs" | "gapBufferMs" | "backoff" | "capabilities" | "listenOnline" | "onlineSignal">;
    /**
     * Random bytes for `client_msg_id` (UUIDv7). Default: `crypto.getRandomValues`.
     * Pass `(n) => Crypto.getRandomBytes(n)` from `expo-crypto` when the global is not polyfilled.
     */
    randomBytes?: RandomBytes;
    /** Messages kept per recently viewed channel in storage. Default 200. */
    cachedMessagesPerChannel?: number;
    /** Channels whose messages are cached. Default 20. */
    cachedChannels?: number;
    now?: () => number;
}
export interface SendMessageInput {
    channelId: string;
    text?: string;
    threadRootId?: string;
    richText?: PostMessageRequest["richText"];
    blocks?: PostMessageRequest["blocks"];
    fileIds?: string[];
    metadata?: PostMessageRequest["metadata"];
    alsoSendToChannel?: boolean;
    kind?: MessageKind;
    /**
     * Explicit mentions merged by the server with those in `richText`: how a message summons an
     * agent the person did not type (see `withOfferedMention`).
     */
    mentionIds?: string[];
}
export interface UpdateMessageInput {
    text?: string;
    richText?: PostMessageRequest["richText"];
    blocks?: PostMessageRequest["blocks"];
    metadata?: PostMessageRequest["metadata"];
}
export interface CreateChannelInput {
    workspaceId: string;
    name: string;
    /** Default `ChannelType.PUBLIC`. */
    type?: ChannelType;
    purpose?: string;
    memberIds?: string[];
}
export interface SetGoalInput {
    goal: string;
    assigneeIds?: string[];
    pipelineStatus?: string;
}
export type RoleName = "owner" | "admin" | "member" | "guest";
export interface LoadNotificationsInput {
    workspaceId: string;
    /** Only rows without `read_at`. Default false. */
    unreadOnly?: boolean;
    /** Opaque cursor from a previous page (`nextCursor`); omit for the first page. */
    cursor?: string;
    /** Default 30. */
    limit?: number;
}
export interface LoadNotificationsResult {
    notifications: Notification[];
    /** "" when there is no further page. */
    nextCursor: string;
    hasMore: boolean;
    /** Total unread in the workspace, independent of paging. */
    unreadCount: number;
}
export interface ListTasksInput {
    workspaceId: string;
    /** One Tread; leave out for Command (every Tread the caller can see). */
    channelId?: string;
    stages?: TaskStage[];
    askedBy?: string;
    limit?: number;
    /** TaskListSort.ACTIVITY puts the task with the newest last_activity_at first. */
    sort?: TaskListSort;
}
/** Who to tell when a task reaches a stage. */
export interface NotifyPick {
    stage: TaskStage;
    userId: string;
}
export interface CreateTaskInput {
    workspaceId: string;
    title: string;
    details?: string;
    /** Start a run on it now instead of waiting in Queued. */
    startNow?: boolean;
    notify?: NotifyPick[];
    /** Uploaded files to attach (at most 10); they join the Tread when the task starts. */
    fileIds?: string[];
}
export interface ListRunsInput {
    workspaceId?: string;
    channelId?: string;
    threadRootId?: string;
    cursor?: string;
    /** Default 50 (5 with a `threadRootId`). */
    limit?: number;
}
export interface SetStatusInput {
    workspaceId: string;
    status: PresenceStatus;
    customText?: string;
    customEmoji?: string;
    /** When the custom status clears: ms since epoch or a Date. */
    expiresAt?: number | Date;
    /** While the status lasts, TANK answers anyone who @mentions or DMs me with this. Empty turns it off. */
    autoReply?: string;
}
export interface UploadFileOptions {
    workspaceId: string;
    channelId?: string;
    /** Bytes sent so far out of the total (called at least at 0 and at `total`). */
    onProgress?: (loaded: number, total: number) => void;
    signal?: AbortSignal;
}
export interface LoadChannelOptions {
    /** `before` pages older than what is loaded (default); `after` pages newer (catch-up). */
    direction?: "before" | "after";
    limit?: number;
    kinds?: MessageKind[];
}
export interface TankClientEvents {
    /** The gateway asked for a full resync; bootstraps were re-run. */
    resync: undefined;
    /** An outbox entry finally failed (non-retryable or retries exhausted). */
    sendFailed: {
        clientMsgId: string;
        error: string;
    };
}
/** One thread's live agent output setting: a thread is identified by its channel and root message. */
export interface ThreadLiveStreamInput {
    workspaceId: string;
    channelId: string;
    threadRootId: string;
    enabled: boolean;
}
export declare class TankClient {
    readonly transport: Transport;
    readonly auth: Client<typeof AuthService>;
    readonly workspaces: Client<typeof WorkspaceService>;
    readonly channels: Client<typeof ChannelService>;
    readonly chat: Client<typeof ChatService>;
    readonly presence: Client<typeof PresenceService>;
    readonly files: Client<typeof FilesService>;
    /** Resumable uploads of large media, playback links and storage usage. */
    readonly media: Client<typeof MediaService>;
    /** The content library: assets, tags, fields, collections, saved views, cut renders. */
    readonly assets: Client<typeof AssetsService>;
    /** Review on library assets: timecoded comments, approvals, versions, review links, guests, transcripts. */
    readonly review: Client<typeof ReviewService>;
    /** Neural in review: first reviewer, spoken notes, roll-up, fix check, subtitles, practice audience, ask the video. */
    readonly neuralReview: Client<typeof NeuralReviewService>;
    /** Collaboration on Keyframe: upload links, presentations, asset tasks, retention, your own bucket, mounted drive. */
    readonly collab: Client<typeof CollabService>;
    /** Neural editing in Blueprint: rough cuts, selects, reframe, beats, B-roll, chapters, ordered cuts. */
    readonly neuralEdit: Client<typeof NeuralEditService>;
    /** The Neural camera: live notes, commands, shot list, coach and take scores while recording. */
    readonly neuralCamera: Client<typeof NeuralCameraService>;
    readonly neuralStudio: Client<typeof NeuralStudioService>;
    /** Camera to 3D: Neural reads a frame, neural-shape rebuilds the subject, Blueprint holds the model. */
    readonly reconstruct: Client<typeof ReconstructService>;
    /** Flow: what the air does around any shape. Quotes, solved and estimated runs, forces and fields. */
    readonly flow: Client<typeof FlowService>;
    /** The results catalog: 3D Maker builds and their Flow numbers by vertical (cyclist first), scored and published. */
    readonly results: Client<typeof ResultCatalogService>;
    /** Published catalog entries, read with no sign-in. */
    readonly publicResults: Client<typeof PublicResultCatalogService>;
    readonly screenStudio: Client<typeof ScreenStudioService>;
    /** Neural looking after the library: risk flags, duplicate takes, questions and where a clip fits. */
    readonly neuralLibrary: Client<typeof NeuralLibraryService>;
    /** Cameras, recorders and editor plugins paired to the workspace by a short code (camera to cloud). */
    readonly capture: Client<typeof CaptureService>;
    /** What a paired device itself calls: pairing, status and clip uploads, with its own token. */
    readonly captureDevice: Client<typeof CaptureDeviceService>;
    /** Another workspace connected into a channel. */
    readonly connections: Client<typeof ChannelConnectionService>;
    /** A channel and its content moved or forked into a workspace of its own. */
    readonly breakout: Client<typeof ChannelBreakoutService>;
    readonly agents: Client<typeof AgentService>;
    /** Same client as `agents`. */
    readonly agent: Client<typeof AgentService>;
    readonly notifications: Client<typeof NotificationService>;
    /** The map of a Tread: the marks that make up its Topo strip. */
    readonly topo: Client<typeof TopoService>;
    /** Radar: widgets, sources and series. */
    readonly monitor: Client<typeof MonitorService>;
    /** Slash commands: what the composer offers and what happens when one is sent. */
    readonly command: Client<typeof CommandService>;
    /** Subscriptions, checkouts and the billing portal; the phone reports App Store purchases here. */
    readonly billing: Client<typeof BillingService>;
    /** The chat with TANK's own model at /ai: conversations, the streamed reply, settings. */
    readonly ai: Client<typeof AiService>;
    /** Services graded by the world: environments, scores, the public conversation. Readable signed out. */
    readonly environment: Client<typeof EnvironmentService>;
    /** The Infrastructure page: a Tread's product, its state, log and live check. */
    readonly hosting: Client<typeof HostingService>;
    /** Settings > Environment: a workspace's plain variables and write-only secrets. Owners and admins only. */
    readonly envVars: Client<typeof EnvVarService>;
    /** Tasks: one piece of work in a Tread, moving through stages; Command is every Tread's. */
    readonly tasks: Client<typeof TaskService>;
    /** Guide: what can be done on a connected webpage, the walk-through of a task, and how it is worded. */
    readonly guide: Client<typeof GuideService>;
    readonly realtime: RealtimeClient;
    readonly store: TankStore;
    readonly storage: TankStorage;
    readonly events: Emitter<TankClientEvents>;
    private readonly opts;
    private readonly now;
    private readonly randomBytes;
    private readonly outbox;
    private readonly recentChannels;
    /** Treads being fetched because an event named one the store does not have. */
    private readonly fetchingChannels;
    /** Member ids already asked for, per workspace, so an id that is no member is asked once. */
    private readonly askedMembers;
    private readonly memberQueue;
    private memberTimer;
    private started;
    private hydrated;
    private typingSweep;
    private persistTimer;
    private unsubscribers;
    private sendBackoff;
    private downloadUrls;
    private markListeners;
    private readonly sidebarLayouts;
    private readonly sidebarListeners;
    /** Saves of the sidebar layout, one at a time so the last edit is the last write. */
    private sidebarSaves;
    private sidebarPending;
    /** The workspace's own channel groups (set by owners and admins), as this person may see them. */
    private readonly workspaceGroups;
    private workspaceGroupSaves;
    private workspaceGroupsPending;
    private widgetListeners;
    private downloadUrlInFlight;
    constructor(opts: TankClientOptions);
    /** Hydrates from storage, opens the gateway socket and flushes the outbox. */
    start(): Promise<void>;
    stop(): Promise<void>;
    /**
     * Members matching `query`, from the server.
     *
     * Bootstrap loads at most 200 members and mention suggestions used to filter
     * only those, so in a larger workspace the person you meant was simply
     * absent from the list. This asks the server, which searches everyone, and
     * folds the results into the store so their names resolve everywhere else.
     * An empty query returns nothing rather than the first page: the caller has
     * the bootstrap set for that.
     */
    searchMembers(workspaceId: string, query: string, limit?: number): Promise<Member[]>;
    /**
     * Delete a file: its bytes, its record, and its place in every message that
     * carried it. The server decides who may — the uploader or a workspace
     * admin — and answers with the messages that changed, which are applied
     * here so the chip goes at once rather than on the next event.
     */
    deleteFile(fileId: string): Promise<void>;
    /**
     * Stop an agent run from a client. The server decides who may (the person who asked for it, the
     * workspace's admins, the agent itself); the returned run replaces the store's copy at once.
     */
    stopRun(runId: string, reason?: string): Promise<Run | undefined>;
    /**
     * Seeds the early-run indicator from a draft the app just loaded or saved (GetDraft / PutDraft):
     * its tagged agents and any preparation the server has started for it. Call it with every draft
     * response; a draft with nothing to report clears what the store held for that composer.
     */
    seedPreparationFromDraft(draft: Draft): void;
    /**
     * Fetch what the run has streamed so far and put it in the store under `key` (thread root id, else
     * channel id). Call it when a `stale` stream entry appears or a thread is opened mid-run. The server
     * answers empty when the person's live-output preference is off, the run has ended, or its live
     * line is over while the run goes on (its checks, its merge, its deploy). An empty answer drops
     * the entry the store held when the request was sent, unless a frame arrived in the meantime:
     * what the server no longer has is not what the run is doing now.
     */
    refreshAgentStreamTail(key: string, runId: string, channelId?: string): Promise<void>;
    /**
     * Turn live agent output on or off for the caller in one thread. Optimistic: the store changes at
     * once (turning off drops that thread's partial text) and reverts on error. Turning it on while a
     * run is working there fetches what the run has said so far, after the server has stored the
     * setting (the tail answers empty while it is off). Resolves to the stored setting.
     */
    setThreadLiveStream(input: ThreadLiveStreamInput): Promise<boolean>;
    /**
     * The caller's live-output setting for one thread, for a client that opens it. Syncs the store to
     * the answer and, when the setting is on while a run works there, fetches the run's tail.
     */
    getThreadLiveStream(input: Omit<ThreadLiveStreamInput, "enabled">): Promise<boolean>;
    /** Fetch the tail of the thread's run when one is working there. Best effort: the stored message wins. */
    private tailIfRunning;
    /**
     * Load where every member has read to in a Tread (or one thread), for read receipts. The
     * server answers empty when the Tread has receipts off; after this, read_position.updated
     * events keep the positions moving.
     */
    loadReadPositions(channelId: string, threadRootId?: string): Promise<void>;
    /** GetBootstrap for a workspace: workspace, me, channels, read states, capped members. */
    bootstrap(workspaceId: string): Promise<GetBootstrapResponse>;
    /** Pages messages into the store. Resolves to whether more exist in that direction. */
    loadChannel(channelId: string, opts?: LoadChannelOptions): Promise<boolean>;
    /**
     * Fetches the newest page and makes it the channel's timeline, discarding cached rows the server no
     * longer returns (deleted messages, tombstoned agent cards). On failure the cache is left alone, so
     * an offline open still paints. Resolves to whether older messages exist.
     */
    private loadChannelTail;
    /** Loads a thread's root and replies (paging with after_thread_seq). Resolves to whether more exist. */
    loadThread(rootId: string, opts?: {
        limit?: number;
    }): Promise<boolean>;
    /** Subscribe to a channel's live events, mark it focused, and remember it for caching. */
    viewChannel(channelId: string): void;
    viewThread(rootId: string): void;
    /** The other half of viewThread: the thread's screen has gone. */
    leaveThread(rootId: string): void;
    /**
     * Optimistic send: the message shows up immediately under its client_msg_id,
     * is persisted to the outbox, posted (retried with backoff on transient
     * errors, resent after reconnect) and reconciled with the echoed event or
     * the RPC response, whichever comes first.
     */
    sendMessage(input: SendMessageInput): Promise<{
        clientMsgId: string;
    }>;
    /** Re-attempt a failed outbox entry. */
    retryMessage(clientMsgId: string): void;
    /** Drop a failed outbox entry and its optimistic row. */
    discardMessage(clientMsgId: string): Promise<void>;
    /**
     * Mark a channel read up to `seq` (default: the channel's newest). Optimistic.
     * With `threadRootId` set this marks the thread read up to `threadSeq` (default: the newest reply
     * known to the store) and sends only the thread fields; the channel's read seq is untouched unless
     * `seq` is passed explicitly.
     */
    markRead(channelId: string, seq?: bigint, threadRootId?: string, threadSeq?: bigint): Promise<void>;
    /**
     * Mark a thread read up to `threadSeq` (default: the newest reply known to the store, or the root's
     * reply_count). Optimistic: `threadReadStates[rootId]` updates immediately. The channel id comes from
     * the root message (or `opts.channelId` when the root is not loaded).
     */
    markThreadRead(threadRootId: string, threadSeq?: bigint, opts?: {
        channelId?: string;
        seq?: bigint;
    }): Promise<void>;
    /** Edit a message. Optimistic: the store shows the new body immediately and rolls back on error. */
    updateMessage(messageId: string, input: UpdateMessageInput): Promise<Message | undefined>;
    /**
     * Delete a whole thread: the root, every reply, and any agent run still working in it.
     * Optimistic: the thread vanishes at once and comes back on error. Returns how many
     * agent runs the server cancelled, so the caller can say so.
     */
    deleteThread(threadRootId: string): Promise<number>;
    /** Delete a message. Optimistic: removed from every index immediately, restored on error. */
    deleteMessage(messageId: string): Promise<void>;
    /**
     * Join a channel. Optimistic when the channel is already in the store (e.g. listed as an unjoined
     * public channel); the server's channel replaces it on success, the previous row comes back on error.
     */
    joinChannel(channelId: string): Promise<Channel | undefined>;
    /** Leave a channel. Optimistic: the channel leaves the sidebar immediately, and returns on error. */
    leaveChannel(channelId: string): Promise<void>;
    /** Create a channel and put it in the store. Resolves to the server's channel. */
    createChannel(input: CreateChannelInput): Promise<Channel>;
    /** Set a Tread's goal. Optimistic: the channel shows the goal immediately, rolled back on error. */
    /** Delete a Tread or Radar for everyone. The store drops it at once; `ChannelDeleted` reaches other clients. */
    deleteChannel(channelId: string): Promise<void>;
    setGoal(channelId: string, goal: SetGoalInput | TreadGoal): Promise<Channel | undefined>;
    /** Invite someone to a workspace by email. Resolves to the invite id. */
    invite(workspaceId: string, email: string, role?: Role | RoleName): Promise<string>;
    /** Invites sent and not yet accepted. Shown beside members, so an invite is visible work. */
    listInvites(workspaceId: string): Promise<Invite[]>;
    /** Makes the emailed link stop working. Admins only, matching who may send one. */
    revokeInvite(workspaceId: string, inviteId: string): Promise<void>;
    /**
     * Invites waiting for the signed-in person, across every workspace.
     *
     * Signing up instead of opening the emailed link leaves you with no workspaces and a screen that
     * says "create one" — which is what the first two people invited to a real team both did, ending
     * up alone in workspaces of their own while their invites sat unopened.
     */
    myInvites(): Promise<PendingInvite[]>;
    /**
     * Starts a week's free trial of an add-on Guide offered (`blueprint`, `atlas`, `keyframe`):
     * the server grants it for seven days and it lapses by itself. The trial lands in the stored
     * setup at once, which counts it among the entitlements' add-ons so the product opens now;
     * `workspace_setup.updated` brings the server's whole setup right after, and a bootstrap in the
     * background brings the server's own entitlements.
     */
    startProductTrial(workspaceId: string, addon: string): Promise<ProductTrial | undefined>;
    /** Joins a workspace already expecting you. Matched on your own address, so it needs no token. */
    acceptInvite(workspaceId: string): Promise<Workspace | undefined>;
    addReaction(messageId: string, emoji: string): Promise<unknown>;
    removeReaction(messageId: string, emoji: string): Promise<unknown>;
    /** A user interacted with a block; delivered to the owning app/agent as an event. */
    postBlockAction(action: Pick<BlockAction, "messageId" | "blockId" | "actionId" | "value">): Promise<unknown>;
    /**
     * Page a workspace's notifications (newest first) into the store. Without `cursor` this is the first
     * page of the `unreadOnly ? "unread" : "all"` list; pass the previous `nextCursor` for the next one.
     * The response's `unread_count` reseeds `unreadNotificationCount[workspaceId]`.
     */
    loadNotifications(input: LoadNotificationsInput): Promise<LoadNotificationsResult>;
    /**
     * The marks for a channel's Topo strip, plus the channel's newest seq so the strip can scale its
     * axis without having paged the messages in.
     *
     * Deliberately not in the normalized store. Marks are derived from rows the server already has,
     * they are scoped to the caller, and a channel's strip is cheap to recompute — caching them would
     * mean inventing an invalidation rule for every event that can move a mention, a read horizon or
     * a deletion, which is strictly more work than asking again.
     */
    /**
     * Called when a stored mark is created, resolved or dismissed anywhere the caller is subscribed.
     * Returns its own unsubscribe, so a component can hand it straight to an effect.
     *
     * Stored marks only: a derived mark has no lifecycle to report, and recomputing one is cheaper
     * than keeping it in step.
     */
    /** A Radar widget got a new point or health (monitor.widget.updated on a subscribed channel). */
    onWidgetUpdated(fn: (widget: Widget) => void): () => void;
    /** How this person arranged the sidebar in a workspace; undefined until it has been loaded. */
    sidebarLayout(workspaceId: string): SidebarLayoutData | undefined;
    onSidebarLayout(fn: () => void): () => void;
    /** Reads the layout from the server (it also arrives with the bootstrap and in live events). */
    loadSidebarLayout(workspaceId: string): Promise<SidebarLayoutData>;
    /**
     * Saves a layout, optimistically: the store shows it at once and goes back if the server
     * refuses. SetSidebarLayout writes only this field, so a stale preferences save elsewhere
     * cannot undo it.
     */
    setSidebarLayout(workspaceId: string, next: SidebarLayoutData): Promise<void>;
    /** Applies a change to the current layout and saves it: `client.editSidebarLayout(ws, (l) => moveChannel(l, id, g))`. */
    editSidebarLayout(workspaceId: string, edit: (layout: SidebarLayoutData) => SidebarLayoutData): Promise<void>;
    /** The workspace's channel groups, shown to everyone above their own; undefined until loaded. */
    workspaceChannelGroups(workspaceId: string): SidebarGroup[] | undefined;
    /** Reads the workspace's groups; the server leaves out channels this person cannot see. */
    loadWorkspaceChannelGroups(workspaceId: string): Promise<SidebarGroup[]>;
    /**
     * Saves the workspace's groups (owners and admins only), optimistically like the personal
     * layout: shown at once, put back if the server refuses.
     */
    setWorkspaceChannelGroups(workspaceId: string, next: SidebarGroup[]): Promise<void>;
    /** Applies a change to the workspace's groups and saves it. */
    editWorkspaceChannelGroups(workspaceId: string, edit: (groups: SidebarGroup[]) => SidebarGroup[]): Promise<void>;
    private applyWorkspaceGroups;
    private applySidebarLayout;
    private notifySidebar;
    onMarkUpdated(fn: (mark: Mark) => void): () => void;
    listMarks(channelId: string, types?: MarkType[]): Promise<{
        marks: Mark[];
        lastSeq: bigint;
    }>;
    /**
     * Mark notifications read (no ids = every unread one in the workspace). Optimistic: rows flip and the
     * badge drops immediately; the previous rows and count come back if the RPC fails.
     */
    markNotificationsRead(workspaceId: string, notificationIds?: string[]): Promise<void>;
    /** Page runs (newest first) into `runsById` / `runsByThread`. Resolves to the page and its next cursor. */
    listRuns(input?: ListRunsInput): Promise<{
        runs: Run[];
        nextCursor: string;
    }>;
    private keepTask;
    /** A Tread's tasks (channelId) or every Tread's the caller can see (Command), into the store. */
    listTasks(input: ListTasksInput): Promise<ListTasksResponse>;
    getTask(taskId: string): Promise<Task>;
    /** Add a task to a Tread. */
    createTask(input: CreateTaskInput & {
        channelId: string;
    }): Promise<Task>;
    /** Command's Add task: a new Tread whose goal is the title, with the task in it. */
    createTaskWithChannel(input: CreateTaskInput): Promise<{
        task: Task;
        channel: Channel | undefined;
    }>;
    startTask(taskId: string): Promise<Task>;
    /**
     * Looks right, with the one-tap reasons the person picked (optional). `surfaces` names the
     * places being checked; empty checks every surface that is ready (or the whole task).
     */
    confirmTask(taskId: string, reasons?: CheckReason[], surfaces?: TaskSurface[]): Promise<Task>;
    /** Not yet: the sentence goes to the Tread as the caller and the work goes back. */
    sendBackTask(taskId: string, text: string): Promise<Task>;
    /** Try again on a stuck task. */
    renameTask(taskId: string, title: string): Promise<Task>;
    retryTask(taskId: string): Promise<Task>;
    /** Stop a task at any stage short of Done: the live run is stopped and the task becomes Cancelled. */
    cancelTask(taskId: string): Promise<Task>;
    /**
     * Send to: tell people in the task's Tread about it now, at its current stage, with an
     * optional note (500 characters at most; Activity only, never a push). The server refuses
     * the whole call if anyone named isn't a person in the Tread. Returns who was told.
     */
    sendTask(taskId: string, userIds: readonly string[], note?: string): Promise<string[]>;
    /** Replace the task's own notify picks (workspace rules stay). */
    setTaskNotify(taskId: string, notify: NotifyPick[], askerMuted?: boolean): Promise<Task>;
    /**
     * This person's view of a Tread (Builder or Simple). Optimistic: the read state changes at
     * once and rolls back on error; other devices hear it as channel_preference.updated.
     */
    setChannelView(channelId: string, view: ChannelView): Promise<void>;
    /** A Tread admin's default view for people who have not picked one. */
    setChannelDefaultView(channelId: string, view: ChannelView): Promise<Channel | undefined>;
    /** Fetch one run into the store. */
    getRun(runId: string): Promise<Run | undefined>;
    /**
     * Set my presence status (and optional custom status). Optimistic: `presence[me]` changes immediately
     * and is rolled back if the RPC fails; the server's presence replaces it on success.
     */
    setStatus(input: SetStatusInput): Promise<Presence | undefined>;
    /**
     * "Deep in a Rust refactor until 3" → a status, emoji, expiry and auto-reply to review. Nothing is
     * written; pass the result to `setStatus`. `localTime` is "HH:MM" in the person's zone (defaults to now).
     */
    describeStatus(description: string, localTime?: string): Promise<DescribeStatusResponse>;
    /**
     * Upload a file: `CreateUpload` → PUT the bytes to the pre-signed URL (multipart parts when the server
     * returns `part_urls`) → `CompleteUpload`. Resolves to the `File`, which is also put in `filesById`.
     * `file` is a Blob/File on web and node, or `{ uri, name, mime, size }` on React Native.
     */
    uploadFile(file: UploadInput, opts: UploadFileOptions): Promise<File>;
    /**
     * A pre-signed download URL for a file, memoized for 10 minutes (or the server's expiry, if sooner).
     * `inline` asks for a URL the browser displays rather than saves; the server grants it only for
     * types it is safe to render (see `previewable`) and the two kinds are memoized apart.
     */
    getDownloadUrl(fileId: string, opts?: {
        inline?: boolean;
        page?: boolean;
    }): Promise<string>;
    private flushOutbox;
    private flushOne;
    private persistOutboxEntry;
    private wireRealtime;
    /**
     * Loads the members a message names that the store has never loaded: its author and the
     * people it mentions. Bootstrap loads 200 members, and a member added since (a crew agent
     * made a minute ago, 2026-10-25) was shown by number, "@2114522309032153088". Asked in one
     * batch per workspace, each id once.
     */
    private namePeopleIn;
    private loadQueuedMembers;
    /** Fetches a Tread the store does not have yet, once at a time. */
    private ensureChannel;
    private refreshChannel;
    /** Re-reads a held Tread once at a time; a NotFound answer removes it. */
    private ensureChannelStillExists;
    private readyBefore;
    /** Threads on screen, by how many screens hold each (viewThread / leaveThread). */
    private readonly openThreads;
    /**
     * Fetches everything posted in a channel after the newest message this device holds,
     * page by page. A channel loaded once in a session was never asked again: leaving it
     * unsubscribes it (a DM's messages reach only those viewing it), so what arrived while
     * elsewhere stayed missing until the app restarted (Robby, 2026-11-09: a DM stuck seven
     * messages behind, his own among them). Opening a channel and reconnecting both call it.
     */
    catchUpChannel(channelId: string): Promise<void>;
    private catchUpRecent;
    /**
     * Every thread still on screen, read again whole. Catching a channel up asks only for what
     * came after its newest message, so a reply that changed in place while the phone slept (an
     * agent's answer replacing its "Reading the thread…") was never fetched, and a thread left
     * open showed the placeholder for half an hour after the answer was written (tank-team
     * #books, 2026-11-30). A thread is loaded on opening it; one that stays open is loaded again
     * on every reconnect and resync.
     */
    private reloadOpenThreads;
    private resync;
    private touchRecent;
    private schedulePersist;
    private persistNow;
    /**
     * Read progress, saved whenever it moves.
     *
     * Without this the only record of what had been read was the bootstrap
     * snapshot, which is written once per GetBootstrap and never updated. Anything
     * read afterwards was lost on the next launch, so the same messages came back
     * unread every time somebody signed in — no amount of reading them helped,
     * because reading was not what got saved.
     */
    private persistReadStates;
    private hydrate;
    private hydrateOnce;
}
export declare function createTankClient(opts: TankClientOptions): TankClient;
/** The channel a realtime subject is about (evt.<ws>.ch.<id>), or "". */
export declare function channelOfSubject(subject: string): string;

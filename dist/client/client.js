import { create, fromJson, toJson } from "@bufbuild/protobuf";
import { timestampFromMs } from "@bufbuild/protobuf/wkt";
import { Code, ConnectError, createClient, } from "@connectrpc/connect";
import { isTerminalRunState } from "../blocks/runTone.js";
import { AgentService } from "../contracts/tank/agent/v1/agent_pb.js";
import { AiService } from "../contracts/tank/ai/v1/ai_pb.js";
import { AssetsService } from "../contracts/tank/assets/v1/assets_pb.js";
import { NeuralCameraService } from "../contracts/tank/assets/v1/neural_camera_pb.js";
import { NeuralEditService } from "../contracts/tank/assets/v1/neural_edit_pb.js";
import { NeuralLibraryService, NeuralStudioService } from "../contracts/tank/assets/v1/neural_studio_pb.js";
import { ScreenStudioService } from "../contracts/tank/assets/v1/screen_studio_pb.js";
import { AuthService, PrincipalKind } from "../contracts/tank/auth/v1/auth_pb.js";
import { BillingService } from "../contracts/tank/billing/v1/billing_pb.js";
import { CaptureDeviceService, CaptureService } from "../contracts/tank/capture/v1/capture_pb.js";
import { ChannelBreakoutService } from "../contracts/tank/channel/v1/breakout_pb.js";
import { ChannelReadStateSchema, ChannelService, ChannelType, TreadGoalSchema, } from "../contracts/tank/channel/v1/channel_pb.js";
import { ChannelConnectionService } from "../contracts/tank/channel/v1/connections_pb.js";
import { CommandService } from "../contracts/tank/command/v1/command_pb.js";
import { EnvironmentService } from "../contracts/tank/environment/v1/environment_pb.js";
import { EnvVarService } from "../contracts/tank/envvars/v1/envvars_pb.js";
import { FilesService } from "../contracts/tank/files/v1/files_pb.js";
import { MediaService } from "../contracts/tank/files/v1/media_pb.js";
import { FlowService } from "../contracts/tank/flow/v1/flow_pb.js";
import { PublicResultCatalogService, ResultCatalogService, } from "../contracts/tank/results/v1/results_pb.js";
import { GuideService } from "../contracts/tank/guide/v1/guide_pb.js";
import { HostingService } from "../contracts/tank/hosting/v1/hosting_pb.js";
import { ChatService, MessageKind, MessageSchema, PostMessageRequestSchema, } from "../contracts/tank/message/v1/message_pb.js";
import { MonitorService } from "../contracts/tank/monitor/v1/monitor_pb.js";
import { NotificationService } from "../contracts/tank/notification/v1/notification_pb.js";
import { PresenceSchema, PresenceService, } from "../contracts/tank/presence/v1/presence_pb.js";
import { CollabService } from "../contracts/tank/review/v1/collab_pb.js";
import { NeuralReviewService } from "../contracts/tank/review/v1/neural_pb.js";
import { ReviewService } from "../contracts/tank/review/v1/review_pb.js";
import { TaskSort as TaskListSort, TaskNotifySchema, TaskService, } from "../contracts/tank/task/v1/task_pb.js";
import { TopoService } from "../contracts/tank/topo/v1/topo_pb.js";
import { ReconstructService } from "../contracts/tank/vision/v1/vision_pb.js";
import { GetBootstrapResponseSchema, Role, SidebarLayoutSchema, WorkspaceService, } from "../contracts/tank/workspace/v1/workspace_pb.js";
import { Backoff } from "./backoff.js";
import { Emitter } from "./emitter.js";
import { RealtimeClient } from "./realtime.js";
import { sameLayout } from "./sidebarLayout.js";
import { MemoryStorage, storageKeys } from "./storage.js";
import { TankStore, unpackEnvelope } from "./store.js";
import { createTankTransport } from "./transport.js";
import { inputMime, inputName, inputSize, putUpload, toBlob, } from "./upload.js";
import { cryptoRandomBytes, uuidv7 } from "./uuidv7.js";
function notifyRows(picks) {
    return (picks ?? []).map((p) => create(TaskNotifySchema, { stage: p.stage, userId: p.userId }));
}
const DOWNLOAD_URL_TTL_MS = 10 * 60_000;
const ROLE_BY_NAME = {
    owner: Role.OWNER,
    admin: Role.ADMIN,
    member: Role.MEMBER,
    guest: Role.GUEST,
};
const RETRYABLE = new Set([
    Code.Unavailable,
    Code.DeadlineExceeded,
    Code.Aborted,
    Code.Internal,
    Code.Unknown,
]);
const MAX_SEND_ATTEMPTS = 6;
/** How long one attempt at posting a message may take before it is retried. */
const SEND_TIMEOUT_MS = 15_000;
/**
 * Everything a TANK client app needs, wired together: typed Connect clients
 * for every service, the realtime gateway client, the normalized store, an
 * optimistic outbox, and persistence through `TankStorage`.
 */
/** A timeline page that takes longer than this is treated as failed, not pending. */
const LIST_TIMEOUT_MS = 20_000;
/** A `loading` flag older than this is a fetch that never came back. */
const STALE_LOAD_MS = 30_000;
/** How many of a thread's newest replies are read again whenever it is loaded. */
const REREAD_REPLIES = 50n;
function sidebarFromProto(sidebar) {
    return {
        groups: (sidebar?.groups ?? []).map((g) => ({ id: g.id, name: g.name, channelIds: [...g.channelIds] })),
        collapsed: [...(sidebar?.collapsed ?? [])],
    };
}
function groupsFromProto(groups) {
    return (groups ?? []).map((g) => ({ id: g.id, name: g.name, channelIds: [...g.channelIds] }));
}
function sidebarToProto(layout) {
    return create(SidebarLayoutSchema, {
        groups: layout.groups.map((g) => ({ id: g.id, name: g.name, channelIds: g.channelIds })),
        collapsed: layout.collapsed,
    });
}
export class TankClient {
    transport;
    auth;
    workspaces;
    channels;
    chat;
    presence;
    files;
    /** Resumable uploads of large media, playback links and storage usage. */
    media;
    /** The content library: assets, tags, fields, collections, saved views, cut renders. */
    assets;
    /** Review on library assets: timecoded comments, approvals, versions, review links, guests, transcripts. */
    review;
    /** Neural in review: first reviewer, spoken notes, roll-up, fix check, subtitles, practice audience, ask the video. */
    neuralReview;
    /** Collaboration on Keyframe: upload links, presentations, asset tasks, retention, your own bucket, mounted drive. */
    collab;
    /** Neural editing in Blueprint: rough cuts, selects, reframe, beats, B-roll, chapters, ordered cuts. */
    neuralEdit;
    /** The Neural camera: live notes, commands, shot list, coach and take scores while recording. */
    neuralCamera;
    neuralStudio;
    /** Camera to 3D: Neural reads a frame, neural-shape rebuilds the subject, Blueprint holds the model. */
    reconstruct;
    /** Flow: what the air does around any shape. Quotes, solved and estimated runs, forces and fields. */
    flow;
    /** The results catalog: 3D Maker builds and their Flow numbers by vertical (cyclist first), scored and published. */
    results;
    /** Published catalog entries, read with no sign-in. */
    publicResults;
    screenStudio;
    /** Neural looking after the library: risk flags, duplicate takes, questions and where a clip fits. */
    neuralLibrary;
    /** Cameras, recorders and editor plugins paired to the workspace by a short code (camera to cloud). */
    capture;
    /** What a paired device itself calls: pairing, status and clip uploads, with its own token. */
    captureDevice;
    /** Another workspace connected into a channel. */
    connections;
    /** A channel and its content moved or forked into a workspace of its own. */
    breakout;
    agents;
    /** Same client as `agents`. */
    agent;
    notifications;
    /** The map of a Tread: the marks that make up its Topo strip. */
    topo;
    /** Radar: widgets, sources and series. */
    monitor;
    /** Slash commands: what the composer offers and what happens when one is sent. */
    command;
    /** Subscriptions, checkouts and the billing portal; the phone reports App Store purchases here. */
    billing;
    /** The chat with TANK's own model at /ai: conversations, the streamed reply, settings. */
    ai;
    /** Services graded by the world: environments, scores, the public conversation. Readable signed out. */
    environment;
    /** The Infrastructure page: a Tread's product, its state, log and live check. */
    hosting;
    /** Settings > Environment: a workspace's plain variables and write-only secrets. Owners and admins only. */
    envVars;
    /** Tasks: one piece of work in a Tread, moving through stages; Command is every Tread's. */
    tasks;
    /** Guide: what can be done on a connected webpage, the walk-through of a task, and how it is worded. */
    guide;
    realtime;
    store;
    storage;
    events = new Emitter();
    opts;
    now;
    randomBytes;
    outbox = new Map();
    recentChannels = [];
    /** Treads being fetched because an event named one the store does not have. */
    fetchingChannels = new Set();
    /** Member ids already asked for, per workspace, so an id that is no member is asked once. */
    askedMembers = new Set();
    memberQueue = new Map();
    memberTimer;
    started = false;
    hydrated;
    typingSweep;
    persistTimer;
    unsubscribers = [];
    sendBackoff = new Backoff({ minMs: 500, maxMs: 15_000 });
    downloadUrls = new Map();
    markListeners = new Set();
    sidebarLayouts = new Map();
    sidebarListeners = new Set();
    /** Saves of the sidebar layout, one at a time so the last edit is the last write. */
    sidebarSaves = Promise.resolve();
    sidebarPending = 0;
    /** The workspace's own channel groups (set by owners and admins), as this person may see them. */
    workspaceGroups = new Map();
    workspaceGroupSaves = Promise.resolve();
    workspaceGroupsPending = 0;
    widgetListeners = new Set();
    downloadUrlInFlight = new Map();
    constructor(opts) {
        this.opts = opts;
        this.now = opts.now ?? Date.now;
        this.randomBytes = opts.randomBytes ?? cryptoRandomBytes;
        this.storage = opts.storage ?? new MemoryStorage();
        this.store = new TankStore();
        this.store.onAction((a) => this.namePeopleIn(a));
        this.transport =
            opts.transport ??
                createTankTransport({
                    baseUrl: opts.baseUrl,
                    auth: opts.auth,
                    ...(opts.fetch ? { fetch: opts.fetch } : {}),
                    ...(opts.interceptors ? { interceptors: opts.interceptors } : {}),
                    ...(opts.actAsUserId ? { actAsUserId: opts.actAsUserId } : {}),
                });
        this.auth = createClient(AuthService, this.transport);
        this.workspaces = createClient(WorkspaceService, this.transport);
        this.channels = createClient(ChannelService, this.transport);
        this.chat = createClient(ChatService, this.transport);
        this.presence = createClient(PresenceService, this.transport);
        this.files = createClient(FilesService, this.transport);
        this.media = createClient(MediaService, this.transport);
        this.assets = createClient(AssetsService, this.transport);
        this.review = createClient(ReviewService, this.transport);
        this.neuralReview = createClient(NeuralReviewService, this.transport);
        this.collab = createClient(CollabService, this.transport);
        this.neuralEdit = createClient(NeuralEditService, this.transport);
        this.neuralCamera = createClient(NeuralCameraService, this.transport);
        this.neuralStudio = createClient(NeuralStudioService, this.transport);
        this.reconstruct = createClient(ReconstructService, this.transport);
        this.flow = createClient(FlowService, this.transport);
        this.results = createClient(ResultCatalogService, this.transport);
        this.publicResults = createClient(PublicResultCatalogService, this.transport);
        this.screenStudio = createClient(ScreenStudioService, this.transport);
        this.neuralLibrary = createClient(NeuralLibraryService, this.transport);
        this.capture = createClient(CaptureService, this.transport);
        this.captureDevice = createClient(CaptureDeviceService, this.transport);
        this.connections = createClient(ChannelConnectionService, this.transport);
        this.breakout = createClient(ChannelBreakoutService, this.transport);
        this.agents = createClient(AgentService, this.transport);
        this.agent = this.agents;
        this.notifications = createClient(NotificationService, this.transport);
        this.topo = createClient(TopoService, this.transport);
        this.monitor = createClient(MonitorService, this.transport);
        this.command = createClient(CommandService, this.transport);
        this.billing = createClient(BillingService, this.transport);
        this.ai = createClient(AiService, this.transport);
        this.environment = createClient(EnvironmentService, this.transport);
        this.hosting = createClient(HostingService, this.transport);
        this.envVars = createClient(EnvVarService, this.transport);
        this.tasks = createClient(TaskService, this.transport);
        this.guide = createClient(GuideService, this.transport);
        this.realtime = new RealtimeClient({
            wsUrl: opts.wsUrl,
            getGatewayToken: async () => (await this.auth.mintGatewayToken({})).token,
            ...(opts.WebSocket ? { WebSocket: opts.WebSocket } : {}),
            now: this.now,
            ...opts.realtime,
        });
        this.wireRealtime();
    }
    // ------------------------------------------------------------ lifecycle
    /** Hydrates from storage, opens the gateway socket and flushes the outbox. */
    async start() {
        if (this.started)
            return;
        this.started = true;
        await this.hydrate();
        this.realtime.setWorkspaceIds(Object.keys(this.store.getState().workspaces));
        this.realtime.start();
        this.typingSweep = setInterval(() => {
            const now = this.now();
            this.store.dispatch({ type: "typing/expire", now });
            this.store.dispatch({ type: "agentStatus/expire", now });
            this.store.dispatch({ type: "preparation/expire", now });
        }, 1_000);
        this.unsubscribers.push(this.store.subscribe(() => this.schedulePersist()));
        void this.flushOutbox();
    }
    async stop() {
        if (!this.started)
            return;
        this.started = false;
        this.realtime.stop();
        if (this.typingSweep)
            clearInterval(this.typingSweep);
        this.typingSweep = undefined;
        for (const u of this.unsubscribers)
            u();
        this.unsubscribers = [];
        if (this.persistTimer)
            clearTimeout(this.persistTimer);
        this.persistTimer = undefined;
        await this.persistNow();
    }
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
    async searchMembers(workspaceId, query, limit = 8) {
        const q = query.trim();
        if (!q)
            return [];
        const res = await this.workspaces.listMembers({ workspaceId, query: q, limit });
        if (res.members.length)
            this.store.dispatch({ type: "members/upsert", workspaceId, members: res.members });
        return res.members;
    }
    /**
     * Delete a file: its bytes, its record, and its place in every message that
     * carried it. The server decides who may — the uploader or a workspace
     * admin — and answers with the messages that changed, which are applied
     * here so the chip goes at once rather than on the next event.
     */
    async deleteFile(fileId) {
        const res = await this.files.deleteFile({ fileId });
        this.store.dispatch({ type: "files/deleted", fileId, messageIds: res.messageIds });
    }
    /**
     * Stop an agent run from a client. The server decides who may (the person who asked for it, the
     * workspace's admins, the agent itself); the returned run replaces the store's copy at once.
     */
    async stopRun(runId, reason = "stopped by a person in the thread") {
        const res = await this.agents.stopRun({ runId, reason });
        if (res.run)
            this.store.dispatch({ type: "runs/upsert", runs: [res.run] });
        return res.run;
    }
    /**
     * Seeds the early-run indicator from a draft the app just loaded or saved (GetDraft / PutDraft):
     * its tagged agents and any preparation the server has started for it. Call it with every draft
     * response; a draft with nothing to report clears what the store held for that composer.
     */
    seedPreparationFromDraft(draft) {
        this.store.dispatch({ type: "preparation/seed", draft });
    }
    /**
     * Fetch what the run has streamed so far and put it in the store under `key` (thread root id, else
     * channel id). Call it when a `stale` stream entry appears or a thread is opened mid-run. The server
     * answers empty when the person's live-output preference is off, the run has ended, or its live
     * line is over while the run goes on (its checks, its merge, its deploy). An empty answer drops
     * the entry the store held when the request was sent, unless a frame arrived in the meantime:
     * what the server no longer has is not what the run is doing now.
     */
    async refreshAgentStreamTail(key, runId, channelId) {
        const held = this.store.getState().agentStream[key];
        const since = held ? { runId: held.runId, lastSeq: held.lastSeq } : null;
        const res = await this.agents.getRunStreamTail({ runId });
        if (!held && res.lastSeq === 0n && res.text === "" && res.status === "")
            return;
        this.store.dispatch({
            type: "agentStream/tail",
            key,
            // The thread's channel, to find its setting; without it (root not loaded) the store can
            // only apply a tail for a thread the person has on, which needs the channel to tell.
            channelId: channelId ?? this.store.getState().messages[key]?.channelId ?? "",
            runId,
            text: res.text,
            status: res.status,
            lastSeq: res.lastSeq,
            since,
        });
    }
    /**
     * Turn live agent output on or off for the caller in one thread. Optimistic: the store changes at
     * once (turning off drops that thread's partial text) and reverts on error. Turning it on while a
     * run is working there fetches what the run has said so far, after the server has stored the
     * setting (the tail answers empty while it is off). Resolves to the stored setting.
     */
    async setThreadLiveStream(input) {
        const { workspaceId, channelId, threadRootId, enabled } = input;
        const was = this.store.selectThreadLiveStream(channelId, threadRootId);
        this.store.dispatch({ type: "threadLiveStream/set", channelId, threadRootId, enabled });
        try {
            const res = await this.workspaces.setThreadLiveStream({
                workspaceId,
                channelId,
                threadRootId,
                enabled,
            });
            const stored = res.setting?.enabled ?? enabled;
            this.store.dispatch({ type: "threadLiveStream/set", channelId, threadRootId, enabled: stored });
            if (stored && !was)
                await this.tailIfRunning(channelId, threadRootId);
            return stored;
        }
        catch (err) {
            this.store.dispatch({ type: "threadLiveStream/set", channelId, threadRootId, enabled: was });
            throw err;
        }
    }
    /**
     * The caller's live-output setting for one thread, for a client that opens it. Syncs the store to
     * the answer and, when the setting is on while a run works there, fetches the run's tail.
     */
    async getThreadLiveStream(input) {
        const { workspaceId, channelId, threadRootId } = input;
        const res = await this.workspaces.getThreadLiveStream({ workspaceId, channelId, threadRootId });
        const enabled = res.setting?.enabled ?? false;
        this.store.dispatch({ type: "threadLiveStream/set", channelId, threadRootId, enabled });
        if (enabled)
            await this.tailIfRunning(channelId, threadRootId);
        return enabled;
    }
    /** Fetch the tail of the thread's run when one is working there. Best effort: the stored message wins. */
    async tailIfRunning(channelId, threadRootId) {
        const run = this.store.getState().runsByThread[threadRootId];
        if (!run || isTerminalRunState(run.state))
            return;
        await this.refreshAgentStreamTail(threadRootId, run.id, channelId).catch(() => undefined);
    }
    /**
     * Load where every member has read to in a Tread (or one thread), for read receipts. The
     * server answers empty when the Tread has receipts off; after this, read_position.updated
     * events keep the positions moving.
     */
    async loadReadPositions(channelId, threadRootId = "") {
        const res = await this.chat.listReadPositions({ channelId, threadRootId });
        this.store.dispatch({
            type: "readPositions/upsert",
            channelId,
            ...(threadRootId ? { threadRootId } : {}),
            positions: res.positions,
        });
    }
    /** GetBootstrap for a workspace: workspace, me, channels, read states, capped members. */
    async bootstrap(workspaceId) {
        // What the store held when the request went out: anything of these the answer leaves out
        // is gone (deleted, or no longer ours). A Tread that arrives while the request is in
        // flight is not in this list, so it cannot be dropped by an answer older than it.
        // A cached snapshot replayed after this point would bring back what the answer drops.
        await this.hydrate();
        const known = Object.values(this.store.getState().channels)
            .filter((c) => c.workspaceId === workspaceId)
            .map((c) => c.id);
        const res = await this.workspaces.getBootstrap({ workspaceId });
        if (res.preferences?.sidebar)
            this.applySidebarLayout(workspaceId, res.preferences.sidebar);
        if (res.workspace) {
            const listed = new Set(res.channels.map((c) => c.id));
            this.store.dispatch({
                type: "bootstrap",
                workspace: res.workspace,
                me: res.me,
                channels: res.channels,
                readStates: res.readStates,
                threadReadStates: res.threadReadStates,
                threadLiveStreams: res.threadLiveStreams,
                threadLiveStreamDefault: res.threadLiveStreamDefault,
                members: res.members,
                unreadNotificationCount: res.unreadNotificationCount,
                entitlements: res.entitlements,
                setup: res.setup,
                pruneIfAbsent: known,
            });
            // Archived Treads are never in a bootstrap, so their absence proves nothing: ask
            // about each one still held, and a deleted one (NotFound) leaves the store.
            for (const id of known) {
                const c = this.store.getState().channels[id];
                if (c?.archivedAt && !listed.has(id))
                    this.ensureChannelStillExists(id);
            }
            this.realtime.setWorkspaceIds(Object.keys(this.store.getState().workspaces));
            await this.storage.put(storageKeys.bootstrap(workspaceId), JSON.stringify(toJson(GetBootstrapResponseSchema, res)));
        }
        return res;
    }
    // ------------------------------------------------------------ reads
    /** Pages messages into the store. Resolves to whether more exist in that direction. */
    async loadChannel(channelId, opts = {}) {
        const direction = opts.direction ?? "before";
        const limit = opts.limit ?? 50;
        const state = this.store.getState();
        const loaded = this.store.selectChannelMessages(channelId).filter((m) => m.channelSeq > 0n);
        const paging = state.channelPaging[channelId];
        // A page fetch that never resolved (a phone's request dying in the background, a
        // socket that went away under fetch) used to leave `loading` true for the life of the
        // process: every later open of the Tread returned here and painted nothing. A load
        // older than the window is treated as gone and tried again.
        if (paging?.loading && Date.now() - (paging.loadingSince ?? 0) < STALE_LOAD_MS)
            return direction === "before" ? (paging.hasMoreBefore ?? true) : (paging.hasMoreAfter ?? false);
        if (direction === "before" && paging && !paging.hasMoreBefore && loaded.length > 0)
            return false;
        // A persisted store is a first paint, not a sync point: the device may have been closed while the
        // Tread moved on, so its newest cached row can be far behind the server. Paging "before" that row
        // asks for messages older than the gap and never fetches it, leaving the Tread frozen on old
        // content. The first open of a channel in a session therefore takes the newest page instead.
        if (direction === "before" && !paging?.loaded && loaded.length > 0) {
            return this.loadChannelTail(channelId, limit, opts.kinds ?? []);
        }
        const oldest = loaded[0]?.channelSeq ?? 0n;
        const newest = loaded[loaded.length - 1]?.channelSeq ?? 0n;
        this.store.dispatch({
            type: "paging/set",
            channelId,
            paging: { loading: true, loadingSince: Date.now() },
        });
        try {
            const res = await this.chat.listMessages({
                channelId,
                beforeSeq: direction === "before" ? oldest : 0n,
                afterSeq: direction === "after" ? newest : 0n,
                limit,
                kinds: opts.kinds ?? [],
            }, { timeoutMs: LIST_TIMEOUT_MS });
            this.store.dispatch({ type: "messages/upsert", messages: res.messages });
            const seqs = res.messages.map((m) => m.channelSeq).filter((s) => s > 0n);
            const min = seqs.length ? seqs.reduce((a, b) => (a < b ? a : b)) : oldest;
            const patch = direction === "before"
                ? {
                    loading: false,
                    loaded: true,
                    hasMoreBefore: res.hasMore,
                    oldestSeq: oldest === 0n || min < oldest ? min : oldest,
                }
                : { loading: false, loaded: true, hasMoreAfter: res.hasMore };
            this.store.dispatch({ type: "paging/set", channelId, paging: patch });
            this.touchRecent(channelId);
            return res.hasMore;
        }
        catch (err) {
            this.store.dispatch({ type: "paging/set", channelId, paging: { loading: false } });
            throw err;
        }
    }
    /**
     * Fetches the newest page and makes it the channel's timeline, discarding cached rows the server no
     * longer returns (deleted messages, tombstoned agent cards). On failure the cache is left alone, so
     * an offline open still paints. Resolves to whether older messages exist.
     */
    async loadChannelTail(channelId, limit, kinds) {
        this.store.dispatch({
            type: "paging/set",
            channelId,
            paging: { loading: true, loadingSince: Date.now() },
        });
        try {
            const res = await this.chat.listMessages({ channelId, beforeSeq: 0n, afterSeq: 0n, limit, kinds }, { timeoutMs: LIST_TIMEOUT_MS });
            this.store.dispatch({ type: "messages/resetChannel", channelId, messages: res.messages });
            const seqs = res.messages.map((m) => m.channelSeq).filter((x) => x > 0n);
            const oldestSeq = seqs.length ? seqs.reduce((a, b) => (a < b ? a : b)) : 0n;
            this.store.dispatch({
                type: "paging/set",
                channelId,
                paging: { loading: false, loaded: true, hasMoreBefore: res.hasMore, hasMoreAfter: false, oldestSeq },
            });
            this.touchRecent(channelId);
            return res.hasMore;
        }
        catch (err) {
            this.store.dispatch({ type: "paging/set", channelId, paging: { loading: false } });
            throw err;
        }
    }
    /** Loads a thread's root and replies (paging with after_thread_seq). Resolves to whether more exist. */
    async loadThread(rootId, opts = {}) {
        // From the first reply missing here, not the newest one held: a reply that arrived
        // live (someone else's) can sit above one this device never saw (this person's own,
        // sent from another device), and asking only for what follows the newest left that
        // gap forever (2026-10-24).
        const view = this.store.selectThread(rootId);
        let after = 0n;
        for (const r of [...view.replies].sort((a, b) => a.threadSeq < b.threadSeq ? -1 : a.threadSeq > b.threadSeq ? 1 : 0)) {
            if (r.threadSeq !== after + 1n)
                break;
            after = r.threadSeq;
        }
        // And the newest replies again, whatever is held: a reply can change in place (an agent's
        // answer replacing its "Reading the thread…"), and asking only for what follows left it as
        // the placeholder until the app restarted (tank-team #books, 2026-11-30).
        const newest = view.replies.reduce((m, r) => (r.threadSeq > m ? r.threadSeq : m), 0n);
        const tail = newest > REREAD_REPLIES ? newest - REREAD_REPLIES : 0n;
        if (tail < after)
            after = tail;
        const res = await this.chat.getThread({
            threadRootId: rootId,
            afterThreadSeq: after,
            limit: opts.limit ?? 100,
        });
        const messages = [...(res.root ? [res.root] : []), ...res.replies];
        this.store.dispatch({ type: "messages/upsert", messages });
        return res.hasMore;
    }
    /** Subscribe to a channel's live events, mark it focused, and remember it for caching. */
    viewChannel(channelId) {
        this.realtime.subscribe({ channelIds: [channelId] });
        this.realtime.focus(channelId);
        this.touchRecent(channelId);
    }
    viewThread(rootId) {
        this.openThreads.set(rootId, (this.openThreads.get(rootId) ?? 0) + 1);
        this.realtime.subscribe({ threadRootIds: [rootId] });
    }
    /** The other half of viewThread: the thread's screen has gone. */
    leaveThread(rootId) {
        const n = (this.openThreads.get(rootId) ?? 0) - 1;
        if (n > 0)
            this.openThreads.set(rootId, n);
        else
            this.openThreads.delete(rootId);
        this.realtime.unsubscribe({ threadRootIds: [rootId] });
    }
    // ------------------------------------------------------------ writes
    /**
     * Optimistic send: the message shows up immediately under its client_msg_id,
     * is persisted to the outbox, posted (retried with backoff on transient
     * errors, resent after reconnect) and reconciled with the echoed event or
     * the RPC response, whichever comes first.
     */
    async sendMessage(input) {
        const clientMsgId = uuidv7(this.now(), this.randomBytes);
        const state = this.store.getState();
        const channel = state.channels[input.channelId];
        const request = create(PostMessageRequestSchema, {
            channelId: input.channelId,
            threadRootId: input.threadRootId ?? "",
            clientMsgId,
            text: input.text ?? "",
            richText: input.richText,
            blocks: input.blocks,
            fileIds: input.fileIds ?? [],
            kind: input.kind ?? MessageKind.MESSAGE,
            metadata: input.metadata,
            alsoSendToChannel: input.alsoSendToChannel ?? false,
            mentionIds: input.mentionIds ?? [],
        });
        const optimistic = create(MessageSchema, {
            id: clientMsgId,
            workspaceId: channel?.workspaceId ?? "",
            channelId: input.channelId,
            threadRootId: request.threadRootId,
            authorId: state.me?.id ?? "",
            authorKind: state.me?.kind ?? PrincipalKind.USER,
            kind: request.kind,
            clientMsgId,
            text: request.text,
            richText: request.richText,
            blocks: request.blocks,
            fileIds: request.fileIds,
            metadata: request.metadata,
            mentionIds: request.mentionIds,
            createdAt: timestampFromMs(this.now()),
        });
        const entry = { request, createdAt: this.now(), attempts: 0 };
        this.outbox.set(clientMsgId, entry);
        this.store.dispatch({ type: "pending/add", message: optimistic, now: this.now() });
        // Post first, persist beside it. Local storage is what lets a message survive a reload; it
        // must never be what a send waits on. When an IndexedDB write stalled (2026-10-21), the
        // message sat on "Sending…", the composer kept its text, and it only went out when the
        // socket reconnected and flushed the outbox.
        void this.flushOne(clientMsgId);
        void this.persistOutboxEntry(clientMsgId, entry).catch(() => undefined);
        return { clientMsgId };
    }
    /** Re-attempt a failed outbox entry. */
    retryMessage(clientMsgId) {
        if (!this.outbox.has(clientMsgId))
            return;
        this.store.dispatch({ type: "pending/retry", clientMsgId });
        void this.flushOne(clientMsgId);
    }
    /** Drop a failed outbox entry and its optimistic row. */
    async discardMessage(clientMsgId) {
        this.outbox.delete(clientMsgId);
        this.store.dispatch({ type: "pending/discard", clientMsgId });
        await this.storage.delete(storageKeys.outbox(clientMsgId));
    }
    /**
     * Mark a channel read up to `seq` (default: the channel's newest). Optimistic.
     * With `threadRootId` set this marks the thread read up to `threadSeq` (default: the newest reply
     * known to the store) and sends only the thread fields; the channel's read seq is untouched unless
     * `seq` is passed explicitly.
     */
    async markRead(channelId, seq, threadRootId = "", threadSeq) {
        if (threadRootId)
            return this.markThreadRead(threadRootId, threadSeq, { channelId, seq });
        const state = this.store.getState();
        const target = seq ?? state.channels[channelId]?.lastSeq ?? 0n;
        const current = state.readStates[channelId]?.lastReadSeq ?? 0n;
        if (target <= current)
            return;
        this.store.dispatch({
            type: "readStates/updated",
            channelId,
            lastReadSeq: target,
            userId: state.me?.id ?? "",
        });
        await this.chat.markRead({ channelId, seq: target, threadRootId: "", threadSeq: 0n });
    }
    /**
     * Mark a thread read up to `threadSeq` (default: the newest reply known to the store, or the root's
     * reply_count). Optimistic: `threadReadStates[rootId]` updates immediately. The channel id comes from
     * the root message (or `opts.channelId` when the root is not loaded).
     */
    async markThreadRead(threadRootId, threadSeq, opts = {}) {
        const state = this.store.getState();
        const root = state.messages[threadRootId];
        const channelId = opts.channelId || root?.channelId || "";
        const replies = state.threadIds[threadRootId] ?? [];
        const last = replies.length ? state.messages[replies[replies.length - 1]] : undefined;
        let target = threadSeq ?? last?.threadSeq ?? 0n;
        if (threadSeq === undefined && root && BigInt(root.replyCount) > target)
            target = BigInt(root.replyCount);
        const current = state.threadReadStates[threadRootId] ?? 0n;
        if (target <= current && opts.seq === undefined)
            return;
        if (opts.seq !== undefined && channelId && opts.seq > (state.readStates[channelId]?.lastReadSeq ?? 0n)) {
            this.store.dispatch({
                type: "readStates/updated",
                channelId,
                lastReadSeq: opts.seq,
                userId: state.me?.id ?? "",
            });
        }
        if (target > current) {
            this.store.dispatch({
                type: "readStates/updated",
                channelId,
                lastReadSeq: 0n,
                userId: state.me?.id ?? "",
                threadRootId,
                lastReadThreadSeq: target,
            });
        }
        await this.chat.markRead({ channelId, seq: opts.seq ?? 0n, threadRootId, threadSeq: target });
    }
    /** Edit a message. Optimistic: the store shows the new body immediately and rolls back on error. */
    async updateMessage(messageId, input) {
        const prev = this.store.getState().messages[messageId];
        if (prev) {
            const optimistic = create(MessageSchema, {
                ...prev,
                text: input.text ?? prev.text,
                richText: input.richText ?? prev.richText,
                blocks: input.blocks ?? prev.blocks,
                metadata: input.metadata ?? prev.metadata,
                editedAt: timestampFromMs(this.now()),
            });
            this.store.dispatch({ type: "messages/updated", message: optimistic });
        }
        try {
            const res = await this.chat.updateMessage({
                messageId,
                text: input.text ?? prev?.text ?? "",
                richText: input.richText ?? prev?.richText,
                blocks: input.blocks ?? prev?.blocks,
                metadata: input.metadata ?? prev?.metadata,
                streamSeq: 0n,
            });
            if (res.message)
                this.store.dispatch({ type: "messages/updated", message: res.message });
            return res.message;
        }
        catch (err) {
            if (prev)
                this.store.dispatch({ type: "messages/updated", message: prev });
            throw err;
        }
    }
    /**
     * Delete a whole thread: the root, every reply, and any agent run still working in it.
     * Optimistic: the thread vanishes at once and comes back on error. Returns how many
     * agent runs the server cancelled, so the caller can say so.
     */
    async deleteThread(threadRootId) {
        const st = this.store.getState();
        const root = st.messages[threadRootId];
        const replies = (st.threadIds[threadRootId] ?? [])
            .map((id) => st.messages[id])
            .filter(Boolean);
        if (root)
            this.store.dispatch({ type: "threads/deleted", threadRootId, channelId: root.channelId });
        try {
            const res = await this.chat.deleteThread({ threadRootId });
            return res.cancelledRuns;
        }
        catch (err) {
            const back = [root, ...replies].filter(Boolean);
            if (back.length)
                this.store.dispatch({ type: "messages/upsert", messages: back });
            throw err;
        }
    }
    /** Delete a message. Optimistic: removed from every index immediately, restored on error. */
    async deleteMessage(messageId) {
        const prev = this.store.getState().messages[messageId];
        if (prev) {
            this.store.dispatch({
                type: "messages/deleted",
                messageId,
                channelId: prev.channelId,
                threadRootId: prev.threadRootId,
            });
        }
        try {
            await this.chat.deleteMessage({ messageId });
        }
        catch (err) {
            if (prev)
                this.store.dispatch({ type: "messages/upsert", messages: [prev] });
            throw err;
        }
    }
    /**
     * Join a channel. Optimistic when the channel is already in the store (e.g. listed as an unjoined
     * public channel); the server's channel replaces it on success, the previous row comes back on error.
     */
    async joinChannel(channelId) {
        const state = this.store.getState();
        const prev = state.channels[channelId];
        const me = state.me?.id;
        if (prev && me)
            this.store.dispatch({ type: "membership/changed", channelId, userId: me, joined: true });
        try {
            const res = await this.channels.joinChannel({ channelId });
            if (res.channel)
                this.store.dispatch({ type: "channels/upsert", channels: [res.channel] });
            return res.channel ?? this.store.getState().channels[channelId];
        }
        catch (err) {
            if (prev)
                this.store.dispatch({ type: "channels/upsert", channels: [prev] });
            throw err;
        }
    }
    /** Leave a channel. Optimistic: the channel leaves the sidebar immediately, and returns on error. */
    async leaveChannel(channelId) {
        const state = this.store.getState();
        const prev = state.channels[channelId];
        const me = state.me?.id;
        if (prev && me)
            this.store.dispatch({ type: "membership/changed", channelId, userId: me, joined: false });
        try {
            await this.channels.leaveChannel({ channelId });
        }
        catch (err) {
            if (prev)
                this.store.dispatch({ type: "channels/upsert", channels: [prev] });
            throw err;
        }
    }
    /** Create a channel and put it in the store. Resolves to the server's channel. */
    async createChannel(input) {
        const res = await this.channels.createChannel({
            workspaceId: input.workspaceId,
            type: input.type ?? ChannelType.PUBLIC,
            name: input.name,
            purpose: input.purpose ?? "",
            memberIds: input.memberIds ?? [],
        });
        if (!res.channel)
            throw new Error("CreateChannel returned no channel");
        this.store.dispatch({ type: "channels/upsert", channels: [res.channel] });
        return res.channel;
    }
    /** Set a Tread's goal. Optimistic: the channel shows the goal immediately, rolled back on error. */
    /** Delete a Tread or Radar for everyone. The store drops it at once; `ChannelDeleted` reaches other clients. */
    async deleteChannel(channelId) {
        await this.channels.deleteChannel({ channelId });
        this.store.dispatch({ type: "channels/remove", channelId });
    }
    async setGoal(channelId, goal) {
        const state = this.store.getState();
        const prev = state.channels[channelId];
        const next = create(TreadGoalSchema, {
            goal: goal.goal,
            assigneeIds: goal.assigneeIds ?? [],
            pipelineStatus: goal.pipelineStatus ?? "",
            updatedAt: timestampFromMs(this.now()),
            updatedBy: state.me?.id ?? "",
        });
        if (prev)
            this.store.dispatch({ type: "channels/upsert", channels: [{ ...prev, goal: next }] });
        try {
            const res = await this.channels.setGoal({ channelId, goal: next });
            if (res.channel)
                this.store.dispatch({ type: "channels/upsert", channels: [res.channel] });
            return res.channel ?? this.store.getState().channels[channelId];
        }
        catch (err) {
            if (prev)
                this.store.dispatch({ type: "channels/upsert", channels: [prev] });
            throw err;
        }
    }
    /** Invite someone to a workspace by email. Resolves to the invite id. */
    async invite(workspaceId, email, role = "member") {
        const res = await this.workspaces.inviteMember({
            workspaceId,
            email,
            role: typeof role === "string" ? ROLE_BY_NAME[role] : role,
        });
        return res.inviteId;
    }
    /** Invites sent and not yet accepted. Shown beside members, so an invite is visible work. */
    async listInvites(workspaceId) {
        const res = await this.workspaces.listInvites({ workspaceId });
        return res.invites;
    }
    /** Makes the emailed link stop working. Admins only, matching who may send one. */
    async revokeInvite(workspaceId, inviteId) {
        await this.workspaces.revokeInvite({ workspaceId, inviteId });
    }
    /**
     * Invites waiting for the signed-in person, across every workspace.
     *
     * Signing up instead of opening the emailed link leaves you with no workspaces and a screen that
     * says "create one" — which is what the first two people invited to a real team both did, ending
     * up alone in workspaces of their own while their invites sat unopened.
     */
    async myInvites() {
        const res = await this.workspaces.listMyInvites({});
        return res.invites;
    }
    /**
     * Starts a week's free trial of an add-on Guide offered (`blueprint`, `atlas`, `keyframe`):
     * the server grants it for seven days and it lapses by itself. The trial lands in the stored
     * setup at once, which counts it among the entitlements' add-ons so the product opens now;
     * `workspace_setup.updated` brings the server's whole setup right after, and a bootstrap in the
     * background brings the server's own entitlements.
     */
    async startProductTrial(workspaceId, addon) {
        const res = await this.workspaces.startProductTrial({ workspaceId, addon });
        const setup = this.store.getState().setup[workspaceId];
        if (res.trial && setup) {
            const trials = [...setup.trials.filter((t) => t.addon !== res.trial?.addon), res.trial];
            this.store.dispatch({ type: "setup/set", workspaceId, setup: { ...setup, trials } });
        }
        if (res.trial)
            void this.bootstrap(workspaceId).catch(() => undefined);
        return res.trial;
    }
    /** Joins a workspace already expecting you. Matched on your own address, so it needs no token. */
    async acceptInvite(workspaceId) {
        const res = await this.workspaces.acceptInvite({ workspaceId });
        if (res.workspace) {
            this.store.dispatch({ type: "workspaces/upsert", workspaces: [res.workspace] });
        }
        return res.workspace;
    }
    addReaction(messageId, emoji) {
        const me = this.store.getState().me;
        if (me)
            this.store.dispatch({ type: "reactions/added", messageId, userId: me.id, emoji });
        return this.chat.addReaction({ messageId, emoji });
    }
    removeReaction(messageId, emoji) {
        const me = this.store.getState().me;
        if (me)
            this.store.dispatch({ type: "reactions/removed", messageId, userId: me.id, emoji });
        return this.chat.removeReaction({ messageId, emoji });
    }
    /** A user interacted with a block; delivered to the owning app/agent as an event. */
    postBlockAction(action) {
        return this.chat.postBlockAction({
            action: { ...action, userId: this.store.getState().me?.id ?? "", at: timestampFromMs(this.now()) },
        });
    }
    // ------------------------------------------------------------ notifications
    /**
     * Page a workspace's notifications (newest first) into the store. Without `cursor` this is the first
     * page of the `unreadOnly ? "unread" : "all"` list; pass the previous `nextCursor` for the next one.
     * The response's `unread_count` reseeds `unreadNotificationCount[workspaceId]`.
     */
    async loadNotifications(input) {
        const { workspaceId } = input;
        const mode = input.unreadOnly ? "unread" : "all";
        const cursor = input.cursor ?? "";
        this.store.dispatch({ type: "notificationPaging/set", workspaceId, mode, paging: { loading: true } });
        try {
            const res = await this.notifications.listNotifications({
                workspaceId,
                unreadOnly: mode === "unread",
                cursor,
                limit: input.limit ?? 30,
            });
            this.store.dispatch({
                type: "notifications/upsert",
                workspaceId,
                notifications: res.notifications,
                unreadCount: res.unreadCount,
            });
            if (mode === "unread" && cursor === "" && res.nextCursor === "") {
                this.store.dispatch({
                    type: "notifications/settle",
                    workspaceId,
                    unreadIds: res.notifications.map((n) => n.id),
                    readAt: timestampFromMs(Date.now()),
                });
            }
            this.store.dispatch({
                type: "notificationPaging/set",
                workspaceId,
                mode,
                paging: { loading: false, loaded: true, cursor: res.nextCursor, hasMore: res.nextCursor !== "" },
            });
            return {
                notifications: res.notifications,
                nextCursor: res.nextCursor,
                hasMore: res.nextCursor !== "",
                unreadCount: res.unreadCount,
            };
        }
        catch (err) {
            this.store.dispatch({ type: "notificationPaging/set", workspaceId, mode, paging: { loading: false } });
            throw err;
        }
    }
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
    onWidgetUpdated(fn) {
        this.widgetListeners.add(fn);
        return () => {
            this.widgetListeners.delete(fn);
        };
    }
    /** How this person arranged the sidebar in a workspace; undefined until it has been loaded. */
    sidebarLayout(workspaceId) {
        return this.sidebarLayouts.get(workspaceId);
    }
    onSidebarLayout(fn) {
        this.sidebarListeners.add(fn);
        return () => {
            this.sidebarListeners.delete(fn);
        };
    }
    /** Reads the layout from the server (it also arrives with the bootstrap and in live events). */
    async loadSidebarLayout(workspaceId) {
        const res = await this.workspaces.getPreferences({ workspaceId });
        this.applySidebarLayout(workspaceId, res.preferences?.sidebar);
        return this.sidebarLayouts.get(workspaceId) ?? { groups: [], collapsed: [] };
    }
    /**
     * Saves a layout, optimistically: the store shows it at once and goes back if the server
     * refuses. SetSidebarLayout writes only this field, so a stale preferences save elsewhere
     * cannot undo it.
     */
    async setSidebarLayout(workspaceId, next) {
        const prev = this.sidebarLayouts.get(workspaceId);
        if (prev && sameLayout(prev, next))
            return;
        this.sidebarLayouts.set(workspaceId, next);
        this.notifySidebar();
        this.sidebarPending++;
        const run = async () => {
            try {
                const res = await this.workspaces.setSidebarLayout({ workspaceId, sidebar: sidebarToProto(next) });
                if (this.sidebarPending === 1 && res.preferences?.sidebar)
                    this.applySidebarLayout(workspaceId, res.preferences.sidebar);
            }
            catch (err) {
                if (this.sidebarLayouts.get(workspaceId) === next) {
                    if (prev)
                        this.sidebarLayouts.set(workspaceId, prev);
                    else
                        this.sidebarLayouts.delete(workspaceId);
                    this.notifySidebar();
                }
                throw err;
            }
            finally {
                this.sidebarPending--;
            }
        };
        const saved = this.sidebarSaves.then(run, run);
        this.sidebarSaves = saved.catch(() => undefined);
        await saved;
    }
    /** Applies a change to the current layout and saves it: `client.editSidebarLayout(ws, (l) => moveChannel(l, id, g))`. */
    editSidebarLayout(workspaceId, edit) {
        const current = this.sidebarLayouts.get(workspaceId) ?? { groups: [], collapsed: [] };
        return this.setSidebarLayout(workspaceId, edit(current));
    }
    /** The workspace's channel groups, shown to everyone above their own; undefined until loaded. */
    workspaceChannelGroups(workspaceId) {
        return this.workspaceGroups.get(workspaceId);
    }
    /** Reads the workspace's groups; the server leaves out channels this person cannot see. */
    async loadWorkspaceChannelGroups(workspaceId) {
        const res = await this.workspaces.getWorkspaceChannelGroups({ workspaceId });
        this.applyWorkspaceGroups(workspaceId, res.groups?.groups);
        return this.workspaceGroups.get(workspaceId) ?? [];
    }
    /**
     * Saves the workspace's groups (owners and admins only), optimistically like the personal
     * layout: shown at once, put back if the server refuses.
     */
    async setWorkspaceChannelGroups(workspaceId, next) {
        const prev = this.workspaceGroups.get(workspaceId);
        if (prev && JSON.stringify(prev) === JSON.stringify(next))
            return;
        this.workspaceGroups.set(workspaceId, next);
        this.notifySidebar();
        this.workspaceGroupsPending++;
        const run = async () => {
            try {
                const res = await this.workspaces.setWorkspaceChannelGroups({
                    workspaceId,
                    groups: next.map((g) => ({ id: g.id, name: g.name, channelIds: g.channelIds })),
                });
                if (this.workspaceGroupsPending === 1)
                    this.applyWorkspaceGroups(workspaceId, res.groups?.groups, true);
            }
            catch (err) {
                if (this.workspaceGroups.get(workspaceId) === next) {
                    if (prev)
                        this.workspaceGroups.set(workspaceId, prev);
                    else
                        this.workspaceGroups.delete(workspaceId);
                    this.notifySidebar();
                }
                throw err;
            }
            finally {
                this.workspaceGroupsPending--;
            }
        };
        const saved = this.workspaceGroupSaves.then(run, run);
        this.workspaceGroupSaves = saved.catch(() => undefined);
        await saved;
    }
    /** Applies a change to the workspace's groups and saves it. */
    editWorkspaceChannelGroups(workspaceId, edit) {
        return this.setWorkspaceChannelGroups(workspaceId, edit(this.workspaceGroups.get(workspaceId) ?? []));
    }
    applyWorkspaceGroups(workspaceId, groups, force = false) {
        if (this.workspaceGroupsPending > (force ? 1 : 0))
            return;
        const next = groupsFromProto(groups);
        const prev = this.workspaceGroups.get(workspaceId);
        if (prev && JSON.stringify(prev) === JSON.stringify(next))
            return;
        this.workspaceGroups.set(workspaceId, next);
        this.notifySidebar();
    }
    applySidebarLayout(workspaceId, sidebar) {
        // An answer older than an edit in flight would put the edit back.
        if (this.sidebarPending > 0)
            return;
        const next = sidebarFromProto(sidebar);
        const prev = this.sidebarLayouts.get(workspaceId);
        if (prev && sameLayout(prev, next))
            return;
        this.sidebarLayouts.set(workspaceId, next);
        this.notifySidebar();
    }
    notifySidebar() {
        for (const fn of this.sidebarListeners)
            fn();
    }
    onMarkUpdated(fn) {
        this.markListeners.add(fn);
        return () => {
            this.markListeners.delete(fn);
        };
    }
    async listMarks(channelId, types = []) {
        const res = await this.topo.listMarks({ channelId, types });
        return { marks: res.marks, lastSeq: res.lastSeq };
    }
    /**
     * Mark notifications read (no ids = every unread one in the workspace). Optimistic: rows flip and the
     * badge drops immediately; the previous rows and count come back if the RPC fails.
     */
    async markNotificationsRead(workspaceId, notificationIds = []) {
        const state = this.store.getState();
        const targets = notificationIds.length ? notificationIds : (state.notificationIds[workspaceId] ?? []);
        const before = targets.map((id) => state.notifications[id]).filter((n) => !!n);
        const unreadBefore = state.unreadNotificationCount[workspaceId] ?? 0;
        this.store.dispatch({
            type: "notifications/read",
            workspaceId,
            notificationIds,
            readAt: timestampFromMs(this.now()),
        });
        try {
            await this.notifications.markNotificationsRead({ workspaceId, notificationIds });
        }
        catch (err) {
            this.store.dispatch({
                type: "notifications/restore",
                workspaceId,
                notifications: before,
                unreadCount: unreadBefore,
            });
            throw err;
        }
    }
    // ------------------------------------------------------------ agent runs
    /** Page runs (newest first) into `runsById` / `runsByThread`. Resolves to the page and its next cursor. */
    async listRuns(input = {}) {
        const res = await this.agents.listRuns({
            workspaceId: input.workspaceId ?? "",
            channelId: input.channelId ?? "",
            threadRootId: input.threadRootId ?? "",
            cursor: input.cursor ?? "",
            limit: input.limit ?? (input.threadRootId ? 5 : 50),
        });
        this.store.dispatch({ type: "runs/upsert", runs: res.runs });
        return { runs: res.runs, nextCursor: res.nextCursor };
    }
    // ------------------------------------------------------------ tasks
    keepTask(res) {
        if (!res.task)
            throw new Error("TaskService returned no task");
        this.store.dispatch({ type: "tasks/upsert", tasks: [res.task] });
        return res.task;
    }
    /** A Tread's tasks (channelId) or every Tread's the caller can see (Command), into the store. */
    async listTasks(input) {
        const res = await this.tasks.listTasks({
            workspaceId: input.workspaceId,
            channelId: input.channelId ?? "",
            stages: input.stages ?? [],
            askedBy: input.askedBy ?? "",
            limit: input.limit ?? 0,
            sort: input.sort ?? TaskListSort.UNSPECIFIED,
        });
        this.store.dispatch({ type: "tasks/upsert", tasks: res.tasks });
        return res;
    }
    async getTask(taskId) {
        return this.keepTask(await this.tasks.getTask({ taskId }));
    }
    /** Add a task to a Tread. */
    async createTask(input) {
        return this.keepTask(await this.tasks.createTask({
            workspaceId: input.workspaceId,
            channelId: input.channelId,
            title: input.title,
            details: input.details ?? "",
            startNow: input.startNow ?? false,
            notify: notifyRows(input.notify),
            fileIds: input.fileIds ?? [],
        }));
    }
    /** Command's Add task: a new Tread whose goal is the title, with the task in it. */
    async createTaskWithChannel(input) {
        const res = await this.tasks.createTaskWithChannel({
            workspaceId: input.workspaceId,
            title: input.title,
            details: input.details ?? "",
            startNow: input.startNow ?? false,
            notify: notifyRows(input.notify),
            fileIds: input.fileIds ?? [],
        });
        if (res.channel)
            this.store.dispatch({ type: "channels/upsert", channels: [res.channel] });
        return { task: this.keepTask(res), channel: res.channel };
    }
    async startTask(taskId) {
        return this.keepTask(await this.tasks.startTask({ taskId }));
    }
    /**
     * Looks right, with the one-tap reasons the person picked (optional). `surfaces` names the
     * places being checked; empty checks every surface that is ready (or the whole task).
     */
    async confirmTask(taskId, reasons = [], surfaces = []) {
        return this.keepTask(await this.tasks.confirmTask({ taskId, reasons, surfaces }));
    }
    /** Not yet: the sentence goes to the Tread as the caller and the work goes back. */
    async sendBackTask(taskId, text) {
        return this.keepTask(await this.tasks.sendBackTask({ taskId, text }));
    }
    /** Try again on a stuck task. */
    async renameTask(taskId, title) {
        return this.keepTask(await this.tasks.renameTask({ taskId, title }));
    }
    async retryTask(taskId) {
        return this.keepTask(await this.tasks.retryTask({ taskId }));
    }
    /** Stop a task at any stage short of Done: the live run is stopped and the task becomes Cancelled. */
    async cancelTask(taskId) {
        return this.keepTask(await this.tasks.cancelTask({ taskId }));
    }
    /**
     * Send to: tell people in the task's Tread about it now, at its current stage, with an
     * optional note (500 characters at most; Activity only, never a push). The server refuses
     * the whole call if anyone named isn't a person in the Tread. Returns who was told.
     */
    async sendTask(taskId, userIds, note = "") {
        const res = await this.tasks.sendTask({ taskId, userIds: [...userIds], note: note.trim() });
        return res.sentUserIds;
    }
    /** Replace the task's own notify picks (workspace rules stay). */
    async setTaskNotify(taskId, notify, askerMuted) {
        return this.keepTask(await this.tasks.setTaskNotify({
            taskId,
            notify: notifyRows(notify),
            ...(askerMuted === undefined ? {} : { askerMuted }),
        }));
    }
    /**
     * This person's view of a Tread (Builder or Simple). Optimistic: the read state changes at
     * once and rolls back on error; other devices hear it as channel_preference.updated.
     */
    async setChannelView(channelId, view) {
        const prev = this.store.getState().readStates[channelId];
        const base = prev ?? create(ChannelReadStateSchema, { channelId });
        this.store.dispatch({ type: "readStates/upsert", readStates: [{ ...base, view }] });
        try {
            const res = await this.channels.setChannelPreference({ channelId, view });
            if (res.readState)
                this.store.dispatch({ type: "readStates/upsert", readStates: [res.readState] });
        }
        catch (err) {
            if (prev)
                this.store.dispatch({ type: "readStates/upsert", readStates: [prev] });
            throw err;
        }
    }
    /** A Tread admin's default view for people who have not picked one. */
    async setChannelDefaultView(channelId, view) {
        const res = await this.channels.updateChannel({ channelId, defaultView: view });
        if (res.channel)
            this.store.dispatch({ type: "channels/upsert", channels: [res.channel] });
        return res.channel;
    }
    /** Fetch one run into the store. */
    async getRun(runId) {
        const res = await this.agents.getRun({ runId });
        if (res.run)
            this.store.dispatch({ type: "runs/upsert", runs: [res.run] });
        return res.run;
    }
    // ------------------------------------------------------------ presence
    /**
     * Set my presence status (and optional custom status). Optimistic: `presence[me]` changes immediately
     * and is rolled back if the RPC fails; the server's presence replaces it on success.
     */
    async setStatus(input) {
        const state = this.store.getState();
        const me = state.me?.id ?? "";
        const prev = me ? state.presence[me] : undefined;
        const expiresMs = input.expiresAt === undefined
            ? undefined
            : typeof input.expiresAt === "number"
                ? input.expiresAt
                : input.expiresAt.getTime();
        const expiresAt = expiresMs === undefined ? undefined : timestampFromMs(expiresMs);
        if (me) {
            this.store.dispatch({
                type: "presence/changed",
                presence: create(PresenceSchema, {
                    ...(prev ?? {}),
                    userId: me,
                    status: input.status,
                    customStatusText: input.customText ?? "",
                    customStatusEmoji: input.customEmoji ?? "",
                    statusExpiresAt: expiresAt,
                    autoReply: input.autoReply ?? "",
                    lastSeen: timestampFromMs(this.now()),
                }),
            });
        }
        try {
            const res = await this.presence.setStatus({
                workspaceId: input.workspaceId,
                status: input.status,
                customStatusText: input.customText ?? "",
                customStatusEmoji: input.customEmoji ?? "",
                expiresAt,
                autoReply: input.autoReply ?? "",
            });
            if (res.presence)
                this.store.dispatch({ type: "presence/changed", presence: res.presence });
            return res.presence ?? (me ? this.store.getState().presence[me] : undefined);
        }
        catch (err) {
            if (me) {
                if (prev)
                    this.store.dispatch({ type: "presence/changed", presence: prev });
                else
                    this.store.dispatch({ type: "presence/remove", userId: me });
            }
            throw err;
        }
    }
    /**
     * "Deep in a Rust refactor until 3" → a status, emoji, expiry and auto-reply to review. Nothing is
     * written; pass the result to `setStatus`. `localTime` is "HH:MM" in the person's zone (defaults to now).
     */
    async describeStatus(description, localTime) {
        const now = new Date(this.now());
        const hhmm = localTime ?? `${String(now.getHours()).padStart(2, "0")}:${String(now.getMinutes()).padStart(2, "0")}`;
        return this.presence.describeStatus({ description, localTime: hhmm });
    }
    // ------------------------------------------------------------ files
    /**
     * Upload a file: `CreateUpload` → PUT the bytes to the pre-signed URL (multipart parts when the server
     * returns `part_urls`) → `CompleteUpload`. Resolves to the `File`, which is also put in `filesById`.
     * `file` is a Blob/File on web and node, or `{ uri, name, mime, size }` on React Native.
     */
    async uploadFile(file, opts) {
        const size = inputSize(file);
        const contentType = inputMime(file);
        const created = await this.files.createUpload({
            workspaceId: opts.workspaceId,
            name: inputName(file),
            mime: contentType,
            size: BigInt(size),
            channelId: opts.channelId ?? "",
        });
        if (!created.file)
            throw new Error("CreateUpload returned no file");
        this.store.dispatch({ type: "files/upsert", files: [created.file] });
        const put = {
            XMLHttpRequest: this.opts.XMLHttpRequest,
            fetch: this.opts.fetch,
            signal: opts.signal,
        };
        const etags = [];
        if (created.partUrls.length > 0) {
            const blob = await toBlob(file, this.opts.fetch ?? globalThis.fetch);
            const partSize = Number(created.partSize) || Math.ceil(size / created.partUrls.length);
            const progress = new Array(created.partUrls.length).fill(0);
            for (let i = 0; i < created.partUrls.length; i++) {
                const part = blob.slice(i * partSize, Math.min(size, (i + 1) * partSize));
                const { etag } = await putUpload({
                    ...put,
                    url: created.partUrls[i],
                    body: part,
                    contentType,
                    onProgress: (loaded) => {
                        progress[i] = loaded;
                        opts.onProgress?.(progress.reduce((a, b) => a + b, 0), size);
                    },
                });
                etags.push(etag);
            }
        }
        else {
            await putUpload({
                ...put,
                url: created.uploadUrl,
                body: file,
                contentType,
                onProgress: opts.onProgress,
            });
        }
        const done = await this.files.completeUpload({
            fileId: created.file.id,
            uploadId: created.uploadId,
            etags,
        });
        const result = done.file ?? created.file;
        this.store.dispatch({ type: "files/upsert", files: [result] });
        return result;
    }
    /**
     * A pre-signed download URL for a file, memoized for 10 minutes (or the server's expiry, if sooner).
     * `inline` asks for a URL the browser displays rather than saves; the server grants it only for
     * types it is safe to render (see `previewable`) and the two kinds are memoized apart.
     */
    getDownloadUrl(fileId, opts = {}) {
        const inline = opts.inline === true;
        // A page (a Blueprint frame): the file on its own sandboxed preview host, wrapped when it
        // is a PDF, a video, a recording or Markdown. Cached apart from the other two kinds.
        const page = opts.page === true;
        const key = page ? `${fileId}#page` : inline ? `${fileId}#inline` : fileId;
        const hit = this.downloadUrls.get(key);
        if (hit && hit.expiresAt > this.now())
            return Promise.resolve(hit.url);
        const inFlight = this.downloadUrlInFlight.get(key);
        if (inFlight)
            return inFlight;
        const p = (async () => {
            try {
                const res = await this.files.getDownloadUrl({ fileId, inline, page });
                const now = this.now();
                const serverExpiry = res.expiresAt
                    ? Number(res.expiresAt.seconds) * 1000 + Math.floor(res.expiresAt.nanos / 1e6)
                    : Number.POSITIVE_INFINITY;
                this.downloadUrls.set(key, {
                    url: res.url,
                    expiresAt: Math.min(now + DOWNLOAD_URL_TTL_MS, serverExpiry),
                });
                return res.url;
            }
            finally {
                this.downloadUrlInFlight.delete(key);
            }
        })();
        this.downloadUrlInFlight.set(key, p);
        return p;
    }
    // ------------------------------------------------------------ outbox
    async flushOutbox() {
        const ids = Array.from(this.outbox.entries())
            .filter(([, e]) => !e.inFlight)
            .sort(([, a], [, b]) => a.createdAt - b.createdAt)
            .map(([id]) => id);
        for (const id of ids)
            await this.flushOne(id);
    }
    async flushOne(clientMsgId) {
        const entry = this.outbox.get(clientMsgId);
        if (!entry || entry.inFlight)
            return;
        entry.inFlight = true;
        entry.attempts += 1;
        try {
            // Bounded: a reply lost on a flaky network would otherwise hold the message on
            // "Sending…" forever. Past the limit it is DeadlineExceeded, which retries with
            // backoff, and the server answers a retried client_msg_id with the original message.
            const res = await this.chat.postMessage(entry.request, {
                timeoutMs: this.opts.sendTimeoutMs ?? SEND_TIMEOUT_MS,
            });
            this.outbox.delete(clientMsgId);
            if (res.message)
                this.store.dispatch({ type: "pending/resolve", clientMsgId, message: res.message });
            this.sendBackoff.reset();
            void this.storage.delete(storageKeys.outbox(clientMsgId)).catch(() => undefined);
        }
        catch (err) {
            entry.inFlight = false;
            const code = err instanceof ConnectError ? err.code : Code.Unavailable;
            const message = err instanceof Error ? err.message : String(err);
            const retryable = RETRYABLE.has(code) && entry.attempts < MAX_SEND_ATTEMPTS;
            if (retryable) {
                void this.persistOutboxEntry(clientMsgId, entry).catch(() => undefined);
                const delay = this.sendBackoff.next();
                setTimeout(() => void this.flushOne(clientMsgId), delay);
                return;
            }
            this.store.dispatch({ type: "pending/failed", clientMsgId, error: message });
            this.events.emit("sendFailed", { clientMsgId, error: message });
            void this.persistOutboxEntry(clientMsgId, entry).catch(() => undefined);
        }
    }
    persistOutboxEntry(clientMsgId, entry) {
        const rec = {
            request: toJson(PostMessageRequestSchema, entry.request),
            createdAt: entry.createdAt,
            attempts: entry.attempts,
        };
        return this.storage.put(storageKeys.outbox(clientMsgId), JSON.stringify(rec));
    }
    // ------------------------------------------------------------ realtime wiring
    wireRealtime() {
        const rt = this.realtime;
        rt.on("state", (s) => {
            this.store.dispatch({ type: "connection", state: s });
            if (s === "ready") {
                // Ephemeral frames sent while we were away are gone for good.
                this.store.dispatch({ type: "agentStream/stale" });
                void this.flushOutbox();
                // Back after a drop (a phone asleep, a train tunnel): the gateway replays only the
                // channels that were subscribed, so every recent channel asks for what it missed.
                if (this.readyBefore)
                    void this.catchUpRecent();
                this.readyBefore = true;
            }
        });
        rt.on("event", (ev) => {
            const env = ev.envelope;
            if (!env)
                return;
            this.store.applyEnvelope(env, this.now());
            const payload = unpackEnvelope(env);
            // A Tread the store has never seen: being invited to one, a new DM, a message in a
            // Tread joined on another device. The event is about a Tread this person now belongs
            // to, so fetch it; until 2026-10-25 the store dropped the event and an invited Tread
            // stayed off the Home screen until the app restarted (demo-premium, #sales-strategy).
            const me = this.store.getState().me?.id;
            if (payload?.$typeName === "tank.events.v1.ChannelMembershipChanged" &&
                payload.joined &&
                me &&
                payload.userId === me) {
                // Fetched even when listed: an unjoined public Tread has no read state yet.
                void this.refreshChannel(payload.channelId);
            }
            else {
                const ch = channelOfSubject(env.subject);
                if (ch)
                    this.ensureChannel(ch);
            }
            if (payload?.$typeName === "tank.events.v1.PreferencesUpdated" &&
                payload.preferences?.sidebar &&
                env.workspaceId) {
                const mine = !payload.userId || payload.userId === this.store.getState().me?.id;
                if (mine)
                    this.applySidebarLayout(env.workspaceId, payload.preferences.sidebar);
            }
            if (payload?.$typeName === "tank.events.v1.WorkspaceChannelGroupsUpdated" && env.workspaceId) {
                // Refetched rather than carried: each member is sent only the channels they can see.
                if (this.workspaceGroupsPending === 0)
                    void this.loadWorkspaceChannelGroups(env.workspaceId).catch(() => undefined);
            }
            if (payload?.$typeName === "tank.events.v1.ChannelUpdated")
                void this.refreshChannel(payload.channelId);
            if (payload?.$typeName === "tank.events.v1.ChannelDeleted")
                this.store.dispatch({ type: "channels/remove", channelId: payload.channelId });
            if (payload?.$typeName === "tank.events.v1.TopoMarkUpdated" && payload.mark) {
                for (const fn of this.markListeners)
                    fn(payload.mark);
            }
            if (payload?.$typeName === "tank.events.v1.MonitorWidgetUpdated" && payload.widget) {
                for (const fn of this.widgetListeners)
                    fn(payload.widget);
            }
        });
        rt.on("cursor", ({ workspaceId, cursor }) => {
            this.store.dispatch({ type: "cursor", workspaceId, cursor });
            void this.storage.put(storageKeys.cursor(workspaceId), cursor.toString());
        });
        rt.on("session", (session) => {
            if (session)
                void this.storage.put(storageKeys.session, JSON.stringify(session));
            else
                void this.storage.delete(storageKeys.session);
        });
        rt.on("typing", (t) => this.store.dispatch({ type: "typing", typing: t, now: this.now() }));
        rt.on("presence", (p) => {
            if (p.presence)
                this.store.dispatch({ type: "presence/changed", presence: p.presence });
        });
        rt.on("agent_status", (s) => this.store.dispatch({ type: "agentStatus", status: s, now: this.now() }));
        rt.on("agent_stream", (d) => this.store.dispatch({ type: "agentStream", delta: d }));
        rt.on("preparation", (u) => this.store.dispatch({ type: "preparation", update: u }));
        rt.on("resync", () => void this.resync());
    }
    /**
     * Loads the members a message names that the store has never loaded: its author and the
     * people it mentions. Bootstrap loads 200 members, and a member added since (a crew agent
     * made a minute ago, 2026-10-25) was shown by number, "@2114522309032153088". Asked in one
     * batch per workspace, each id once.
     */
    namePeopleIn(a) {
        let msgs;
        switch (a.type) {
            case "messages/upsert":
            case "messages/resetChannel":
                msgs = a.messages;
                break;
            case "messages/created":
            case "messages/updated":
                msgs = [a.message];
                break;
            default:
                return;
        }
        const st = this.store.getState();
        for (const m of msgs) {
            const ws = st.channels[m.channelId]?.workspaceId;
            if (!ws)
                continue;
            const known = st.members[ws] ?? {};
            for (const id of [m.authorId, ...m.mentionIds, ...userIdsIn(m.richText)]) {
                if (!id || id === "0" || known[id] || this.askedMembers.has(`${ws}:${id}`))
                    continue;
                this.askedMembers.add(`${ws}:${id}`);
                const q = this.memberQueue.get(ws) ?? new Set();
                this.memberQueue.set(ws, q);
                q.add(id);
            }
        }
        if (this.memberQueue.size && !this.memberTimer)
            this.memberTimer = setTimeout(() => void this.loadQueuedMembers(), 50);
    }
    async loadQueuedMembers() {
        this.memberTimer = undefined;
        const queued = Array.from(this.memberQueue.entries());
        this.memberQueue.clear();
        await Promise.allSettled(queued.flatMap(([workspaceId, set]) => {
            const all = Array.from(set);
            const batches = [];
            for (let i = 0; i < all.length; i += 100)
                batches.push(all.slice(i, i + 100));
            return batches.map(async (userIds) => {
                try {
                    const res = await this.workspaces.listMembers({ workspaceId, userIds });
                    if (res.members.length)
                        this.store.dispatch({ type: "members/upsert", workspaceId, members: res.members });
                }
                catch {
                    // transient: let the next message naming them ask again
                    for (const id of userIds)
                        this.askedMembers.delete(`${workspaceId}:${id}`);
                }
            });
        }));
    }
    /** Fetches a Tread the store does not have yet, once at a time. */
    ensureChannel(channelId) {
        if (!channelId || this.store.getState().channels[channelId] || this.fetchingChannels.has(channelId))
            return;
        this.fetchingChannels.add(channelId);
        void this.refreshChannel(channelId).finally(() => this.fetchingChannels.delete(channelId));
    }
    async refreshChannel(channelId) {
        try {
            const res = await this.channels.getChannel({ channelId });
            if (res.channel)
                this.store.dispatch({ type: "channels/upsert", channels: [res.channel] });
            if (res.readState)
                this.store.dispatch({ type: "readStates/upsert", readStates: [res.readState] });
        }
        catch (err) {
            // NotFound is an answer, not a failure: the Tread was deleted (or is no longer
            // visible to this person), so it leaves the store rather than lingering in the list.
            if (err instanceof ConnectError && err.code === Code.NotFound) {
                this.store.dispatch({ type: "channels/remove", channelId });
                return;
            }
            // transient; the next ChannelUpdated or bootstrap repairs it
        }
    }
    /** Re-reads a held Tread once at a time; a NotFound answer removes it. */
    ensureChannelStillExists(channelId) {
        if (this.fetchingChannels.has(channelId))
            return;
        this.fetchingChannels.add(channelId);
        void this.refreshChannel(channelId).finally(() => this.fetchingChannels.delete(channelId));
    }
    readyBefore = false;
    /** Threads on screen, by how many screens hold each (viewThread / leaveThread). */
    openThreads = new Map();
    /**
     * Fetches everything posted in a channel after the newest message this device holds,
     * page by page. A channel loaded once in a session was never asked again: leaving it
     * unsubscribes it (a DM's messages reach only those viewing it), so what arrived while
     * elsewhere stayed missing until the app restarted (Robby, 2026-11-09: a DM stuck seven
     * messages behind, his own among them). Opening a channel and reconnecting both call it.
     */
    async catchUpChannel(channelId) {
        if ((this.store.getState().messageIdsByChannel[channelId]?.length ?? 0) === 0)
            return;
        for (let page = 0; page < 10; page++) {
            const more = await this.loadChannel(channelId, { direction: "after", limit: 200 });
            if (!more)
                return;
        }
    }
    async catchUpRecent() {
        await Promise.allSettled([
            ...this.recentChannels.map((id) => this.catchUpChannel(id)),
            ...this.reloadOpenThreads(),
        ]);
    }
    /**
     * Every thread still on screen, read again whole. Catching a channel up asks only for what
     * came after its newest message, so a reply that changed in place while the phone slept (an
     * agent's answer replacing its "Reading the thread…") was never fetched, and a thread left
     * open showed the placeholder for half an hour after the answer was written (tank-team
     * #books, 2026-11-30). A thread is loaded on opening it; one that stays open is loaded again
     * on every reconnect and resync.
     */
    reloadOpenThreads() {
        return [...this.openThreads.keys()].map((id) => this.loadThread(id));
    }
    async resync() {
        this.store.dispatch({ type: "cursors/reset" });
        for (const [k] of await this.storage.scan(storageKeys.cursorPrefix))
            await this.storage.delete(k);
        const wsIds = Object.keys(this.store.getState().workspaces);
        await Promise.allSettled(wsIds.map((id) => this.bootstrap(id)));
        await Promise.allSettled(this.recentChannels
            .filter((id) => (this.store.getState().messageIdsByChannel[id]?.length ?? 0) > 0)
            .map((id) => this.loadChannel(id, { direction: "after", limit: 200 })));
        await Promise.allSettled(this.reloadOpenThreads());
        this.events.emit("resync", undefined);
    }
    // ------------------------------------------------------------ persistence
    touchRecent(channelId) {
        const i = this.recentChannels.indexOf(channelId);
        if (i >= 0)
            this.recentChannels.splice(i, 1);
        this.recentChannels.unshift(channelId);
        const max = this.opts.cachedChannels ?? 20;
        while (this.recentChannels.length > max) {
            const dropped = this.recentChannels.pop();
            void this.storage.delete(storageKeys.channelMessages(dropped));
        }
        void this.storage.put(storageKeys.recentChannels, JSON.stringify(this.recentChannels));
        this.schedulePersist();
    }
    schedulePersist() {
        if (!this.started || this.persistTimer)
            return;
        this.persistTimer = setTimeout(() => {
            this.persistTimer = undefined;
            void this.persistNow();
        }, 500);
    }
    async persistNow() {
        const max = this.opts.cachedMessagesPerChannel ?? 200;
        for (const channelId of this.recentChannels) {
            const msgs = this.store.selectChannelMessages(channelId).filter((m) => m.channelSeq > 0n);
            if (msgs.length === 0)
                continue;
            const tail = msgs.slice(-max).map((m) => toJson(MessageSchema, m));
            await this.storage.put(storageKeys.channelMessages(channelId), JSON.stringify(tail));
        }
        await this.persistReadStates();
    }
    /**
     * Read progress, saved whenever it moves.
     *
     * Without this the only record of what had been read was the bootstrap
     * snapshot, which is written once per GetBootstrap and never updated. Anything
     * read afterwards was lost on the next launch, so the same messages came back
     * unread every time somebody signed in — no amount of reading them helped,
     * because reading was not what got saved.
     */
    async persistReadStates() {
        const s = this.store.getState();
        await this.storage.put(storageKeys.readStates, JSON.stringify({
            channels: Object.values(s.readStates).map((rs) => toJson(ChannelReadStateSchema, rs)),
            threads: Object.fromEntries(Object.entries(s.threadReadStates).map(([id, seq]) => [id, seq.toString()])),
        }));
    }
    hydrate() {
        if (!this.hydrated)
            this.hydrated = this.hydrateOnce();
        return this.hydrated;
    }
    async hydrateOnce() {
        const s = this.storage;
        const [sessionRaw, recentRaw, cursorRows, bootstrapRows, outboxRows, readStatesRaw] = await Promise.all([
            s.get(storageKeys.session),
            s.get(storageKeys.recentChannels),
            s.scan(storageKeys.cursorPrefix),
            s.scan(storageKeys.bootstrapPrefix),
            s.scan(storageKeys.outboxPrefix),
            s.get(storageKeys.readStates),
        ]);
        const cursors = {};
        for (const [k, v] of cursorRows)
            cursors[k.slice(storageKeys.cursorPrefix.length)] = v;
        if (Object.keys(cursors).length)
            this.store.dispatch({ type: "hydrate", patch: { cursors } });
        for (const [, v] of bootstrapRows) {
            try {
                const res = fromJson(GetBootstrapResponseSchema, JSON.parse(v));
                if (res.workspace) {
                    this.store.dispatch({
                        type: "bootstrap",
                        workspace: res.workspace,
                        me: res.me,
                        channels: res.channels,
                        readStates: res.readStates,
                        threadReadStates: res.threadReadStates,
                        members: res.members,
                        unreadNotificationCount: res.unreadNotificationCount,
                        entitlements: res.entitlements,
                        setup: res.setup,
                    });
                }
            }
            catch {
                // corrupt cache row: ignore, the next bootstrap overwrites it
            }
        }
        // After the snapshots, deliberately. The snapshot's read states are as old as
        // the last GetBootstrap; these are as new as the last thing actually read, and
        // the reducers only ever move a cursor forward, so replaying them here cannot
        // un-read anything the server has since told us about.
        if (readStatesRaw) {
            try {
                const saved = JSON.parse(readStatesRaw);
                // Forward-only, explicitly: "upsert" replaces, so a saved cursor that is
                // somehow behind the snapshot must not be allowed to un-read anything.
                const current = this.store.getState().readStates;
                const readStates = (saved.channels ?? [])
                    .map((j) => fromJson(ChannelReadStateSchema, j))
                    .filter((rs) => rs.lastReadSeq > (current[rs.channelId]?.lastReadSeq ?? 0n));
                if (readStates.length)
                    this.store.dispatch({ type: "readStates/upsert", readStates });
                for (const [threadRootId, seq] of Object.entries(saved.threads ?? {})) {
                    this.store.dispatch({
                        type: "readStates/updated",
                        channelId: "",
                        lastReadSeq: 0n,
                        userId: "",
                        threadRootId,
                        lastReadThreadSeq: BigInt(seq),
                    });
                }
            }
            catch {
                // corrupt row: ignore. The cursors are a cache, and a bootstrap or the
                // next markRead re-establishes them.
            }
        }
        if (recentRaw) {
            try {
                const ids = JSON.parse(recentRaw);
                this.recentChannels.splice(0, this.recentChannels.length, ...ids);
            }
            catch {
                // ignore
            }
            const rows = await Promise.all(this.recentChannels.map((id) => s.get(storageKeys.channelMessages(id))));
            const messages = [];
            for (const raw of rows) {
                if (!raw)
                    continue;
                try {
                    for (const j of JSON.parse(raw))
                        messages.push(fromJson(MessageSchema, j));
                }
                catch {
                    // ignore
                }
            }
            if (messages.length)
                this.store.dispatch({ type: "messages/upsert", messages });
        }
        for (const [k, v] of outboxRows) {
            const clientMsgId = k.slice(storageKeys.outboxPrefix.length);
            try {
                const rec = JSON.parse(v);
                const request = fromJson(PostMessageRequestSchema, rec.request);
                this.outbox.set(clientMsgId, { request, createdAt: rec.createdAt, attempts: rec.attempts });
                const state = this.store.getState();
                const optimistic = create(MessageSchema, {
                    id: clientMsgId,
                    workspaceId: state.channels[request.channelId]?.workspaceId ?? "",
                    channelId: request.channelId,
                    threadRootId: request.threadRootId,
                    authorId: state.me?.id ?? "",
                    authorKind: state.me?.kind ?? PrincipalKind.USER,
                    kind: request.kind,
                    clientMsgId,
                    text: request.text,
                    richText: request.richText,
                    blocks: request.blocks,
                    fileIds: request.fileIds,
                    metadata: request.metadata,
                    createdAt: timestampFromMs(rec.createdAt),
                });
                this.store.dispatch({ type: "pending/add", message: optimistic, now: rec.createdAt });
            }
            catch {
                await s.delete(k);
            }
        }
        // Hand persisted cursors/session to the realtime client before it connects.
        const session = sessionRaw
            ? JSON.parse(sessionRaw)
            : undefined;
        this.realtime.restore(session, cursors);
    }
}
export function createTankClient(opts) {
    return new TankClient(opts);
}
/** The channel a realtime subject is about (evt.<ws>.ch.<id>), or "". */
export function channelOfSubject(subject) {
    const parts = subject.split(".");
    return (parts.length === 4 && parts[2] === "ch" && parts[3]) || "";
}
/** Every user id a rich text mentions, at any depth (sections, lists, quotes). */
function userIdsIn(node, out = []) {
    if (Array.isArray(node)) {
        for (const n of node)
            userIdsIn(n, out);
    }
    else if (node && typeof node === "object") {
        const o = node;
        if (o.case === "user" && typeof o.value?.userId === "string")
            out.push(o.value.userId);
        else
            for (const v of Object.values(node))
                if (v && typeof v === "object")
                    userIdsIn(v, out);
    }
    return out;
}

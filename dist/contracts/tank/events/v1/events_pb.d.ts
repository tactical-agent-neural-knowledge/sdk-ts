import type { GenEnum, GenFile, GenMessage } from "@bufbuild/protobuf/codegenv1";
import type { Any, Timestamp } from "@bufbuild/protobuf/wkt";
import type { AuditEntry, ExportJob, WorkspaceSettings } from "../../admin/v1/admin_pb.js";
import type { Run } from "../../agent/v1/agent_pb.js";
import type { BlockAction } from "../../blocks/v1/blocks_pb.js";
import type { Board, BoardObject } from "../../board/v1/board_pb.js";
import type { Block, Canvas } from "../../canvas/v1/canvas_pb.js";
import type { Channel, ChannelReadState } from "../../channel/v1/channel_pb.js";
import type { File } from "../../files/v1/files_pb.js";
import type { Huddle } from "../../huddle/v1/huddle_pb.js";
import type { Message as Message$1 } from "../../message/v1/message_pb.js";
import type { Health, Widget } from "../../monitor/v1/monitor_pb.js";
import type { Presence } from "../../presence/v1/presence_pb.js";
import type { Task } from "../../task/v1/task_pb.js";
import type { BreakoutRoom, Caption, ContextCard, LiveLayers, Poll, Question, Recording, TaskCandidate, ThinkTank, TranscriptSegment, TranslatedLine } from "../../thinktank/v1/thinktank_pb.js";
import type { Mark } from "../../topo/v1/topo_pb.js";
import type { ChannelBookmark, CustomEmoji, Draft, Member, Preferences, PreparationState, Role, ScheduledMessage, ThreadLiveStream, UserGroup, WorkspaceSetup } from "../../workspace/v1/workspace_pb.js";
import type { Message } from "@bufbuild/protobuf";
/**
 * Describes the file tank/events/v1/events.proto.
 */
export declare const file_tank_events_v1_events: GenFile;
/**
 * Every durable event on the bus and every realtime frame payload is one of
 * these, wrapped in an Envelope. Subjects: evt.{ws}.ch.{channel},
 * evt.{ws}.thread.{root}, evt.{ws}.user.{uid}, evt.{ws}.ws.
 *
 * @generated from message tank.events.v1.Envelope
 */
export type Envelope = Message<"tank.events.v1.Envelope"> & {
    /**
     * Nats-Msg-Id, idempotency key
     *
     * @generated from field: string id = 1;
     */
    id: string;
    /**
     * @generated from field: string workspace_id = 2;
     */
    workspaceId: string;
    /**
     * e.g. message.created
     *
     * @generated from field: string type = 3;
     */
    type: string;
    /**
     * @generated from field: string subject = 4;
     */
    subject: string;
    /**
     * @generated from field: google.protobuf.Timestamp occurred_at = 5;
     */
    occurredAt?: Timestamp;
    /**
     * @generated from field: string trace_parent = 6;
     */
    traceParent: string;
    /**
     * @generated from field: google.protobuf.Any payload = 7;
     */
    payload?: Any;
};
/**
 * Describes the message tank.events.v1.Envelope.
 * Use `create(EnvelopeSchema)` to create a new message.
 */
export declare const EnvelopeSchema: GenMessage<Envelope>;
/**
 * @generated from message tank.events.v1.MessageCreated
 */
export type MessageCreated = Message<"tank.events.v1.MessageCreated"> & {
    /**
     * @generated from field: tank.message.v1.Message message = 1;
     */
    message?: Message$1;
};
/**
 * Describes the message tank.events.v1.MessageCreated.
 * Use `create(MessageCreatedSchema)` to create a new message.
 */
export declare const MessageCreatedSchema: GenMessage<MessageCreated>;
/**
 * @generated from message tank.events.v1.MessageUpdated
 */
export type MessageUpdated = Message<"tank.events.v1.MessageUpdated"> & {
    /**
     * @generated from field: tank.message.v1.Message message = 1;
     */
    message?: Message$1;
};
/**
 * Describes the message tank.events.v1.MessageUpdated.
 * Use `create(MessageUpdatedSchema)` to create a new message.
 */
export declare const MessageUpdatedSchema: GenMessage<MessageUpdated>;
/**
 * @generated from message tank.events.v1.MessageDeleted
 */
export type MessageDeleted = Message<"tank.events.v1.MessageDeleted"> & {
    /**
     * @generated from field: string message_id = 1;
     */
    messageId: string;
    /**
     * @generated from field: string channel_id = 2;
     */
    channelId: string;
    /**
     * @generated from field: string thread_root_id = 3;
     */
    threadRootId: string;
};
/**
 * Describes the message tank.events.v1.MessageDeleted.
 * Use `create(MessageDeletedSchema)` to create a new message.
 */
export declare const MessageDeletedSchema: GenMessage<MessageDeleted>;
/**
 * A whole thread was deleted: the root and every reply go, and any agent run bound to
 * it was cancelled. Clients drop the root and its replies rather than showing a
 * tombstone, which is what makes this different from MessageDeleted on a root.
 *
 * @generated from message tank.events.v1.ThreadDeleted
 */
export type ThreadDeleted = Message<"tank.events.v1.ThreadDeleted"> & {
    /**
     * @generated from field: string thread_root_id = 1;
     */
    threadRootId: string;
    /**
     * @generated from field: string channel_id = 2;
     */
    channelId: string;
    /**
     * @generated from field: string actor_id = 3;
     */
    actorId: string;
    /**
     * @generated from field: int32 cancelled_runs = 4;
     */
    cancelledRuns: number;
};
/**
 * Describes the message tank.events.v1.ThreadDeleted.
 * Use `create(ThreadDeletedSchema)` to create a new message.
 */
export declare const ThreadDeletedSchema: GenMessage<ThreadDeleted>;
/**
 * A file was removed. Sent on every channel it was shared in, so each open
 * Tread drops the chip; the messages are re-sent as MessageUpdated with the id
 * gone, and this exists for clients that keep a files index of their own.
 *
 * @generated from message tank.events.v1.FileDeleted
 */
export type FileDeleted = Message<"tank.events.v1.FileDeleted"> & {
    /**
     * @generated from field: string file_id = 1;
     */
    fileId: string;
    /**
     * @generated from field: string workspace_id = 2;
     */
    workspaceId: string;
    /**
     * @generated from field: repeated string message_ids = 3;
     */
    messageIds: string[];
};
/**
 * Describes the message tank.events.v1.FileDeleted.
 * Use `create(FileDeletedSchema)` to create a new message.
 */
export declare const FileDeletedSchema: GenMessage<FileDeleted>;
/**
 * @generated from message tank.events.v1.ReactionAdded
 */
export type ReactionAdded = Message<"tank.events.v1.ReactionAdded"> & {
    /**
     * @generated from field: string message_id = 1;
     */
    messageId: string;
    /**
     * @generated from field: string user_id = 2;
     */
    userId: string;
    /**
     * @generated from field: string emoji = 3;
     */
    emoji: string;
};
/**
 * Describes the message tank.events.v1.ReactionAdded.
 * Use `create(ReactionAddedSchema)` to create a new message.
 */
export declare const ReactionAddedSchema: GenMessage<ReactionAdded>;
/**
 * @generated from message tank.events.v1.ReactionRemoved
 */
export type ReactionRemoved = Message<"tank.events.v1.ReactionRemoved"> & {
    /**
     * @generated from field: string message_id = 1;
     */
    messageId: string;
    /**
     * @generated from field: string user_id = 2;
     */
    userId: string;
    /**
     * @generated from field: string emoji = 3;
     */
    emoji: string;
};
/**
 * Describes the message tank.events.v1.ReactionRemoved.
 * Use `create(ReactionRemovedSchema)` to create a new message.
 */
export declare const ReactionRemovedSchema: GenMessage<ReactionRemoved>;
/**
 * read_state.updated goes to the reader's own devices. The same shape is also sent as
 * read_position.updated on the channel subject (and the thread subject for a thread read)
 * when the channel has read receipts on, so every member's ticks move.
 *
 * @generated from message tank.events.v1.ReadStateUpdated
 */
export type ReadStateUpdated = Message<"tank.events.v1.ReadStateUpdated"> & {
    /**
     * @generated from field: string user_id = 1;
     */
    userId: string;
    /**
     * @generated from field: string channel_id = 2;
     */
    channelId: string;
    /**
     * @generated from field: int64 last_read_seq = 3;
     */
    lastReadSeq: bigint;
    /**
     * @generated from field: string thread_root_id = 4;
     */
    threadRootId: string;
    /**
     * @generated from field: int64 last_read_thread_seq = 5;
     */
    lastReadThreadSeq: bigint;
};
/**
 * Describes the message tank.events.v1.ReadStateUpdated.
 * Use `create(ReadStateUpdatedSchema)` to create a new message.
 */
export declare const ReadStateUpdatedSchema: GenMessage<ReadStateUpdated>;
/**
 * @generated from message tank.events.v1.ChannelUpdated
 */
export type ChannelUpdated = Message<"tank.events.v1.ChannelUpdated"> & {
    /**
     * @generated from field: string channel_id = 1;
     */
    channelId: string;
    /**
     * The channel after the change (name/topic/purpose/goal/archived_at).
     *
     * @generated from field: tank.channel.v1.Channel channel = 2;
     */
    channel?: Channel;
};
/**
 * Describes the message tank.events.v1.ChannelUpdated.
 * Use `create(ChannelUpdatedSchema)` to create a new message.
 */
export declare const ChannelUpdatedSchema: GenMessage<ChannelUpdated>;
/**
 * A Tread or Radar was deleted; clients drop it wherever it is shown.
 *
 * @generated from message tank.events.v1.ChannelDeleted
 */
export type ChannelDeleted = Message<"tank.events.v1.ChannelDeleted"> & {
    /**
     * @generated from field: string channel_id = 1;
     */
    channelId: string;
    /**
     * @generated from field: string actor_id = 2;
     */
    actorId: string;
};
/**
 * Describes the message tank.events.v1.ChannelDeleted.
 * Use `create(ChannelDeletedSchema)` to create a new message.
 */
export declare const ChannelDeletedSchema: GenMessage<ChannelDeleted>;
/**
 * @generated from message tank.events.v1.ChannelMembershipChanged
 */
export type ChannelMembershipChanged = Message<"tank.events.v1.ChannelMembershipChanged"> & {
    /**
     * @generated from field: string channel_id = 1;
     */
    channelId: string;
    /**
     * @generated from field: string user_id = 2;
     */
    userId: string;
    /**
     * @generated from field: bool joined = 3;
     */
    joined: boolean;
    /**
     * who added or removed the member; empty when they acted on themselves
     *
     * @generated from field: string actor_id = 4;
     */
    actorId: string;
};
/**
 * Describes the message tank.events.v1.ChannelMembershipChanged.
 * Use `create(ChannelMembershipChangedSchema)` to create a new message.
 */
export declare const ChannelMembershipChangedSchema: GenMessage<ChannelMembershipChanged>;
/**
 * @generated from message tank.events.v1.CardAction
 */
export type CardAction = Message<"tank.events.v1.CardAction"> & {
    /**
     * @generated from field: tank.blocks.v1.BlockAction action = 1;
     */
    action?: BlockAction;
};
/**
 * Describes the message tank.events.v1.CardAction.
 * Use `create(CardActionSchema)` to create a new message.
 */
export declare const CardActionSchema: GenMessage<CardAction>;
/**
 * @generated from message tank.events.v1.AppCommand
 */
export type AppCommand = Message<"tank.events.v1.AppCommand"> & {
    /**
     * e.g. tank
     *
     * @generated from field: string command = 1;
     */
    command: string;
    /**
     * @generated from field: string text = 2;
     */
    text: string;
    /**
     * @generated from field: string user_id = 3;
     */
    userId: string;
    /**
     * @generated from field: string channel_id = 4;
     */
    channelId: string;
    /**
     * @generated from field: string thread_root_id = 5;
     */
    threadRootId: string;
};
/**
 * Describes the message tank.events.v1.AppCommand.
 * Use `create(AppCommandSchema)` to create a new message.
 */
export declare const AppCommandSchema: GenMessage<AppCommand>;
/**
 * @generated from message tank.events.v1.PresenceChanged
 */
export type PresenceChanged = Message<"tank.events.v1.PresenceChanged"> & {
    /**
     * @generated from field: tank.presence.v1.Presence presence = 1;
     */
    presence?: Presence;
};
/**
 * Describes the message tank.events.v1.PresenceChanged.
 * Use `create(PresenceChangedSchema)` to create a new message.
 */
export declare const PresenceChangedSchema: GenMessage<PresenceChanged>;
/**
 * @generated from message tank.events.v1.Typing
 */
export type Typing = Message<"tank.events.v1.Typing"> & {
    /**
     * @generated from field: string channel_id = 1;
     */
    channelId: string;
    /**
     * @generated from field: string user_id = 2;
     */
    userId: string;
    /**
     * @generated from field: string thread_root_id = 3;
     */
    threadRootId: string;
};
/**
 * Describes the message tank.events.v1.Typing.
 * Use `create(TypingSchema)` to create a new message.
 */
export declare const TypingSchema: GenMessage<Typing>;
/**
 * @generated from message tank.events.v1.AgentStatus
 */
export type AgentStatus = Message<"tank.events.v1.AgentStatus"> & {
    /**
     * @generated from field: string channel_id = 1;
     */
    channelId: string;
    /**
     * @generated from field: string thread_root_id = 2;
     */
    threadRootId: string;
    /**
     * @generated from field: string run_id = 3;
     */
    runId: string;
    /**
     * "reading repo", "running tests", ...
     *
     * @generated from field: string status = 4;
     */
    status: string;
    /**
     * The agent whose status this is: its principal (user) id, as a member's. Set for a status
     * with no run behind it (AgentService.ShowWorking) and for a run's own; empty from an older
     * server, where a client names the workspace's agent as it did before.
     *
     * @generated from field: string agent_id = 5;
     */
    agentId: string;
};
/**
 * Describes the message tank.events.v1.AgentStatus.
 * Use `create(AgentStatusSchema)` to create a new message.
 */
export declare const AgentStatusSchema: GenMessage<AgentStatus>;
/**
 * preparation.updated on evt.{ws}.user.{uid}: the sandbox being prepared for that user's
 * composer draft changed state, so every device shows the same "getting ready" indicator.
 *
 * @generated from message tank.events.v1.PreparationUpdate
 */
export type PreparationUpdate = Message<"tank.events.v1.PreparationUpdate"> & {
    /**
     * @generated from field: string channel_id = 1;
     */
    channelId: string;
    /**
     * empty for the channel composer
     *
     * @generated from field: string thread_root_id = 2;
     */
    threadRootId: string;
    /**
     * @generated from field: string preparation_id = 3;
     */
    preparationId: string;
    /**
     * @generated from field: tank.workspace.v1.PreparationState state = 4;
     */
    state: PreparationState;
};
/**
 * Describes the message tank.events.v1.PreparationUpdate.
 * Use `create(PreparationUpdateSchema)` to create a new message.
 */
export declare const PreparationUpdateSchema: GenMessage<PreparationUpdate>;
/**
 * file.ready on evt.{ws}.user.{uploader}: the upload is verified and readable.
 * Also published on evt.{ws}.ch.{channel} for every channel the file is
 * shared in, and on evt.{ws}.thread.{root} when the sharing message is a reply.
 *
 * @generated from message tank.events.v1.FileReady
 */
export type FileReady = Message<"tank.events.v1.FileReady"> & {
    /**
     * @generated from field: tank.files.v1.File file = 1;
     */
    file?: File;
};
/**
 * Describes the message tank.events.v1.FileReady.
 * Use `create(FileReadySchema)` to create a new message.
 */
export declare const FileReadySchema: GenMessage<FileReady>;
/**
 * message.ephemeral on evt.{ws}.user.{uid}: never stored, shown only to user_id.
 *
 * @generated from message tank.events.v1.MessageEphemeral
 */
export type MessageEphemeral = Message<"tank.events.v1.MessageEphemeral"> & {
    /**
     * @generated from field: tank.message.v1.Message message = 1;
     */
    message?: Message$1;
    /**
     * @generated from field: string user_id = 2;
     */
    userId: string;
};
/**
 * Describes the message tank.events.v1.MessageEphemeral.
 * Use `create(MessageEphemeralSchema)` to create a new message.
 */
export declare const MessageEphemeralSchema: GenMessage<MessageEphemeral>;
/**
 * notifications.read on evt.{ws}.user.{uid}: cross-device badge sync.
 *
 * @generated from message tank.events.v1.NotificationsRead
 */
export type NotificationsRead = Message<"tank.events.v1.NotificationsRead"> & {
    /**
     * empty = every notification in the workspace
     *
     * @generated from field: repeated string notification_ids = 1;
     */
    notificationIds: string[];
};
/**
 * Describes the message tank.events.v1.NotificationsRead.
 * Use `create(NotificationsReadSchema)` to create a new message.
 */
export declare const NotificationsReadSchema: GenMessage<NotificationsRead>;
/**
 * agent.run.updated on evt.{ws}.thread.{root}: sent when the run is created and whenever its
 * state, status message or cost changes.
 *
 * @generated from message tank.events.v1.AgentRunUpdated
 */
export type AgentRunUpdated = Message<"tank.events.v1.AgentRunUpdated"> & {
    /**
     * @generated from field: tank.agent.v1.Run run = 1;
     */
    run?: Run;
};
/**
 * Describes the message tank.events.v1.AgentRunUpdated.
 * Use `create(AgentRunUpdatedSchema)` to create a new message.
 */
export declare const AgentRunUpdatedSchema: GenMessage<AgentRunUpdated>;
/**
 * @generated from message tank.events.v1.NotificationCreated
 */
export type NotificationCreated = Message<"tank.events.v1.NotificationCreated"> & {
    /**
     * @generated from field: string notification_id = 1;
     */
    notificationId: string;
    /**
     * @generated from field: string kind = 2;
     */
    kind: string;
    /**
     * @generated from field: string message_id = 3;
     */
    messageId: string;
    /**
     * @generated from field: string channel_id = 4;
     */
    channelId: string;
    /**
     * @generated from field: string actor_id = 5;
     */
    actorId: string;
};
/**
 * Describes the message tank.events.v1.NotificationCreated.
 * Use `create(NotificationCreatedSchema)` to create a new message.
 */
export declare const NotificationCreatedSchema: GenMessage<NotificationCreated>;
/**
 * pin.changed on evt.{ws}.ch.{channel}.
 *
 * @generated from message tank.events.v1.PinChanged
 */
export type PinChanged = Message<"tank.events.v1.PinChanged"> & {
    /**
     * @generated from field: string message_id = 1;
     */
    messageId: string;
    /**
     * @generated from field: string channel_id = 2;
     */
    channelId: string;
    /**
     * @generated from field: string user_id = 3;
     */
    userId: string;
    /**
     * @generated from field: bool pinned = 4;
     */
    pinned: boolean;
};
/**
 * Describes the message tank.events.v1.PinChanged.
 * Use `create(PinChangedSchema)` to create a new message.
 */
export declare const PinChangedSchema: GenMessage<PinChanged>;
/**
 * emoji.changed on evt.{ws}.ws: the custom emoji set changed; hash matches
 * GetBootstrap.custom_emoji_hash after the change.
 *
 * @generated from message tank.events.v1.EmojiChanged
 */
export type EmojiChanged = Message<"tank.events.v1.EmojiChanged"> & {
    /**
     * @generated from field: tank.workspace.v1.CustomEmoji emoji = 1;
     */
    emoji?: CustomEmoji;
    /**
     * @generated from field: bool deleted = 2;
     */
    deleted: boolean;
    /**
     * @generated from field: string hash = 3;
     */
    hash: string;
};
/**
 * Describes the message tank.events.v1.EmojiChanged.
 * Use `create(EmojiChangedSchema)` to create a new message.
 */
export declare const EmojiChangedSchema: GenMessage<EmojiChanged>;
/**
 * workspace_channel_groups.updated on evt.{ws}.ws: an admin changed the workspace's channel
 * groups. No payload beyond the workspace: each member refetches GetWorkspaceChannelGroups,
 * which leaves out the channels they cannot see.
 *
 * @generated from message tank.events.v1.WorkspaceChannelGroupsUpdated
 */
export type WorkspaceChannelGroupsUpdated = Message<"tank.events.v1.WorkspaceChannelGroupsUpdated"> & {
    /**
     * @generated from field: string workspace_id = 1;
     */
    workspaceId: string;
};
/**
 * Describes the message tank.events.v1.WorkspaceChannelGroupsUpdated.
 * Use `create(WorkspaceChannelGroupsUpdatedSchema)` to create a new message.
 */
export declare const WorkspaceChannelGroupsUpdatedSchema: GenMessage<WorkspaceChannelGroupsUpdated>;
/**
 * workspace_setup.updated on evt.{ws}.ws: Guide built a piece, a question was answered or a
 * trial started or ended. Carries the whole setup, so a client replaces what it holds.
 *
 * @generated from message tank.events.v1.WorkspaceSetupUpdated
 */
export type WorkspaceSetupUpdated = Message<"tank.events.v1.WorkspaceSetupUpdated"> & {
    /**
     * @generated from field: string workspace_id = 1;
     */
    workspaceId: string;
    /**
     * @generated from field: tank.workspace.v1.WorkspaceSetup setup = 2;
     */
    setup?: WorkspaceSetup;
};
/**
 * Describes the message tank.events.v1.WorkspaceSetupUpdated.
 * Use `create(WorkspaceSetupUpdatedSchema)` to create a new message.
 */
export declare const WorkspaceSetupUpdatedSchema: GenMessage<WorkspaceSetupUpdated>;
/**
 * preferences.updated on evt.{ws}.user.{uid}: cross-device sync.
 *
 * @generated from message tank.events.v1.PreferencesUpdated
 */
export type PreferencesUpdated = Message<"tank.events.v1.PreferencesUpdated"> & {
    /**
     * @generated from field: string user_id = 1;
     */
    userId: string;
    /**
     * @generated from field: tank.workspace.v1.Preferences preferences = 2;
     */
    preferences?: Preferences;
};
/**
 * Describes the message tank.events.v1.PreferencesUpdated.
 * Use `create(PreferencesUpdatedSchema)` to create a new message.
 */
export declare const PreferencesUpdatedSchema: GenMessage<PreferencesUpdated>;
/**
 * thread_live_stream.updated on evt.{ws}.user.{uid}: the person's live output setting for
 * one thread, so the toggle reads the same on every device.
 *
 * @generated from message tank.events.v1.ThreadLiveStreamUpdated
 */
export type ThreadLiveStreamUpdated = Message<"tank.events.v1.ThreadLiveStreamUpdated"> & {
    /**
     * @generated from field: string user_id = 1;
     */
    userId: string;
    /**
     * @generated from field: tank.workspace.v1.ThreadLiveStream setting = 2;
     */
    setting?: ThreadLiveStream;
};
/**
 * Describes the message tank.events.v1.ThreadLiveStreamUpdated.
 * Use `create(ThreadLiveStreamUpdatedSchema)` to create a new message.
 */
export declare const ThreadLiveStreamUpdatedSchema: GenMessage<ThreadLiveStreamUpdated>;
/**
 * One piece of an agent's live output, carried only on the realtime socket
 * (ServerFrame.agent_stream). Never stored, never replayed, never an Envelope on the bus
 * history: the stored message is the record and always wins. Carries only assistant text
 * and status lines, never tool input or output. Sent only to users whose setting for this
 * thread (channel_id plus thread_root_id) is on.
 *
 * @generated from message tank.events.v1.AgentStreamDelta
 */
export type AgentStreamDelta = Message<"tank.events.v1.AgentStreamDelta"> & {
    /**
     * @generated from field: string channel_id = 1;
     */
    channelId: string;
    /**
     * @generated from field: string thread_root_id = 2;
     */
    threadRootId: string;
    /**
     * @generated from field: string run_id = 3;
     */
    runId: string;
    /**
     * Starts at 1 for each run and rises by one per delta on a subscription. A gap means
     * a delta was missed: drop the partial text and wait for the stored message.
     *
     * @generated from field: uint64 seq = 4;
     */
    seq: bigint;
    /**
     * @generated from field: tank.events.v1.AgentStreamDelta.Kind kind = 5;
     */
    kind: AgentStreamDelta_Kind;
    /**
     * @generated from field: string text = 6;
     */
    text: string;
    /**
     * True on the first delta of a new turn within the run: clear the partial text first.
     *
     * @generated from field: bool reset = 7;
     */
    reset: boolean;
};
/**
 * Describes the message tank.events.v1.AgentStreamDelta.
 * Use `create(AgentStreamDeltaSchema)` to create a new message.
 */
export declare const AgentStreamDeltaSchema: GenMessage<AgentStreamDelta>;
/**
 * @generated from enum tank.events.v1.AgentStreamDelta.Kind
 */
export declare enum AgentStreamDelta_Kind {
    /**
     * @generated from enum value: KIND_UNSPECIFIED = 0;
     */
    UNSPECIFIED = 0,
    /**
     * text is a chunk to append to the partial text, not the text so far.
     *
     * @generated from enum value: KIND_TEXT = 1;
     */
    TEXT = 1,
    /**
     * text is a short status line ("Reading the repository") replacing the previous one.
     *
     * @generated from enum value: KIND_STATUS = 2;
     */
    STATUS = 2,
    /**
     * The run finished or stopped; drop any partial text and show the stored message.
     *
     * @generated from enum value: KIND_END = 3;
     */
    END = 3
}
/**
 * Describes the enum tank.events.v1.AgentStreamDelta.Kind.
 */
export declare const AgentStreamDelta_KindSchema: GenEnum<AgentStreamDelta_Kind>;
/**
 * channel_preference.updated on evt.{ws}.user.{uid}.
 *
 * @generated from message tank.events.v1.ChannelPreferenceUpdated
 */
export type ChannelPreferenceUpdated = Message<"tank.events.v1.ChannelPreferenceUpdated"> & {
    /**
     * @generated from field: string user_id = 1;
     */
    userId: string;
    /**
     * @generated from field: tank.channel.v1.ChannelReadState read_state = 2;
     */
    readState?: ChannelReadState;
};
/**
 * Describes the message tank.events.v1.ChannelPreferenceUpdated.
 * Use `create(ChannelPreferenceUpdatedSchema)` to create a new message.
 */
export declare const ChannelPreferenceUpdatedSchema: GenMessage<ChannelPreferenceUpdated>;
/**
 * draft.updated on evt.{ws}.user.{uid}: cross-device draft sync.
 *
 * @generated from message tank.events.v1.DraftUpdated
 */
export type DraftUpdated = Message<"tank.events.v1.DraftUpdated"> & {
    /**
     * @generated from field: string user_id = 1;
     */
    userId: string;
    /**
     * @generated from field: tank.workspace.v1.Draft draft = 2;
     */
    draft?: Draft;
    /**
     * @generated from field: bool deleted = 3;
     */
    deleted: boolean;
};
/**
 * Describes the message tank.events.v1.DraftUpdated.
 * Use `create(DraftUpdatedSchema)` to create a new message.
 */
export declare const DraftUpdatedSchema: GenMessage<DraftUpdated>;
/**
 * scheduled_message.sent on evt.{ws}.user.{uid}: the scheduler posted (or
 * failed to post) a scheduled message; message.created follows on the channel.
 *
 * @generated from message tank.events.v1.ScheduledMessageSent
 */
export type ScheduledMessageSent = Message<"tank.events.v1.ScheduledMessageSent"> & {
    /**
     * @generated from field: tank.workspace.v1.ScheduledMessage scheduled = 1;
     */
    scheduled?: ScheduledMessage;
};
/**
 * Describes the message tank.events.v1.ScheduledMessageSent.
 * Use `create(ScheduledMessageSentSchema)` to create a new message.
 */
export declare const ScheduledMessageSentSchema: GenMessage<ScheduledMessageSent>;
/**
 * user_group.updated on evt.{ws}.ws.
 *
 * @generated from message tank.events.v1.UserGroupUpdated
 */
export type UserGroupUpdated = Message<"tank.events.v1.UserGroupUpdated"> & {
    /**
     * @generated from field: tank.workspace.v1.UserGroup group = 1;
     */
    group?: UserGroup;
    /**
     * @generated from field: bool deleted = 2;
     */
    deleted: boolean;
};
/**
 * Describes the message tank.events.v1.UserGroupUpdated.
 * Use `create(UserGroupUpdatedSchema)` to create a new message.
 */
export declare const UserGroupUpdatedSchema: GenMessage<UserGroupUpdated>;
/**
 * bookmark.changed on evt.{ws}.ch.{channel}.
 *
 * @generated from message tank.events.v1.BookmarkChanged
 */
export type BookmarkChanged = Message<"tank.events.v1.BookmarkChanged"> & {
    /**
     * @generated from field: tank.workspace.v1.ChannelBookmark bookmark = 1;
     */
    bookmark?: ChannelBookmark;
    /**
     * @generated from field: bool removed = 2;
     */
    removed: boolean;
};
/**
 * Describes the message tank.events.v1.BookmarkChanged.
 * Use `create(BookmarkChangedSchema)` to create a new message.
 */
export declare const BookmarkChangedSchema: GenMessage<BookmarkChanged>;
/**
 * member.updated on evt.{ws}.ws: a member changed their profile (display
 * name, avatar, title, timezone).
 *
 * @generated from message tank.events.v1.MemberUpdated
 */
export type MemberUpdated = Message<"tank.events.v1.MemberUpdated"> & {
    /**
     * @generated from field: tank.workspace.v1.Member member = 1;
     */
    member?: Member;
};
/**
 * Describes the message tank.events.v1.MemberUpdated.
 * Use `create(MemberUpdatedSchema)` to create a new message.
 */
export declare const MemberUpdatedSchema: GenMessage<MemberUpdated>;
/**
 * huddle.started on evt.{ws}.ch.{channel} (and evt.{ws}.ws for public channels).
 *
 * @generated from message tank.events.v1.HuddleStarted
 */
export type HuddleStarted = Message<"tank.events.v1.HuddleStarted"> & {
    /**
     * @generated from field: tank.huddle.v1.Huddle huddle = 1;
     */
    huddle?: Huddle;
};
/**
 * Describes the message tank.events.v1.HuddleStarted.
 * Use `create(HuddleStartedSchema)` to create a new message.
 */
export declare const HuddleStartedSchema: GenMessage<HuddleStarted>;
/**
 * huddle.ended on the same subjects as huddle.started.
 *
 * @generated from message tank.events.v1.HuddleEnded
 */
export type HuddleEnded = Message<"tank.events.v1.HuddleEnded"> & {
    /**
     * @generated from field: tank.huddle.v1.Huddle huddle = 1;
     */
    huddle?: Huddle;
};
/**
 * Describes the message tank.events.v1.HuddleEnded.
 * Use `create(HuddleEndedSchema)` to create a new message.
 */
export declare const HuddleEndedSchema: GenMessage<HuddleEnded>;
/**
 * huddle.participants.changed on the same subjects: someone joined, left or
 * (un)muted; huddle.participants is the full current list (sidebar indicator).
 *
 * @generated from message tank.events.v1.HuddleParticipantsChanged
 */
export type HuddleParticipantsChanged = Message<"tank.events.v1.HuddleParticipantsChanged"> & {
    /**
     * @generated from field: tank.huddle.v1.Huddle huddle = 1;
     */
    huddle?: Huddle;
};
/**
 * Describes the message tank.events.v1.HuddleParticipantsChanged.
 * Use `create(HuddleParticipantsChangedSchema)` to create a new message.
 */
export declare const HuddleParticipantsChangedSchema: GenMessage<HuddleParticipantsChanged>;
/**
 * think_tank.started on evt.{ws}.ch.{channel} (and evt.{ws}.ws for public
 * channels); every member of the conversation is alerted from this event.
 *
 * @generated from message tank.events.v1.ThinkTankStarted
 */
export type ThinkTankStarted = Message<"tank.events.v1.ThinkTankStarted"> & {
    /**
     * @generated from field: tank.thinktank.v1.ThinkTank think_tank = 1;
     */
    thinkTank?: ThinkTank;
};
/**
 * Describes the message tank.events.v1.ThinkTankStarted.
 * Use `create(ThinkTankStartedSchema)` to create a new message.
 */
export declare const ThinkTankStartedSchema: GenMessage<ThinkTankStarted>;
/**
 * think_tank.ended on the same subjects as think_tank.started.
 *
 * @generated from message tank.events.v1.ThinkTankEnded
 */
export type ThinkTankEnded = Message<"tank.events.v1.ThinkTankEnded"> & {
    /**
     * @generated from field: tank.thinktank.v1.ThinkTank think_tank = 1;
     */
    thinkTank?: ThinkTank;
};
/**
 * Describes the message tank.events.v1.ThinkTankEnded.
 * Use `create(ThinkTankEndedSchema)` to create a new message.
 */
export declare const ThinkTankEndedSchema: GenMessage<ThinkTankEnded>;
/**
 * think_tank.participants.changed on the same subjects: a join, leave, media
 * state change, lock or host change; think_tank carries the full roster.
 *
 * @generated from message tank.events.v1.ThinkTankParticipantsChanged
 */
export type ThinkTankParticipantsChanged = Message<"tank.events.v1.ThinkTankParticipantsChanged"> & {
    /**
     * @generated from field: tank.thinktank.v1.ThinkTank think_tank = 1;
     */
    thinkTank?: ThinkTank;
};
/**
 * Describes the message tank.events.v1.ThinkTankParticipantsChanged.
 * Use `create(ThinkTankParticipantsChangedSchema)` to create a new message.
 */
export declare const ThinkTankParticipantsChangedSchema: GenMessage<ThinkTankParticipantsChanged>;
/**
 * think_tank.removed on the removed user's subject: the host removed them.
 *
 * @generated from message tank.events.v1.ThinkTankRemoved
 */
export type ThinkTankRemoved = Message<"tank.events.v1.ThinkTankRemoved"> & {
    /**
     * @generated from field: tank.thinktank.v1.ThinkTank think_tank = 1;
     */
    thinkTank?: ThinkTank;
};
/**
 * Describes the message tank.events.v1.ThinkTankRemoved.
 * Use `create(ThinkTankRemovedSchema)` to create a new message.
 */
export declare const ThinkTankRemovedSchema: GenMessage<ThinkTankRemoved>;
/**
 * think_tank.recording.changed on the same subjects as think_tank.started: a host
 * started or stopped the recording, or its state moved (PROCESSING, READY, FAILED).
 *
 * @generated from message tank.events.v1.ThinkTankRecordingChanged
 */
export type ThinkTankRecordingChanged = Message<"tank.events.v1.ThinkTankRecordingChanged"> & {
    /**
     * @generated from field: tank.thinktank.v1.ThinkTank think_tank = 1;
     */
    thinkTank?: ThinkTank;
    /**
     * @generated from field: tank.thinktank.v1.Recording recording = 2;
     */
    recording?: Recording;
};
/**
 * Describes the message tank.events.v1.ThinkTankRecordingChanged.
 * Use `create(ThinkTankRecordingChangedSchema)` to create a new message.
 */
export declare const ThinkTankRecordingChangedSchema: GenMessage<ThinkTankRecordingChanged>;
/**
 * think_tank.transcript.appended on the same subjects as think_tank.started: a live
 * line, transcribed from one caller's microphone while the meeting is recorded.
 *
 * @generated from message tank.events.v1.ThinkTankTranscriptAppended
 */
export type ThinkTankTranscriptAppended = Message<"tank.events.v1.ThinkTankTranscriptAppended"> & {
    /**
     * @generated from field: string think_tank_id = 1;
     */
    thinkTankId: string;
    /**
     * @generated from field: tank.thinktank.v1.TranscriptSegment segment = 2;
     */
    segment?: TranscriptSegment;
};
/**
 * Describes the message tank.events.v1.ThinkTankTranscriptAppended.
 * Use `create(ThinkTankTranscriptAppendedSchema)` to create a new message.
 */
export declare const ThinkTankTranscriptAppendedSchema: GenMessage<ThinkTankTranscriptAppended>;
/**
 * think_tank.candidates.changed on the same subjects: Neural proposed tasks during or
 * after the meeting, or an attendee approved or declined one. candidates is every one.
 *
 * @generated from message tank.events.v1.ThinkTankCandidatesChanged
 */
export type ThinkTankCandidatesChanged = Message<"tank.events.v1.ThinkTankCandidatesChanged"> & {
    /**
     * @generated from field: string think_tank_id = 1;
     */
    thinkTankId: string;
    /**
     * @generated from field: repeated tank.thinktank.v1.TaskCandidate candidates = 2;
     */
    candidates: TaskCandidate[];
};
/**
 * Describes the message tank.events.v1.ThinkTankCandidatesChanged.
 * Use `create(ThinkTankCandidatesChangedSchema)` to create a new message.
 */
export declare const ThinkTankCandidatesChangedSchema: GenMessage<ThinkTankCandidatesChanged>;
/**
 * think_tank.layers.changed on the same subjects: Neural heard something new (a speaker's
 * point, the agenda moving on, the room's mood, a task to ribbon). Context cards are not in
 * it: each goes only to the people who may open it, as think_tank.context on their subject.
 *
 * @generated from message tank.events.v1.ThinkTankLayersChanged
 */
export type ThinkTankLayersChanged = Message<"tank.events.v1.ThinkTankLayersChanged"> & {
    /**
     * @generated from field: tank.thinktank.v1.LiveLayers layers = 1;
     */
    layers?: LiveLayers;
};
/**
 * Describes the message tank.events.v1.ThinkTankLayersChanged.
 * Use `create(ThinkTankLayersChangedSchema)` to create a new message.
 */
export declare const ThinkTankLayersChangedSchema: GenMessage<ThinkTankLayersChanged>;
/**
 * think_tank.context on evt.{ws}.user.{uid} for each person who may open what was pulled up.
 *
 * @generated from message tank.events.v1.ThinkTankContext
 */
export type ThinkTankContext = Message<"tank.events.v1.ThinkTankContext"> & {
    /**
     * @generated from field: string think_tank_id = 1;
     */
    thinkTankId: string;
    /**
     * @generated from field: tank.thinktank.v1.ContextCard card = 2;
     */
    card?: ContextCard;
};
/**
 * Describes the message tank.events.v1.ThinkTankContext.
 * Use `create(ThinkTankContextSchema)` to create a new message.
 */
export declare const ThinkTankContextSchema: GenMessage<ThinkTankContext>;
/**
 * think_tank.translated on evt.{ws}.user.{uid}: a live line in the subtitles language that
 * person chose.
 *
 * @generated from message tank.events.v1.ThinkTankTranslated
 */
export type ThinkTankTranslated = Message<"tank.events.v1.ThinkTankTranslated"> & {
    /**
     * @generated from field: string think_tank_id = 1;
     */
    thinkTankId: string;
    /**
     * @generated from field: tank.thinktank.v1.TranslatedLine line = 2;
     */
    line?: TranslatedLine;
};
/**
 * Describes the message tank.events.v1.ThinkTankTranslated.
 * Use `create(ThinkTankTranslatedSchema)` to create a new message.
 */
export declare const ThinkTankTranslatedSchema: GenMessage<ThinkTankTranslated>;
/**
 * think_tank.reaction on the same subjects as think_tank.transcript.appended: someone in the
 * call sent an emoji (a guest's reactions reach the room this way too). Nothing is stored.
 *
 * @generated from message tank.events.v1.ThinkTankReaction
 */
export type ThinkTankReaction = Message<"tank.events.v1.ThinkTankReaction"> & {
    /**
     * @generated from field: string think_tank_id = 1;
     */
    thinkTankId: string;
    /**
     * @generated from field: string user_id = 2;
     */
    userId: string;
    /**
     * @generated from field: string emoji = 3;
     */
    emoji: string;
    /**
     * @generated from field: google.protobuf.Timestamp at = 4;
     */
    at?: Timestamp;
};
/**
 * Describes the message tank.events.v1.ThinkTankReaction.
 * Use `create(ThinkTankReactionSchema)` to create a new message.
 */
export declare const ThinkTankReactionSchema: GenMessage<ThinkTankReaction>;
/**
 * think_tank.caption on the same subjects: a live caption line, revised until final.
 *
 * @generated from message tank.events.v1.ThinkTankCaption
 */
export type ThinkTankCaption = Message<"tank.events.v1.ThinkTankCaption"> & {
    /**
     * @generated from field: string think_tank_id = 1;
     */
    thinkTankId: string;
    /**
     * @generated from field: tank.thinktank.v1.Caption caption = 2;
     */
    caption?: Caption;
};
/**
 * Describes the message tank.events.v1.ThinkTankCaption.
 * Use `create(ThinkTankCaptionSchema)` to create a new message.
 */
export declare const ThinkTankCaptionSchema: GenMessage<ThinkTankCaption>;
/**
 * think_tank.polls.changed on the same subjects: a poll was opened, voted on or closed.
 * polls is every poll of the meeting; my_option_ids is empty (each client keeps its own).
 *
 * @generated from message tank.events.v1.ThinkTankPollsChanged
 */
export type ThinkTankPollsChanged = Message<"tank.events.v1.ThinkTankPollsChanged"> & {
    /**
     * @generated from field: string think_tank_id = 1;
     */
    thinkTankId: string;
    /**
     * @generated from field: repeated tank.thinktank.v1.Poll polls = 2;
     */
    polls: Poll[];
};
/**
 * Describes the message tank.events.v1.ThinkTankPollsChanged.
 * Use `create(ThinkTankPollsChangedSchema)` to create a new message.
 */
export declare const ThinkTankPollsChangedSchema: GenMessage<ThinkTankPollsChanged>;
/**
 * think_tank.questions.changed on the same subjects: a question was asked, upvoted or
 * answered. upvoted_by_me is false; each client keeps its own.
 *
 * @generated from message tank.events.v1.ThinkTankQuestionsChanged
 */
export type ThinkTankQuestionsChanged = Message<"tank.events.v1.ThinkTankQuestionsChanged"> & {
    /**
     * @generated from field: string think_tank_id = 1;
     */
    thinkTankId: string;
    /**
     * @generated from field: repeated tank.thinktank.v1.Question questions = 2;
     */
    questions: Question[];
};
/**
 * Describes the message tank.events.v1.ThinkTankQuestionsChanged.
 * Use `create(ThinkTankQuestionsChangedSchema)` to create a new message.
 */
export declare const ThinkTankQuestionsChangedSchema: GenMessage<ThinkTankQuestionsChanged>;
/**
 * think_tank.breakouts.changed on the same subjects: the host opened breakout rooms (rooms is
 * every one, with who is assigned) or closed them (rooms is empty: everyone returns).
 *
 * @generated from message tank.events.v1.ThinkTankBreakoutsChanged
 */
export type ThinkTankBreakoutsChanged = Message<"tank.events.v1.ThinkTankBreakoutsChanged"> & {
    /**
     * @generated from field: string think_tank_id = 1;
     */
    thinkTankId: string;
    /**
     * @generated from field: repeated tank.thinktank.v1.BreakoutRoom rooms = 2;
     */
    rooms: BreakoutRoom[];
};
/**
 * Describes the message tank.events.v1.ThinkTankBreakoutsChanged.
 * Use `create(ThinkTankBreakoutsChangedSchema)` to create a new message.
 */
export declare const ThinkTankBreakoutsChangedSchema: GenMessage<ThinkTankBreakoutsChanged>;
/**
 * member.role_changed on evt.{ws}.ws and on the member's user subject.
 *
 * @generated from message tank.events.v1.MemberRoleChanged
 */
export type MemberRoleChanged = Message<"tank.events.v1.MemberRoleChanged"> & {
    /**
     * @generated from field: tank.workspace.v1.Member member = 1;
     */
    member?: Member;
    /**
     * @generated from field: tank.workspace.v1.Role previous_role = 2;
     */
    previousRole: Role;
    /**
     * @generated from field: string actor_id = 3;
     */
    actorId: string;
};
/**
 * Describes the message tank.events.v1.MemberRoleChanged.
 * Use `create(MemberRoleChangedSchema)` to create a new message.
 */
export declare const MemberRoleChangedSchema: GenMessage<MemberRoleChanged>;
/**
 * member.deactivated on evt.{ws}.ws (also for reactivation and removal;
 * clients drop removed members and grey out deactivated ones).
 *
 * @generated from message tank.events.v1.MemberDeactivated
 */
export type MemberDeactivated = Message<"tank.events.v1.MemberDeactivated"> & {
    /**
     * @generated from field: tank.workspace.v1.Member member = 1;
     */
    member?: Member;
    /**
     * @generated from field: bool reactivated = 2;
     */
    reactivated: boolean;
    /**
     * @generated from field: bool removed = 3;
     */
    removed: boolean;
    /**
     * @generated from field: string actor_id = 4;
     */
    actorId: string;
};
/**
 * Describes the message tank.events.v1.MemberDeactivated.
 * Use `create(MemberDeactivatedSchema)` to create a new message.
 */
export declare const MemberDeactivatedSchema: GenMessage<MemberDeactivated>;
/**
 * workspace.settings_updated on evt.{ws}.ws.
 *
 * @generated from message tank.events.v1.WorkspaceSettingsUpdated
 */
export type WorkspaceSettingsUpdated = Message<"tank.events.v1.WorkspaceSettingsUpdated"> & {
    /**
     * @generated from field: tank.admin.v1.WorkspaceSettings settings = 1;
     */
    settings?: WorkspaceSettings;
    /**
     * @generated from field: string actor_id = 2;
     */
    actorId: string;
};
/**
 * Describes the message tank.events.v1.WorkspaceSettingsUpdated.
 * Use `create(WorkspaceSettingsUpdatedSchema)` to create a new message.
 */
export declare const WorkspaceSettingsUpdatedSchema: GenMessage<WorkspaceSettingsUpdated>;
/**
 * audit.logged on evt.{ws}.audit.{entry}: internal (SIEM forwarders, the
 * knowledge indexer); the gateway never fans it out to clients.
 *
 * @generated from message tank.events.v1.AuditLogged
 */
export type AuditLogged = Message<"tank.events.v1.AuditLogged"> & {
    /**
     * @generated from field: tank.admin.v1.AuditEntry entry = 1;
     */
    entry?: AuditEntry;
};
/**
 * Describes the message tank.events.v1.AuditLogged.
 * Use `create(AuditLoggedSchema)` to create a new message.
 */
export declare const AuditLoggedSchema: GenMessage<AuditLogged>;
/**
 * export.ready on the requester's user subject: the zip can be downloaded
 * with AdminService.GetExportDownloadUrl (also sent when the job failed).
 *
 * @generated from message tank.events.v1.ExportReady
 */
export type ExportReady = Message<"tank.events.v1.ExportReady"> & {
    /**
     * @generated from field: tank.admin.v1.ExportJob job = 1;
     */
    job?: ExportJob;
};
/**
 * Describes the message tank.events.v1.ExportReady.
 * Use `create(ExportReadySchema)` to create a new message.
 */
export declare const ExportReadySchema: GenMessage<ExportReady>;
/**
 * topo.mark.updated on the channel subject: a stored mark was created,
 * resolved or dismissed. Derived marks never appear here — they have no
 * lifecycle to report, and the client recomputes them on its next read.
 *
 * @generated from message tank.events.v1.TopoMarkUpdated
 */
export type TopoMarkUpdated = Message<"tank.events.v1.TopoMarkUpdated"> & {
    /**
     * @generated from field: tank.topo.v1.Mark mark = 1;
     */
    mark?: Mark;
};
/**
 * Describes the message tank.events.v1.TopoMarkUpdated.
 * Use `create(TopoMarkUpdatedSchema)` to create a new message.
 */
export declare const TopoMarkUpdatedSchema: GenMessage<TopoMarkUpdated>;
/**
 * monitor.widget.updated on evt.{ws}.ch.{channel}: a Radar widget has a new
 * point or a new health. Clients showing the grid redraw that widget.
 *
 * @generated from message tank.events.v1.MonitorWidgetUpdated
 */
export type MonitorWidgetUpdated = Message<"tank.events.v1.MonitorWidgetUpdated"> & {
    /**
     * @generated from field: tank.monitor.v1.Widget widget = 1;
     */
    widget?: Widget;
};
/**
 * Describes the message tank.events.v1.MonitorWidgetUpdated.
 * Use `create(MonitorWidgetUpdatedSchema)` to create a new message.
 */
export declare const MonitorWidgetUpdatedSchema: GenMessage<MonitorWidgetUpdated>;
/**
 * A widget crossed into warning or critical and asks to be told about it. Only the
 * crossing is an event; a widget that stays red does not keep shouting.
 *
 * @generated from message tank.events.v1.MonitorWidgetAlert
 */
export type MonitorWidgetAlert = Message<"tank.events.v1.MonitorWidgetAlert"> & {
    /**
     * @generated from field: tank.monitor.v1.Widget widget = 1;
     */
    widget?: Widget;
    /**
     * @generated from field: tank.monitor.v1.Health previous = 2;
     */
    previous: Health;
};
/**
 * Describes the message tank.events.v1.MonitorWidgetAlert.
 * Use `create(MonitorWidgetAlertSchema)` to create a new message.
 */
export declare const MonitorWidgetAlertSchema: GenMessage<MonitorWidgetAlert>;
/**
 * canvas.block.changed on evt.{ws}.canvas.{canvas}: one block of a page was
 * written, inserted or removed. A client with that page open applies just that
 * block, which is why two people writing in different paragraphs see each other's
 * work arrive instead of being told to reload.
 *
 * @generated from message tank.events.v1.CanvasBlockChanged
 */
export type CanvasBlockChanged = Message<"tank.events.v1.CanvasBlockChanged"> & {
    /**
     * @generated from field: string canvas_id = 1;
     */
    canvasId: string;
    /**
     * @generated from field: tank.canvas.v1.Block block = 2;
     */
    block?: Block;
    /**
     * @generated from field: string after_block_id = 3;
     */
    afterBlockId: string;
    /**
     * @generated from field: bool deleted = 4;
     */
    deleted: boolean;
    /**
     * @generated from field: string actor_id = 5;
     */
    actorId: string;
    /**
     * the page version after the write
     *
     * @generated from field: int32 version = 6;
     */
    version: number;
};
/**
 * Describes the message tank.events.v1.CanvasBlockChanged.
 * Use `create(CanvasBlockChangedSchema)` to create a new message.
 */
export declare const CanvasBlockChangedSchema: GenMessage<CanvasBlockChanged>;
/**
 * canvas.changed on the same subject: the page's own fields moved (title, icon,
 * sources, parent). Sent instead of a block change when the write was not a block.
 *
 * @generated from message tank.events.v1.CanvasChanged
 */
export type CanvasChanged = Message<"tank.events.v1.CanvasChanged"> & {
    /**
     * @generated from field: tank.canvas.v1.Canvas canvas = 1;
     */
    canvas?: Canvas;
    /**
     * @generated from field: string actor_id = 2;
     */
    actorId: string;
};
/**
 * Describes the message tank.events.v1.CanvasChanged.
 * Use `create(CanvasChangedSchema)` to create a new message.
 */
export declare const CanvasChangedSchema: GenMessage<CanvasChanged>;
/**
 * Ephemeral, on typ.{ws}.canvas.{canvas}: who is in this page and where. Never
 * stored. An empty block_id means "on the page but not in a block".
 *
 * @generated from message tank.events.v1.CanvasEditing
 */
export type CanvasEditing = Message<"tank.events.v1.CanvasEditing"> & {
    /**
     * @generated from field: string canvas_id = 1;
     */
    canvasId: string;
    /**
     * @generated from field: string user_id = 2;
     */
    userId: string;
    /**
     * @generated from field: string block_id = 3;
     */
    blockId: string;
    /**
     * @generated from field: bool left = 4;
     */
    left: boolean;
};
/**
 * Describes the message tank.events.v1.CanvasEditing.
 * Use `create(CanvasEditingSchema)` to create a new message.
 */
export declare const CanvasEditingSchema: GenMessage<CanvasEditing>;
/**
 * board.objects.changed on evt.{ws}.board.{board}: objects were written or removed on
 * a board. A client with it open applies just those, which is why two people dragging
 * different shapes see each other rather than fighting over a whole document.
 *
 * @generated from message tank.events.v1.BoardObjectsChanged
 */
export type BoardObjectsChanged = Message<"tank.events.v1.BoardObjectsChanged"> & {
    /**
     * @generated from field: string board_id = 1;
     */
    boardId: string;
    /**
     * @generated from field: repeated tank.board.v1.BoardObject objects = 2;
     */
    objects: BoardObject[];
    /**
     * @generated from field: repeated string deleted_ids = 3;
     */
    deletedIds: string[];
    /**
     * @generated from field: string actor_id = 4;
     */
    actorId: string;
    /**
     * @generated from field: int32 version = 5;
     */
    version: number;
};
/**
 * Describes the message tank.events.v1.BoardObjectsChanged.
 * Use `create(BoardObjectsChangedSchema)` to create a new message.
 */
export declare const BoardObjectsChangedSchema: GenMessage<BoardObjectsChanged>;
/**
 * board.changed on the same subject: the board's own fields moved (title, icon).
 *
 * @generated from message tank.events.v1.BoardChanged
 */
export type BoardChanged = Message<"tank.events.v1.BoardChanged"> & {
    /**
     * @generated from field: tank.board.v1.Board board = 1;
     */
    board?: Board;
    /**
     * @generated from field: string actor_id = 2;
     */
    actorId: string;
};
/**
 * Describes the message tank.events.v1.BoardChanged.
 * Use `create(BoardChangedSchema)` to create a new message.
 */
export declare const BoardChangedSchema: GenMessage<BoardChanged>;
/**
 * Ephemeral, on typ.{ws}.board.{board}: a pointer moving across the board, and what
 * that person has selected. Never stored. This is what makes the agent visible in the
 * board beside the people.
 *
 * @generated from message tank.events.v1.BoardPointer
 */
export type BoardPointer = Message<"tank.events.v1.BoardPointer"> & {
    /**
     * @generated from field: string board_id = 1;
     */
    boardId: string;
    /**
     * @generated from field: string user_id = 2;
     */
    userId: string;
    /**
     * @generated from field: double x = 3;
     */
    x: number;
    /**
     * @generated from field: double y = 4;
     */
    y: number;
    /**
     * @generated from field: repeated string selected_ids = 5;
     */
    selectedIds: string[];
    /**
     * @generated from field: bool left = 6;
     */
    left: boolean;
    /**
     * "user" | "agent", so the agent's cursor can be drawn as its own thing.
     *
     * @generated from field: string kind = 7;
     */
    kind: string;
};
/**
 * Describes the message tank.events.v1.BoardPointer.
 * Use `create(BoardPointerSchema)` to create a new message.
 */
export declare const BoardPointerSchema: GenMessage<BoardPointer>;
/**
 * task.changed on evt.{ws}.ch.{channel}, and on evt.{ws}.ws for a public Tread, so a
 * Tread's strip and Command move without a refresh.
 *
 * @generated from message tank.events.v1.TaskChanged
 */
export type TaskChanged = Message<"tank.events.v1.TaskChanged"> & {
    /**
     * @generated from field: tank.task.v1.Task task = 1;
     */
    task?: Task;
    /**
     * @generated from field: string actor_id = 2;
     */
    actorId: string;
};
/**
 * Describes the message tank.events.v1.TaskChanged.
 * Use `create(TaskChangedSchema)` to create a new message.
 */
export declare const TaskChangedSchema: GenMessage<TaskChanged>;

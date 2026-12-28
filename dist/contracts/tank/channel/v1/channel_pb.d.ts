import type { GenEnum, GenFile, GenMessage, GenService } from "@bufbuild/protobuf/codegenv1";
import type { Timestamp } from "@bufbuild/protobuf/wkt";
import type { Message } from "@bufbuild/protobuf";
/**
 * Describes the file tank/channel/v1/channel.proto.
 */
export declare const file_tank_channel_v1_channel: GenFile;
/**
 * The pinned Goal Header of a Tread.
 *
 * @generated from message tank.channel.v1.TreadGoal
 */
export type TreadGoal = Message<"tank.channel.v1.TreadGoal"> & {
    /**
     * @generated from field: string goal = 1;
     */
    goal: string;
    /**
     * @generated from field: repeated string assignee_ids = 2;
     */
    assigneeIds: string[];
    /**
     * Free-form pipeline status rendered in the header, e.g. "PR #12 · CI green".
     *
     * @generated from field: string pipeline_status = 3;
     */
    pipelineStatus: string;
    /**
     * @generated from field: google.protobuf.Timestamp updated_at = 4;
     */
    updatedAt?: Timestamp;
    /**
     * @generated from field: string updated_by = 5;
     */
    updatedBy: string;
};
/**
 * Describes the message tank.channel.v1.TreadGoal.
 * Use `create(TreadGoalSchema)` to create a new message.
 */
export declare const TreadGoalSchema: GenMessage<TreadGoal>;
/**
 * @generated from message tank.channel.v1.Channel
 */
export type Channel = Message<"tank.channel.v1.Channel"> & {
    /**
     * @generated from field: string id = 1;
     */
    id: string;
    /**
     * @generated from field: string workspace_id = 2;
     */
    workspaceId: string;
    /**
     * @generated from field: tank.channel.v1.ChannelType type = 3;
     */
    type: ChannelType;
    /**
     * @generated from field: string name = 4;
     */
    name: string;
    /**
     * @generated from field: string topic = 5;
     */
    topic: string;
    /**
     * @generated from field: string purpose = 6;
     */
    purpose: string;
    /**
     * Gapless per-channel sequence of the newest message; unread = last_seq - last_read_seq.
     *
     * @generated from field: int64 last_seq = 7;
     */
    lastSeq: bigint;
    /**
     * @generated from field: int32 member_count = 8;
     */
    memberCount: number;
    /**
     * @generated from field: google.protobuf.Timestamp last_message_at = 9;
     */
    lastMessageAt?: Timestamp;
    /**
     * @generated from field: google.protobuf.Timestamp archived_at = 10;
     */
    archivedAt?: Timestamp;
    /**
     * @generated from field: google.protobuf.Timestamp created_at = 11;
     */
    createdAt?: Timestamp;
    /**
     * @generated from field: tank.channel.v1.TreadGoal goal = 12;
     */
    goal?: TreadGoal;
    /**
     * DM / MPDM participants.
     *
     * @generated from field: repeated string member_ids = 13;
     */
    memberIds: string[];
    /**
     * Whether the caller is a member (public channels are listed even when not joined).
     *
     * @generated from field: bool joined = 14;
     */
    joined: boolean;
    /**
     * A generated or uploaded picture for the Tread; empty means the # or lock glyph.
     *
     * @generated from field: string icon_file_id = 15;
     */
    iconFileId: string;
    /**
     * Whether members see who has read each message here (ticks on their own messages,
     * "seen by" on any). On by default; a Tread admin can turn it off. The server always
     * sets it, so a missing value on the wire means off.
     *
     * @generated from field: bool read_receipts = 16;
     */
    readReceipts: boolean;
    /**
     * Set on a Tread TANK keeps for its own work, naming which ("neural-knowledge"). The
     * apps list it under TANK Neural rather than Treads, and nobody can delete, archive or
     * rename it (Robby, 2026-11-02).
     *
     * @generated from field: string system = 17;
     */
    system: string;
    /**
     * The view for people who have not chosen one; a Tread admin sets it.
     *
     * @generated from field: tank.channel.v1.ChannelView default_view = 18;
     */
    defaultView: ChannelView;
    /**
     * How active @neural is in this Tread unprompted, 0 (off) to 4. Unset follows the workspace.
     *
     * @generated from field: optional int32 neural_involvement_override = 19;
     */
    neuralInvolvementOverride?: number;
    /**
     * What applies: the override when set, otherwise the workspace's level.
     *
     * @generated from field: int32 neural_involvement = 20;
     */
    neuralInvolvement: number;
};
/**
 * Describes the message tank.channel.v1.Channel.
 * Use `create(ChannelSchema)` to create a new message.
 */
export declare const ChannelSchema: GenMessage<Channel>;
/**
 * Where the viewer has read to in one thread. Served with the bootstrap so a
 * second device, or a fresh install, does not count every reply as new.
 *
 * @generated from message tank.channel.v1.ThreadReadState
 */
export type ThreadReadState = Message<"tank.channel.v1.ThreadReadState"> & {
    /**
     * @generated from field: string thread_root_id = 1;
     */
    threadRootId: string;
    /**
     * @generated from field: int64 last_read_thread_seq = 2;
     */
    lastReadThreadSeq: bigint;
};
/**
 * Describes the message tank.channel.v1.ThreadReadState.
 * Use `create(ThreadReadStateSchema)` to create a new message.
 */
export declare const ThreadReadStateSchema: GenMessage<ThreadReadState>;
/**
 * @generated from message tank.channel.v1.ChannelReadState
 */
export type ChannelReadState = Message<"tank.channel.v1.ChannelReadState"> & {
    /**
     * @generated from field: string channel_id = 1;
     */
    channelId: string;
    /**
     * @generated from field: int64 last_read_seq = 2;
     */
    lastReadSeq: bigint;
    /**
     * @generated from field: int32 mention_count = 3;
     */
    mentionCount: number;
    /**
     * @generated from field: bool muted = 4;
     */
    muted: boolean;
    /**
     * @generated from field: bool starred = 5;
     */
    starred: boolean;
    /**
     * @generated from field: tank.channel.v1.NotifyPref notify_pref = 6;
     */
    notifyPref: NotifyPref;
    /**
     * How many messages after last_read_seq the channel view would actually show.
     *
     * last_seq - last_read_seq is not that number: every row consumes a
     * channel_seq, including thread replies the channel hides and messages that
     * were later deleted, so the arithmetic counted things nobody could read and
     * a Tread stayed unread with nothing new in it. Only the server can see what
     * is visible, so only the server can count it. Optional so a client can tell
     * "the server said zero" from "an older server said nothing" and fall back.
     *
     * @generated from field: optional int32 unread_count = 7;
     */
    unreadCount?: number;
    /**
     * The caller's own view of this Tread; UNSPECIFIED follows Channel.default_view.
     *
     * @generated from field: tank.channel.v1.ChannelView view = 8;
     */
    view: ChannelView;
    /**
     * muted is true exactly when this is MUTE_SCOPE_ALL.
     *
     * @generated from field: tank.channel.v1.MuteScope mute = 9;
     */
    mute: MuteScope;
};
/**
 * Describes the message tank.channel.v1.ChannelReadState.
 * Use `create(ChannelReadStateSchema)` to create a new message.
 */
export declare const ChannelReadStateSchema: GenMessage<ChannelReadState>;
/**
 * @generated from message tank.channel.v1.CreateChannelRequest
 */
export type CreateChannelRequest = Message<"tank.channel.v1.CreateChannelRequest"> & {
    /**
     * @generated from field: string workspace_id = 1;
     */
    workspaceId: string;
    /**
     * @generated from field: tank.channel.v1.ChannelType type = 2;
     */
    type: ChannelType;
    /**
     * @generated from field: string name = 3;
     */
    name: string;
    /**
     * @generated from field: string purpose = 4;
     */
    purpose: string;
    /**
     * DM/MPDM participants or initial invitees
     *
     * @generated from field: repeated string member_ids = 5;
     */
    memberIds: string[];
};
/**
 * Describes the message tank.channel.v1.CreateChannelRequest.
 * Use `create(CreateChannelRequestSchema)` to create a new message.
 */
export declare const CreateChannelRequestSchema: GenMessage<CreateChannelRequest>;
/**
 * @generated from message tank.channel.v1.CreateChannelResponse
 */
export type CreateChannelResponse = Message<"tank.channel.v1.CreateChannelResponse"> & {
    /**
     * @generated from field: tank.channel.v1.Channel channel = 1;
     */
    channel?: Channel;
};
/**
 * Describes the message tank.channel.v1.CreateChannelResponse.
 * Use `create(CreateChannelResponseSchema)` to create a new message.
 */
export declare const CreateChannelResponseSchema: GenMessage<CreateChannelResponse>;
/**
 * @generated from message tank.channel.v1.ListChannelsRequest
 */
export type ListChannelsRequest = Message<"tank.channel.v1.ListChannelsRequest"> & {
    /**
     * @generated from field: string workspace_id = 1;
     */
    workspaceId: string;
    /**
     * Only channels the caller can see; public ones the caller has not joined are included.
     *
     * @generated from field: bool include_unjoined_public = 2;
     */
    includeUnjoinedPublic: boolean;
    /**
     * @generated from field: string cursor = 3;
     */
    cursor: string;
    /**
     * @generated from field: int32 limit = 4;
     */
    limit: number;
};
/**
 * Describes the message tank.channel.v1.ListChannelsRequest.
 * Use `create(ListChannelsRequestSchema)` to create a new message.
 */
export declare const ListChannelsRequestSchema: GenMessage<ListChannelsRequest>;
/**
 * @generated from message tank.channel.v1.ListChannelsResponse
 */
export type ListChannelsResponse = Message<"tank.channel.v1.ListChannelsResponse"> & {
    /**
     * @generated from field: repeated tank.channel.v1.Channel channels = 1;
     */
    channels: Channel[];
    /**
     * @generated from field: string next_cursor = 2;
     */
    nextCursor: string;
};
/**
 * Describes the message tank.channel.v1.ListChannelsResponse.
 * Use `create(ListChannelsResponseSchema)` to create a new message.
 */
export declare const ListChannelsResponseSchema: GenMessage<ListChannelsResponse>;
/**
 * @generated from message tank.channel.v1.GetChannelRequest
 */
export type GetChannelRequest = Message<"tank.channel.v1.GetChannelRequest"> & {
    /**
     * @generated from field: string channel_id = 1;
     */
    channelId: string;
};
/**
 * Describes the message tank.channel.v1.GetChannelRequest.
 * Use `create(GetChannelRequestSchema)` to create a new message.
 */
export declare const GetChannelRequestSchema: GenMessage<GetChannelRequest>;
/**
 * @generated from message tank.channel.v1.GetChannelResponse
 */
export type GetChannelResponse = Message<"tank.channel.v1.GetChannelResponse"> & {
    /**
     * @generated from field: tank.channel.v1.Channel channel = 1;
     */
    channel?: Channel;
    /**
     * @generated from field: tank.channel.v1.ChannelReadState read_state = 2;
     */
    readState?: ChannelReadState;
};
/**
 * Describes the message tank.channel.v1.GetChannelResponse.
 * Use `create(GetChannelResponseSchema)` to create a new message.
 */
export declare const GetChannelResponseSchema: GenMessage<GetChannelResponse>;
/**
 * @generated from message tank.channel.v1.JoinChannelRequest
 */
export type JoinChannelRequest = Message<"tank.channel.v1.JoinChannelRequest"> & {
    /**
     * @generated from field: string channel_id = 1;
     */
    channelId: string;
};
/**
 * Describes the message tank.channel.v1.JoinChannelRequest.
 * Use `create(JoinChannelRequestSchema)` to create a new message.
 */
export declare const JoinChannelRequestSchema: GenMessage<JoinChannelRequest>;
/**
 * @generated from message tank.channel.v1.JoinChannelResponse
 */
export type JoinChannelResponse = Message<"tank.channel.v1.JoinChannelResponse"> & {
    /**
     * @generated from field: tank.channel.v1.Channel channel = 1;
     */
    channel?: Channel;
};
/**
 * Describes the message tank.channel.v1.JoinChannelResponse.
 * Use `create(JoinChannelResponseSchema)` to create a new message.
 */
export declare const JoinChannelResponseSchema: GenMessage<JoinChannelResponse>;
/**
 * @generated from message tank.channel.v1.LeaveChannelRequest
 */
export type LeaveChannelRequest = Message<"tank.channel.v1.LeaveChannelRequest"> & {
    /**
     * @generated from field: string channel_id = 1;
     */
    channelId: string;
};
/**
 * Describes the message tank.channel.v1.LeaveChannelRequest.
 * Use `create(LeaveChannelRequestSchema)` to create a new message.
 */
export declare const LeaveChannelRequestSchema: GenMessage<LeaveChannelRequest>;
/**
 * @generated from message tank.channel.v1.LeaveChannelResponse
 */
export type LeaveChannelResponse = Message<"tank.channel.v1.LeaveChannelResponse"> & {};
/**
 * Describes the message tank.channel.v1.LeaveChannelResponse.
 * Use `create(LeaveChannelResponseSchema)` to create a new message.
 */
export declare const LeaveChannelResponseSchema: GenMessage<LeaveChannelResponse>;
/**
 * @generated from message tank.channel.v1.InviteToChannelRequest
 */
export type InviteToChannelRequest = Message<"tank.channel.v1.InviteToChannelRequest"> & {
    /**
     * @generated from field: string channel_id = 1;
     */
    channelId: string;
    /**
     * @generated from field: repeated string member_ids = 2;
     */
    memberIds: string[];
};
/**
 * Describes the message tank.channel.v1.InviteToChannelRequest.
 * Use `create(InviteToChannelRequestSchema)` to create a new message.
 */
export declare const InviteToChannelRequestSchema: GenMessage<InviteToChannelRequest>;
/**
 * @generated from message tank.channel.v1.InviteToChannelResponse
 */
export type InviteToChannelResponse = Message<"tank.channel.v1.InviteToChannelResponse"> & {};
/**
 * Describes the message tank.channel.v1.InviteToChannelResponse.
 * Use `create(InviteToChannelResponseSchema)` to create a new message.
 */
export declare const InviteToChannelResponseSchema: GenMessage<InviteToChannelResponse>;
/**
 * @generated from message tank.channel.v1.SetGoalRequest
 */
export type SetGoalRequest = Message<"tank.channel.v1.SetGoalRequest"> & {
    /**
     * @generated from field: string channel_id = 1;
     */
    channelId: string;
    /**
     * @generated from field: tank.channel.v1.TreadGoal goal = 2;
     */
    goal?: TreadGoal;
};
/**
 * Describes the message tank.channel.v1.SetGoalRequest.
 * Use `create(SetGoalRequestSchema)` to create a new message.
 */
export declare const SetGoalRequestSchema: GenMessage<SetGoalRequest>;
/**
 * @generated from message tank.channel.v1.SetGoalResponse
 */
export type SetGoalResponse = Message<"tank.channel.v1.SetGoalResponse"> & {
    /**
     * @generated from field: tank.channel.v1.Channel channel = 1;
     */
    channel?: Channel;
};
/**
 * Describes the message tank.channel.v1.SetGoalResponse.
 * Use `create(SetGoalResponseSchema)` to create a new message.
 */
export declare const SetGoalResponseSchema: GenMessage<SetGoalResponse>;
/**
 * Any member of the Tread may set its icon; an empty file_id resets it.
 *
 * @generated from message tank.channel.v1.SetChannelIconRequest
 */
export type SetChannelIconRequest = Message<"tank.channel.v1.SetChannelIconRequest"> & {
    /**
     * @generated from field: string channel_id = 1;
     */
    channelId: string;
    /**
     * @generated from field: string file_id = 2;
     */
    fileId: string;
};
/**
 * Describes the message tank.channel.v1.SetChannelIconRequest.
 * Use `create(SetChannelIconRequestSchema)` to create a new message.
 */
export declare const SetChannelIconRequestSchema: GenMessage<SetChannelIconRequest>;
/**
 * @generated from message tank.channel.v1.SetChannelIconResponse
 */
export type SetChannelIconResponse = Message<"tank.channel.v1.SetChannelIconResponse"> & {
    /**
     * @generated from field: tank.channel.v1.Channel channel = 1;
     */
    channel?: Channel;
};
/**
 * Describes the message tank.channel.v1.SetChannelIconResponse.
 * Use `create(SetChannelIconResponseSchema)` to create a new message.
 */
export declare const SetChannelIconResponseSchema: GenMessage<SetChannelIconResponse>;
/**
 * What "a Tread for the Q4 launch with a checklist and a Radar on signups" becomes:
 * a name, a purpose, a goal header, posts to pin, and optionally a Radar.
 *
 * @generated from message tank.channel.v1.TreadPlan
 */
export type TreadPlan = Message<"tank.channel.v1.TreadPlan"> & {
    /**
     * the slug, lowercase-dashes
     *
     * @generated from field: string name = 1;
     */
    name: string;
    /**
     * @generated from field: string purpose = 2;
     */
    purpose: string;
    /**
     * @generated from field: string goal = 3;
     */
    goal: string;
    /**
     * @generated from field: repeated tank.channel.v1.PlannedPost pins = 4;
     */
    pins: PlannedPost[];
    /**
     * @generated from field: bool radar = 5;
     */
    radar: boolean;
    /**
     * internal metric keys the Radar starts with
     *
     * @generated from field: repeated string radar_metrics = 6;
     */
    radarMetrics: string[];
    /**
     * what it was made from
     *
     * @generated from field: string description = 7;
     */
    description: string;
};
/**
 * Describes the message tank.channel.v1.TreadPlan.
 * Use `create(TreadPlanSchema)` to create a new message.
 */
export declare const TreadPlanSchema: GenMessage<TreadPlan>;
/**
 * @generated from message tank.channel.v1.PlannedPost
 */
export type PlannedPost = Message<"tank.channel.v1.PlannedPost"> & {
    /**
     * @generated from field: string title = 1;
     */
    title: string;
    /**
     * plain text, may hold a checklist as lines starting with "- [ ] "
     *
     * @generated from field: string body = 2;
     */
    body: string;
};
/**
 * Describes the message tank.channel.v1.PlannedPost.
 * Use `create(PlannedPostSchema)` to create a new message.
 */
export declare const PlannedPostSchema: GenMessage<PlannedPost>;
/**
 * A sentence → a plan to review; nothing is created.
 *
 * @generated from message tank.channel.v1.DescribeTreadRequest
 */
export type DescribeTreadRequest = Message<"tank.channel.v1.DescribeTreadRequest"> & {
    /**
     * @generated from field: string workspace_id = 1;
     */
    workspaceId: string;
    /**
     * at most 15 words
     *
     * @generated from field: string description = 2;
     */
    description: string;
};
/**
 * Describes the message tank.channel.v1.DescribeTreadRequest.
 * Use `create(DescribeTreadRequestSchema)` to create a new message.
 */
export declare const DescribeTreadRequestSchema: GenMessage<DescribeTreadRequest>;
/**
 * @generated from message tank.channel.v1.DescribeTreadResponse
 */
export type DescribeTreadResponse = Message<"tank.channel.v1.DescribeTreadResponse"> & {
    /**
     * @generated from field: tank.channel.v1.TreadPlan plan = 1;
     */
    plan?: TreadPlan;
};
/**
 * Describes the message tank.channel.v1.DescribeTreadResponse.
 * Use `create(DescribeTreadResponseSchema)` to create a new message.
 */
export declare const DescribeTreadResponseSchema: GenMessage<DescribeTreadResponse>;
/**
 * Creates the Tread (and Radar) the plan describes, as the caller.
 *
 * @generated from message tank.channel.v1.CreateTreadFromPlanRequest
 */
export type CreateTreadFromPlanRequest = Message<"tank.channel.v1.CreateTreadFromPlanRequest"> & {
    /**
     * @generated from field: string workspace_id = 1;
     */
    workspaceId: string;
    /**
     * @generated from field: tank.channel.v1.TreadPlan plan = 2;
     */
    plan?: TreadPlan;
    /**
     * @generated from field: bool private = 3;
     */
    private: boolean;
};
/**
 * Describes the message tank.channel.v1.CreateTreadFromPlanRequest.
 * Use `create(CreateTreadFromPlanRequestSchema)` to create a new message.
 */
export declare const CreateTreadFromPlanRequestSchema: GenMessage<CreateTreadFromPlanRequest>;
/**
 * @generated from message tank.channel.v1.CreateTreadFromPlanResponse
 */
export type CreateTreadFromPlanResponse = Message<"tank.channel.v1.CreateTreadFromPlanResponse"> & {
    /**
     * @generated from field: tank.channel.v1.Channel channel = 1;
     */
    channel?: Channel;
    /**
     * unset when the plan had none
     *
     * @generated from field: tank.channel.v1.Channel radar = 2;
     */
    radar?: Channel;
};
/**
 * Describes the message tank.channel.v1.CreateTreadFromPlanResponse.
 * Use `create(CreateTreadFromPlanResponseSchema)` to create a new message.
 */
export declare const CreateTreadFromPlanResponseSchema: GenMessage<CreateTreadFromPlanResponse>;
/**
 * @generated from message tank.channel.v1.ListChannelMembersRequest
 */
export type ListChannelMembersRequest = Message<"tank.channel.v1.ListChannelMembersRequest"> & {
    /**
     * @generated from field: string channel_id = 1;
     */
    channelId: string;
    /**
     * @generated from field: string cursor = 2;
     */
    cursor: string;
    /**
     * @generated from field: int32 limit = 3;
     */
    limit: number;
};
/**
 * Describes the message tank.channel.v1.ListChannelMembersRequest.
 * Use `create(ListChannelMembersRequestSchema)` to create a new message.
 */
export declare const ListChannelMembersRequestSchema: GenMessage<ListChannelMembersRequest>;
/**
 * @generated from message tank.channel.v1.ListChannelMembersResponse
 */
export type ListChannelMembersResponse = Message<"tank.channel.v1.ListChannelMembersResponse"> & {
    /**
     * @generated from field: repeated string member_ids = 1;
     */
    memberIds: string[];
    /**
     * @generated from field: string next_cursor = 2;
     */
    nextCursor: string;
};
/**
 * Describes the message tank.channel.v1.ListChannelMembersResponse.
 * Use `create(ListChannelMembersResponseSchema)` to create a new message.
 */
export declare const ListChannelMembersResponseSchema: GenMessage<ListChannelMembersResponse>;
/**
 * Unset fields are left unchanged.
 *
 * @generated from message tank.channel.v1.UpdateChannelRequest
 */
export type UpdateChannelRequest = Message<"tank.channel.v1.UpdateChannelRequest"> & {
    /**
     * @generated from field: string channel_id = 1;
     */
    channelId: string;
    /**
     * @generated from field: optional string name = 2;
     */
    name?: string;
    /**
     * @generated from field: optional string topic = 3;
     */
    topic?: string;
    /**
     * @generated from field: optional string purpose = 4;
     */
    purpose?: string;
    /**
     * @generated from field: optional bool read_receipts = 5;
     */
    readReceipts?: boolean;
    /**
     * @generated from field: optional tank.channel.v1.ChannelView default_view = 6;
     */
    defaultView?: ChannelView;
    /**
     * 0 (off) to 4. Sets this Tread's own level; refused outside the range.
     *
     * @generated from field: optional int32 neural_involvement_override = 7;
     */
    neuralInvolvementOverride?: number;
    /**
     * Clears the override so the Tread follows the workspace again. Not allowed with an override.
     *
     * @generated from field: bool reset_neural_involvement = 8;
     */
    resetNeuralInvolvement: boolean;
};
/**
 * Describes the message tank.channel.v1.UpdateChannelRequest.
 * Use `create(UpdateChannelRequestSchema)` to create a new message.
 */
export declare const UpdateChannelRequestSchema: GenMessage<UpdateChannelRequest>;
/**
 * @generated from message tank.channel.v1.UpdateChannelResponse
 */
export type UpdateChannelResponse = Message<"tank.channel.v1.UpdateChannelResponse"> & {
    /**
     * @generated from field: tank.channel.v1.Channel channel = 1;
     */
    channel?: Channel;
};
/**
 * Describes the message tank.channel.v1.UpdateChannelResponse.
 * Use `create(UpdateChannelResponseSchema)` to create a new message.
 */
export declare const UpdateChannelResponseSchema: GenMessage<UpdateChannelResponse>;
/**
 * Archived channels stay readable; posting is refused until unarchived.
 *
 * @generated from message tank.channel.v1.ArchiveChannelRequest
 */
export type ArchiveChannelRequest = Message<"tank.channel.v1.ArchiveChannelRequest"> & {
    /**
     * @generated from field: string channel_id = 1;
     */
    channelId: string;
};
/**
 * Describes the message tank.channel.v1.ArchiveChannelRequest.
 * Use `create(ArchiveChannelRequestSchema)` to create a new message.
 */
export declare const ArchiveChannelRequestSchema: GenMessage<ArchiveChannelRequest>;
/**
 * @generated from message tank.channel.v1.ArchiveChannelResponse
 */
export type ArchiveChannelResponse = Message<"tank.channel.v1.ArchiveChannelResponse"> & {
    /**
     * @generated from field: tank.channel.v1.Channel channel = 1;
     */
    channel?: Channel;
};
/**
 * Describes the message tank.channel.v1.ArchiveChannelResponse.
 * Use `create(ArchiveChannelResponseSchema)` to create a new message.
 */
export declare const ArchiveChannelResponseSchema: GenMessage<ArchiveChannelResponse>;
/**
 * Deletes a Tread or Radar for everyone: it leaves every list and cannot be opened again.
 * Admins, or whoever may archive it. #general cannot be deleted.
 *
 * @generated from message tank.channel.v1.DeleteChannelRequest
 */
export type DeleteChannelRequest = Message<"tank.channel.v1.DeleteChannelRequest"> & {
    /**
     * @generated from field: string channel_id = 1;
     */
    channelId: string;
};
/**
 * Describes the message tank.channel.v1.DeleteChannelRequest.
 * Use `create(DeleteChannelRequestSchema)` to create a new message.
 */
export declare const DeleteChannelRequestSchema: GenMessage<DeleteChannelRequest>;
/**
 * @generated from message tank.channel.v1.DeleteChannelResponse
 */
export type DeleteChannelResponse = Message<"tank.channel.v1.DeleteChannelResponse"> & {
    /**
     * agent runs that were still open in it and were cancelled
     *
     * @generated from field: int32 cancelled_runs = 1;
     */
    cancelledRuns: number;
};
/**
 * Describes the message tank.channel.v1.DeleteChannelResponse.
 * Use `create(DeleteChannelResponseSchema)` to create a new message.
 */
export declare const DeleteChannelResponseSchema: GenMessage<DeleteChannelResponse>;
/**
 * @generated from message tank.channel.v1.UnarchiveChannelRequest
 */
export type UnarchiveChannelRequest = Message<"tank.channel.v1.UnarchiveChannelRequest"> & {
    /**
     * @generated from field: string channel_id = 1;
     */
    channelId: string;
};
/**
 * Describes the message tank.channel.v1.UnarchiveChannelRequest.
 * Use `create(UnarchiveChannelRequestSchema)` to create a new message.
 */
export declare const UnarchiveChannelRequestSchema: GenMessage<UnarchiveChannelRequest>;
/**
 * @generated from message tank.channel.v1.UnarchiveChannelResponse
 */
export type UnarchiveChannelResponse = Message<"tank.channel.v1.UnarchiveChannelResponse"> & {
    /**
     * @generated from field: tank.channel.v1.Channel channel = 1;
     */
    channel?: Channel;
};
/**
 * Describes the message tank.channel.v1.UnarchiveChannelResponse.
 * Use `create(UnarchiveChannelResponseSchema)` to create a new message.
 */
export declare const UnarchiveChannelResponseSchema: GenMessage<UnarchiveChannelResponse>;
/**
 * The caller's own per-channel settings; unset fields are left unchanged.
 *
 * @generated from message tank.channel.v1.SetChannelPreferenceRequest
 */
export type SetChannelPreferenceRequest = Message<"tank.channel.v1.SetChannelPreferenceRequest"> & {
    /**
     * @generated from field: string channel_id = 1;
     */
    channelId: string;
    /**
     * @generated from field: optional tank.channel.v1.NotifyPref notify_pref = 2;
     */
    notifyPref?: NotifyPref;
    /**
     * @generated from field: optional bool muted = 3;
     */
    muted?: boolean;
    /**
     * @generated from field: optional bool starred = 4;
     */
    starred?: boolean;
    /**
     * @generated from field: optional tank.channel.v1.ChannelView view = 5;
     */
    view?: ChannelView;
    /**
     * Wins over muted when both are set; muted = true is MUTE_SCOPE_ALL, false is UNSPECIFIED.
     *
     * @generated from field: optional tank.channel.v1.MuteScope mute = 6;
     */
    mute?: MuteScope;
};
/**
 * Describes the message tank.channel.v1.SetChannelPreferenceRequest.
 * Use `create(SetChannelPreferenceRequestSchema)` to create a new message.
 */
export declare const SetChannelPreferenceRequestSchema: GenMessage<SetChannelPreferenceRequest>;
/**
 * @generated from message tank.channel.v1.SetChannelPreferenceResponse
 */
export type SetChannelPreferenceResponse = Message<"tank.channel.v1.SetChannelPreferenceResponse"> & {
    /**
     * @generated from field: tank.channel.v1.ChannelReadState read_state = 1;
     */
    readState?: ChannelReadState;
};
/**
 * Describes the message tank.channel.v1.SetChannelPreferenceResponse.
 * Use `create(SetChannelPreferenceResponseSchema)` to create a new message.
 */
export declare const SetChannelPreferenceResponseSchema: GenMessage<SetChannelPreferenceResponse>;
/**
 * A Channel is presented as a "Tread" in the product: an objective-centric
 * stream with a pinned Goal Header. The wire name stays Channel.
 *
 * @generated from enum tank.channel.v1.ChannelType
 */
export declare enum ChannelType {
    /**
     * @generated from enum value: CHANNEL_TYPE_UNSPECIFIED = 0;
     */
    UNSPECIFIED = 0,
    /**
     * @generated from enum value: CHANNEL_TYPE_PUBLIC = 1;
     */
    PUBLIC = 1,
    /**
     * @generated from enum value: CHANNEL_TYPE_PRIVATE = 2;
     */
    PRIVATE = 2,
    /**
     * @generated from enum value: CHANNEL_TYPE_DM = 3;
     */
    DM = 3,
    /**
     * @generated from enum value: CHANNEL_TYPE_MPDM = 4;
     */
    MPDM = 4,
    /**
     * A Radar: a grid of widgets instead of a message list. See tank.monitor.v1.
     *
     * @generated from enum value: CHANNEL_TYPE_MONITOR = 5;
     */
    MONITOR = 5
}
/**
 * Describes the enum tank.channel.v1.ChannelType.
 */
export declare const ChannelTypeSchema: GenEnum<ChannelType>;
/**
 * Per-member notification level for a channel.
 * How a person reads a Tread (tasks, 2026-11-12). Builder is the Tread as it has always
 * been; Simple is the conversation with the Tread's tasks on top and agent internals
 * folded into their task.
 *
 * @generated from enum tank.channel.v1.ChannelView
 */
export declare enum ChannelView {
    /**
     * follow the Tread's default (which defaults to Builder)
     *
     * @generated from enum value: CHANNEL_VIEW_UNSPECIFIED = 0;
     */
    UNSPECIFIED = 0,
    /**
     * @generated from enum value: CHANNEL_VIEW_BUILDER = 1;
     */
    BUILDER = 1,
    /**
     * @generated from enum value: CHANNEL_VIEW_SIMPLE = 2;
     */
    SIMPLE = 2
}
/**
 * Describes the enum tank.channel.v1.ChannelView.
 */
export declare const ChannelViewSchema: GenEnum<ChannelView>;
/**
 * @generated from enum tank.channel.v1.NotifyPref
 */
export declare enum NotifyPref {
    /**
     * follow the workspace preference
     *
     * @generated from enum value: NOTIFY_PREF_UNSPECIFIED = 0;
     */
    UNSPECIFIED = 0,
    /**
     * @generated from enum value: NOTIFY_PREF_ALL = 1;
     */
    ALL = 1,
    /**
     * @generated from enum value: NOTIFY_PREF_MENTIONS = 2;
     */
    MENTIONS = 2,
    /**
     * @generated from enum value: NOTIFY_PREF_NOTHING = 3;
     */
    NOTHING = 3
}
/**
 * Describes the enum tank.channel.v1.NotifyPref.
 */
export declare const NotifyPrefSchema: GenEnum<NotifyPref>;
/**
 * Whose messages stop notifying the caller in one channel. ALL is the old
 * `muted`: it also silences @mentions and keeps the channel out of the badge.
 * AGENTS and PEOPLE drop messages by who wrote them (an agent or bot, or a
 * person) and still let an @mention of the caller through.
 *
 * @generated from enum tank.channel.v1.MuteScope
 */
export declare enum MuteScope {
    /**
     * not muted
     *
     * @generated from enum value: MUTE_SCOPE_UNSPECIFIED = 0;
     */
    UNSPECIFIED = 0,
    /**
     * @generated from enum value: MUTE_SCOPE_AGENTS = 1;
     */
    AGENTS = 1,
    /**
     * @generated from enum value: MUTE_SCOPE_PEOPLE = 2;
     */
    PEOPLE = 2,
    /**
     * @generated from enum value: MUTE_SCOPE_ALL = 3;
     */
    ALL = 3
}
/**
 * Describes the enum tank.channel.v1.MuteScope.
 */
export declare const MuteScopeSchema: GenEnum<MuteScope>;
/**
 * @generated from service tank.channel.v1.ChannelService
 */
export declare const ChannelService: GenService<{
    /**
     * @generated from rpc tank.channel.v1.ChannelService.CreateChannel
     */
    createChannel: {
        methodKind: "unary";
        input: typeof CreateChannelRequestSchema;
        output: typeof CreateChannelResponseSchema;
    };
    /**
     * @generated from rpc tank.channel.v1.ChannelService.ListChannels
     */
    listChannels: {
        methodKind: "unary";
        input: typeof ListChannelsRequestSchema;
        output: typeof ListChannelsResponseSchema;
    };
    /**
     * @generated from rpc tank.channel.v1.ChannelService.GetChannel
     */
    getChannel: {
        methodKind: "unary";
        input: typeof GetChannelRequestSchema;
        output: typeof GetChannelResponseSchema;
    };
    /**
     * @generated from rpc tank.channel.v1.ChannelService.JoinChannel
     */
    joinChannel: {
        methodKind: "unary";
        input: typeof JoinChannelRequestSchema;
        output: typeof JoinChannelResponseSchema;
    };
    /**
     * @generated from rpc tank.channel.v1.ChannelService.LeaveChannel
     */
    leaveChannel: {
        methodKind: "unary";
        input: typeof LeaveChannelRequestSchema;
        output: typeof LeaveChannelResponseSchema;
    };
    /**
     * @generated from rpc tank.channel.v1.ChannelService.InviteToChannel
     */
    inviteToChannel: {
        methodKind: "unary";
        input: typeof InviteToChannelRequestSchema;
        output: typeof InviteToChannelResponseSchema;
    };
    /**
     * @generated from rpc tank.channel.v1.ChannelService.SetGoal
     */
    setGoal: {
        methodKind: "unary";
        input: typeof SetGoalRequestSchema;
        output: typeof SetGoalResponseSchema;
    };
    /**
     * @generated from rpc tank.channel.v1.ChannelService.SetChannelIcon
     */
    setChannelIcon: {
        methodKind: "unary";
        input: typeof SetChannelIconRequestSchema;
        output: typeof SetChannelIconResponseSchema;
    };
    /**
     * @generated from rpc tank.channel.v1.ChannelService.DescribeTread
     */
    describeTread: {
        methodKind: "unary";
        input: typeof DescribeTreadRequestSchema;
        output: typeof DescribeTreadResponseSchema;
    };
    /**
     * @generated from rpc tank.channel.v1.ChannelService.CreateTreadFromPlan
     */
    createTreadFromPlan: {
        methodKind: "unary";
        input: typeof CreateTreadFromPlanRequestSchema;
        output: typeof CreateTreadFromPlanResponseSchema;
    };
    /**
     * @generated from rpc tank.channel.v1.ChannelService.ListChannelMembers
     */
    listChannelMembers: {
        methodKind: "unary";
        input: typeof ListChannelMembersRequestSchema;
        output: typeof ListChannelMembersResponseSchema;
    };
    /**
     * @generated from rpc tank.channel.v1.ChannelService.UpdateChannel
     */
    updateChannel: {
        methodKind: "unary";
        input: typeof UpdateChannelRequestSchema;
        output: typeof UpdateChannelResponseSchema;
    };
    /**
     * @generated from rpc tank.channel.v1.ChannelService.ArchiveChannel
     */
    archiveChannel: {
        methodKind: "unary";
        input: typeof ArchiveChannelRequestSchema;
        output: typeof ArchiveChannelResponseSchema;
    };
    /**
     * @generated from rpc tank.channel.v1.ChannelService.DeleteChannel
     */
    deleteChannel: {
        methodKind: "unary";
        input: typeof DeleteChannelRequestSchema;
        output: typeof DeleteChannelResponseSchema;
    };
    /**
     * @generated from rpc tank.channel.v1.ChannelService.UnarchiveChannel
     */
    unarchiveChannel: {
        methodKind: "unary";
        input: typeof UnarchiveChannelRequestSchema;
        output: typeof UnarchiveChannelResponseSchema;
    };
    /**
     * @generated from rpc tank.channel.v1.ChannelService.SetChannelPreference
     */
    setChannelPreference: {
        methodKind: "unary";
        input: typeof SetChannelPreferenceRequestSchema;
        output: typeof SetChannelPreferenceResponseSchema;
    };
}>;

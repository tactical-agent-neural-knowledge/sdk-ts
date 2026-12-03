import type { GenEnum, GenFile, GenMessage, GenService } from "@bufbuild/protobuf/codegenv1";
import type { Timestamp } from "@bufbuild/protobuf/wkt";
import type { Message } from "@bufbuild/protobuf";
/**
 * Describes the file tank/thinktank/v1/thinktank.proto.
 */
export declare const file_tank_thinktank_v1_thinktank: GenFile;
/**
 * @generated from message tank.thinktank.v1.ThinkTankParticipant
 */
export type ThinkTankParticipant = Message<"tank.thinktank.v1.ThinkTankParticipant"> & {
    /**
     * @generated from field: string user_id = 1;
     */
    userId: string;
    /**
     * @generated from field: google.protobuf.Timestamp joined_at = 2;
     */
    joinedAt?: Timestamp;
    /**
     * microphone muted / no audio track published
     *
     * @generated from field: bool muted = 3;
     */
    muted: boolean;
    /**
     * camera published
     *
     * @generated from field: bool video_on = 4;
     */
    videoOn: boolean;
    /**
     * screen share published
     *
     * @generated from field: bool sharing = 5;
     */
    sharing: boolean;
    /**
     * @generated from field: bool hand_raised = 6;
     */
    handRaised: boolean;
    /**
     * @generated from field: bool is_host = 7;
     */
    isHost: boolean;
};
/**
 * Describes the message tank.thinktank.v1.ThinkTankParticipant.
 * Use `create(ThinkTankParticipantSchema)` to create a new message.
 */
export declare const ThinkTankParticipantSchema: GenMessage<ThinkTankParticipant>;
/**
 * @generated from message tank.thinktank.v1.ThinkTank
 */
export type ThinkTank = Message<"tank.thinktank.v1.ThinkTank"> & {
    /**
     * @generated from field: string id = 1;
     */
    id: string;
    /**
     * @generated from field: string workspace_id = 2;
     */
    workspaceId: string;
    /**
     * the DM or channel it was started from
     *
     * @generated from field: string channel_id = 3;
     */
    channelId: string;
    /**
     * @generated from field: string title = 4;
     */
    title: string;
    /**
     * @generated from field: string room_name = 5;
     */
    roomName: string;
    /**
     * @generated from field: string started_by = 6;
     */
    startedBy: string;
    /**
     * @generated from field: tank.thinktank.v1.ThinkTankState state = 7;
     */
    state: ThinkTankState;
    /**
     * @generated from field: google.protobuf.Timestamp started_at = 8;
     */
    startedAt?: Timestamp;
    /**
     * set only once ended
     *
     * @generated from field: google.protobuf.Timestamp ended_at = 9;
     */
    endedAt?: Timestamp;
    /**
     * currently connected
     *
     * @generated from field: repeated tank.thinktank.v1.ThinkTankParticipant participants = 10;
     */
    participants: ThinkTankParticipant[];
    /**
     * host locked the room: nobody new may join
     *
     * @generated from field: bool locked = 11;
     */
    locked: boolean;
    /**
     * the meeting's recording; state NONE when never started
     *
     * @generated from field: tank.thinktank.v1.Recording recording = 12;
     */
    recording?: Recording;
    /**
     * the host invited Neural into the meeting
     *
     * @generated from field: bool neural_enabled = 13;
     */
    neuralEnabled: boolean;
    /**
     * the ScheduledThinkTank this was started from; empty for instant ones
     *
     * @generated from field: string scheduled_id = 14;
     */
    scheduledId: string;
};
/**
 * Describes the message tank.thinktank.v1.ThinkTank.
 * Use `create(ThinkTankSchema)` to create a new message.
 */
export declare const ThinkTankSchema: GenMessage<ThinkTank>;
/**
 * @generated from message tank.thinktank.v1.StartThinkTankRequest
 */
export type StartThinkTankRequest = Message<"tank.thinktank.v1.StartThinkTankRequest"> & {
    /**
     * @generated from field: string channel_id = 1;
     */
    channelId: string;
    /**
     * optional; defaults to the conversation name
     *
     * @generated from field: string title = 2;
     */
    title: string;
    /**
     * @generated from field: bool audio_only = 3;
     */
    audioOnly: boolean;
    /**
     * start a ScheduledThinkTank; the rest of its fields come from it
     *
     * @generated from field: string scheduled_id = 4;
     */
    scheduledId: string;
};
/**
 * Describes the message tank.thinktank.v1.StartThinkTankRequest.
 * Use `create(StartThinkTankRequestSchema)` to create a new message.
 */
export declare const StartThinkTankRequestSchema: GenMessage<StartThinkTankRequest>;
/**
 * @generated from message tank.thinktank.v1.StartThinkTankResponse
 */
export type StartThinkTankResponse = Message<"tank.thinktank.v1.StartThinkTankResponse"> & {
    /**
     * @generated from field: tank.thinktank.v1.ThinkTank think_tank = 1;
     */
    thinkTank?: ThinkTank;
    /**
     * LiveKit server URL (wss://)
     *
     * @generated from field: string url = 2;
     */
    url: string;
    /**
     * short-lived room token for the caller
     *
     * @generated from field: string token = 3;
     */
    token: string;
    /**
     * @generated from field: google.protobuf.Timestamp expires_at = 4;
     */
    expiresAt?: Timestamp;
};
/**
 * Describes the message tank.thinktank.v1.StartThinkTankResponse.
 * Use `create(StartThinkTankResponseSchema)` to create a new message.
 */
export declare const StartThinkTankResponseSchema: GenMessage<StartThinkTankResponse>;
/**
 * @generated from message tank.thinktank.v1.JoinThinkTankRequest
 */
export type JoinThinkTankRequest = Message<"tank.thinktank.v1.JoinThinkTankRequest"> & {
    /**
     * @generated from field: string think_tank_id = 1;
     */
    thinkTankId: string;
    /**
     * the token may publish only a microphone track
     *
     * @generated from field: bool audio_only = 2;
     */
    audioOnly: boolean;
};
/**
 * Describes the message tank.thinktank.v1.JoinThinkTankRequest.
 * Use `create(JoinThinkTankRequestSchema)` to create a new message.
 */
export declare const JoinThinkTankRequestSchema: GenMessage<JoinThinkTankRequest>;
/**
 * @generated from message tank.thinktank.v1.JoinThinkTankResponse
 */
export type JoinThinkTankResponse = Message<"tank.thinktank.v1.JoinThinkTankResponse"> & {
    /**
     * @generated from field: string url = 1;
     */
    url: string;
    /**
     * @generated from field: string token = 2;
     */
    token: string;
    /**
     * @generated from field: google.protobuf.Timestamp expires_at = 3;
     */
    expiresAt?: Timestamp;
    /**
     * @generated from field: tank.thinktank.v1.ThinkTank think_tank = 4;
     */
    thinkTank?: ThinkTank;
};
/**
 * Describes the message tank.thinktank.v1.JoinThinkTankResponse.
 * Use `create(JoinThinkTankResponseSchema)` to create a new message.
 */
export declare const JoinThinkTankResponseSchema: GenMessage<JoinThinkTankResponse>;
/**
 * @generated from message tank.thinktank.v1.LeaveThinkTankRequest
 */
export type LeaveThinkTankRequest = Message<"tank.thinktank.v1.LeaveThinkTankRequest"> & {
    /**
     * @generated from field: string think_tank_id = 1;
     */
    thinkTankId: string;
};
/**
 * Describes the message tank.thinktank.v1.LeaveThinkTankRequest.
 * Use `create(LeaveThinkTankRequestSchema)` to create a new message.
 */
export declare const LeaveThinkTankRequestSchema: GenMessage<LeaveThinkTankRequest>;
/**
 * @generated from message tank.thinktank.v1.LeaveThinkTankResponse
 */
export type LeaveThinkTankResponse = Message<"tank.thinktank.v1.LeaveThinkTankResponse"> & {};
/**
 * Describes the message tank.thinktank.v1.LeaveThinkTankResponse.
 * Use `create(LeaveThinkTankResponseSchema)` to create a new message.
 */
export declare const LeaveThinkTankResponseSchema: GenMessage<LeaveThinkTankResponse>;
/**
 * Host only: ends the meeting for everyone.
 *
 * @generated from message tank.thinktank.v1.EndThinkTankRequest
 */
export type EndThinkTankRequest = Message<"tank.thinktank.v1.EndThinkTankRequest"> & {
    /**
     * @generated from field: string think_tank_id = 1;
     */
    thinkTankId: string;
};
/**
 * Describes the message tank.thinktank.v1.EndThinkTankRequest.
 * Use `create(EndThinkTankRequestSchema)` to create a new message.
 */
export declare const EndThinkTankRequestSchema: GenMessage<EndThinkTankRequest>;
/**
 * @generated from message tank.thinktank.v1.EndThinkTankResponse
 */
export type EndThinkTankResponse = Message<"tank.thinktank.v1.EndThinkTankResponse"> & {
    /**
     * @generated from field: tank.thinktank.v1.ThinkTank think_tank = 1;
     */
    thinkTank?: ThinkTank;
};
/**
 * Describes the message tank.thinktank.v1.EndThinkTankResponse.
 * Use `create(EndThinkTankResponseSchema)` to create a new message.
 */
export declare const EndThinkTankResponseSchema: GenMessage<EndThinkTankResponse>;
/**
 * @generated from message tank.thinktank.v1.GetThinkTankRequest
 */
export type GetThinkTankRequest = Message<"tank.thinktank.v1.GetThinkTankRequest"> & {
    /**
     * @generated from field: string think_tank_id = 1;
     */
    thinkTankId: string;
};
/**
 * Describes the message tank.thinktank.v1.GetThinkTankRequest.
 * Use `create(GetThinkTankRequestSchema)` to create a new message.
 */
export declare const GetThinkTankRequestSchema: GenMessage<GetThinkTankRequest>;
/**
 * @generated from message tank.thinktank.v1.GetThinkTankResponse
 */
export type GetThinkTankResponse = Message<"tank.thinktank.v1.GetThinkTankResponse"> & {
    /**
     * @generated from field: tank.thinktank.v1.ThinkTank think_tank = 1;
     */
    thinkTank?: ThinkTank;
};
/**
 * Describes the message tank.thinktank.v1.GetThinkTankResponse.
 * Use `create(GetThinkTankResponseSchema)` to create a new message.
 */
export declare const GetThinkTankResponseSchema: GenMessage<GetThinkTankResponse>;
/**
 * The channel's live think tank, if any.
 *
 * @generated from message tank.thinktank.v1.GetActiveThinkTankRequest
 */
export type GetActiveThinkTankRequest = Message<"tank.thinktank.v1.GetActiveThinkTankRequest"> & {
    /**
     * @generated from field: string channel_id = 1;
     */
    channelId: string;
};
/**
 * Describes the message tank.thinktank.v1.GetActiveThinkTankRequest.
 * Use `create(GetActiveThinkTankRequestSchema)` to create a new message.
 */
export declare const GetActiveThinkTankRequestSchema: GenMessage<GetActiveThinkTankRequest>;
/**
 * @generated from message tank.thinktank.v1.GetActiveThinkTankResponse
 */
export type GetActiveThinkTankResponse = Message<"tank.thinktank.v1.GetActiveThinkTankResponse"> & {
    /**
     * @generated from field: tank.thinktank.v1.ThinkTank think_tank = 1;
     */
    thinkTank?: ThinkTank;
};
/**
 * Describes the message tank.thinktank.v1.GetActiveThinkTankResponse.
 * Use `create(GetActiveThinkTankResponseSchema)` to create a new message.
 */
export declare const GetActiveThinkTankResponseSchema: GenMessage<GetActiveThinkTankResponse>;
/**
 * @generated from message tank.thinktank.v1.ListActiveThinkTanksRequest
 */
export type ListActiveThinkTanksRequest = Message<"tank.thinktank.v1.ListActiveThinkTanksRequest"> & {
    /**
     * @generated from field: string workspace_id = 1;
     */
    workspaceId: string;
};
/**
 * Describes the message tank.thinktank.v1.ListActiveThinkTanksRequest.
 * Use `create(ListActiveThinkTanksRequestSchema)` to create a new message.
 */
export declare const ListActiveThinkTanksRequestSchema: GenMessage<ListActiveThinkTanksRequest>;
/**
 * @generated from message tank.thinktank.v1.ListActiveThinkTanksResponse
 */
export type ListActiveThinkTanksResponse = Message<"tank.thinktank.v1.ListActiveThinkTanksResponse"> & {
    /**
     * @generated from field: repeated tank.thinktank.v1.ThinkTank think_tanks = 1;
     */
    thinkTanks: ThinkTank[];
};
/**
 * Describes the message tank.thinktank.v1.ListActiveThinkTanksResponse.
 * Use `create(ListActiveThinkTanksResponseSchema)` to create a new message.
 */
export declare const ListActiveThinkTanksResponseSchema: GenMessage<ListActiveThinkTanksResponse>;
/**
 * Self-reported media state, mirrored so every client can render roster icons.
 *
 * @generated from message tank.thinktank.v1.SetParticipantStateRequest
 */
export type SetParticipantStateRequest = Message<"tank.thinktank.v1.SetParticipantStateRequest"> & {
    /**
     * @generated from field: string think_tank_id = 1;
     */
    thinkTankId: string;
    /**
     * @generated from field: optional bool muted = 2;
     */
    muted?: boolean;
    /**
     * @generated from field: optional bool video_on = 3;
     */
    videoOn?: boolean;
    /**
     * @generated from field: optional bool sharing = 4;
     */
    sharing?: boolean;
    /**
     * @generated from field: optional bool hand_raised = 5;
     */
    handRaised?: boolean;
};
/**
 * Describes the message tank.thinktank.v1.SetParticipantStateRequest.
 * Use `create(SetParticipantStateRequestSchema)` to create a new message.
 */
export declare const SetParticipantStateRequestSchema: GenMessage<SetParticipantStateRequest>;
/**
 * @generated from message tank.thinktank.v1.SetParticipantStateResponse
 */
export type SetParticipantStateResponse = Message<"tank.thinktank.v1.SetParticipantStateResponse"> & {};
/**
 * Describes the message tank.thinktank.v1.SetParticipantStateResponse.
 * Use `create(SetParticipantStateResponseSchema)` to create a new message.
 */
export declare const SetParticipantStateResponseSchema: GenMessage<SetParticipantStateResponse>;
/**
 * Host controls.
 *
 * @generated from message tank.thinktank.v1.MuteParticipantRequest
 */
export type MuteParticipantRequest = Message<"tank.thinktank.v1.MuteParticipantRequest"> & {
    /**
     * @generated from field: string think_tank_id = 1;
     */
    thinkTankId: string;
    /**
     * @generated from field: string user_id = 2;
     */
    userId: string;
};
/**
 * Describes the message tank.thinktank.v1.MuteParticipantRequest.
 * Use `create(MuteParticipantRequestSchema)` to create a new message.
 */
export declare const MuteParticipantRequestSchema: GenMessage<MuteParticipantRequest>;
/**
 * @generated from message tank.thinktank.v1.MuteParticipantResponse
 */
export type MuteParticipantResponse = Message<"tank.thinktank.v1.MuteParticipantResponse"> & {};
/**
 * Describes the message tank.thinktank.v1.MuteParticipantResponse.
 * Use `create(MuteParticipantResponseSchema)` to create a new message.
 */
export declare const MuteParticipantResponseSchema: GenMessage<MuteParticipantResponse>;
/**
 * @generated from message tank.thinktank.v1.RemoveParticipantRequest
 */
export type RemoveParticipantRequest = Message<"tank.thinktank.v1.RemoveParticipantRequest"> & {
    /**
     * @generated from field: string think_tank_id = 1;
     */
    thinkTankId: string;
    /**
     * @generated from field: string user_id = 2;
     */
    userId: string;
};
/**
 * Describes the message tank.thinktank.v1.RemoveParticipantRequest.
 * Use `create(RemoveParticipantRequestSchema)` to create a new message.
 */
export declare const RemoveParticipantRequestSchema: GenMessage<RemoveParticipantRequest>;
/**
 * @generated from message tank.thinktank.v1.RemoveParticipantResponse
 */
export type RemoveParticipantResponse = Message<"tank.thinktank.v1.RemoveParticipantResponse"> & {};
/**
 * Describes the message tank.thinktank.v1.RemoveParticipantResponse.
 * Use `create(RemoveParticipantResponseSchema)` to create a new message.
 */
export declare const RemoveParticipantResponseSchema: GenMessage<RemoveParticipantResponse>;
/**
 * @generated from message tank.thinktank.v1.SetLockedRequest
 */
export type SetLockedRequest = Message<"tank.thinktank.v1.SetLockedRequest"> & {
    /**
     * @generated from field: string think_tank_id = 1;
     */
    thinkTankId: string;
    /**
     * @generated from field: bool locked = 2;
     */
    locked: boolean;
};
/**
 * Describes the message tank.thinktank.v1.SetLockedRequest.
 * Use `create(SetLockedRequestSchema)` to create a new message.
 */
export declare const SetLockedRequestSchema: GenMessage<SetLockedRequest>;
/**
 * @generated from message tank.thinktank.v1.SetLockedResponse
 */
export type SetLockedResponse = Message<"tank.thinktank.v1.SetLockedResponse"> & {
    /**
     * @generated from field: tank.thinktank.v1.ThinkTank think_tank = 1;
     */
    thinkTank?: ThinkTank;
};
/**
 * Describes the message tank.thinktank.v1.SetLockedResponse.
 * Use `create(SetLockedResponseSchema)` to create a new message.
 */
export declare const SetLockedResponseSchema: GenMessage<SetLockedResponse>;
/**
 * @generated from message tank.thinktank.v1.PromoteHostRequest
 */
export type PromoteHostRequest = Message<"tank.thinktank.v1.PromoteHostRequest"> & {
    /**
     * @generated from field: string think_tank_id = 1;
     */
    thinkTankId: string;
    /**
     * @generated from field: string user_id = 2;
     */
    userId: string;
};
/**
 * Describes the message tank.thinktank.v1.PromoteHostRequest.
 * Use `create(PromoteHostRequestSchema)` to create a new message.
 */
export declare const PromoteHostRequestSchema: GenMessage<PromoteHostRequest>;
/**
 * @generated from message tank.thinktank.v1.PromoteHostResponse
 */
export type PromoteHostResponse = Message<"tank.thinktank.v1.PromoteHostResponse"> & {};
/**
 * Describes the message tank.thinktank.v1.PromoteHostResponse.
 * Use `create(PromoteHostResponseSchema)` to create a new message.
 */
export declare const PromoteHostResponseSchema: GenMessage<PromoteHostResponse>;
/**
 * Think Tanks are a paid add-on. enabled=false means the workspace may only
 * use the free audio-only tier (audio_only_free) or none at all.
 *
 * @generated from message tank.thinktank.v1.GetEntitlementRequest
 */
export type GetEntitlementRequest = Message<"tank.thinktank.v1.GetEntitlementRequest"> & {
    /**
     * @generated from field: string workspace_id = 1;
     */
    workspaceId: string;
};
/**
 * Describes the message tank.thinktank.v1.GetEntitlementRequest.
 * Use `create(GetEntitlementRequestSchema)` to create a new message.
 */
export declare const GetEntitlementRequestSchema: GenMessage<GetEntitlementRequest>;
/**
 * @generated from message tank.thinktank.v1.GetEntitlementResponse
 */
export type GetEntitlementResponse = Message<"tank.thinktank.v1.GetEntitlementResponse"> & {
    /**
     * @generated from field: bool enabled = 1;
     */
    enabled: boolean;
    /**
     * @generated from field: bool audio_only_free = 2;
     */
    audioOnlyFree: boolean;
    /**
     * 0 = unmetered
     *
     * @generated from field: int64 included_minutes = 3;
     */
    includedMinutes: bigint;
    /**
     * this billing period
     *
     * @generated from field: int64 used_minutes = 4;
     */
    usedMinutes: bigint;
};
/**
 * Describes the message tank.thinktank.v1.GetEntitlementResponse.
 * Use `create(GetEntitlementResponseSchema)` to create a new message.
 */
export declare const GetEntitlementResponseSchema: GenMessage<GetEntitlementResponse>;
/**
 * @generated from message tank.thinktank.v1.Recording
 */
export type Recording = Message<"tank.thinktank.v1.Recording"> & {
    /**
     * @generated from field: tank.thinktank.v1.RecordingState state = 1;
     */
    state: RecordingState;
    /**
     * @generated from field: string started_by = 2;
     */
    startedBy: string;
    /**
     * @generated from field: google.protobuf.Timestamp started_at = 3;
     */
    startedAt?: Timestamp;
    /**
     * set once stopped
     *
     * @generated from field: google.protobuf.Timestamp stopped_at = 4;
     */
    stoppedAt?: Timestamp;
    /**
     * set once stopped
     *
     * @generated from field: int64 duration_seconds = 5;
     */
    durationSeconds: bigint;
    /**
     * Set when a step was not run, e.g. the workspace has no agent time left for the
     * task proposal or the transcript summary. Empty otherwise.
     *
     * @generated from field: string skipped_reason = 6;
     */
    skippedReason: string;
    /**
     * set when state is FAILED
     *
     * @generated from field: string failure_reason = 7;
     */
    failureReason: string;
};
/**
 * Describes the message tank.thinktank.v1.Recording.
 * Use `create(RecordingSchema)` to create a new message.
 */
export declare const RecordingSchema: GenMessage<Recording>;
/**
 * @generated from message tank.thinktank.v1.TranscriptSegment
 */
export type TranscriptSegment = Message<"tank.thinktank.v1.TranscriptSegment"> & {
    /**
     * @generated from field: string id = 1;
     */
    id: string;
    /**
     * empty when the speaker could not be matched to a participant
     *
     * @generated from field: string speaker_user_id = 2;
     */
    speakerUserId: string;
    /**
     * @generated from field: string speaker_name = 3;
     */
    speakerName: string;
    /**
     * offset from the start of the recording
     *
     * @generated from field: int64 start_ms = 4;
     */
    startMs: bigint;
    /**
     * @generated from field: int64 end_ms = 5;
     */
    endMs: bigint;
    /**
     * @generated from field: string text = 6;
     */
    text: string;
};
/**
 * Describes the message tank.thinktank.v1.TranscriptSegment.
 * Use `create(TranscriptSegmentSchema)` to create a new message.
 */
export declare const TranscriptSegmentSchema: GenMessage<TranscriptSegment>;
/**
 * @generated from message tank.thinktank.v1.TaskApproval
 */
export type TaskApproval = Message<"tank.thinktank.v1.TaskApproval"> & {
    /**
     * @generated from field: string user_id = 1;
     */
    userId: string;
    /**
     * @generated from field: tank.thinktank.v1.TaskCandidateDecision decision = 2;
     */
    decision: TaskCandidateDecision;
    /**
     * @generated from field: google.protobuf.Timestamp decided_at = 3;
     */
    decidedAt?: Timestamp;
};
/**
 * Describes the message tank.thinktank.v1.TaskApproval.
 * Use `create(TaskApprovalSchema)` to create a new message.
 */
export declare const TaskApprovalSchema: GenMessage<TaskApproval>;
/**
 * @generated from message tank.thinktank.v1.TaskCandidate
 */
export type TaskCandidate = Message<"tank.thinktank.v1.TaskCandidate"> & {
    /**
     * @generated from field: string id = 1;
     */
    id: string;
    /**
     * @generated from field: string think_tank_id = 2;
     */
    thinkTankId: string;
    /**
     * @generated from field: string title = 3;
     */
    title: string;
    /**
     * @generated from field: string detail = 4;
     */
    detail: string;
    /**
     * a verbatim substring of the transcript
     *
     * @generated from field: string source_quote = 5;
     */
    sourceQuote: string;
    /**
     * @generated from field: tank.thinktank.v1.TaskCandidateStatus status = 6;
     */
    status: TaskCandidateStatus;
    /**
     * @generated from field: repeated tank.thinktank.v1.TaskApproval approvals = 7;
     */
    approvals: TaskApproval[];
    /**
     * set once CREATED
     *
     * @generated from field: string task_id = 8;
     */
    taskId: string;
    /**
     * everyone who was in the meeting; all must approve
     *
     * @generated from field: repeated string attendee_user_ids = 9;
     */
    attendeeUserIds: string[];
};
/**
 * Describes the message tank.thinktank.v1.TaskCandidate.
 * Use `create(TaskCandidateSchema)` to create a new message.
 */
export declare const TaskCandidateSchema: GenMessage<TaskCandidate>;
/**
 * @generated from message tank.thinktank.v1.StartRecordingRequest
 */
export type StartRecordingRequest = Message<"tank.thinktank.v1.StartRecordingRequest"> & {
    /**
     * @generated from field: string think_tank_id = 1;
     */
    thinkTankId: string;
};
/**
 * Describes the message tank.thinktank.v1.StartRecordingRequest.
 * Use `create(StartRecordingRequestSchema)` to create a new message.
 */
export declare const StartRecordingRequestSchema: GenMessage<StartRecordingRequest>;
/**
 * @generated from message tank.thinktank.v1.StartRecordingResponse
 */
export type StartRecordingResponse = Message<"tank.thinktank.v1.StartRecordingResponse"> & {
    /**
     * @generated from field: tank.thinktank.v1.Recording recording = 1;
     */
    recording?: Recording;
};
/**
 * Describes the message tank.thinktank.v1.StartRecordingResponse.
 * Use `create(StartRecordingResponseSchema)` to create a new message.
 */
export declare const StartRecordingResponseSchema: GenMessage<StartRecordingResponse>;
/**
 * Host only. Stopping ends the egress; the transcript is produced after LiveKit reports it.
 *
 * @generated from message tank.thinktank.v1.StopRecordingRequest
 */
export type StopRecordingRequest = Message<"tank.thinktank.v1.StopRecordingRequest"> & {
    /**
     * @generated from field: string think_tank_id = 1;
     */
    thinkTankId: string;
};
/**
 * Describes the message tank.thinktank.v1.StopRecordingRequest.
 * Use `create(StopRecordingRequestSchema)` to create a new message.
 */
export declare const StopRecordingRequestSchema: GenMessage<StopRecordingRequest>;
/**
 * @generated from message tank.thinktank.v1.StopRecordingResponse
 */
export type StopRecordingResponse = Message<"tank.thinktank.v1.StopRecordingResponse"> & {
    /**
     * @generated from field: tank.thinktank.v1.Recording recording = 1;
     */
    recording?: Recording;
};
/**
 * Describes the message tank.thinktank.v1.StopRecordingResponse.
 * Use `create(StopRecordingResponseSchema)` to create a new message.
 */
export declare const StopRecordingResponseSchema: GenMessage<StopRecordingResponse>;
/**
 * @generated from message tank.thinktank.v1.GetRecordingRequest
 */
export type GetRecordingRequest = Message<"tank.thinktank.v1.GetRecordingRequest"> & {
    /**
     * @generated from field: string think_tank_id = 1;
     */
    thinkTankId: string;
};
/**
 * Describes the message tank.thinktank.v1.GetRecordingRequest.
 * Use `create(GetRecordingRequestSchema)` to create a new message.
 */
export declare const GetRecordingRequestSchema: GenMessage<GetRecordingRequest>;
/**
 * @generated from message tank.thinktank.v1.GetRecordingResponse
 */
export type GetRecordingResponse = Message<"tank.thinktank.v1.GetRecordingResponse"> & {
    /**
     * @generated from field: tank.thinktank.v1.Recording recording = 1;
     */
    recording?: Recording;
};
/**
 * Describes the message tank.thinktank.v1.GetRecordingResponse.
 * Use `create(GetRecordingResponseSchema)` to create a new message.
 */
export declare const GetRecordingResponseSchema: GenMessage<GetRecordingResponse>;
/**
 * Attendees of the meeting only; empty until the transcript is READY.
 *
 * @generated from message tank.thinktank.v1.ListTranscriptRequest
 */
export type ListTranscriptRequest = Message<"tank.thinktank.v1.ListTranscriptRequest"> & {
    /**
     * @generated from field: string think_tank_id = 1;
     */
    thinkTankId: string;
};
/**
 * Describes the message tank.thinktank.v1.ListTranscriptRequest.
 * Use `create(ListTranscriptRequestSchema)` to create a new message.
 */
export declare const ListTranscriptRequestSchema: GenMessage<ListTranscriptRequest>;
/**
 * @generated from message tank.thinktank.v1.ListTranscriptResponse
 */
export type ListTranscriptResponse = Message<"tank.thinktank.v1.ListTranscriptResponse"> & {
    /**
     * @generated from field: repeated tank.thinktank.v1.TranscriptSegment segments = 1;
     */
    segments: TranscriptSegment[];
};
/**
 * Describes the message tank.thinktank.v1.ListTranscriptResponse.
 * Use `create(ListTranscriptResponseSchema)` to create a new message.
 */
export declare const ListTranscriptResponseSchema: GenMessage<ListTranscriptResponse>;
/**
 * @generated from message tank.thinktank.v1.ListTaskCandidatesRequest
 */
export type ListTaskCandidatesRequest = Message<"tank.thinktank.v1.ListTaskCandidatesRequest"> & {
    /**
     * @generated from field: string think_tank_id = 1;
     */
    thinkTankId: string;
};
/**
 * Describes the message tank.thinktank.v1.ListTaskCandidatesRequest.
 * Use `create(ListTaskCandidatesRequestSchema)` to create a new message.
 */
export declare const ListTaskCandidatesRequestSchema: GenMessage<ListTaskCandidatesRequest>;
/**
 * @generated from message tank.thinktank.v1.ListTaskCandidatesResponse
 */
export type ListTaskCandidatesResponse = Message<"tank.thinktank.v1.ListTaskCandidatesResponse"> & {
    /**
     * @generated from field: repeated tank.thinktank.v1.TaskCandidate candidates = 1;
     */
    candidates: TaskCandidate[];
};
/**
 * Describes the message tank.thinktank.v1.ListTaskCandidatesResponse.
 * Use `create(ListTaskCandidatesResponseSchema)` to create a new message.
 */
export declare const ListTaskCandidatesResponseSchema: GenMessage<ListTaskCandidatesResponse>;
/**
 * Each attendee approves or declines once. Nothing is created until every attendee
 * has approved; a single decline marks the candidate DECLINED.
 *
 * @generated from message tank.thinktank.v1.DecideTaskCandidateRequest
 */
export type DecideTaskCandidateRequest = Message<"tank.thinktank.v1.DecideTaskCandidateRequest"> & {
    /**
     * @generated from field: string task_candidate_id = 1;
     */
    taskCandidateId: string;
    /**
     * @generated from field: tank.thinktank.v1.TaskCandidateDecision decision = 2;
     */
    decision: TaskCandidateDecision;
};
/**
 * Describes the message tank.thinktank.v1.DecideTaskCandidateRequest.
 * Use `create(DecideTaskCandidateRequestSchema)` to create a new message.
 */
export declare const DecideTaskCandidateRequestSchema: GenMessage<DecideTaskCandidateRequest>;
/**
 * @generated from message tank.thinktank.v1.DecideTaskCandidateResponse
 */
export type DecideTaskCandidateResponse = Message<"tank.thinktank.v1.DecideTaskCandidateResponse"> & {
    /**
     * @generated from field: tank.thinktank.v1.TaskCandidate candidate = 1;
     */
    candidate?: TaskCandidate;
};
/**
 * Describes the message tank.thinktank.v1.DecideTaskCandidateResponse.
 * Use `create(DecideTaskCandidateResponseSchema)` to create a new message.
 */
export declare const DecideTaskCandidateResponseSchema: GenMessage<DecideTaskCandidateResponse>;
/**
 * Host only. Neural joins (or leaves) the meeting. Turning it on needs agent time.
 *
 * @generated from message tank.thinktank.v1.SetNeuralRequest
 */
export type SetNeuralRequest = Message<"tank.thinktank.v1.SetNeuralRequest"> & {
    /**
     * @generated from field: string think_tank_id = 1;
     */
    thinkTankId: string;
    /**
     * @generated from field: bool enabled = 2;
     */
    enabled: boolean;
};
/**
 * Describes the message tank.thinktank.v1.SetNeuralRequest.
 * Use `create(SetNeuralRequestSchema)` to create a new message.
 */
export declare const SetNeuralRequestSchema: GenMessage<SetNeuralRequest>;
/**
 * @generated from message tank.thinktank.v1.SetNeuralResponse
 */
export type SetNeuralResponse = Message<"tank.thinktank.v1.SetNeuralResponse"> & {
    /**
     * @generated from field: tank.thinktank.v1.ThinkTank think_tank = 1;
     */
    thinkTank?: ThinkTank;
};
/**
 * Describes the message tank.thinktank.v1.SetNeuralResponse.
 * Use `create(SetNeuralResponseSchema)` to create a new message.
 */
export declare const SetNeuralResponseSchema: GenMessage<SetNeuralResponse>;
/**
 * A think tank planned for later. Everyone in the conversation sees it; the host starts it.
 *
 * @generated from message tank.thinktank.v1.ScheduledThinkTank
 */
export type ScheduledThinkTank = Message<"tank.thinktank.v1.ScheduledThinkTank"> & {
    /**
     * @generated from field: string id = 1;
     */
    id: string;
    /**
     * @generated from field: string workspace_id = 2;
     */
    workspaceId: string;
    /**
     * @generated from field: string channel_id = 3;
     */
    channelId: string;
    /**
     * @generated from field: string title = 4;
     */
    title: string;
    /**
     * @generated from field: string created_by = 5;
     */
    createdBy: string;
    /**
     * @generated from field: google.protobuf.Timestamp scheduled_at = 6;
     */
    scheduledAt?: Timestamp;
    /**
     * set once someone started it
     *
     * @generated from field: string think_tank_id = 7;
     */
    thinkTankId: string;
};
/**
 * Describes the message tank.thinktank.v1.ScheduledThinkTank.
 * Use `create(ScheduledThinkTankSchema)` to create a new message.
 */
export declare const ScheduledThinkTankSchema: GenMessage<ScheduledThinkTank>;
/**
 * @generated from message tank.thinktank.v1.ScheduleThinkTankRequest
 */
export type ScheduleThinkTankRequest = Message<"tank.thinktank.v1.ScheduleThinkTankRequest"> & {
    /**
     * @generated from field: string channel_id = 1;
     */
    channelId: string;
    /**
     * @generated from field: string title = 2;
     */
    title: string;
    /**
     * must be in the future
     *
     * @generated from field: google.protobuf.Timestamp scheduled_at = 3;
     */
    scheduledAt?: Timestamp;
};
/**
 * Describes the message tank.thinktank.v1.ScheduleThinkTankRequest.
 * Use `create(ScheduleThinkTankRequestSchema)` to create a new message.
 */
export declare const ScheduleThinkTankRequestSchema: GenMessage<ScheduleThinkTankRequest>;
/**
 * @generated from message tank.thinktank.v1.ScheduleThinkTankResponse
 */
export type ScheduleThinkTankResponse = Message<"tank.thinktank.v1.ScheduleThinkTankResponse"> & {
    /**
     * @generated from field: tank.thinktank.v1.ScheduledThinkTank scheduled = 1;
     */
    scheduled?: ScheduledThinkTank;
};
/**
 * Describes the message tank.thinktank.v1.ScheduleThinkTankResponse.
 * Use `create(ScheduleThinkTankResponseSchema)` to create a new message.
 */
export declare const ScheduleThinkTankResponseSchema: GenMessage<ScheduleThinkTankResponse>;
/**
 * Upcoming, not-yet-started think tanks in the workspace the caller can see.
 *
 * @generated from message tank.thinktank.v1.ListScheduledThinkTanksRequest
 */
export type ListScheduledThinkTanksRequest = Message<"tank.thinktank.v1.ListScheduledThinkTanksRequest"> & {
    /**
     * @generated from field: string workspace_id = 1;
     */
    workspaceId: string;
};
/**
 * Describes the message tank.thinktank.v1.ListScheduledThinkTanksRequest.
 * Use `create(ListScheduledThinkTanksRequestSchema)` to create a new message.
 */
export declare const ListScheduledThinkTanksRequestSchema: GenMessage<ListScheduledThinkTanksRequest>;
/**
 * @generated from message tank.thinktank.v1.ListScheduledThinkTanksResponse
 */
export type ListScheduledThinkTanksResponse = Message<"tank.thinktank.v1.ListScheduledThinkTanksResponse"> & {
    /**
     * @generated from field: repeated tank.thinktank.v1.ScheduledThinkTank scheduled = 1;
     */
    scheduled: ScheduledThinkTank[];
};
/**
 * Describes the message tank.thinktank.v1.ListScheduledThinkTanksResponse.
 * Use `create(ListScheduledThinkTanksResponseSchema)` to create a new message.
 */
export declare const ListScheduledThinkTanksResponseSchema: GenMessage<ListScheduledThinkTanksResponse>;
/**
 * @generated from message tank.thinktank.v1.CancelScheduledThinkTankRequest
 */
export type CancelScheduledThinkTankRequest = Message<"tank.thinktank.v1.CancelScheduledThinkTankRequest"> & {
    /**
     * @generated from field: string scheduled_id = 1;
     */
    scheduledId: string;
};
/**
 * Describes the message tank.thinktank.v1.CancelScheduledThinkTankRequest.
 * Use `create(CancelScheduledThinkTankRequestSchema)` to create a new message.
 */
export declare const CancelScheduledThinkTankRequestSchema: GenMessage<CancelScheduledThinkTankRequest>;
/**
 * @generated from message tank.thinktank.v1.CancelScheduledThinkTankResponse
 */
export type CancelScheduledThinkTankResponse = Message<"tank.thinktank.v1.CancelScheduledThinkTankResponse"> & {};
/**
 * Describes the message tank.thinktank.v1.CancelScheduledThinkTankResponse.
 * Use `create(CancelScheduledThinkTankResponseSchema)` to create a new message.
 */
export declare const CancelScheduledThinkTankResponseSchema: GenMessage<CancelScheduledThinkTankResponse>;
/**
 * A Think Tank is a video meeting (LiveKit room tt-{workspace_id}-{id}) that
 * replaces Huddles. It is started from a DM or a channel ("tread") and every
 * member of that conversation is alerted.
 *
 * @generated from enum tank.thinktank.v1.ThinkTankState
 */
export declare enum ThinkTankState {
    /**
     * @generated from enum value: THINK_TANK_STATE_UNSPECIFIED = 0;
     */
    UNSPECIFIED = 0,
    /**
     * @generated from enum value: THINK_TANK_STATE_LIVE = 1;
     */
    LIVE = 1,
    /**
     * @generated from enum value: THINK_TANK_STATE_ENDED = 2;
     */
    ENDED = 2
}
/**
 * Describes the enum tank.thinktank.v1.ThinkTankState.
 */
export declare const ThinkTankStateSchema: GenEnum<ThinkTankState>;
/**
 * Recording lifecycle of a think tank. Only a recorded meeting is ever transcribed.
 *
 * @generated from enum tank.thinktank.v1.RecordingState
 */
export declare enum RecordingState {
    /**
     * @generated from enum value: RECORDING_STATE_UNSPECIFIED = 0;
     */
    UNSPECIFIED = 0,
    /**
     * never recorded
     *
     * @generated from enum value: RECORDING_STATE_NONE = 1;
     */
    NONE = 1,
    /**
     * a host started it and the egress is running
     *
     * @generated from enum value: RECORDING_STATE_RECORDING = 2;
     */
    RECORDING = 2,
    /**
     * stopped; transcript being produced
     *
     * @generated from enum value: RECORDING_STATE_PROCESSING = 3;
     */
    PROCESSING = 3,
    /**
     * transcript written; task candidates follow
     *
     * @generated from enum value: RECORDING_STATE_READY = 4;
     */
    READY = 4,
    /**
     * see failure_reason
     *
     * @generated from enum value: RECORDING_STATE_FAILED = 5;
     */
    FAILED = 5
}
/**
 * Describes the enum tank.thinktank.v1.RecordingState.
 */
export declare const RecordingStateSchema: GenEnum<RecordingState>;
/**
 * @generated from enum tank.thinktank.v1.TaskCandidateStatus
 */
export declare enum TaskCandidateStatus {
    /**
     * @generated from enum value: TASK_CANDIDATE_STATUS_UNSPECIFIED = 0;
     */
    UNSPECIFIED = 0,
    /**
     * waiting for every attendee to approve
     *
     * @generated from enum value: TASK_CANDIDATE_STATUS_PROPOSED = 1;
     */
    PROPOSED = 1,
    /**
     * every attendee approved; the task is being created
     *
     * @generated from enum value: TASK_CANDIDATE_STATUS_APPROVED = 2;
     */
    APPROVED = 2,
    /**
     * any attendee declined; nothing is created
     *
     * @generated from enum value: TASK_CANDIDATE_STATUS_DECLINED = 3;
     */
    DECLINED = 3,
    /**
     * a real task exists; task_id is set
     *
     * @generated from enum value: TASK_CANDIDATE_STATUS_CREATED = 4;
     */
    CREATED = 4
}
/**
 * Describes the enum tank.thinktank.v1.TaskCandidateStatus.
 */
export declare const TaskCandidateStatusSchema: GenEnum<TaskCandidateStatus>;
/**
 * @generated from enum tank.thinktank.v1.TaskCandidateDecision
 */
export declare enum TaskCandidateDecision {
    /**
     * @generated from enum value: TASK_CANDIDATE_DECISION_UNSPECIFIED = 0;
     */
    UNSPECIFIED = 0,
    /**
     * @generated from enum value: TASK_CANDIDATE_DECISION_APPROVE = 1;
     */
    APPROVE = 1,
    /**
     * @generated from enum value: TASK_CANDIDATE_DECISION_DECLINE = 2;
     */
    DECLINE = 2
}
/**
 * Describes the enum tank.thinktank.v1.TaskCandidateDecision.
 */
export declare const TaskCandidateDecisionSchema: GenEnum<TaskCandidateDecision>;
/**
 * @generated from service tank.thinktank.v1.ThinkTankService
 */
export declare const ThinkTankService: GenService<{
    /**
     * @generated from rpc tank.thinktank.v1.ThinkTankService.StartThinkTank
     */
    startThinkTank: {
        methodKind: "unary";
        input: typeof StartThinkTankRequestSchema;
        output: typeof StartThinkTankResponseSchema;
    };
    /**
     * @generated from rpc tank.thinktank.v1.ThinkTankService.JoinThinkTank
     */
    joinThinkTank: {
        methodKind: "unary";
        input: typeof JoinThinkTankRequestSchema;
        output: typeof JoinThinkTankResponseSchema;
    };
    /**
     * @generated from rpc tank.thinktank.v1.ThinkTankService.LeaveThinkTank
     */
    leaveThinkTank: {
        methodKind: "unary";
        input: typeof LeaveThinkTankRequestSchema;
        output: typeof LeaveThinkTankResponseSchema;
    };
    /**
     * @generated from rpc tank.thinktank.v1.ThinkTankService.EndThinkTank
     */
    endThinkTank: {
        methodKind: "unary";
        input: typeof EndThinkTankRequestSchema;
        output: typeof EndThinkTankResponseSchema;
    };
    /**
     * @generated from rpc tank.thinktank.v1.ThinkTankService.GetThinkTank
     */
    getThinkTank: {
        methodKind: "unary";
        input: typeof GetThinkTankRequestSchema;
        output: typeof GetThinkTankResponseSchema;
    };
    /**
     * @generated from rpc tank.thinktank.v1.ThinkTankService.GetActiveThinkTank
     */
    getActiveThinkTank: {
        methodKind: "unary";
        input: typeof GetActiveThinkTankRequestSchema;
        output: typeof GetActiveThinkTankResponseSchema;
    };
    /**
     * @generated from rpc tank.thinktank.v1.ThinkTankService.ListActiveThinkTanks
     */
    listActiveThinkTanks: {
        methodKind: "unary";
        input: typeof ListActiveThinkTanksRequestSchema;
        output: typeof ListActiveThinkTanksResponseSchema;
    };
    /**
     * @generated from rpc tank.thinktank.v1.ThinkTankService.SetParticipantState
     */
    setParticipantState: {
        methodKind: "unary";
        input: typeof SetParticipantStateRequestSchema;
        output: typeof SetParticipantStateResponseSchema;
    };
    /**
     * @generated from rpc tank.thinktank.v1.ThinkTankService.MuteParticipant
     */
    muteParticipant: {
        methodKind: "unary";
        input: typeof MuteParticipantRequestSchema;
        output: typeof MuteParticipantResponseSchema;
    };
    /**
     * @generated from rpc tank.thinktank.v1.ThinkTankService.RemoveParticipant
     */
    removeParticipant: {
        methodKind: "unary";
        input: typeof RemoveParticipantRequestSchema;
        output: typeof RemoveParticipantResponseSchema;
    };
    /**
     * @generated from rpc tank.thinktank.v1.ThinkTankService.SetLocked
     */
    setLocked: {
        methodKind: "unary";
        input: typeof SetLockedRequestSchema;
        output: typeof SetLockedResponseSchema;
    };
    /**
     * @generated from rpc tank.thinktank.v1.ThinkTankService.PromoteHost
     */
    promoteHost: {
        methodKind: "unary";
        input: typeof PromoteHostRequestSchema;
        output: typeof PromoteHostResponseSchema;
    };
    /**
     * @generated from rpc tank.thinktank.v1.ThinkTankService.GetEntitlement
     */
    getEntitlement: {
        methodKind: "unary";
        input: typeof GetEntitlementRequestSchema;
        output: typeof GetEntitlementResponseSchema;
    };
    /**
     * @generated from rpc tank.thinktank.v1.ThinkTankService.StartRecording
     */
    startRecording: {
        methodKind: "unary";
        input: typeof StartRecordingRequestSchema;
        output: typeof StartRecordingResponseSchema;
    };
    /**
     * @generated from rpc tank.thinktank.v1.ThinkTankService.StopRecording
     */
    stopRecording: {
        methodKind: "unary";
        input: typeof StopRecordingRequestSchema;
        output: typeof StopRecordingResponseSchema;
    };
    /**
     * @generated from rpc tank.thinktank.v1.ThinkTankService.GetRecording
     */
    getRecording: {
        methodKind: "unary";
        input: typeof GetRecordingRequestSchema;
        output: typeof GetRecordingResponseSchema;
    };
    /**
     * @generated from rpc tank.thinktank.v1.ThinkTankService.ListTranscript
     */
    listTranscript: {
        methodKind: "unary";
        input: typeof ListTranscriptRequestSchema;
        output: typeof ListTranscriptResponseSchema;
    };
    /**
     * @generated from rpc tank.thinktank.v1.ThinkTankService.ListTaskCandidates
     */
    listTaskCandidates: {
        methodKind: "unary";
        input: typeof ListTaskCandidatesRequestSchema;
        output: typeof ListTaskCandidatesResponseSchema;
    };
    /**
     * @generated from rpc tank.thinktank.v1.ThinkTankService.DecideTaskCandidate
     */
    decideTaskCandidate: {
        methodKind: "unary";
        input: typeof DecideTaskCandidateRequestSchema;
        output: typeof DecideTaskCandidateResponseSchema;
    };
    /**
     * @generated from rpc tank.thinktank.v1.ThinkTankService.SetNeural
     */
    setNeural: {
        methodKind: "unary";
        input: typeof SetNeuralRequestSchema;
        output: typeof SetNeuralResponseSchema;
    };
    /**
     * @generated from rpc tank.thinktank.v1.ThinkTankService.ScheduleThinkTank
     */
    scheduleThinkTank: {
        methodKind: "unary";
        input: typeof ScheduleThinkTankRequestSchema;
        output: typeof ScheduleThinkTankResponseSchema;
    };
    /**
     * @generated from rpc tank.thinktank.v1.ThinkTankService.ListScheduledThinkTanks
     */
    listScheduledThinkTanks: {
        methodKind: "unary";
        input: typeof ListScheduledThinkTanksRequestSchema;
        output: typeof ListScheduledThinkTanksResponseSchema;
    };
    /**
     * @generated from rpc tank.thinktank.v1.ThinkTankService.CancelScheduledThinkTank
     */
    cancelScheduledThinkTank: {
        methodKind: "unary";
        input: typeof CancelScheduledThinkTankRequestSchema;
        output: typeof CancelScheduledThinkTankResponseSchema;
    };
}>;

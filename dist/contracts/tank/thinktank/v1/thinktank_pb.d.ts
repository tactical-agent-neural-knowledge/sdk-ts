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
}>;

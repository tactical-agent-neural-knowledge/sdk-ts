import type { GenEnum, GenFile, GenMessage, GenService } from "@bufbuild/protobuf/codegenv1";
import type { Timestamp } from "@bufbuild/protobuf/wkt";
import type { Message } from "@bufbuild/protobuf";
/**
 * Describes the file tank/channel/v1/breakout.proto.
 */
export declare const file_tank_channel_v1_breakout: GenFile;
/**
 * One content type's share of the job, as its exporter reports it.
 *
 * @generated from message tank.channel.v1.BreakoutPart
 */
export type BreakoutPart = Message<"tank.channel.v1.BreakoutPart"> & {
    /**
     * messages | files | boards | tasks | pages | runs | ...
     *
     * @generated from field: string kind = 1;
     */
    kind: string;
    /**
     * @generated from field: int64 total = 2;
     */
    total: bigint;
    /**
     * @generated from field: int64 done = 3;
     */
    done: bigint;
};
/**
 * Describes the message tank.channel.v1.BreakoutPart.
 * Use `create(BreakoutPartSchema)` to create a new message.
 */
export declare const BreakoutPartSchema: GenMessage<BreakoutPart>;
/**
 * @generated from message tank.channel.v1.BreakoutJob
 */
export type BreakoutJob = Message<"tank.channel.v1.BreakoutJob"> & {
    /**
     * @generated from field: string id = 1;
     */
    id: string;
    /**
     * @generated from field: string channel_id = 2;
     */
    channelId: string;
    /**
     * @generated from field: string channel_name = 3;
     */
    channelName: string;
    /**
     * @generated from field: string source_workspace_id = 4;
     */
    sourceWorkspaceId: string;
    /**
     * @generated from field: string target_workspace_id = 5;
     */
    targetWorkspaceId: string;
    /**
     * @generated from field: string target_workspace_name = 6;
     */
    targetWorkspaceName: string;
    /**
     * @generated from field: tank.channel.v1.BreakoutMode mode = 7;
     */
    mode: BreakoutMode;
    /**
     * @generated from field: tank.channel.v1.BreakoutState state = 8;
     */
    state: BreakoutState;
    /**
     * @generated from field: string requested_by = 9;
     */
    requestedBy: string;
    /**
     * @generated from field: string approved_by = 10;
     */
    approvedBy: string;
    /**
     * Keep the source's channel connected to the new workspace afterwards.
     *
     * @generated from field: bool stay_connected = 11;
     */
    stayConnected: boolean;
    /**
     * @generated from field: repeated tank.channel.v1.BreakoutPart parts = 12;
     */
    parts: BreakoutPart[];
    /**
     * @generated from field: int64 bytes_total = 13;
     */
    bytesTotal: bigint;
    /**
     * @generated from field: int64 bytes_copied = 14;
     */
    bytesCopied: bigint;
    /**
     * Estimated cost of the copy in US cents (S3 requests within a region), shown before approval.
     *
     * @generated from field: int64 estimated_cost_cents = 15;
     */
    estimatedCostCents: bigint;
    /**
     * @generated from field: string error = 16;
     */
    error: string;
    /**
     * @generated from field: google.protobuf.Timestamp created_at = 17;
     */
    createdAt?: Timestamp;
    /**
     * @generated from field: google.protobuf.Timestamp started_at = 18;
     */
    startedAt?: Timestamp;
    /**
     * @generated from field: google.protobuf.Timestamp finished_at = 19;
     */
    finishedAt?: Timestamp;
};
/**
 * Describes the message tank.channel.v1.BreakoutJob.
 * Use `create(BreakoutJobSchema)` to create a new message.
 */
export declare const BreakoutJobSchema: GenMessage<BreakoutJob>;
/**
 * Start a breakout. A host admin's request is approved at once; a request from a connected
 * guest's admin waits for a host admin. target_workspace_id may be empty: a new workspace
 * named target_workspace_name is made with the requester as its owner.
 *
 * @generated from message tank.channel.v1.RequestBreakoutRequest
 */
export type RequestBreakoutRequest = Message<"tank.channel.v1.RequestBreakoutRequest"> & {
    /**
     * @generated from field: string channel_id = 1;
     */
    channelId: string;
    /**
     * @generated from field: tank.channel.v1.BreakoutMode mode = 2;
     */
    mode: BreakoutMode;
    /**
     * @generated from field: string target_workspace_id = 3;
     */
    targetWorkspaceId: string;
    /**
     * @generated from field: string target_workspace_name = 4;
     */
    targetWorkspaceName: string;
    /**
     * @generated from field: bool stay_connected = 5;
     */
    stayConnected: boolean;
};
/**
 * Describes the message tank.channel.v1.RequestBreakoutRequest.
 * Use `create(RequestBreakoutRequestSchema)` to create a new message.
 */
export declare const RequestBreakoutRequestSchema: GenMessage<RequestBreakoutRequest>;
/**
 * @generated from message tank.channel.v1.RequestBreakoutResponse
 */
export type RequestBreakoutResponse = Message<"tank.channel.v1.RequestBreakoutResponse"> & {
    /**
     * @generated from field: tank.channel.v1.BreakoutJob job = 1;
     */
    job?: BreakoutJob;
};
/**
 * Describes the message tank.channel.v1.RequestBreakoutResponse.
 * Use `create(RequestBreakoutResponseSchema)` to create a new message.
 */
export declare const RequestBreakoutResponseSchema: GenMessage<RequestBreakoutResponse>;
/**
 * What a breakout would carry, counted, with its cost, before anyone starts it.
 *
 * @generated from message tank.channel.v1.EstimateBreakoutRequest
 */
export type EstimateBreakoutRequest = Message<"tank.channel.v1.EstimateBreakoutRequest"> & {
    /**
     * @generated from field: string channel_id = 1;
     */
    channelId: string;
    /**
     * @generated from field: tank.channel.v1.BreakoutMode mode = 2;
     */
    mode: BreakoutMode;
};
/**
 * Describes the message tank.channel.v1.EstimateBreakoutRequest.
 * Use `create(EstimateBreakoutRequestSchema)` to create a new message.
 */
export declare const EstimateBreakoutRequestSchema: GenMessage<EstimateBreakoutRequest>;
/**
 * @generated from message tank.channel.v1.EstimateBreakoutResponse
 */
export type EstimateBreakoutResponse = Message<"tank.channel.v1.EstimateBreakoutResponse"> & {
    /**
     * @generated from field: repeated tank.channel.v1.BreakoutPart parts = 1;
     */
    parts: BreakoutPart[];
    /**
     * @generated from field: int64 bytes_total = 2;
     */
    bytesTotal: bigint;
    /**
     * @generated from field: int64 estimated_cost_cents = 3;
     */
    estimatedCostCents: bigint;
};
/**
 * Describes the message tank.channel.v1.EstimateBreakoutResponse.
 * Use `create(EstimateBreakoutResponseSchema)` to create a new message.
 */
export declare const EstimateBreakoutResponseSchema: GenMessage<EstimateBreakoutResponse>;
/**
 * @generated from message tank.channel.v1.DecideBreakoutRequest
 */
export type DecideBreakoutRequest = Message<"tank.channel.v1.DecideBreakoutRequest"> & {
    /**
     * @generated from field: string job_id = 1;
     */
    jobId: string;
    /**
     * @generated from field: bool approve = 2;
     */
    approve: boolean;
};
/**
 * Describes the message tank.channel.v1.DecideBreakoutRequest.
 * Use `create(DecideBreakoutRequestSchema)` to create a new message.
 */
export declare const DecideBreakoutRequestSchema: GenMessage<DecideBreakoutRequest>;
/**
 * @generated from message tank.channel.v1.DecideBreakoutResponse
 */
export type DecideBreakoutResponse = Message<"tank.channel.v1.DecideBreakoutResponse"> & {
    /**
     * @generated from field: tank.channel.v1.BreakoutJob job = 1;
     */
    job?: BreakoutJob;
};
/**
 * Describes the message tank.channel.v1.DecideBreakoutResponse.
 * Use `create(DecideBreakoutResponseSchema)` to create a new message.
 */
export declare const DecideBreakoutResponseSchema: GenMessage<DecideBreakoutResponse>;
/**
 * Cancel before the final switch; a job past it answers FailedPrecondition.
 *
 * @generated from message tank.channel.v1.CancelBreakoutRequest
 */
export type CancelBreakoutRequest = Message<"tank.channel.v1.CancelBreakoutRequest"> & {
    /**
     * @generated from field: string job_id = 1;
     */
    jobId: string;
};
/**
 * Describes the message tank.channel.v1.CancelBreakoutRequest.
 * Use `create(CancelBreakoutRequestSchema)` to create a new message.
 */
export declare const CancelBreakoutRequestSchema: GenMessage<CancelBreakoutRequest>;
/**
 * @generated from message tank.channel.v1.CancelBreakoutResponse
 */
export type CancelBreakoutResponse = Message<"tank.channel.v1.CancelBreakoutResponse"> & {
    /**
     * @generated from field: tank.channel.v1.BreakoutJob job = 1;
     */
    job?: BreakoutJob;
};
/**
 * Describes the message tank.channel.v1.CancelBreakoutResponse.
 * Use `create(CancelBreakoutResponseSchema)` to create a new message.
 */
export declare const CancelBreakoutResponseSchema: GenMessage<CancelBreakoutResponse>;
/**
 * @generated from message tank.channel.v1.GetBreakoutRequest
 */
export type GetBreakoutRequest = Message<"tank.channel.v1.GetBreakoutRequest"> & {
    /**
     * @generated from field: string job_id = 1;
     */
    jobId: string;
};
/**
 * Describes the message tank.channel.v1.GetBreakoutRequest.
 * Use `create(GetBreakoutRequestSchema)` to create a new message.
 */
export declare const GetBreakoutRequestSchema: GenMessage<GetBreakoutRequest>;
/**
 * @generated from message tank.channel.v1.GetBreakoutResponse
 */
export type GetBreakoutResponse = Message<"tank.channel.v1.GetBreakoutResponse"> & {
    /**
     * @generated from field: tank.channel.v1.BreakoutJob job = 1;
     */
    job?: BreakoutJob;
};
/**
 * Describes the message tank.channel.v1.GetBreakoutResponse.
 * Use `create(GetBreakoutResponseSchema)` to create a new message.
 */
export declare const GetBreakoutResponseSchema: GenMessage<GetBreakoutResponse>;
/**
 * Jobs touching the caller's workspace (as source or target), newest first.
 *
 * @generated from message tank.channel.v1.ListBreakoutsRequest
 */
export type ListBreakoutsRequest = Message<"tank.channel.v1.ListBreakoutsRequest"> & {
    /**
     * @generated from field: string workspace_id = 1;
     */
    workspaceId: string;
    /**
     * @generated from field: string channel_id = 2;
     */
    channelId: string;
};
/**
 * Describes the message tank.channel.v1.ListBreakoutsRequest.
 * Use `create(ListBreakoutsRequestSchema)` to create a new message.
 */
export declare const ListBreakoutsRequestSchema: GenMessage<ListBreakoutsRequest>;
/**
 * @generated from message tank.channel.v1.ListBreakoutsResponse
 */
export type ListBreakoutsResponse = Message<"tank.channel.v1.ListBreakoutsResponse"> & {
    /**
     * @generated from field: repeated tank.channel.v1.BreakoutJob jobs = 1;
     */
    jobs: BreakoutJob[];
};
/**
 * Describes the message tank.channel.v1.ListBreakoutsResponse.
 * Use `create(ListBreakoutsResponseSchema)` to create a new message.
 */
export declare const ListBreakoutsResponseSchema: GenMessage<ListBreakoutsResponse>;
/**
 * @generated from enum tank.channel.v1.BreakoutMode
 */
export declare enum BreakoutMode {
    /**
     * @generated from enum value: BREAKOUT_MODE_UNSPECIFIED = 0;
     */
    UNSPECIFIED = 0,
    /**
     * the channel leaves the host, which keeps a tombstone
     *
     * @generated from enum value: BREAKOUT_MODE_MOVE = 1;
     */
    MOVE = 1,
    /**
     * the target gets a full copy, the host keeps the original
     *
     * @generated from enum value: BREAKOUT_MODE_FORK = 2;
     */
    FORK = 2
}
/**
 * Describes the enum tank.channel.v1.BreakoutMode.
 */
export declare const BreakoutModeSchema: GenEnum<BreakoutMode>;
/**
 * @generated from enum tank.channel.v1.BreakoutState
 */
export declare enum BreakoutState {
    /**
     * @generated from enum value: BREAKOUT_STATE_UNSPECIFIED = 0;
     */
    UNSPECIFIED = 0,
    /**
     * a guest asked; waits for a host admin
     *
     * @generated from enum value: BREAKOUT_STATE_REQUESTED = 1;
     */
    REQUESTED = 1,
    /**
     * queued for the worker
     *
     * @generated from enum value: BREAKOUT_STATE_APPROVED = 2;
     */
    APPROVED = 2,
    /**
     * @generated from enum value: BREAKOUT_STATE_RUNNING = 3;
     */
    RUNNING = 3,
    /**
     * @generated from enum value: BREAKOUT_STATE_DONE = 4;
     */
    DONE = 4,
    /**
     * @generated from enum value: BREAKOUT_STATE_FAILED = 5;
     */
    FAILED = 5,
    /**
     * @generated from enum value: BREAKOUT_STATE_CANCELLED = 6;
     */
    CANCELLED = 6,
    /**
     * @generated from enum value: BREAKOUT_STATE_DECLINED = 7;
     */
    DECLINED = 7
}
/**
 * Describes the enum tank.channel.v1.BreakoutState.
 */
export declare const BreakoutStateSchema: GenEnum<BreakoutState>;
/**
 * @generated from service tank.channel.v1.ChannelBreakoutService
 */
export declare const ChannelBreakoutService: GenService<{
    /**
     * @generated from rpc tank.channel.v1.ChannelBreakoutService.EstimateBreakout
     */
    estimateBreakout: {
        methodKind: "unary";
        input: typeof EstimateBreakoutRequestSchema;
        output: typeof EstimateBreakoutResponseSchema;
    };
    /**
     * @generated from rpc tank.channel.v1.ChannelBreakoutService.RequestBreakout
     */
    requestBreakout: {
        methodKind: "unary";
        input: typeof RequestBreakoutRequestSchema;
        output: typeof RequestBreakoutResponseSchema;
    };
    /**
     * @generated from rpc tank.channel.v1.ChannelBreakoutService.DecideBreakout
     */
    decideBreakout: {
        methodKind: "unary";
        input: typeof DecideBreakoutRequestSchema;
        output: typeof DecideBreakoutResponseSchema;
    };
    /**
     * @generated from rpc tank.channel.v1.ChannelBreakoutService.CancelBreakout
     */
    cancelBreakout: {
        methodKind: "unary";
        input: typeof CancelBreakoutRequestSchema;
        output: typeof CancelBreakoutResponseSchema;
    };
    /**
     * @generated from rpc tank.channel.v1.ChannelBreakoutService.GetBreakout
     */
    getBreakout: {
        methodKind: "unary";
        input: typeof GetBreakoutRequestSchema;
        output: typeof GetBreakoutResponseSchema;
    };
    /**
     * @generated from rpc tank.channel.v1.ChannelBreakoutService.ListBreakouts
     */
    listBreakouts: {
        methodKind: "unary";
        input: typeof ListBreakoutsRequestSchema;
        output: typeof ListBreakoutsResponseSchema;
    };
}>;

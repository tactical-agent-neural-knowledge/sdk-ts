import type { GenEnum, GenFile, GenMessage, GenService } from "@bufbuild/protobuf/codegenv1";
import type { Message } from "@bufbuild/protobuf";
/**
 * Describes the file tank/vision/v1/vision.proto.
 */
export declare const file_tank_vision_v1_vision: GenFile;
/**
 * One part of the subject Neural named ("rider", "bicycle").
 *
 * @generated from message tank.vision.v1.SubjectPart
 */
export type SubjectPart = Message<"tank.vision.v1.SubjectPart"> & {
    /**
     * @generated from field: string name = 1;
     */
    name: string;
    /**
     * The part's box in the frame, 0..1 of the width and height: x, y, w, h.
     *
     * @generated from field: repeated float box = 2;
     */
    box: number[];
};
/**
 * Describes the message tank.vision.v1.SubjectPart.
 * Use `create(SubjectPartSchema)` to create a new message.
 */
export declare const SubjectPartSchema: GenMessage<SubjectPart>;
/**
 * What Neural read from a frame, checked by code before anything uses it.
 *
 * @generated from message tank.vision.v1.ReconstructParams
 */
export type ReconstructParams = Message<"tank.vision.v1.ReconstructParams"> & {
    /**
     * A short name for the object, used as its label ("Cyclist on a road bike").
     *
     * @generated from field: string subject = 1;
     */
    subject: string;
    /**
     * person | vehicle | animal | furniture | product | building | plant | other
     *
     * @generated from field: string category = 2;
     */
    category: string;
    /**
     * @generated from field: repeated tank.vision.v1.SubjectPart parts = 3;
     */
    parts: SubjectPart[];
    /**
     * The whole subject's box in the frame, 0..1: x, y, w, h. The cut-out starts from it.
     *
     * @generated from field: repeated float box = 4;
     */
    box: number[];
    /**
     * front | back | left | right | top | three_quarter
     *
     * @generated from field: string visible_side = 5;
     */
    visibleSide: string;
    /**
     * The subject's largest extent in the world, in metres, as a range Neural believes.
     *
     * @generated from field: float size_min_m = 6;
     */
    sizeMinM: number;
    /**
     * @generated from field: float size_max_m = 7;
     */
    sizeMaxM: number;
    /**
     * The axis that extent runs along: height | length | width.
     *
     * @generated from field: string size_axis = 8;
     */
    sizeAxis: string;
    /**
     * @generated from field: repeated string colours = 9;
     */
    colours: string[];
    /**
     * @generated from field: repeated string materials = 10;
     */
    materials: string[];
    /**
     * 0..1: how sure Neural is the hidden sides can be guessed from this view.
     *
     * @generated from field: float confidence = 11;
     */
    confidence: number;
    /**
     * What the reconstruction will have to invent ("the rider's back and the left crank").
     *
     * @generated from field: string guessed = 12;
     */
    guessed: string;
    /**
     * A short line for the person holding the camera ("Step to the side for the back wheel");
     * empty when the view is enough.
     *
     * @generated from field: string coach = 13;
     */
    coach: string;
};
/**
 * Describes the message tank.vision.v1.ReconstructParams.
 * Use `create(ReconstructParamsSchema)` to create a new message.
 */
export declare const ReconstructParamsSchema: GenMessage<ReconstructParams>;
/**
 * @generated from message tank.vision.v1.ReadFrameRequest
 */
export type ReadFrameRequest = Message<"tank.vision.v1.ReadFrameRequest"> & {
    /**
     * @generated from field: string workspace_id = 1;
     */
    workspaceId: string;
    /**
     * One JPEG frame, at most 2 MB.
     *
     * @generated from field: bytes frame_jpeg = 2;
     */
    frameJpeg: Uint8Array;
    /**
     * What the person said they want, if anything ("the cyclist").
     *
     * @generated from field: string hint = 3;
     */
    hint: string;
};
/**
 * Describes the message tank.vision.v1.ReadFrameRequest.
 * Use `create(ReadFrameRequestSchema)` to create a new message.
 */
export declare const ReadFrameRequestSchema: GenMessage<ReadFrameRequest>;
/**
 * @generated from message tank.vision.v1.ReadFrameResponse
 */
export type ReadFrameResponse = Message<"tank.vision.v1.ReadFrameResponse"> & {
    /**
     * @generated from field: tank.vision.v1.ReconstructParams params = 1;
     */
    params?: ReconstructParams;
    /**
     * Set when nothing in the frame can be made into an object.
     *
     * @generated from field: bool nothing_found = 2;
     */
    nothingFound: boolean;
};
/**
 * Describes the message tank.vision.v1.ReadFrameResponse.
 * Use `create(ReadFrameResponseSchema)` to create a new message.
 */
export declare const ReadFrameResponseSchema: GenMessage<ReadFrameResponse>;
/**
 * @generated from message tank.vision.v1.StartReconstructionRequest
 */
export type StartReconstructionRequest = Message<"tank.vision.v1.StartReconstructionRequest"> & {
    /**
     * @generated from field: string workspace_id = 1;
     */
    workspaceId: string;
    /**
     * The channel the outputs are filed in; empty files them in the person's own space.
     *
     * @generated from field: string channel_id = 2;
     */
    channelId: string;
    /**
     * @generated from field: tank.vision.v1.ReconstructMode mode = 3;
     */
    mode: ReconstructMode;
    /**
     * Uploaded pictures (single, multi) or one clip (video), from FilesService.
     *
     * @generated from field: repeated string file_ids = 4;
     */
    fileIds: string[];
    /**
     * Or frames sent inline, JPEG, at most 2 MB each and 24 in all.
     *
     * @generated from field: repeated bytes frames_jpeg = 5;
     */
    framesJpeg: Uint8Array[];
    /**
     * What the person asked for ("just the bike").
     *
     * @generated from field: string hint = 6;
     */
    hint: string;
    /**
     * Parameters a client already read with ReadFrame; empty has the server read them.
     *
     * @generated from field: tank.vision.v1.ReconstructParams params = 7;
     */
    params?: ReconstructParams;
};
/**
 * Describes the message tank.vision.v1.StartReconstructionRequest.
 * Use `create(StartReconstructionRequestSchema)` to create a new message.
 */
export declare const StartReconstructionRequestSchema: GenMessage<StartReconstructionRequest>;
/**
 * @generated from message tank.vision.v1.StartReconstructionResponse
 */
export type StartReconstructionResponse = Message<"tank.vision.v1.StartReconstructionResponse"> & {
    /**
     * @generated from field: tank.vision.v1.Reconstruction reconstruction = 1;
     */
    reconstruction?: Reconstruction;
};
/**
 * Describes the message tank.vision.v1.StartReconstructionResponse.
 * Use `create(StartReconstructionResponseSchema)` to create a new message.
 */
export declare const StartReconstructionResponseSchema: GenMessage<StartReconstructionResponse>;
/**
 * @generated from message tank.vision.v1.Reconstruction
 */
export type Reconstruction = Message<"tank.vision.v1.Reconstruction"> & {
    /**
     * @generated from field: string id = 1;
     */
    id: string;
    /**
     * @generated from field: string workspace_id = 2;
     */
    workspaceId: string;
    /**
     * @generated from field: tank.vision.v1.ReconstructMode mode = 3;
     */
    mode: ReconstructMode;
    /**
     * @generated from field: tank.vision.v1.ReconstructState state = 4;
     */
    state: ReconstructState;
    /**
     * 0..1 through the stages.
     *
     * @generated from field: float progress = 5;
     */
    progress: number;
    /**
     * @generated from field: tank.vision.v1.ReconstructParams params = 6;
     */
    params?: ReconstructParams;
    /**
     * The textured mesh, a GLB in FilesService; Blueprint's 3D editor opens it.
     *
     * @generated from field: string model_file_id = 7;
     */
    modelFileId: string;
    /**
     * The Gaussian splat (.ply) when the input had several views; empty otherwise.
     *
     * @generated from field: string splat_file_id = 8;
     */
    splatFileId: string;
    /**
     * A turntable of the result, a PNG strip of 8 views left to right.
     *
     * @generated from field: string preview_file_id = 9;
     */
    previewFileId: string;
    /**
     * The model's size in metres after scaling: x (width), y (height), z (depth).
     *
     * @generated from field: repeated float size_m = 10;
     */
    sizeM: number[];
    /**
     * @generated from field: int32 triangles = 11;
     */
    triangles: number;
    /**
     * Copy for the person when it failed, under 140 characters.
     *
     * @generated from field: string error = 12;
     */
    error: string;
    /**
     * @generated from field: string created_at = 13;
     */
    createdAt: string;
    /**
     * @generated from field: string finished_at = 14;
     */
    finishedAt: string;
    /**
     * Where PlaceOnBoard put it, once it has.
     *
     * @generated from field: string board_id = 15;
     */
    boardId: string;
    /**
     * @generated from field: string object_id = 16;
     */
    objectId: string;
};
/**
 * Describes the message tank.vision.v1.Reconstruction.
 * Use `create(ReconstructionSchema)` to create a new message.
 */
export declare const ReconstructionSchema: GenMessage<Reconstruction>;
/**
 * @generated from message tank.vision.v1.GetReconstructionRequest
 */
export type GetReconstructionRequest = Message<"tank.vision.v1.GetReconstructionRequest"> & {
    /**
     * @generated from field: string id = 1;
     */
    id: string;
};
/**
 * Describes the message tank.vision.v1.GetReconstructionRequest.
 * Use `create(GetReconstructionRequestSchema)` to create a new message.
 */
export declare const GetReconstructionRequestSchema: GenMessage<GetReconstructionRequest>;
/**
 * @generated from message tank.vision.v1.GetReconstructionResponse
 */
export type GetReconstructionResponse = Message<"tank.vision.v1.GetReconstructionResponse"> & {
    /**
     * @generated from field: tank.vision.v1.Reconstruction reconstruction = 1;
     */
    reconstruction?: Reconstruction;
};
/**
 * Describes the message tank.vision.v1.GetReconstructionResponse.
 * Use `create(GetReconstructionResponseSchema)` to create a new message.
 */
export declare const GetReconstructionResponseSchema: GenMessage<GetReconstructionResponse>;
/**
 * @generated from message tank.vision.v1.WatchReconstructionRequest
 */
export type WatchReconstructionRequest = Message<"tank.vision.v1.WatchReconstructionRequest"> & {
    /**
     * @generated from field: string id = 1;
     */
    id: string;
};
/**
 * Describes the message tank.vision.v1.WatchReconstructionRequest.
 * Use `create(WatchReconstructionRequestSchema)` to create a new message.
 */
export declare const WatchReconstructionRequestSchema: GenMessage<WatchReconstructionRequest>;
/**
 * @generated from message tank.vision.v1.WatchReconstructionResponse
 */
export type WatchReconstructionResponse = Message<"tank.vision.v1.WatchReconstructionResponse"> & {
    /**
     * @generated from field: tank.vision.v1.Reconstruction reconstruction = 1;
     */
    reconstruction?: Reconstruction;
};
/**
 * Describes the message tank.vision.v1.WatchReconstructionResponse.
 * Use `create(WatchReconstructionResponseSchema)` to create a new message.
 */
export declare const WatchReconstructionResponseSchema: GenMessage<WatchReconstructionResponse>;
/**
 * @generated from message tank.vision.v1.ListReconstructionsRequest
 */
export type ListReconstructionsRequest = Message<"tank.vision.v1.ListReconstructionsRequest"> & {
    /**
     * @generated from field: string workspace_id = 1;
     */
    workspaceId: string;
    /**
     * @generated from field: int32 limit = 2;
     */
    limit: number;
};
/**
 * Describes the message tank.vision.v1.ListReconstructionsRequest.
 * Use `create(ListReconstructionsRequestSchema)` to create a new message.
 */
export declare const ListReconstructionsRequestSchema: GenMessage<ListReconstructionsRequest>;
/**
 * @generated from message tank.vision.v1.ListReconstructionsResponse
 */
export type ListReconstructionsResponse = Message<"tank.vision.v1.ListReconstructionsResponse"> & {
    /**
     * @generated from field: repeated tank.vision.v1.Reconstruction reconstructions = 1;
     */
    reconstructions: Reconstruction[];
};
/**
 * Describes the message tank.vision.v1.ListReconstructionsResponse.
 * Use `create(ListReconstructionsResponseSchema)` to create a new message.
 */
export declare const ListReconstructionsResponseSchema: GenMessage<ListReconstructionsResponse>;
/**
 * @generated from message tank.vision.v1.PlaceOnBoardRequest
 */
export type PlaceOnBoardRequest = Message<"tank.vision.v1.PlaceOnBoardRequest"> & {
    /**
     * @generated from field: string id = 1;
     */
    id: string;
    /**
     * The board to place it on; empty uses the workspace's Workbench board for the person.
     *
     * @generated from field: string board_id = 2;
     */
    boardId: string;
    /**
     * Where on the board; zero places it right of everything already there.
     *
     * @generated from field: double x = 3;
     */
    x: number;
    /**
     * @generated from field: double y = 4;
     */
    y: number;
};
/**
 * Describes the message tank.vision.v1.PlaceOnBoardRequest.
 * Use `create(PlaceOnBoardRequestSchema)` to create a new message.
 */
export declare const PlaceOnBoardRequestSchema: GenMessage<PlaceOnBoardRequest>;
/**
 * @generated from message tank.vision.v1.PlaceOnBoardResponse
 */
export type PlaceOnBoardResponse = Message<"tank.vision.v1.PlaceOnBoardResponse"> & {
    /**
     * @generated from field: string board_id = 1;
     */
    boardId: string;
    /**
     * The frame holding the model, its turntable and its label.
     *
     * @generated from field: string frame_id = 2;
     */
    frameId: string;
    /**
     * The model object itself.
     *
     * @generated from field: string object_id = 3;
     */
    objectId: string;
};
/**
 * Describes the message tank.vision.v1.PlaceOnBoardResponse.
 * Use `create(PlaceOnBoardResponseSchema)` to create a new message.
 */
export declare const PlaceOnBoardResponseSchema: GenMessage<PlaceOnBoardResponse>;
/**
 * @generated from enum tank.vision.v1.ReconstructMode
 */
export declare enum ReconstructMode {
    /**
     * @generated from enum value: RECONSTRUCT_MODE_UNSPECIFIED = 0;
     */
    UNSPECIFIED = 0,
    /**
     * One picture: monocular reconstruction to a GLB.
     *
     * @generated from enum value: RECONSTRUCT_MODE_SINGLE = 1;
     */
    SINGLE = 1,
    /**
     * Several pictures of the same thing from around it.
     *
     * @generated from enum value: RECONSTRUCT_MODE_MULTI = 2;
     */
    MULTI = 2,
    /**
     * A short clip from a moving camera; frames are picked by code.
     *
     * @generated from enum value: RECONSTRUCT_MODE_VIDEO = 3;
     */
    VIDEO = 3
}
/**
 * Describes the enum tank.vision.v1.ReconstructMode.
 */
export declare const ReconstructModeSchema: GenEnum<ReconstructMode>;
/**
 * @generated from enum tank.vision.v1.ReconstructState
 */
export declare enum ReconstructState {
    /**
     * @generated from enum value: RECONSTRUCT_STATE_UNSPECIFIED = 0;
     */
    UNSPECIFIED = 0,
    /**
     * @generated from enum value: RECONSTRUCT_STATE_QUEUED = 1;
     */
    QUEUED = 1,
    /**
     * Neural is reading the frame
     *
     * @generated from enum value: RECONSTRUCT_STATE_READING = 2;
     */
    READING = 2,
    /**
     * the GPU was asleep
     *
     * @generated from enum value: RECONSTRUCT_STATE_WAKING = 3;
     */
    WAKING = 3,
    /**
     * cutting the subject out
     *
     * @generated from enum value: RECONSTRUCT_STATE_SEGMENTING = 4;
     */
    SEGMENTING = 4,
    /**
     * the shape and its texture
     *
     * @generated from enum value: RECONSTRUCT_STATE_BUILDING = 5;
     */
    BUILDING = 5,
    /**
     * scale, ground, size, turntable
     *
     * @generated from enum value: RECONSTRUCT_STATE_FINISHING = 6;
     */
    FINISHING = 6,
    /**
     * @generated from enum value: RECONSTRUCT_STATE_DONE = 7;
     */
    DONE = 7,
    /**
     * @generated from enum value: RECONSTRUCT_STATE_FAILED = 8;
     */
    FAILED = 8
}
/**
 * Describes the enum tank.vision.v1.ReconstructState.
 */
export declare const ReconstructStateSchema: GenEnum<ReconstructState>;
/**
 * @generated from service tank.vision.v1.ReconstructService
 */
export declare const ReconstructService: GenService<{
    /**
     * Neural's look at one frame, for the live camera's coaching line. Fast; no GPU job.
     *
     * @generated from rpc tank.vision.v1.ReconstructService.ReadFrame
     */
    readFrame: {
        methodKind: "unary";
        input: typeof ReadFrameRequestSchema;
        output: typeof ReadFrameResponseSchema;
    };
    /**
     * @generated from rpc tank.vision.v1.ReconstructService.StartReconstruction
     */
    startReconstruction: {
        methodKind: "unary";
        input: typeof StartReconstructionRequestSchema;
        output: typeof StartReconstructionResponseSchema;
    };
    /**
     * @generated from rpc tank.vision.v1.ReconstructService.GetReconstruction
     */
    getReconstruction: {
        methodKind: "unary";
        input: typeof GetReconstructionRequestSchema;
        output: typeof GetReconstructionResponseSchema;
    };
    /**
     * Every change of state until it is done or failed.
     *
     * @generated from rpc tank.vision.v1.ReconstructService.WatchReconstruction
     */
    watchReconstruction: {
        methodKind: "server_streaming";
        input: typeof WatchReconstructionRequestSchema;
        output: typeof WatchReconstructionResponseSchema;
    };
    /**
     * @generated from rpc tank.vision.v1.ReconstructService.ListReconstructions
     */
    listReconstructions: {
        methodKind: "unary";
        input: typeof ListReconstructionsRequestSchema;
        output: typeof ListReconstructionsResponseSchema;
    };
    /**
     * @generated from rpc tank.vision.v1.ReconstructService.PlaceOnBoard
     */
    placeOnBoard: {
        methodKind: "unary";
        input: typeof PlaceOnBoardRequestSchema;
        output: typeof PlaceOnBoardResponseSchema;
    };
}>;

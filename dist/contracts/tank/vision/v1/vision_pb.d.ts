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
    /**
     * Build the part closed: fill what shows through it in the cut-out (a disc wheel, a spoked
     * wheel, a mesh chair back), because a model built from one view cannot keep thin gaps.
     *
     * @generated from field: bool solid = 3;
     */
    solid: boolean;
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
    /**
     * How size_m was set: "estimated" (Neural's guess from the picture) or "calibrated" (a person
     * gave one real dimension and the model was rescaled to it).
     *
     * @generated from field: string scale_source = 17;
     */
    scaleSource: string;
    /**
     * The model's Keyframe item; every finished reconstruction is filed in Keyframe.
     *
     * @generated from field: string asset_id = 18;
     */
    assetId: string;
    /**
     * Measured on the mesh at its current scale, in SI units. Zero when not measured yet.
     *
     * @generated from field: double surface_m2 = 19;
     */
    surfaceM2: number;
    /**
     * The enclosed volume; zero when the mesh is not closed (watertight false).
     *
     * @generated from field: double volume_m3 = 20;
     */
    volumeM3: number;
    /**
     * @generated from field: bool watertight = 21;
     */
    watertight: boolean;
    /**
     * A quick model, the same shape with a lighter texture, ready seconds after the shape is
     * made and shown while the full model is still baking. Empty before then, and once the job
     * is done (model_file_id replaces it) or when the builder made none.
     *
     * @generated from field: string draft_model_file_id = 22;
     */
    draftModelFileId: string;
    /**
     * Neural's grader looked at the finished model beside its photo and would not call it a good
     * model of it: clients show it as a rough draft and offer a short video retry. False until it
     * is graded, and when it passes.
     *
     * @generated from field: bool rough = 23;
     */
    rough: boolean;
    /**
     * What the grader saw wrong, one short line for the person ("the wheels are blurred"). Empty
     * unless rough.
     *
     * @generated from field: string rough_note = 24;
     */
    roughNote: string;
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
 * Rescales the model so one of its dimensions is a real length a person knows. The model file,
 * size_m, surface and volume change; every later export uses the new scale.
 *
 * @generated from message tank.vision.v1.SetModelScaleRequest
 */
export type SetModelScaleRequest = Message<"tank.vision.v1.SetModelScaleRequest"> & {
    /**
     * @generated from field: string id = 1;
     */
    id: string;
    /**
     * "width" (x), "height" (y) or "depth" (z).
     *
     * @generated from field: string axis = 2;
     */
    axis: string;
    /**
     * @generated from field: double meters = 3;
     */
    meters: number;
};
/**
 * Describes the message tank.vision.v1.SetModelScaleRequest.
 * Use `create(SetModelScaleRequestSchema)` to create a new message.
 */
export declare const SetModelScaleRequestSchema: GenMessage<SetModelScaleRequest>;
/**
 * @generated from message tank.vision.v1.SetModelScaleResponse
 */
export type SetModelScaleResponse = Message<"tank.vision.v1.SetModelScaleResponse"> & {
    /**
     * @generated from field: tank.vision.v1.Reconstruction reconstruction = 1;
     */
    reconstruction?: Reconstruction;
};
/**
 * Describes the message tank.vision.v1.SetModelScaleResponse.
 * Use `create(SetModelScaleResponseSchema)` to create a new message.
 */
export declare const SetModelScaleResponseSchema: GenMessage<SetModelScaleResponse>;
/**
 * One format the server can write, with the words both apps show for it.
 *
 * @generated from message tank.vision.v1.ModelFormatInfo
 */
export type ModelFormatInfo = Message<"tank.vision.v1.ModelFormatInfo"> & {
    /**
     * @generated from field: tank.vision.v1.ModelFormat format = 1;
     */
    format: ModelFormat;
    /**
     * "STEP", "Watertight STL" …
     *
     * @generated from field: string label = 2;
     */
    label: string;
    /**
     * ".step", ".zip" …
     *
     * @generated from field: string extension = 3;
     */
    extension: string;
    /**
     * "CAD", "CFD and simulation", "3D and AR".
     *
     * @generated from field: string group = 4;
     */
    group: string;
    /**
     * One sentence: what opens it and what to know, under 140 characters.
     *
     * @generated from field: string note = 5;
     */
    note: string;
    /**
     * @generated from field: tank.vision.v1.LengthUnit default_unit = 6;
     */
    defaultUnit: LengthUnit;
};
/**
 * Describes the message tank.vision.v1.ModelFormatInfo.
 * Use `create(ModelFormatInfoSchema)` to create a new message.
 */
export declare const ModelFormatInfoSchema: GenMessage<ModelFormatInfo>;
/**
 * @generated from message tank.vision.v1.ListModelFormatsRequest
 */
export type ListModelFormatsRequest = Message<"tank.vision.v1.ListModelFormatsRequest"> & {};
/**
 * Describes the message tank.vision.v1.ListModelFormatsRequest.
 * Use `create(ListModelFormatsRequestSchema)` to create a new message.
 */
export declare const ListModelFormatsRequestSchema: GenMessage<ListModelFormatsRequest>;
/**
 * @generated from message tank.vision.v1.ListModelFormatsResponse
 */
export type ListModelFormatsResponse = Message<"tank.vision.v1.ListModelFormatsResponse"> & {
    /**
     * @generated from field: repeated tank.vision.v1.ModelFormatInfo formats = 1;
     */
    formats: ModelFormatInfo[];
};
/**
 * Describes the message tank.vision.v1.ListModelFormatsResponse.
 * Use `create(ListModelFormatsResponseSchema)` to create a new message.
 */
export declare const ListModelFormatsResponseSchema: GenMessage<ListModelFormatsResponse>;
/**
 * @generated from message tank.vision.v1.ModelExport
 */
export type ModelExport = Message<"tank.vision.v1.ModelExport"> & {
    /**
     * @generated from field: string id = 1;
     */
    id: string;
    /**
     * @generated from field: string reconstruction_id = 2;
     */
    reconstructionId: string;
    /**
     * @generated from field: tank.vision.v1.ModelFormat format = 3;
     */
    format: ModelFormat;
    /**
     * @generated from field: tank.vision.v1.LengthUnit unit = 4;
     */
    unit: LengthUnit;
    /**
     * @generated from field: tank.vision.v1.ModelExportState state = 5;
     */
    state: ModelExportState;
    /**
     * The written file in FilesService, once ready; download it with GetDownloadUrl.
     *
     * @generated from field: string file_id = 6;
     */
    fileId: string;
    /**
     * @generated from field: string file_name = 7;
     */
    fileName: string;
    /**
     * @generated from field: int64 bytes = 8;
     */
    bytes: bigint;
    /**
     * What changed on the way, in plain words ("Holes closed: 14", "Simplified to 40,000 triangles
     * for STEP"), for the person to read.
     *
     * @generated from field: repeated string notes = 9;
     */
    notes: string[];
    /**
     * Copy for the person when it failed, under 140 characters.
     *
     * @generated from field: string error = 10;
     */
    error: string;
};
/**
 * Describes the message tank.vision.v1.ModelExport.
 * Use `create(ModelExportSchema)` to create a new message.
 */
export declare const ModelExportSchema: GenMessage<ModelExport>;
/**
 * @generated from message tank.vision.v1.ExportModelRequest
 */
export type ExportModelRequest = Message<"tank.vision.v1.ExportModelRequest"> & {
    /**
     * @generated from field: string id = 1;
     */
    id: string;
    /**
     * @generated from field: tank.vision.v1.ModelFormat format = 2;
     */
    format: ModelFormat;
    /**
     * @generated from field: tank.vision.v1.LengthUnit unit = 3;
     */
    unit: LengthUnit;
};
/**
 * Describes the message tank.vision.v1.ExportModelRequest.
 * Use `create(ExportModelRequestSchema)` to create a new message.
 */
export declare const ExportModelRequestSchema: GenMessage<ExportModelRequest>;
/**
 * @generated from message tank.vision.v1.ExportModelResponse
 */
export type ExportModelResponse = Message<"tank.vision.v1.ExportModelResponse"> & {
    /**
     * @generated from field: tank.vision.v1.ModelExport export = 1;
     */
    export?: ModelExport;
};
/**
 * Describes the message tank.vision.v1.ExportModelResponse.
 * Use `create(ExportModelResponseSchema)` to create a new message.
 */
export declare const ExportModelResponseSchema: GenMessage<ExportModelResponse>;
/**
 * @generated from message tank.vision.v1.GetModelExportRequest
 */
export type GetModelExportRequest = Message<"tank.vision.v1.GetModelExportRequest"> & {
    /**
     * @generated from field: string id = 1;
     */
    id: string;
};
/**
 * Describes the message tank.vision.v1.GetModelExportRequest.
 * Use `create(GetModelExportRequestSchema)` to create a new message.
 */
export declare const GetModelExportRequestSchema: GenMessage<GetModelExportRequest>;
/**
 * @generated from message tank.vision.v1.GetModelExportResponse
 */
export type GetModelExportResponse = Message<"tank.vision.v1.GetModelExportResponse"> & {
    /**
     * @generated from field: tank.vision.v1.ModelExport export = 1;
     */
    export?: ModelExport;
};
/**
 * Describes the message tank.vision.v1.GetModelExportResponse.
 * Use `create(GetModelExportResponseSchema)` to create a new message.
 */
export declare const GetModelExportResponseSchema: GenMessage<GetModelExportResponse>;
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
     * the shape and its texture (draft_model_file_id once the shape is made)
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
 * @generated from enum tank.vision.v1.ModelFormat
 */
export declare enum ModelFormat {
    /**
     * @generated from enum value: MODEL_FORMAT_UNSPECIFIED = 0;
     */
    UNSPECIFIED = 0,
    /**
     * binary STL
     *
     * @generated from enum value: MODEL_FORMAT_STL = 1;
     */
    STL = 1,
    /**
     * @generated from enum value: MODEL_FORMAT_STL_ASCII = 2;
     */
    STL_ASCII = 2,
    /**
     * repaired, closed, outward normals: for CFD meshers
     *
     * @generated from enum value: MODEL_FORMAT_STL_WATERTIGHT = 3;
     */
    STL_WATERTIGHT = 3,
    /**
     * with its MTL and texture, zipped
     *
     * @generated from enum value: MODEL_FORMAT_OBJ = 4;
     */
    OBJ = 4,
    /**
     * @generated from enum value: MODEL_FORMAT_PLY = 5;
     */
    PLY = 5,
    /**
     * @generated from enum value: MODEL_FORMAT_GLB = 6;
     */
    GLB = 6,
    /**
     * .gltf with its buffers and textures, zipped
     *
     * @generated from enum value: MODEL_FORMAT_GLTF = 7;
     */
    GLTF = 7,
    /**
     * @generated from enum value: MODEL_FORMAT_FBX = 8;
     */
    FBX = 8,
    /**
     * @generated from enum value: MODEL_FORMAT_THREE_MF = 9;
     */
    THREE_MF = 9,
    /**
     * 3D faces
     *
     * @generated from enum value: MODEL_FORMAT_DXF = 10;
     */
    DXF = 10,
    /**
     * @generated from enum value: MODEL_FORMAT_USDZ = 11;
     */
    USDZ = 11,
    /**
     * legacy VTK polydata
     *
     * @generated from enum value: MODEL_FORMAT_VTK = 12;
     */
    VTK = 12,
    /**
     * faceted solid, not parametric
     *
     * @generated from enum value: MODEL_FORMAT_STEP = 13;
     */
    STEP = 13,
    /**
     * faceted surfaces, not parametric
     *
     * @generated from enum value: MODEL_FORMAT_IGES = 14;
     */
    IGES = 14,
    /**
     * @generated from enum value: MODEL_FORMAT_OFF = 15;
     */
    OFF = 15,
    /**
     * COLLADA
     *
     * @generated from enum value: MODEL_FORMAT_DAE = 16;
     */
    DAE = 16
}
/**
 * Describes the enum tank.vision.v1.ModelFormat.
 */
export declare const ModelFormatSchema: GenEnum<ModelFormat>;
/**
 * @generated from enum tank.vision.v1.LengthUnit
 */
export declare enum LengthUnit {
    /**
     * the format's convention: millimetres for CAD, metres otherwise
     *
     * @generated from enum value: LENGTH_UNIT_UNSPECIFIED = 0;
     */
    UNSPECIFIED = 0,
    /**
     * @generated from enum value: LENGTH_UNIT_M = 1;
     */
    M = 1,
    /**
     * @generated from enum value: LENGTH_UNIT_CM = 2;
     */
    CM = 2,
    /**
     * @generated from enum value: LENGTH_UNIT_MM = 3;
     */
    MM = 3,
    /**
     * @generated from enum value: LENGTH_UNIT_IN = 4;
     */
    IN = 4,
    /**
     * @generated from enum value: LENGTH_UNIT_FT = 5;
     */
    FT = 5
}
/**
 * Describes the enum tank.vision.v1.LengthUnit.
 */
export declare const LengthUnitSchema: GenEnum<LengthUnit>;
/**
 * @generated from enum tank.vision.v1.ModelExportState
 */
export declare enum ModelExportState {
    /**
     * @generated from enum value: MODEL_EXPORT_STATE_UNSPECIFIED = 0;
     */
    UNSPECIFIED = 0,
    /**
     * @generated from enum value: MODEL_EXPORT_STATE_WORKING = 1;
     */
    WORKING = 1,
    /**
     * @generated from enum value: MODEL_EXPORT_STATE_READY = 2;
     */
    READY = 2,
    /**
     * @generated from enum value: MODEL_EXPORT_STATE_FAILED = 3;
     */
    FAILED = 3
}
/**
 * Describes the enum tank.vision.v1.ModelExportState.
 */
export declare const ModelExportStateSchema: GenEnum<ModelExportState>;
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
    /**
     * @generated from rpc tank.vision.v1.ReconstructService.SetModelScale
     */
    setModelScale: {
        methodKind: "unary";
        input: typeof SetModelScaleRequestSchema;
        output: typeof SetModelScaleResponseSchema;
    };
    /**
     * @generated from rpc tank.vision.v1.ReconstructService.ListModelFormats
     */
    listModelFormats: {
        methodKind: "unary";
        input: typeof ListModelFormatsRequestSchema;
        output: typeof ListModelFormatsResponseSchema;
    };
    /**
     * Starts writing the model in one format; poll GetModelExport until ready or failed.
     *
     * @generated from rpc tank.vision.v1.ReconstructService.ExportModel
     */
    exportModel: {
        methodKind: "unary";
        input: typeof ExportModelRequestSchema;
        output: typeof ExportModelResponseSchema;
    };
    /**
     * @generated from rpc tank.vision.v1.ReconstructService.GetModelExport
     */
    getModelExport: {
        methodKind: "unary";
        input: typeof GetModelExportRequestSchema;
        output: typeof GetModelExportResponseSchema;
    };
}>;

import type { GenEnum, GenFile, GenMessage, GenService } from "@bufbuild/protobuf/codegenv1";
import type { Timestamp } from "@bufbuild/protobuf/wkt";
import type { File } from "./files_pb.js";
import type { Message } from "@bufbuild/protobuf";
/**
 * Describes the file tank/files/v1/media.proto.
 */
export declare const file_tank_files_v1_media: GenFile;
/**
 * @generated from message tank.files.v1.CreateMediaUploadRequest
 */
export type CreateMediaUploadRequest = Message<"tank.files.v1.CreateMediaUploadRequest"> & {
    /**
     * @generated from field: string workspace_id = 1;
     */
    workspaceId: string;
    /**
     * @generated from field: string channel_id = 2;
     */
    channelId: string;
    /**
     * @generated from field: string name = 3;
     */
    name: string;
    /**
     * @generated from field: string mime = 4;
     */
    mime: string;
    /**
     * @generated from field: int64 size = 5;
     */
    size: bigint;
    /**
     * A folder upload keeps its relative path, so the library can keep the structure as collections.
     *
     * @generated from field: string relative_path = 6;
     */
    relativePath: string;
    /**
     * The still of a Live Photo this upload is the motion clip of: the clip is kept with that
     * still's library entry instead of becoming one of its own.
     *
     * @generated from field: string live_photo_of_file_id = 7;
     */
    livePhotoOfFileId: string;
};
/**
 * Describes the message tank.files.v1.CreateMediaUploadRequest.
 * Use `create(CreateMediaUploadRequestSchema)` to create a new message.
 */
export declare const CreateMediaUploadRequestSchema: GenMessage<CreateMediaUploadRequest>;
/**
 * @generated from message tank.files.v1.CreateMediaUploadResponse
 */
export type CreateMediaUploadResponse = Message<"tank.files.v1.CreateMediaUploadResponse"> & {
    /**
     * @generated from field: tank.files.v1.File file = 1;
     */
    file?: File;
    /**
     * @generated from field: string upload_id = 2;
     */
    uploadId: string;
    /**
     * @generated from field: int64 part_size = 3;
     */
    partSize: bigint;
    /**
     * @generated from field: int32 part_count = 4;
     */
    partCount: number;
};
/**
 * Describes the message tank.files.v1.CreateMediaUploadResponse.
 * Use `create(CreateMediaUploadResponseSchema)` to create a new message.
 */
export declare const CreateMediaUploadResponseSchema: GenMessage<CreateMediaUploadResponse>;
/**
 * Presigned URLs for the parts still to send, numbered from 1. A client asks in batches
 * rather than for every part of a 5 TB file at once.
 *
 * @generated from message tank.files.v1.SignMediaPartsRequest
 */
export type SignMediaPartsRequest = Message<"tank.files.v1.SignMediaPartsRequest"> & {
    /**
     * @generated from field: string file_id = 1;
     */
    fileId: string;
    /**
     * @generated from field: string upload_id = 2;
     */
    uploadId: string;
    /**
     * @generated from field: repeated int32 part_numbers = 3;
     */
    partNumbers: number[];
};
/**
 * Describes the message tank.files.v1.SignMediaPartsRequest.
 * Use `create(SignMediaPartsRequestSchema)` to create a new message.
 */
export declare const SignMediaPartsRequestSchema: GenMessage<SignMediaPartsRequest>;
/**
 * @generated from message tank.files.v1.SignMediaPartsResponse
 */
export type SignMediaPartsResponse = Message<"tank.files.v1.SignMediaPartsResponse"> & {
    /**
     * @generated from field: map<int32, string> part_urls = 1;
     */
    partUrls: {
        [key: number]: string;
    };
    /**
     * @generated from field: google.protobuf.Timestamp expires_at = 2;
     */
    expiresAt?: Timestamp;
};
/**
 * Describes the message tank.files.v1.SignMediaPartsResponse.
 * Use `create(SignMediaPartsResponseSchema)` to create a new message.
 */
export declare const SignMediaPartsResponseSchema: GenMessage<SignMediaPartsResponse>;
/**
 * @generated from message tank.files.v1.UploadedPart
 */
export type UploadedPart = Message<"tank.files.v1.UploadedPart"> & {
    /**
     * @generated from field: int32 part_number = 1;
     */
    partNumber: number;
    /**
     * @generated from field: string etag = 2;
     */
    etag: string;
    /**
     * @generated from field: int64 size = 3;
     */
    size: bigint;
};
/**
 * Describes the message tank.files.v1.UploadedPart.
 * Use `create(UploadedPartSchema)` to create a new message.
 */
export declare const UploadedPartSchema: GenMessage<UploadedPart>;
/**
 * A client that comes back (a reload, another day) learns which parts arrived.
 *
 * @generated from message tank.files.v1.RecordMediaPartRequest
 */
export type RecordMediaPartRequest = Message<"tank.files.v1.RecordMediaPartRequest"> & {
    /**
     * @generated from field: string file_id = 1;
     */
    fileId: string;
    /**
     * @generated from field: string upload_id = 2;
     */
    uploadId: string;
    /**
     * @generated from field: tank.files.v1.UploadedPart part = 3;
     */
    part?: UploadedPart;
};
/**
 * Describes the message tank.files.v1.RecordMediaPartRequest.
 * Use `create(RecordMediaPartRequestSchema)` to create a new message.
 */
export declare const RecordMediaPartRequestSchema: GenMessage<RecordMediaPartRequest>;
/**
 * @generated from message tank.files.v1.RecordMediaPartResponse
 */
export type RecordMediaPartResponse = Message<"tank.files.v1.RecordMediaPartResponse"> & {
    /**
     * @generated from field: int64 bytes_received = 1;
     */
    bytesReceived: bigint;
};
/**
 * Describes the message tank.files.v1.RecordMediaPartResponse.
 * Use `create(RecordMediaPartResponseSchema)` to create a new message.
 */
export declare const RecordMediaPartResponseSchema: GenMessage<RecordMediaPartResponse>;
/**
 * @generated from message tank.files.v1.GetMediaUploadRequest
 */
export type GetMediaUploadRequest = Message<"tank.files.v1.GetMediaUploadRequest"> & {
    /**
     * @generated from field: string file_id = 1;
     */
    fileId: string;
};
/**
 * Describes the message tank.files.v1.GetMediaUploadRequest.
 * Use `create(GetMediaUploadRequestSchema)` to create a new message.
 */
export declare const GetMediaUploadRequestSchema: GenMessage<GetMediaUploadRequest>;
/**
 * @generated from message tank.files.v1.GetMediaUploadResponse
 */
export type GetMediaUploadResponse = Message<"tank.files.v1.GetMediaUploadResponse"> & {
    /**
     * @generated from field: tank.files.v1.File file = 1;
     */
    file?: File;
    /**
     * @generated from field: string upload_id = 2;
     */
    uploadId: string;
    /**
     * @generated from field: int64 part_size = 3;
     */
    partSize: bigint;
    /**
     * @generated from field: int32 part_count = 4;
     */
    partCount: number;
    /**
     * @generated from field: repeated tank.files.v1.UploadedPart parts = 5;
     */
    parts: UploadedPart[];
    /**
     * @generated from field: int64 bytes_received = 6;
     */
    bytesReceived: bigint;
};
/**
 * Describes the message tank.files.v1.GetMediaUploadResponse.
 * Use `create(GetMediaUploadResponseSchema)` to create a new message.
 */
export declare const GetMediaUploadResponseSchema: GenMessage<GetMediaUploadResponse>;
/**
 * The caller's uploads that are not finished, so the uploader can offer to resume them.
 *
 * @generated from message tank.files.v1.ListMediaUploadsRequest
 */
export type ListMediaUploadsRequest = Message<"tank.files.v1.ListMediaUploadsRequest"> & {
    /**
     * @generated from field: string workspace_id = 1;
     */
    workspaceId: string;
};
/**
 * Describes the message tank.files.v1.ListMediaUploadsRequest.
 * Use `create(ListMediaUploadsRequestSchema)` to create a new message.
 */
export declare const ListMediaUploadsRequestSchema: GenMessage<ListMediaUploadsRequest>;
/**
 * @generated from message tank.files.v1.ListMediaUploadsResponse
 */
export type ListMediaUploadsResponse = Message<"tank.files.v1.ListMediaUploadsResponse"> & {
    /**
     * @generated from field: repeated tank.files.v1.GetMediaUploadResponse uploads = 1;
     */
    uploads: GetMediaUploadResponse[];
};
/**
 * Describes the message tank.files.v1.ListMediaUploadsResponse.
 * Use `create(ListMediaUploadsResponseSchema)` to create a new message.
 */
export declare const ListMediaUploadsResponseSchema: GenMessage<ListMediaUploadsResponse>;
/**
 * @generated from message tank.files.v1.CompleteMediaUploadRequest
 */
export type CompleteMediaUploadRequest = Message<"tank.files.v1.CompleteMediaUploadRequest"> & {
    /**
     * @generated from field: string file_id = 1;
     */
    fileId: string;
    /**
     * @generated from field: string upload_id = 2;
     */
    uploadId: string;
};
/**
 * Describes the message tank.files.v1.CompleteMediaUploadRequest.
 * Use `create(CompleteMediaUploadRequestSchema)` to create a new message.
 */
export declare const CompleteMediaUploadRequestSchema: GenMessage<CompleteMediaUploadRequest>;
/**
 * @generated from message tank.files.v1.CompleteMediaUploadResponse
 */
export type CompleteMediaUploadResponse = Message<"tank.files.v1.CompleteMediaUploadResponse"> & {
    /**
     * @generated from field: tank.files.v1.File file = 1;
     */
    file?: File;
};
/**
 * Describes the message tank.files.v1.CompleteMediaUploadResponse.
 * Use `create(CompleteMediaUploadResponseSchema)` to create a new message.
 */
export declare const CompleteMediaUploadResponseSchema: GenMessage<CompleteMediaUploadResponse>;
/**
 * @generated from message tank.files.v1.AbortMediaUploadRequest
 */
export type AbortMediaUploadRequest = Message<"tank.files.v1.AbortMediaUploadRequest"> & {
    /**
     * @generated from field: string file_id = 1;
     */
    fileId: string;
    /**
     * @generated from field: string upload_id = 2;
     */
    uploadId: string;
};
/**
 * Describes the message tank.files.v1.AbortMediaUploadRequest.
 * Use `create(AbortMediaUploadRequestSchema)` to create a new message.
 */
export declare const AbortMediaUploadRequestSchema: GenMessage<AbortMediaUploadRequest>;
/**
 * @generated from message tank.files.v1.AbortMediaUploadResponse
 */
export type AbortMediaUploadResponse = Message<"tank.files.v1.AbortMediaUploadResponse"> & {};
/**
 * Describes the message tank.files.v1.AbortMediaUploadResponse.
 * Use `create(AbortMediaUploadResponseSchema)` to create a new message.
 */
export declare const AbortMediaUploadResponseSchema: GenMessage<AbortMediaUploadResponse>;
/**
 * Bring an archived master back to the standard tier for days days.
 *
 * @generated from message tank.files.v1.RestoreMediaRequest
 */
export type RestoreMediaRequest = Message<"tank.files.v1.RestoreMediaRequest"> & {
    /**
     * @generated from field: string file_id = 1;
     */
    fileId: string;
    /**
     * @generated from field: int32 days = 2;
     */
    days: number;
};
/**
 * Describes the message tank.files.v1.RestoreMediaRequest.
 * Use `create(RestoreMediaRequestSchema)` to create a new message.
 */
export declare const RestoreMediaRequestSchema: GenMessage<RestoreMediaRequest>;
/**
 * @generated from message tank.files.v1.RestoreMediaResponse
 */
export type RestoreMediaResponse = Message<"tank.files.v1.RestoreMediaResponse"> & {
    /**
     * When S3 says the copy will be readable; empty when it already is.
     *
     * @generated from field: google.protobuf.Timestamp ready_at = 1;
     */
    readyAt?: Timestamp;
};
/**
 * Describes the message tank.files.v1.RestoreMediaResponse.
 * Use `create(RestoreMediaResponseSchema)` to create a new message.
 */
export declare const RestoreMediaResponseSchema: GenMessage<RestoreMediaResponse>;
/**
 * @generated from message tank.files.v1.ArchiveMediaRequest
 */
export type ArchiveMediaRequest = Message<"tank.files.v1.ArchiveMediaRequest"> & {
    /**
     * @generated from field: string file_id = 1;
     */
    fileId: string;
};
/**
 * Describes the message tank.files.v1.ArchiveMediaRequest.
 * Use `create(ArchiveMediaRequestSchema)` to create a new message.
 */
export declare const ArchiveMediaRequestSchema: GenMessage<ArchiveMediaRequest>;
/**
 * @generated from message tank.files.v1.ArchiveMediaResponse
 */
export type ArchiveMediaResponse = Message<"tank.files.v1.ArchiveMediaResponse"> & {};
/**
 * Describes the message tank.files.v1.ArchiveMediaResponse.
 * Use `create(ArchiveMediaResponseSchema)` to create a new message.
 */
export declare const ArchiveMediaResponseSchema: GenMessage<ArchiveMediaResponse>;
/**
 * @generated from message tank.files.v1.StorageTierUsage
 */
export type StorageTierUsage = Message<"tank.files.v1.StorageTierUsage"> & {
    /**
     * @generated from field: tank.files.v1.StorageTier tier = 1;
     */
    tier: StorageTier;
    /**
     * @generated from field: int64 bytes = 2;
     */
    bytes: bigint;
};
/**
 * Describes the message tank.files.v1.StorageTierUsage.
 * Use `create(StorageTierUsageSchema)` to create a new message.
 */
export declare const StorageTierUsageSchema: GenMessage<StorageTierUsage>;
/**
 * @generated from message tank.files.v1.GetStorageUsageRequest
 */
export type GetStorageUsageRequest = Message<"tank.files.v1.GetStorageUsageRequest"> & {
    /**
     * @generated from field: string workspace_id = 1;
     */
    workspaceId: string;
};
/**
 * Describes the message tank.files.v1.GetStorageUsageRequest.
 * Use `create(GetStorageUsageRequestSchema)` to create a new message.
 */
export declare const GetStorageUsageRequestSchema: GenMessage<GetStorageUsageRequest>;
/**
 * @generated from message tank.files.v1.GetStorageUsageResponse
 */
export type GetStorageUsageResponse = Message<"tank.files.v1.GetStorageUsageResponse"> & {
    /**
     * @generated from field: repeated tank.files.v1.StorageTierUsage tiers = 1;
     */
    tiers: StorageTierUsage[];
    /**
     * @generated from field: int64 bytes_total = 2;
     */
    bytesTotal: bigint;
    /**
     * 0 when the workspace's plan sets no limit.
     *
     * @generated from field: int64 quota_bytes = 3;
     */
    quotaBytes: bigint;
    /**
     * Bytes delivered (downloads and playback) this calendar month.
     *
     * @generated from field: int64 egress_bytes_month = 4;
     */
    egressBytesMonth: bigint;
    /**
     * @generated from field: google.protobuf.Timestamp as_of = 5;
     */
    asOf?: Timestamp;
    /**
     * Bytes above quota_bytes this month, which the plan bills as overage.
     *
     * @generated from field: int64 overage_bytes = 6;
     */
    overageBytes: bigint;
    /**
     * The Neural video add-on this calendar month: what was used, what the plan includes and the cap.
     *
     * @generated from field: tank.files.v1.NeuralVideoUsage neural_video = 7;
     */
    neuralVideo?: NeuralVideoUsage;
};
/**
 * Describes the message tank.files.v1.GetStorageUsageResponse.
 * Use `create(GetStorageUsageResponseSchema)` to create a new message.
 */
export declare const GetStorageUsageResponseSchema: GenMessage<GetStorageUsageResponse>;
/**
 * Neural video use this calendar month; cents are past the allowance, at the add-on's prices.
 *
 * @generated from message tank.files.v1.NeuralVideoUsage
 */
export type NeuralVideoUsage = Message<"tank.files.v1.NeuralVideoUsage"> & {
    /**
     * @generated from field: int64 footage_ms = 1;
     */
    footageMs: bigint;
    /**
     * @generated from field: int64 included_footage_ms = 2;
     */
    includedFootageMs: bigint;
    /**
     * @generated from field: int64 render_ms = 3;
     */
    renderMs: bigint;
    /**
     * @generated from field: int64 included_render_ms = 4;
     */
    includedRenderMs: bigint;
    /**
     * @generated from field: int64 ordered_cuts = 5;
     */
    orderedCuts: bigint;
    /**
     * @generated from field: int64 included_ordered_cuts = 6;
     */
    includedOrderedCuts: bigint;
    /**
     * @generated from field: int64 charged_cents = 7;
     */
    chargedCents: bigint;
    /**
     * The monthly spend cap; Neural video stops once charged_cents reaches it. 0 stops it past the allowance.
     *
     * @generated from field: int64 cap_cents = 8;
     */
    capCents: bigint;
    /**
     * Whether the caller may change the cap (owners and admins).
     *
     * @generated from field: bool can_set_cap = 9;
     */
    canSetCap: boolean;
};
/**
 * Describes the message tank.files.v1.NeuralVideoUsage.
 * Use `create(NeuralVideoUsageSchema)` to create a new message.
 */
export declare const NeuralVideoUsageSchema: GenMessage<NeuralVideoUsage>;
/**
 * Sets the workspace's monthly cap on Neural video spend; owners and admins only.
 *
 * @generated from message tank.files.v1.SetNeuralVideoCapRequest
 */
export type SetNeuralVideoCapRequest = Message<"tank.files.v1.SetNeuralVideoCapRequest"> & {
    /**
     * @generated from field: string workspace_id = 1;
     */
    workspaceId: string;
    /**
     * @generated from field: int64 cap_cents = 2;
     */
    capCents: bigint;
};
/**
 * Describes the message tank.files.v1.SetNeuralVideoCapRequest.
 * Use `create(SetNeuralVideoCapRequestSchema)` to create a new message.
 */
export declare const SetNeuralVideoCapRequestSchema: GenMessage<SetNeuralVideoCapRequest>;
/**
 * @generated from message tank.files.v1.SetNeuralVideoCapResponse
 */
export type SetNeuralVideoCapResponse = Message<"tank.files.v1.SetNeuralVideoCapResponse"> & {
    /**
     * @generated from field: tank.files.v1.NeuralVideoUsage neural_video = 1;
     */
    neuralVideo?: NeuralVideoUsage;
};
/**
 * Describes the message tank.files.v1.SetNeuralVideoCapResponse.
 * Use `create(SetNeuralVideoCapResponseSchema)` to create a new message.
 */
export declare const SetNeuralVideoCapResponseSchema: GenMessage<SetNeuralVideoCapResponse>;
/**
 * Playback of a video's HLS proxy through the signed CDN, for someone who may read the file.
 *
 * @generated from message tank.files.v1.GetPlaybackRequest
 */
export type GetPlaybackRequest = Message<"tank.files.v1.GetPlaybackRequest"> & {
    /**
     * @generated from field: string file_id = 1;
     */
    fileId: string;
    /**
     * "hls" (default) or "proxy" (the low-res MP4 the editor cuts on).
     *
     * @generated from field: string rendition = 2;
     */
    rendition: string;
};
/**
 * Describes the message tank.files.v1.GetPlaybackRequest.
 * Use `create(GetPlaybackRequestSchema)` to create a new message.
 */
export declare const GetPlaybackRequestSchema: GenMessage<GetPlaybackRequest>;
/**
 * @generated from message tank.files.v1.GetPlaybackResponse
 */
export type GetPlaybackResponse = Message<"tank.files.v1.GetPlaybackResponse"> & {
    /**
     * @generated from field: string url = 1;
     */
    url: string;
    /**
     * @generated from field: string poster_url = 2;
     */
    posterUrl: string;
    /**
     * A sprite of evenly spaced frames for scrubbing, with how many and how far apart.
     *
     * @generated from field: string thumbnail_strip_url = 3;
     */
    thumbnailStripUrl: string;
    /**
     * @generated from field: int32 strip_frames = 4;
     */
    stripFrames: number;
    /**
     * @generated from field: int64 strip_interval_ms = 5;
     */
    stripIntervalMs: bigint;
    /**
     * @generated from field: google.protobuf.Timestamp expires_at = 6;
     */
    expiresAt?: Timestamp;
    /**
     * "pending", "ready" or "failed": the proxies come from the transcode worker after upload.
     *
     * @generated from field: string state = 7;
     */
    state: string;
};
/**
 * Describes the message tank.files.v1.GetPlaybackResponse.
 * Use `create(GetPlaybackResponseSchema)` to create a new message.
 */
export declare const GetPlaybackResponseSchema: GenMessage<GetPlaybackResponse>;
/**
 * @generated from enum tank.files.v1.StorageTier
 */
export declare enum StorageTier {
    /**
     * @generated from enum value: STORAGE_TIER_UNSPECIFIED = 0;
     */
    UNSPECIFIED = 0,
    /**
     * Intelligent-Tiering, readable at once
     *
     * @generated from enum value: STORAGE_TIER_STANDARD = 1;
     */
    STANDARD = 1,
    /**
     * Glacier: masters nobody needs this month; restored on request
     *
     * @generated from enum value: STORAGE_TIER_ARCHIVE = 2;
     */
    ARCHIVE = 2,
    /**
     * playback and editing copies TANK made
     *
     * @generated from enum value: STORAGE_TIER_PROXY = 3;
     */
    PROXY = 3
}
/**
 * Describes the enum tank.files.v1.StorageTier.
 */
export declare const StorageTierSchema: GenEnum<StorageTier>;
/**
 * @generated from service tank.files.v1.MediaService
 */
export declare const MediaService: GenService<{
    /**
     * @generated from rpc tank.files.v1.MediaService.CreateMediaUpload
     */
    createMediaUpload: {
        methodKind: "unary";
        input: typeof CreateMediaUploadRequestSchema;
        output: typeof CreateMediaUploadResponseSchema;
    };
    /**
     * @generated from rpc tank.files.v1.MediaService.SignMediaParts
     */
    signMediaParts: {
        methodKind: "unary";
        input: typeof SignMediaPartsRequestSchema;
        output: typeof SignMediaPartsResponseSchema;
    };
    /**
     * @generated from rpc tank.files.v1.MediaService.RecordMediaPart
     */
    recordMediaPart: {
        methodKind: "unary";
        input: typeof RecordMediaPartRequestSchema;
        output: typeof RecordMediaPartResponseSchema;
    };
    /**
     * @generated from rpc tank.files.v1.MediaService.GetMediaUpload
     */
    getMediaUpload: {
        methodKind: "unary";
        input: typeof GetMediaUploadRequestSchema;
        output: typeof GetMediaUploadResponseSchema;
    };
    /**
     * @generated from rpc tank.files.v1.MediaService.ListMediaUploads
     */
    listMediaUploads: {
        methodKind: "unary";
        input: typeof ListMediaUploadsRequestSchema;
        output: typeof ListMediaUploadsResponseSchema;
    };
    /**
     * @generated from rpc tank.files.v1.MediaService.CompleteMediaUpload
     */
    completeMediaUpload: {
        methodKind: "unary";
        input: typeof CompleteMediaUploadRequestSchema;
        output: typeof CompleteMediaUploadResponseSchema;
    };
    /**
     * @generated from rpc tank.files.v1.MediaService.AbortMediaUpload
     */
    abortMediaUpload: {
        methodKind: "unary";
        input: typeof AbortMediaUploadRequestSchema;
        output: typeof AbortMediaUploadResponseSchema;
    };
    /**
     * @generated from rpc tank.files.v1.MediaService.ArchiveMedia
     */
    archiveMedia: {
        methodKind: "unary";
        input: typeof ArchiveMediaRequestSchema;
        output: typeof ArchiveMediaResponseSchema;
    };
    /**
     * @generated from rpc tank.files.v1.MediaService.RestoreMedia
     */
    restoreMedia: {
        methodKind: "unary";
        input: typeof RestoreMediaRequestSchema;
        output: typeof RestoreMediaResponseSchema;
    };
    /**
     * @generated from rpc tank.files.v1.MediaService.GetStorageUsage
     */
    getStorageUsage: {
        methodKind: "unary";
        input: typeof GetStorageUsageRequestSchema;
        output: typeof GetStorageUsageResponseSchema;
    };
    /**
     * @generated from rpc tank.files.v1.MediaService.SetNeuralVideoCap
     */
    setNeuralVideoCap: {
        methodKind: "unary";
        input: typeof SetNeuralVideoCapRequestSchema;
        output: typeof SetNeuralVideoCapResponseSchema;
    };
    /**
     * @generated from rpc tank.files.v1.MediaService.GetPlayback
     */
    getPlayback: {
        methodKind: "unary";
        input: typeof GetPlaybackRequestSchema;
        output: typeof GetPlaybackResponseSchema;
    };
}>;

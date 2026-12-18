import type { GenEnum, GenFile, GenMessage, GenService } from "@bufbuild/protobuf/codegenv1";
import type { Timestamp } from "@bufbuild/protobuf/wkt";
import type { Message } from "@bufbuild/protobuf";
/**
 * Describes the file tank/capture/v1/capture.proto.
 */
export declare const file_tank_capture_v1_capture: GenFile;
/**
 * @generated from message tank.capture.v1.CaptureDevice
 */
export type CaptureDevice = Message<"tank.capture.v1.CaptureDevice"> & {
    /**
     * @generated from field: string id = 1;
     */
    id: string;
    /**
     * @generated from field: string workspace_id = 2;
     */
    workspaceId: string;
    /**
     * Where uploads land: every clip becomes an asset in this channel's Library, in this collection.
     *
     * @generated from field: string channel_id = 3;
     */
    channelId: string;
    /**
     * @generated from field: string collection_id = 4;
     */
    collectionId: string;
    /**
     * @generated from field: string name = 5;
     */
    name: string;
    /**
     * @generated from field: tank.capture.v1.DeviceKind kind = 6;
     */
    kind: DeviceKind;
    /**
     * @generated from field: string make = 7;
     */
    make: string;
    /**
     * @generated from field: string model = 8;
     */
    model: string;
    /**
     * @generated from field: string serial = 9;
     */
    serial: string;
    /**
     * For an editor plugin: "premiere", "resolve" or "fcp".
     *
     * @generated from field: string editor = 10;
     */
    editor: string;
    /**
     * The person who approved the pairing; an editor plugin acts as them.
     *
     * @generated from field: string approved_by = 11;
     */
    approvedBy: string;
    /**
     * @generated from field: google.protobuf.Timestamp created_at = 12;
     */
    createdAt?: Timestamp;
    /**
     * @generated from field: google.protobuf.Timestamp last_seen_at = 13;
     */
    lastSeenAt?: Timestamp;
    /**
     * A paused device keeps its token but its uploads are refused until it is resumed.
     *
     * @generated from field: bool paused = 14;
     */
    paused: boolean;
    /**
     * @generated from field: google.protobuf.Timestamp revoked_at = 15;
     */
    revokedAt?: Timestamp;
    /**
     * @generated from field: int64 clip_count = 16;
     */
    clipCount: bigint;
    /**
     * @generated from field: int64 bytes_uploaded = 17;
     */
    bytesUploaded: bigint;
    /**
     * @generated from field: tank.capture.v1.DeviceStatus status = 18;
     */
    status?: DeviceStatus;
};
/**
 * Describes the message tank.capture.v1.CaptureDevice.
 * Use `create(CaptureDeviceSchema)` to create a new message.
 */
export declare const CaptureDeviceSchema: GenMessage<CaptureDevice>;
/**
 * What a device last said about itself.
 *
 * @generated from message tank.capture.v1.DeviceStatus
 */
export type DeviceStatus = Message<"tank.capture.v1.DeviceStatus"> & {
    /**
     * @generated from field: bool recording = 1;
     */
    recording: boolean;
    /**
     * -1 when unknown
     *
     * @generated from field: int32 battery_percent = 2;
     */
    batteryPercent: number;
    /**
     * -1 when unknown
     *
     * @generated from field: int64 media_free_bytes = 3;
     */
    mediaFreeBytes: bigint;
    /**
     * @generated from field: int32 queued_clips = 4;
     */
    queuedClips: number;
    /**
     * @generated from field: string firmware = 5;
     */
    firmware: string;
    /**
     * @generated from field: google.protobuf.Timestamp reported_at = 6;
     */
    reportedAt?: Timestamp;
};
/**
 * Describes the message tank.capture.v1.DeviceStatus.
 * Use `create(DeviceStatusSchema)` to create a new message.
 */
export declare const DeviceStatusSchema: GenMessage<DeviceStatus>;
/**
 * What a camera knows about a take. Every field is optional.
 *
 * @generated from message tank.capture.v1.ClipMetadata
 */
export type ClipMetadata = Message<"tank.capture.v1.ClipMetadata"> & {
    /**
     * @generated from field: string reel = 1;
     */
    reel: string;
    /**
     * @generated from field: string scene = 2;
     */
    scene: string;
    /**
     * @generated from field: string take = 3;
     */
    take: string;
    /**
     * A cam, B cam
     *
     * @generated from field: string camera_label = 4;
     */
    cameraLabel: string;
    /**
     * SMPTE, HH:MM:SS:FF
     *
     * @generated from field: string start_timecode = 5;
     */
    startTimecode: string;
    /**
     * @generated from field: int32 fps_num = 6;
     */
    fpsNum: number;
    /**
     * @generated from field: int32 fps_den = 7;
     */
    fpsDen: number;
    /**
     * @generated from field: string codec = 8;
     */
    codec: string;
    /**
     * @generated from field: string lens = 9;
     */
    lens: string;
    /**
     * @generated from field: google.protobuf.Timestamp recorded_at = 10;
     */
    recordedAt?: Timestamp;
    /**
     * Free form key and value pairs the device adds (ISO, shutter, white balance).
     *
     * @generated from field: map<string, string> extra = 11;
     */
    extra: {
        [key: string]: string;
    };
};
/**
 * Describes the message tank.capture.v1.ClipMetadata.
 * Use `create(ClipMetadataSchema)` to create a new message.
 */
export declare const ClipMetadataSchema: GenMessage<ClipMetadata>;
/**
 * @generated from message tank.capture.v1.CaptureClip
 */
export type CaptureClip = Message<"tank.capture.v1.CaptureClip"> & {
    /**
     * @generated from field: string id = 1;
     */
    id: string;
    /**
     * @generated from field: string device_id = 2;
     */
    deviceId: string;
    /**
     * The Library asset this clip is; a proxy and its original share one asset.
     *
     * @generated from field: string asset_id = 3;
     */
    assetId: string;
    /**
     * @generated from field: string file_id = 4;
     */
    fileId: string;
    /**
     * @generated from field: tank.capture.v1.ClipQuality quality = 5;
     */
    quality: ClipQuality;
    /**
     * @generated from field: string name = 6;
     */
    name: string;
    /**
     * @generated from field: int64 size = 7;
     */
    size: bigint;
    /**
     * @generated from field: tank.capture.v1.ClipMetadata metadata = 8;
     */
    metadata?: ClipMetadata;
    /**
     * "uploading", "ready" or "failed".
     *
     * @generated from field: string state = 9;
     */
    state: string;
    /**
     * @generated from field: google.protobuf.Timestamp created_at = 10;
     */
    createdAt?: Timestamp;
};
/**
 * Describes the message tank.capture.v1.CaptureClip.
 * Use `create(CaptureClipSchema)` to create a new message.
 */
export declare const CaptureClipSchema: GenMessage<CaptureClip>;
/**
 * @generated from message tank.capture.v1.StartPairingRequest
 */
export type StartPairingRequest = Message<"tank.capture.v1.StartPairingRequest"> & {
    /**
     * @generated from field: tank.capture.v1.DeviceKind kind = 1;
     */
    kind: DeviceKind;
    /**
     * what the device calls itself; the person can rename it
     *
     * @generated from field: string name = 2;
     */
    name: string;
    /**
     * @generated from field: string make = 3;
     */
    make: string;
    /**
     * @generated from field: string model = 4;
     */
    model: string;
    /**
     * @generated from field: string serial = 5;
     */
    serial: string;
    /**
     * @generated from field: string editor = 6;
     */
    editor: string;
};
/**
 * Describes the message tank.capture.v1.StartPairingRequest.
 * Use `create(StartPairingRequestSchema)` to create a new message.
 */
export declare const StartPairingRequestSchema: GenMessage<StartPairingRequest>;
/**
 * @generated from message tank.capture.v1.StartPairingResponse
 */
export type StartPairingResponse = Message<"tank.capture.v1.StartPairingResponse"> & {
    /**
     * @generated from field: string pairing_id = 1;
     */
    pairingId: string;
    /**
     * Shown on the device, e.g. "KQ7-4MZ"; a person types it at verification_url.
     *
     * @generated from field: string user_code = 2;
     */
    userCode: string;
    /**
     * Proves to PollPairing that this is the device that asked; never shown.
     *
     * @generated from field: string poll_secret = 3;
     */
    pollSecret: string;
    /**
     * @generated from field: string verification_url = 4;
     */
    verificationUrl: string;
    /**
     * @generated from field: google.protobuf.Timestamp expires_at = 5;
     */
    expiresAt?: Timestamp;
    /**
     * @generated from field: int32 poll_interval_seconds = 6;
     */
    pollIntervalSeconds: number;
};
/**
 * Describes the message tank.capture.v1.StartPairingResponse.
 * Use `create(StartPairingResponseSchema)` to create a new message.
 */
export declare const StartPairingResponseSchema: GenMessage<StartPairingResponse>;
/**
 * @generated from message tank.capture.v1.PollPairingRequest
 */
export type PollPairingRequest = Message<"tank.capture.v1.PollPairingRequest"> & {
    /**
     * @generated from field: string pairing_id = 1;
     */
    pairingId: string;
    /**
     * @generated from field: string poll_secret = 2;
     */
    pollSecret: string;
};
/**
 * Describes the message tank.capture.v1.PollPairingRequest.
 * Use `create(PollPairingRequestSchema)` to create a new message.
 */
export declare const PollPairingRequestSchema: GenMessage<PollPairingRequest>;
/**
 * @generated from message tank.capture.v1.PollPairingResponse
 */
export type PollPairingResponse = Message<"tank.capture.v1.PollPairingResponse"> & {
    /**
     * @generated from field: tank.capture.v1.PairingState state = 1;
     */
    state: PairingState;
    /**
     * Given once, on the first poll after approval; the device keeps it.
     *
     * @generated from field: string device_token = 2;
     */
    deviceToken: string;
    /**
     * @generated from field: tank.capture.v1.CaptureDevice device = 3;
     */
    device?: CaptureDevice;
};
/**
 * Describes the message tank.capture.v1.PollPairingResponse.
 * Use `create(PollPairingResponseSchema)` to create a new message.
 */
export declare const PollPairingResponseSchema: GenMessage<PollPairingResponse>;
/**
 * @generated from message tank.capture.v1.ReportStatusRequest
 */
export type ReportStatusRequest = Message<"tank.capture.v1.ReportStatusRequest"> & {
    /**
     * @generated from field: tank.capture.v1.DeviceStatus status = 1;
     */
    status?: DeviceStatus;
};
/**
 * Describes the message tank.capture.v1.ReportStatusRequest.
 * Use `create(ReportStatusRequestSchema)` to create a new message.
 */
export declare const ReportStatusRequestSchema: GenMessage<ReportStatusRequest>;
/**
 * @generated from message tank.capture.v1.ReportStatusResponse
 */
export type ReportStatusResponse = Message<"tank.capture.v1.ReportStatusResponse"> & {
    /**
     * The device's current settings, so a re-target or a pause in the app reaches it.
     *
     * @generated from field: tank.capture.v1.CaptureDevice device = 1;
     */
    device?: CaptureDevice;
};
/**
 * Describes the message tank.capture.v1.ReportStatusResponse.
 * Use `create(ReportStatusResponseSchema)` to create a new message.
 */
export declare const ReportStatusResponseSchema: GenMessage<ReportStatusResponse>;
/**
 * @generated from message tank.capture.v1.CreateClipUploadRequest
 */
export type CreateClipUploadRequest = Message<"tank.capture.v1.CreateClipUploadRequest"> & {
    /**
     * @generated from field: string name = 1;
     */
    name: string;
    /**
     * @generated from field: string mime = 2;
     */
    mime: string;
    /**
     * @generated from field: int64 size = 3;
     */
    size: bigint;
    /**
     * @generated from field: tank.capture.v1.ClipQuality quality = 4;
     */
    quality: ClipQuality;
    /**
     * @generated from field: tank.capture.v1.ClipMetadata metadata = 5;
     */
    metadata?: ClipMetadata;
    /**
     * The original of a proxy sent before names that proxy's clip, so both are one asset.
     *
     * @generated from field: string proxy_clip_id = 6;
     */
    proxyClipId: string;
};
/**
 * Describes the message tank.capture.v1.CreateClipUploadRequest.
 * Use `create(CreateClipUploadRequestSchema)` to create a new message.
 */
export declare const CreateClipUploadRequestSchema: GenMessage<CreateClipUploadRequest>;
/**
 * @generated from message tank.capture.v1.CreateClipUploadResponse
 */
export type CreateClipUploadResponse = Message<"tank.capture.v1.CreateClipUploadResponse"> & {
    /**
     * @generated from field: tank.capture.v1.CaptureClip clip = 1;
     */
    clip?: CaptureClip;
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
 * Describes the message tank.capture.v1.CreateClipUploadResponse.
 * Use `create(CreateClipUploadResponseSchema)` to create a new message.
 */
export declare const CreateClipUploadResponseSchema: GenMessage<CreateClipUploadResponse>;
/**
 * @generated from message tank.capture.v1.SignClipPartsRequest
 */
export type SignClipPartsRequest = Message<"tank.capture.v1.SignClipPartsRequest"> & {
    /**
     * @generated from field: string clip_id = 1;
     */
    clipId: string;
    /**
     * @generated from field: repeated int32 part_numbers = 2;
     */
    partNumbers: number[];
};
/**
 * Describes the message tank.capture.v1.SignClipPartsRequest.
 * Use `create(SignClipPartsRequestSchema)` to create a new message.
 */
export declare const SignClipPartsRequestSchema: GenMessage<SignClipPartsRequest>;
/**
 * @generated from message tank.capture.v1.SignClipPartsResponse
 */
export type SignClipPartsResponse = Message<"tank.capture.v1.SignClipPartsResponse"> & {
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
 * Describes the message tank.capture.v1.SignClipPartsResponse.
 * Use `create(SignClipPartsResponseSchema)` to create a new message.
 */
export declare const SignClipPartsResponseSchema: GenMessage<SignClipPartsResponse>;
/**
 * @generated from message tank.capture.v1.ClipPart
 */
export type ClipPart = Message<"tank.capture.v1.ClipPart"> & {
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
 * Describes the message tank.capture.v1.ClipPart.
 * Use `create(ClipPartSchema)` to create a new message.
 */
export declare const ClipPartSchema: GenMessage<ClipPart>;
/**
 * @generated from message tank.capture.v1.CompleteClipUploadRequest
 */
export type CompleteClipUploadRequest = Message<"tank.capture.v1.CompleteClipUploadRequest"> & {
    /**
     * @generated from field: string clip_id = 1;
     */
    clipId: string;
    /**
     * @generated from field: repeated tank.capture.v1.ClipPart parts = 2;
     */
    parts: ClipPart[];
};
/**
 * Describes the message tank.capture.v1.CompleteClipUploadRequest.
 * Use `create(CompleteClipUploadRequestSchema)` to create a new message.
 */
export declare const CompleteClipUploadRequestSchema: GenMessage<CompleteClipUploadRequest>;
/**
 * @generated from message tank.capture.v1.CompleteClipUploadResponse
 */
export type CompleteClipUploadResponse = Message<"tank.capture.v1.CompleteClipUploadResponse"> & {
    /**
     * @generated from field: tank.capture.v1.CaptureClip clip = 1;
     */
    clip?: CaptureClip;
};
/**
 * Describes the message tank.capture.v1.CompleteClipUploadResponse.
 * Use `create(CompleteClipUploadResponseSchema)` to create a new message.
 */
export declare const CompleteClipUploadResponseSchema: GenMessage<CompleteClipUploadResponse>;
/**
 * @generated from message tank.capture.v1.LookupPairingRequest
 */
export type LookupPairingRequest = Message<"tank.capture.v1.LookupPairingRequest"> & {
    /**
     * @generated from field: string user_code = 1;
     */
    userCode: string;
};
/**
 * Describes the message tank.capture.v1.LookupPairingRequest.
 * Use `create(LookupPairingRequestSchema)` to create a new message.
 */
export declare const LookupPairingRequestSchema: GenMessage<LookupPairingRequest>;
/**
 * @generated from message tank.capture.v1.LookupPairingResponse
 */
export type LookupPairingResponse = Message<"tank.capture.v1.LookupPairingResponse"> & {
    /**
     * What asked, so the person sees which device they are letting in.
     *
     * @generated from field: tank.capture.v1.DeviceKind kind = 1;
     */
    kind: DeviceKind;
    /**
     * @generated from field: string name = 2;
     */
    name: string;
    /**
     * @generated from field: string make = 3;
     */
    make: string;
    /**
     * @generated from field: string model = 4;
     */
    model: string;
    /**
     * @generated from field: string editor = 5;
     */
    editor: string;
    /**
     * @generated from field: google.protobuf.Timestamp expires_at = 6;
     */
    expiresAt?: Timestamp;
};
/**
 * Describes the message tank.capture.v1.LookupPairingResponse.
 * Use `create(LookupPairingResponseSchema)` to create a new message.
 */
export declare const LookupPairingResponseSchema: GenMessage<LookupPairingResponse>;
/**
 * @generated from message tank.capture.v1.ApprovePairingRequest
 */
export type ApprovePairingRequest = Message<"tank.capture.v1.ApprovePairingRequest"> & {
    /**
     * @generated from field: string user_code = 1;
     */
    userCode: string;
    /**
     * @generated from field: string workspace_id = 2;
     */
    workspaceId: string;
    /**
     * Required for a capture device; an editor plugin may leave them empty.
     *
     * @generated from field: string channel_id = 3;
     */
    channelId: string;
    /**
     * @generated from field: string collection_id = 4;
     */
    collectionId: string;
    /**
     * @generated from field: string name = 5;
     */
    name: string;
};
/**
 * Describes the message tank.capture.v1.ApprovePairingRequest.
 * Use `create(ApprovePairingRequestSchema)` to create a new message.
 */
export declare const ApprovePairingRequestSchema: GenMessage<ApprovePairingRequest>;
/**
 * @generated from message tank.capture.v1.ApprovePairingResponse
 */
export type ApprovePairingResponse = Message<"tank.capture.v1.ApprovePairingResponse"> & {
    /**
     * @generated from field: tank.capture.v1.CaptureDevice device = 1;
     */
    device?: CaptureDevice;
};
/**
 * Describes the message tank.capture.v1.ApprovePairingResponse.
 * Use `create(ApprovePairingResponseSchema)` to create a new message.
 */
export declare const ApprovePairingResponseSchema: GenMessage<ApprovePairingResponse>;
/**
 * @generated from message tank.capture.v1.DenyPairingRequest
 */
export type DenyPairingRequest = Message<"tank.capture.v1.DenyPairingRequest"> & {
    /**
     * @generated from field: string user_code = 1;
     */
    userCode: string;
};
/**
 * Describes the message tank.capture.v1.DenyPairingRequest.
 * Use `create(DenyPairingRequestSchema)` to create a new message.
 */
export declare const DenyPairingRequestSchema: GenMessage<DenyPairingRequest>;
/**
 * @generated from message tank.capture.v1.DenyPairingResponse
 */
export type DenyPairingResponse = Message<"tank.capture.v1.DenyPairingResponse"> & {};
/**
 * Describes the message tank.capture.v1.DenyPairingResponse.
 * Use `create(DenyPairingResponseSchema)` to create a new message.
 */
export declare const DenyPairingResponseSchema: GenMessage<DenyPairingResponse>;
/**
 * @generated from message tank.capture.v1.ListDevicesRequest
 */
export type ListDevicesRequest = Message<"tank.capture.v1.ListDevicesRequest"> & {
    /**
     * @generated from field: string workspace_id = 1;
     */
    workspaceId: string;
    /**
     * optional
     *
     * @generated from field: string channel_id = 2;
     */
    channelId: string;
    /**
     * @generated from field: bool include_revoked = 3;
     */
    includeRevoked: boolean;
};
/**
 * Describes the message tank.capture.v1.ListDevicesRequest.
 * Use `create(ListDevicesRequestSchema)` to create a new message.
 */
export declare const ListDevicesRequestSchema: GenMessage<ListDevicesRequest>;
/**
 * @generated from message tank.capture.v1.ListDevicesResponse
 */
export type ListDevicesResponse = Message<"tank.capture.v1.ListDevicesResponse"> & {
    /**
     * @generated from field: repeated tank.capture.v1.CaptureDevice devices = 1;
     */
    devices: CaptureDevice[];
};
/**
 * Describes the message tank.capture.v1.ListDevicesResponse.
 * Use `create(ListDevicesResponseSchema)` to create a new message.
 */
export declare const ListDevicesResponseSchema: GenMessage<ListDevicesResponse>;
/**
 * @generated from message tank.capture.v1.UpdateDeviceRequest
 */
export type UpdateDeviceRequest = Message<"tank.capture.v1.UpdateDeviceRequest"> & {
    /**
     * @generated from field: string device_id = 1;
     */
    deviceId: string;
    /**
     * @generated from field: string name = 2;
     */
    name: string;
    /**
     * @generated from field: string channel_id = 3;
     */
    channelId: string;
    /**
     * @generated from field: string collection_id = 4;
     */
    collectionId: string;
    /**
     * @generated from field: optional bool paused = 5;
     */
    paused?: boolean;
};
/**
 * Describes the message tank.capture.v1.UpdateDeviceRequest.
 * Use `create(UpdateDeviceRequestSchema)` to create a new message.
 */
export declare const UpdateDeviceRequestSchema: GenMessage<UpdateDeviceRequest>;
/**
 * @generated from message tank.capture.v1.UpdateDeviceResponse
 */
export type UpdateDeviceResponse = Message<"tank.capture.v1.UpdateDeviceResponse"> & {
    /**
     * @generated from field: tank.capture.v1.CaptureDevice device = 1;
     */
    device?: CaptureDevice;
};
/**
 * Describes the message tank.capture.v1.UpdateDeviceResponse.
 * Use `create(UpdateDeviceResponseSchema)` to create a new message.
 */
export declare const UpdateDeviceResponseSchema: GenMessage<UpdateDeviceResponse>;
/**
 * @generated from message tank.capture.v1.RevokeDeviceRequest
 */
export type RevokeDeviceRequest = Message<"tank.capture.v1.RevokeDeviceRequest"> & {
    /**
     * @generated from field: string device_id = 1;
     */
    deviceId: string;
};
/**
 * Describes the message tank.capture.v1.RevokeDeviceRequest.
 * Use `create(RevokeDeviceRequestSchema)` to create a new message.
 */
export declare const RevokeDeviceRequestSchema: GenMessage<RevokeDeviceRequest>;
/**
 * @generated from message tank.capture.v1.RevokeDeviceResponse
 */
export type RevokeDeviceResponse = Message<"tank.capture.v1.RevokeDeviceResponse"> & {
    /**
     * @generated from field: tank.capture.v1.CaptureDevice device = 1;
     */
    device?: CaptureDevice;
};
/**
 * Describes the message tank.capture.v1.RevokeDeviceResponse.
 * Use `create(RevokeDeviceResponseSchema)` to create a new message.
 */
export declare const RevokeDeviceResponseSchema: GenMessage<RevokeDeviceResponse>;
/**
 * @generated from message tank.capture.v1.ListClipsRequest
 */
export type ListClipsRequest = Message<"tank.capture.v1.ListClipsRequest"> & {
    /**
     * @generated from field: string device_id = 1;
     */
    deviceId: string;
    /**
     * @generated from field: int32 limit = 2;
     */
    limit: number;
    /**
     * @generated from field: string cursor = 3;
     */
    cursor: string;
};
/**
 * Describes the message tank.capture.v1.ListClipsRequest.
 * Use `create(ListClipsRequestSchema)` to create a new message.
 */
export declare const ListClipsRequestSchema: GenMessage<ListClipsRequest>;
/**
 * @generated from message tank.capture.v1.ListClipsResponse
 */
export type ListClipsResponse = Message<"tank.capture.v1.ListClipsResponse"> & {
    /**
     * @generated from field: repeated tank.capture.v1.CaptureClip clips = 1;
     */
    clips: CaptureClip[];
    /**
     * @generated from field: string next_cursor = 2;
     */
    nextCursor: string;
};
/**
 * Describes the message tank.capture.v1.ListClipsResponse.
 * Use `create(ListClipsResponseSchema)` to create a new message.
 */
export declare const ListClipsResponseSchema: GenMessage<ListClipsResponse>;
/**
 * @generated from enum tank.capture.v1.DeviceKind
 */
export declare enum DeviceKind {
    /**
     * @generated from enum value: DEVICE_KIND_UNSPECIFIED = 0;
     */
    UNSPECIFIED = 0,
    /**
     * @generated from enum value: DEVICE_KIND_CAMERA = 1;
     */
    CAMERA = 1,
    /**
     * an external recorder or encoder (Atomos, Teradek and the like)
     *
     * @generated from enum value: DEVICE_KIND_RECORDER = 2;
     */
    RECORDER = 2,
    /**
     * a phone or tablet shooting through an app
     *
     * @generated from enum value: DEVICE_KIND_PHONE = 3;
     */
    PHONE = 3,
    /**
     * a field audio recorder
     *
     * @generated from enum value: DEVICE_KIND_AUDIO = 4;
     */
    AUDIO = 4,
    /**
     * an editing application's plugin; see editor
     *
     * @generated from enum value: DEVICE_KIND_EDITOR = 5;
     */
    EDITOR = 5
}
/**
 * Describes the enum tank.capture.v1.DeviceKind.
 */
export declare const DeviceKindSchema: GenEnum<DeviceKind>;
/**
 * @generated from enum tank.capture.v1.PairingState
 */
export declare enum PairingState {
    /**
     * @generated from enum value: PAIRING_STATE_UNSPECIFIED = 0;
     */
    UNSPECIFIED = 0,
    /**
     * waiting for a person to enter the code
     *
     * @generated from enum value: PAIRING_STATE_PENDING = 1;
     */
    PENDING = 1,
    /**
     * @generated from enum value: PAIRING_STATE_APPROVED = 2;
     */
    APPROVED = 2,
    /**
     * @generated from enum value: PAIRING_STATE_DENIED = 3;
     */
    DENIED = 3,
    /**
     * @generated from enum value: PAIRING_STATE_EXPIRED = 4;
     */
    EXPIRED = 4
}
/**
 * Describes the enum tank.capture.v1.PairingState.
 */
export declare const PairingStateSchema: GenEnum<PairingState>;
/**
 * Which copy of a clip an upload is. Cameras send a small proxy as soon as a take ends so
 * review can start at once, and the original later (or never, when the link is slow).
 *
 * @generated from enum tank.capture.v1.ClipQuality
 */
export declare enum ClipQuality {
    /**
     * @generated from enum value: CLIP_QUALITY_UNSPECIFIED = 0;
     */
    UNSPECIFIED = 0,
    /**
     * @generated from enum value: CLIP_QUALITY_PROXY = 1;
     */
    PROXY = 1,
    /**
     * @generated from enum value: CLIP_QUALITY_ORIGINAL = 2;
     */
    ORIGINAL = 2,
    /**
     * @generated from enum value: CLIP_QUALITY_AUDIO = 3;
     */
    AUDIO = 3
}
/**
 * Describes the enum tank.capture.v1.ClipQuality.
 */
export declare const ClipQualitySchema: GenEnum<ClipQuality>;
/**
 * For the device itself. StartPairing and PollPairing take no credential; every other call
 * carries the device token as a bearer token.
 *
 * @generated from service tank.capture.v1.CaptureDeviceService
 */
export declare const CaptureDeviceService: GenService<{
    /**
     * @generated from rpc tank.capture.v1.CaptureDeviceService.StartPairing
     */
    startPairing: {
        methodKind: "unary";
        input: typeof StartPairingRequestSchema;
        output: typeof StartPairingResponseSchema;
    };
    /**
     * @generated from rpc tank.capture.v1.CaptureDeviceService.PollPairing
     */
    pollPairing: {
        methodKind: "unary";
        input: typeof PollPairingRequestSchema;
        output: typeof PollPairingResponseSchema;
    };
    /**
     * @generated from rpc tank.capture.v1.CaptureDeviceService.ReportStatus
     */
    reportStatus: {
        methodKind: "unary";
        input: typeof ReportStatusRequestSchema;
        output: typeof ReportStatusResponseSchema;
    };
    /**
     * @generated from rpc tank.capture.v1.CaptureDeviceService.CreateClipUpload
     */
    createClipUpload: {
        methodKind: "unary";
        input: typeof CreateClipUploadRequestSchema;
        output: typeof CreateClipUploadResponseSchema;
    };
    /**
     * @generated from rpc tank.capture.v1.CaptureDeviceService.SignClipParts
     */
    signClipParts: {
        methodKind: "unary";
        input: typeof SignClipPartsRequestSchema;
        output: typeof SignClipPartsResponseSchema;
    };
    /**
     * @generated from rpc tank.capture.v1.CaptureDeviceService.CompleteClipUpload
     */
    completeClipUpload: {
        methodKind: "unary";
        input: typeof CompleteClipUploadRequestSchema;
        output: typeof CompleteClipUploadResponseSchema;
    };
}>;
/**
 * @generated from service tank.capture.v1.CaptureService
 */
export declare const CaptureService: GenService<{
    /**
     * @generated from rpc tank.capture.v1.CaptureService.LookupPairing
     */
    lookupPairing: {
        methodKind: "unary";
        input: typeof LookupPairingRequestSchema;
        output: typeof LookupPairingResponseSchema;
    };
    /**
     * @generated from rpc tank.capture.v1.CaptureService.ApprovePairing
     */
    approvePairing: {
        methodKind: "unary";
        input: typeof ApprovePairingRequestSchema;
        output: typeof ApprovePairingResponseSchema;
    };
    /**
     * @generated from rpc tank.capture.v1.CaptureService.DenyPairing
     */
    denyPairing: {
        methodKind: "unary";
        input: typeof DenyPairingRequestSchema;
        output: typeof DenyPairingResponseSchema;
    };
    /**
     * @generated from rpc tank.capture.v1.CaptureService.ListDevices
     */
    listDevices: {
        methodKind: "unary";
        input: typeof ListDevicesRequestSchema;
        output: typeof ListDevicesResponseSchema;
    };
    /**
     * @generated from rpc tank.capture.v1.CaptureService.UpdateDevice
     */
    updateDevice: {
        methodKind: "unary";
        input: typeof UpdateDeviceRequestSchema;
        output: typeof UpdateDeviceResponseSchema;
    };
    /**
     * @generated from rpc tank.capture.v1.CaptureService.RevokeDevice
     */
    revokeDevice: {
        methodKind: "unary";
        input: typeof RevokeDeviceRequestSchema;
        output: typeof RevokeDeviceResponseSchema;
    };
    /**
     * @generated from rpc tank.capture.v1.CaptureService.ListClips
     */
    listClips: {
        methodKind: "unary";
        input: typeof ListClipsRequestSchema;
        output: typeof ListClipsResponseSchema;
    };
}>;

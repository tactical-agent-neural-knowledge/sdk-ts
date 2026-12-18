import type { GenFile, GenMessage, GenService } from "@bufbuild/protobuf/codegenv1";
import type { Timestamp } from "@bufbuild/protobuf/wkt";
import type { Message } from "@bufbuild/protobuf";
/**
 * Describes the file tank/review/v1/collab.proto.
 */
export declare const file_tank_review_v1_collab: GenFile;
/**
 * A link that lets somebody without an account send files into a channel's Keyframe
 * (frame.io "Request files"). What they send lands as assets, tagged with the sender's name.
 *
 * @generated from message tank.review.v1.UploadLink
 */
export type UploadLink = Message<"tank.review.v1.UploadLink"> & {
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
     * Where uploads land; empty for the channel's Keyframe as a whole.
     *
     * @generated from field: string collection_id = 4;
     */
    collectionId: string;
    /**
     * @generated from field: string name = 5;
     */
    name: string;
    /**
     * Shown to the sender above the drop zone.
     *
     * @generated from field: string message = 6;
     */
    message: string;
    /**
     * full address to send
     *
     * @generated from field: string url = 7;
     */
    url: string;
    /**
     * @generated from field: bool has_password = 8;
     */
    hasPassword: boolean;
    /**
     * unset when it never expires
     *
     * @generated from field: google.protobuf.Timestamp expires_at = 9;
     */
    expiresAt?: Timestamp;
    /**
     * 0 for no limit.
     *
     * @generated from field: int64 max_bytes_per_file = 10;
     */
    maxBytesPerFile: bigint;
    /**
     * @generated from field: int32 max_files = 11;
     */
    maxFiles: number;
    /**
     * video, image, audio, document; empty for anything.
     *
     * @generated from field: repeated string kinds = 12;
     */
    kinds: string[];
    /**
     * @generated from field: bool revoked = 13;
     */
    revoked: boolean;
    /**
     * @generated from field: int32 upload_count = 14;
     */
    uploadCount: number;
    /**
     * @generated from field: int64 bytes_received = 15;
     */
    bytesReceived: bigint;
    /**
     * @generated from field: string created_by = 16;
     */
    createdBy: string;
    /**
     * @generated from field: google.protobuf.Timestamp created_at = 17;
     */
    createdAt?: Timestamp;
    /**
     * @generated from field: google.protobuf.Timestamp last_upload_at = 18;
     */
    lastUploadAt?: Timestamp;
};
/**
 * Describes the message tank.review.v1.UploadLink.
 * Use `create(UploadLinkSchema)` to create a new message.
 */
export declare const UploadLinkSchema: GenMessage<UploadLink>;
/**
 * @generated from message tank.review.v1.CreateUploadLinkRequest
 */
export type CreateUploadLinkRequest = Message<"tank.review.v1.CreateUploadLinkRequest"> & {
    /**
     * @generated from field: string workspace_id = 1;
     */
    workspaceId: string;
    /**
     * @generated from field: string channel_id = 2;
     */
    channelId: string;
    /**
     * @generated from field: string collection_id = 3;
     */
    collectionId: string;
    /**
     * @generated from field: string name = 4;
     */
    name: string;
    /**
     * @generated from field: string message = 5;
     */
    message: string;
    /**
     * empty for none
     *
     * @generated from field: string password = 6;
     */
    password: string;
    /**
     * @generated from field: google.protobuf.Timestamp expires_at = 7;
     */
    expiresAt?: Timestamp;
    /**
     * @generated from field: int64 max_bytes_per_file = 8;
     */
    maxBytesPerFile: bigint;
    /**
     * @generated from field: int32 max_files = 9;
     */
    maxFiles: number;
    /**
     * @generated from field: repeated string kinds = 10;
     */
    kinds: string[];
};
/**
 * Describes the message tank.review.v1.CreateUploadLinkRequest.
 * Use `create(CreateUploadLinkRequestSchema)` to create a new message.
 */
export declare const CreateUploadLinkRequestSchema: GenMessage<CreateUploadLinkRequest>;
/**
 * @generated from message tank.review.v1.CreateUploadLinkResponse
 */
export type CreateUploadLinkResponse = Message<"tank.review.v1.CreateUploadLinkResponse"> & {
    /**
     * @generated from field: tank.review.v1.UploadLink link = 1;
     */
    link?: UploadLink;
};
/**
 * Describes the message tank.review.v1.CreateUploadLinkResponse.
 * Use `create(CreateUploadLinkResponseSchema)` to create a new message.
 */
export declare const CreateUploadLinkResponseSchema: GenMessage<CreateUploadLinkResponse>;
/**
 * @generated from message tank.review.v1.ListUploadLinksRequest
 */
export type ListUploadLinksRequest = Message<"tank.review.v1.ListUploadLinksRequest"> & {
    /**
     * @generated from field: string workspace_id = 1;
     */
    workspaceId: string;
    /**
     * empty for every channel the caller is in
     *
     * @generated from field: string channel_id = 2;
     */
    channelId: string;
};
/**
 * Describes the message tank.review.v1.ListUploadLinksRequest.
 * Use `create(ListUploadLinksRequestSchema)` to create a new message.
 */
export declare const ListUploadLinksRequestSchema: GenMessage<ListUploadLinksRequest>;
/**
 * @generated from message tank.review.v1.ListUploadLinksResponse
 */
export type ListUploadLinksResponse = Message<"tank.review.v1.ListUploadLinksResponse"> & {
    /**
     * @generated from field: repeated tank.review.v1.UploadLink links = 1;
     */
    links: UploadLink[];
};
/**
 * Describes the message tank.review.v1.ListUploadLinksResponse.
 * Use `create(ListUploadLinksResponseSchema)` to create a new message.
 */
export declare const ListUploadLinksResponseSchema: GenMessage<ListUploadLinksResponse>;
/**
 * @generated from message tank.review.v1.RevokeUploadLinkRequest
 */
export type RevokeUploadLinkRequest = Message<"tank.review.v1.RevokeUploadLinkRequest"> & {
    /**
     * @generated from field: string link_id = 1;
     */
    linkId: string;
};
/**
 * Describes the message tank.review.v1.RevokeUploadLinkRequest.
 * Use `create(RevokeUploadLinkRequestSchema)` to create a new message.
 */
export declare const RevokeUploadLinkRequestSchema: GenMessage<RevokeUploadLinkRequest>;
/**
 * @generated from message tank.review.v1.RevokeUploadLinkResponse
 */
export type RevokeUploadLinkResponse = Message<"tank.review.v1.RevokeUploadLinkResponse"> & {
    /**
     * @generated from field: tank.review.v1.UploadLink link = 1;
     */
    link?: UploadLink;
};
/**
 * Describes the message tank.review.v1.RevokeUploadLinkResponse.
 * Use `create(RevokeUploadLinkResponseSchema)` to create a new message.
 */
export declare const RevokeUploadLinkResponseSchema: GenMessage<RevokeUploadLinkResponse>;
/**
 * Served without sign-in: the token is the credential.
 *
 * @generated from message tank.review.v1.OpenUploadLinkRequest
 */
export type OpenUploadLinkRequest = Message<"tank.review.v1.OpenUploadLinkRequest"> & {
    /**
     * @generated from field: string token = 1;
     */
    token: string;
    /**
     * @generated from field: string password = 2;
     */
    password: string;
    /**
     * The sender's name and email, asked once; kept on every asset they send.
     *
     * @generated from field: string sender_name = 3;
     */
    senderName: string;
    /**
     * @generated from field: string sender_email = 4;
     */
    senderEmail: string;
};
/**
 * Describes the message tank.review.v1.OpenUploadLinkRequest.
 * Use `create(OpenUploadLinkRequestSchema)` to create a new message.
 */
export declare const OpenUploadLinkRequestSchema: GenMessage<OpenUploadLinkRequest>;
/**
 * @generated from message tank.review.v1.OpenUploadLinkResponse
 */
export type OpenUploadLinkResponse = Message<"tank.review.v1.OpenUploadLinkResponse"> & {
    /**
     * @generated from field: bool needs_password = 1;
     */
    needsPassword: boolean;
    /**
     * @generated from field: bool needs_name = 2;
     */
    needsName: boolean;
    /**
     * Sent back on every later call in place of the token and password.
     *
     * @generated from field: string session = 3;
     */
    session: string;
    /**
     * @generated from field: string name = 4;
     */
    name: string;
    /**
     * @generated from field: string message = 5;
     */
    message: string;
    /**
     * @generated from field: string workspace_name = 6;
     */
    workspaceName: string;
    /**
     * @generated from field: int64 max_bytes_per_file = 7;
     */
    maxBytesPerFile: bigint;
    /**
     * -1 for no limit
     *
     * @generated from field: int32 files_left = 8;
     */
    filesLeft: number;
    /**
     * @generated from field: repeated string kinds = 9;
     */
    kinds: string[];
    /**
     * @generated from field: google.protobuf.Timestamp expires_at = 10;
     */
    expiresAt?: Timestamp;
};
/**
 * Describes the message tank.review.v1.OpenUploadLinkResponse.
 * Use `create(OpenUploadLinkResponseSchema)` to create a new message.
 */
export declare const OpenUploadLinkResponseSchema: GenMessage<OpenUploadLinkResponse>;
/**
 * One file through the link: the same resumable multipart upload as files.v1 media uploads.
 *
 * @generated from message tank.review.v1.StartLinkUploadRequest
 */
export type StartLinkUploadRequest = Message<"tank.review.v1.StartLinkUploadRequest"> & {
    /**
     * @generated from field: string session = 1;
     */
    session: string;
    /**
     * @generated from field: string name = 2;
     */
    name: string;
    /**
     * @generated from field: string mime = 3;
     */
    mime: string;
    /**
     * @generated from field: int64 size = 4;
     */
    size: bigint;
};
/**
 * Describes the message tank.review.v1.StartLinkUploadRequest.
 * Use `create(StartLinkUploadRequestSchema)` to create a new message.
 */
export declare const StartLinkUploadRequestSchema: GenMessage<StartLinkUploadRequest>;
/**
 * @generated from message tank.review.v1.StartLinkUploadResponse
 */
export type StartLinkUploadResponse = Message<"tank.review.v1.StartLinkUploadResponse"> & {
    /**
     * @generated from field: string file_id = 1;
     */
    fileId: string;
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
 * Describes the message tank.review.v1.StartLinkUploadResponse.
 * Use `create(StartLinkUploadResponseSchema)` to create a new message.
 */
export declare const StartLinkUploadResponseSchema: GenMessage<StartLinkUploadResponse>;
/**
 * @generated from message tank.review.v1.SignLinkPartsRequest
 */
export type SignLinkPartsRequest = Message<"tank.review.v1.SignLinkPartsRequest"> & {
    /**
     * @generated from field: string session = 1;
     */
    session: string;
    /**
     * @generated from field: string file_id = 2;
     */
    fileId: string;
    /**
     * @generated from field: string upload_id = 3;
     */
    uploadId: string;
    /**
     * @generated from field: repeated int32 part_numbers = 4;
     */
    partNumbers: number[];
};
/**
 * Describes the message tank.review.v1.SignLinkPartsRequest.
 * Use `create(SignLinkPartsRequestSchema)` to create a new message.
 */
export declare const SignLinkPartsRequestSchema: GenMessage<SignLinkPartsRequest>;
/**
 * @generated from message tank.review.v1.SignLinkPartsResponse
 */
export type SignLinkPartsResponse = Message<"tank.review.v1.SignLinkPartsResponse"> & {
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
 * Describes the message tank.review.v1.SignLinkPartsResponse.
 * Use `create(SignLinkPartsResponseSchema)` to create a new message.
 */
export declare const SignLinkPartsResponseSchema: GenMessage<SignLinkPartsResponse>;
/**
 * @generated from message tank.review.v1.LinkUploadedPart
 */
export type LinkUploadedPart = Message<"tank.review.v1.LinkUploadedPart"> & {
    /**
     * @generated from field: int32 part_number = 1;
     */
    partNumber: number;
    /**
     * @generated from field: string etag = 2;
     */
    etag: string;
};
/**
 * Describes the message tank.review.v1.LinkUploadedPart.
 * Use `create(LinkUploadedPartSchema)` to create a new message.
 */
export declare const LinkUploadedPartSchema: GenMessage<LinkUploadedPart>;
/**
 * @generated from message tank.review.v1.FinishLinkUploadRequest
 */
export type FinishLinkUploadRequest = Message<"tank.review.v1.FinishLinkUploadRequest"> & {
    /**
     * @generated from field: string session = 1;
     */
    session: string;
    /**
     * @generated from field: string file_id = 2;
     */
    fileId: string;
    /**
     * @generated from field: string upload_id = 3;
     */
    uploadId: string;
    /**
     * @generated from field: repeated tank.review.v1.LinkUploadedPart parts = 4;
     */
    parts: LinkUploadedPart[];
};
/**
 * Describes the message tank.review.v1.FinishLinkUploadRequest.
 * Use `create(FinishLinkUploadRequestSchema)` to create a new message.
 */
export declare const FinishLinkUploadRequestSchema: GenMessage<FinishLinkUploadRequest>;
/**
 * @generated from message tank.review.v1.FinishLinkUploadResponse
 */
export type FinishLinkUploadResponse = Message<"tank.review.v1.FinishLinkUploadResponse"> & {
    /**
     * The asset made from the file.
     *
     * @generated from field: string asset_id = 1;
     */
    assetId: string;
    /**
     * @generated from field: int32 files_left = 2;
     */
    filesLeft: number;
};
/**
 * Describes the message tank.review.v1.FinishLinkUploadResponse.
 * Use `create(FinishLinkUploadResponseSchema)` to create a new message.
 */
export declare const FinishLinkUploadResponseSchema: GenMessage<FinishLinkUploadResponse>;
/**
 * How a presentation looks: the workspace's brand rather than TANK's.
 *
 * @generated from message tank.review.v1.PresentationBrand
 */
export type PresentationBrand = Message<"tank.review.v1.PresentationBrand"> & {
    /**
     * @generated from field: string logo_file_id = 1;
     */
    logoFileId: string;
    /**
     * #rrggbb
     *
     * @generated from field: string accent_color = 2;
     */
    accentColor: string;
    /**
     * #rrggbb
     *
     * @generated from field: string background_color = 3;
     */
    backgroundColor: string;
    /**
     * @generated from field: string header = 4;
     */
    header: string;
    /**
     * @generated from field: string description = 5;
     */
    description: string;
    /**
     * grid | reel (one after another) | single
     *
     * @generated from field: string layout = 6;
     */
    layout: string;
    /**
     * @generated from field: bool dark = 7;
     */
    dark: boolean;
};
/**
 * Describes the message tank.review.v1.PresentationBrand.
 * Use `create(PresentationBrandSchema)` to create a new message.
 */
export declare const PresentationBrandSchema: GenMessage<PresentationBrand>;
/**
 * A hand-picked, branded showcase of assets for a client (frame.io "Presentations"): a page
 * with no comments, opened by its link like a review link.
 *
 * @generated from message tank.review.v1.Presentation
 */
export type Presentation = Message<"tank.review.v1.Presentation"> & {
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
     * @generated from field: repeated string asset_ids = 5;
     */
    assetIds: string[];
    /**
     * @generated from field: tank.review.v1.PresentationBrand brand = 6;
     */
    brand?: PresentationBrand;
    /**
     * @generated from field: string url = 7;
     */
    url: string;
    /**
     * @generated from field: bool has_password = 8;
     */
    hasPassword: boolean;
    /**
     * @generated from field: google.protobuf.Timestamp expires_at = 9;
     */
    expiresAt?: Timestamp;
    /**
     * @generated from field: bool allow_download = 10;
     */
    allowDownload: boolean;
    /**
     * @generated from field: bool revoked = 11;
     */
    revoked: boolean;
    /**
     * @generated from field: int32 view_count = 12;
     */
    viewCount: number;
    /**
     * @generated from field: string created_by = 13;
     */
    createdBy: string;
    /**
     * @generated from field: google.protobuf.Timestamp created_at = 14;
     */
    createdAt?: Timestamp;
    /**
     * @generated from field: google.protobuf.Timestamp updated_at = 15;
     */
    updatedAt?: Timestamp;
};
/**
 * Describes the message tank.review.v1.Presentation.
 * Use `create(PresentationSchema)` to create a new message.
 */
export declare const PresentationSchema: GenMessage<Presentation>;
/**
 * @generated from message tank.review.v1.CreatePresentationRequest
 */
export type CreatePresentationRequest = Message<"tank.review.v1.CreatePresentationRequest"> & {
    /**
     * @generated from field: string workspace_id = 1;
     */
    workspaceId: string;
    /**
     * @generated from field: string channel_id = 2;
     */
    channelId: string;
    /**
     * @generated from field: string title = 3;
     */
    title: string;
    /**
     * @generated from field: repeated string asset_ids = 4;
     */
    assetIds: string[];
    /**
     * @generated from field: tank.review.v1.PresentationBrand brand = 5;
     */
    brand?: PresentationBrand;
    /**
     * @generated from field: string password = 6;
     */
    password: string;
    /**
     * @generated from field: google.protobuf.Timestamp expires_at = 7;
     */
    expiresAt?: Timestamp;
    /**
     * @generated from field: bool allow_download = 8;
     */
    allowDownload: boolean;
};
/**
 * Describes the message tank.review.v1.CreatePresentationRequest.
 * Use `create(CreatePresentationRequestSchema)` to create a new message.
 */
export declare const CreatePresentationRequestSchema: GenMessage<CreatePresentationRequest>;
/**
 * @generated from message tank.review.v1.CreatePresentationResponse
 */
export type CreatePresentationResponse = Message<"tank.review.v1.CreatePresentationResponse"> & {
    /**
     * @generated from field: tank.review.v1.Presentation presentation = 1;
     */
    presentation?: Presentation;
};
/**
 * Describes the message tank.review.v1.CreatePresentationResponse.
 * Use `create(CreatePresentationResponseSchema)` to create a new message.
 */
export declare const CreatePresentationResponseSchema: GenMessage<CreatePresentationResponse>;
/**
 * @generated from message tank.review.v1.UpdatePresentationRequest
 */
export type UpdatePresentationRequest = Message<"tank.review.v1.UpdatePresentationRequest"> & {
    /**
     * @generated from field: string presentation_id = 1;
     */
    presentationId: string;
    /**
     * @generated from field: string title = 2;
     */
    title: string;
    /**
     * @generated from field: repeated string asset_ids = 3;
     */
    assetIds: string[];
    /**
     * @generated from field: tank.review.v1.PresentationBrand brand = 4;
     */
    brand?: PresentationBrand;
    /**
     * @generated from field: string password = 5;
     */
    password: string;
    /**
     * @generated from field: google.protobuf.Timestamp expires_at = 6;
     */
    expiresAt?: Timestamp;
    /**
     * @generated from field: bool allow_download = 7;
     */
    allowDownload: boolean;
    /**
     * @generated from field: bool revoked = 8;
     */
    revoked: boolean;
    /**
     * Which fields to apply: title, asset_ids, brand, password, expires_at, allow_download, revoked.
     *
     * @generated from field: repeated string update = 9;
     */
    update: string[];
};
/**
 * Describes the message tank.review.v1.UpdatePresentationRequest.
 * Use `create(UpdatePresentationRequestSchema)` to create a new message.
 */
export declare const UpdatePresentationRequestSchema: GenMessage<UpdatePresentationRequest>;
/**
 * @generated from message tank.review.v1.UpdatePresentationResponse
 */
export type UpdatePresentationResponse = Message<"tank.review.v1.UpdatePresentationResponse"> & {
    /**
     * @generated from field: tank.review.v1.Presentation presentation = 1;
     */
    presentation?: Presentation;
};
/**
 * Describes the message tank.review.v1.UpdatePresentationResponse.
 * Use `create(UpdatePresentationResponseSchema)` to create a new message.
 */
export declare const UpdatePresentationResponseSchema: GenMessage<UpdatePresentationResponse>;
/**
 * @generated from message tank.review.v1.ListPresentationsRequest
 */
export type ListPresentationsRequest = Message<"tank.review.v1.ListPresentationsRequest"> & {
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
 * Describes the message tank.review.v1.ListPresentationsRequest.
 * Use `create(ListPresentationsRequestSchema)` to create a new message.
 */
export declare const ListPresentationsRequestSchema: GenMessage<ListPresentationsRequest>;
/**
 * @generated from message tank.review.v1.ListPresentationsResponse
 */
export type ListPresentationsResponse = Message<"tank.review.v1.ListPresentationsResponse"> & {
    /**
     * @generated from field: repeated tank.review.v1.Presentation presentations = 1;
     */
    presentations: Presentation[];
};
/**
 * Describes the message tank.review.v1.ListPresentationsResponse.
 * Use `create(ListPresentationsResponseSchema)` to create a new message.
 */
export declare const ListPresentationsResponseSchema: GenMessage<ListPresentationsResponse>;
/**
 * @generated from message tank.review.v1.DeletePresentationRequest
 */
export type DeletePresentationRequest = Message<"tank.review.v1.DeletePresentationRequest"> & {
    /**
     * @generated from field: string presentation_id = 1;
     */
    presentationId: string;
};
/**
 * Describes the message tank.review.v1.DeletePresentationRequest.
 * Use `create(DeletePresentationRequestSchema)` to create a new message.
 */
export declare const DeletePresentationRequestSchema: GenMessage<DeletePresentationRequest>;
/**
 * @generated from message tank.review.v1.DeletePresentationResponse
 */
export type DeletePresentationResponse = Message<"tank.review.v1.DeletePresentationResponse"> & {};
/**
 * Describes the message tank.review.v1.DeletePresentationResponse.
 * Use `create(DeletePresentationResponseSchema)` to create a new message.
 */
export declare const DeletePresentationResponseSchema: GenMessage<DeletePresentationResponse>;
/**
 * Served without sign-in.
 *
 * @generated from message tank.review.v1.OpenPresentationRequest
 */
export type OpenPresentationRequest = Message<"tank.review.v1.OpenPresentationRequest"> & {
    /**
     * @generated from field: string token = 1;
     */
    token: string;
    /**
     * @generated from field: string password = 2;
     */
    password: string;
};
/**
 * Describes the message tank.review.v1.OpenPresentationRequest.
 * Use `create(OpenPresentationRequestSchema)` to create a new message.
 */
export declare const OpenPresentationRequestSchema: GenMessage<OpenPresentationRequest>;
/**
 * @generated from message tank.review.v1.PresentationItem
 */
export type PresentationItem = Message<"tank.review.v1.PresentationItem"> & {
    /**
     * @generated from field: string asset_id = 1;
     */
    assetId: string;
    /**
     * @generated from field: string title = 2;
     */
    title: string;
    /**
     * @generated from field: string description = 3;
     */
    description: string;
    /**
     * @generated from field: string kind = 4;
     */
    kind: string;
    /**
     * @generated from field: int64 duration_ms = 5;
     */
    durationMs: bigint;
    /**
     * @generated from field: string poster_url = 6;
     */
    posterUrl: string;
    /**
     * HLS playlist (signed) for video and audio; the picture for an image.
     *
     * @generated from field: string play_url = 7;
     */
    playUrl: string;
    /**
     * empty unless the presentation allows downloads
     *
     * @generated from field: string download_url = 8;
     */
    downloadUrl: string;
};
/**
 * Describes the message tank.review.v1.PresentationItem.
 * Use `create(PresentationItemSchema)` to create a new message.
 */
export declare const PresentationItemSchema: GenMessage<PresentationItem>;
/**
 * @generated from message tank.review.v1.OpenPresentationResponse
 */
export type OpenPresentationResponse = Message<"tank.review.v1.OpenPresentationResponse"> & {
    /**
     * @generated from field: bool needs_password = 1;
     */
    needsPassword: boolean;
    /**
     * @generated from field: string title = 2;
     */
    title: string;
    /**
     * @generated from field: string workspace_name = 3;
     */
    workspaceName: string;
    /**
     * @generated from field: tank.review.v1.PresentationBrand brand = 4;
     */
    brand?: PresentationBrand;
    /**
     * A signed address for the brand's logo, when it has one.
     *
     * @generated from field: string logo_url = 5;
     */
    logoUrl: string;
    /**
     * @generated from field: repeated tank.review.v1.PresentationItem items = 6;
     */
    items: PresentationItem[];
};
/**
 * Describes the message tank.review.v1.OpenPresentationResponse.
 * Use `create(OpenPresentationResponseSchema)` to create a new message.
 */
export declare const OpenPresentationResponseSchema: GenMessage<OpenPresentationResponse>;
/**
 * A to-do on an asset (frame.io "Tasks"): who does it, by when, optionally from a comment.
 *
 * @generated from message tank.review.v1.AssetTask
 */
export type AssetTask = Message<"tank.review.v1.AssetTask"> & {
    /**
     * @generated from field: string id = 1;
     */
    id: string;
    /**
     * @generated from field: string asset_id = 2;
     */
    assetId: string;
    /**
     * @generated from field: string title = 3;
     */
    title: string;
    /**
     * empty for nobody yet
     *
     * @generated from field: string assignee_id = 4;
     */
    assigneeId: string;
    /**
     * @generated from field: string assignee_name = 5;
     */
    assigneeName: string;
    /**
     * @generated from field: google.protobuf.Timestamp due_at = 6;
     */
    dueAt?: Timestamp;
    /**
     * @generated from field: bool done = 7;
     */
    done: boolean;
    /**
     * The comment it was made from, when it was.
     *
     * @generated from field: string comment_id = 8;
     */
    commentId: string;
    /**
     * @generated from field: string created_by = 9;
     */
    createdBy: string;
    /**
     * @generated from field: google.protobuf.Timestamp created_at = 10;
     */
    createdAt?: Timestamp;
    /**
     * @generated from field: google.protobuf.Timestamp done_at = 11;
     */
    doneAt?: Timestamp;
    /**
     * @generated from field: string asset_title = 12;
     */
    assetTitle: string;
};
/**
 * Describes the message tank.review.v1.AssetTask.
 * Use `create(AssetTaskSchema)` to create a new message.
 */
export declare const AssetTaskSchema: GenMessage<AssetTask>;
/**
 * @generated from message tank.review.v1.ListAssetTasksRequest
 */
export type ListAssetTasksRequest = Message<"tank.review.v1.ListAssetTasksRequest"> & {
    /**
     * @generated from field: string workspace_id = 1;
     */
    workspaceId: string;
    /**
     * empty for every asset
     *
     * @generated from field: string asset_id = 2;
     */
    assetId: string;
    /**
     * "me" for the caller
     *
     * @generated from field: string assignee_id = 3;
     */
    assigneeId: string;
    /**
     * @generated from field: bool include_done = 4;
     */
    includeDone: boolean;
};
/**
 * Describes the message tank.review.v1.ListAssetTasksRequest.
 * Use `create(ListAssetTasksRequestSchema)` to create a new message.
 */
export declare const ListAssetTasksRequestSchema: GenMessage<ListAssetTasksRequest>;
/**
 * @generated from message tank.review.v1.ListAssetTasksResponse
 */
export type ListAssetTasksResponse = Message<"tank.review.v1.ListAssetTasksResponse"> & {
    /**
     * @generated from field: repeated tank.review.v1.AssetTask tasks = 1;
     */
    tasks: AssetTask[];
};
/**
 * Describes the message tank.review.v1.ListAssetTasksResponse.
 * Use `create(ListAssetTasksResponseSchema)` to create a new message.
 */
export declare const ListAssetTasksResponseSchema: GenMessage<ListAssetTasksResponse>;
/**
 * @generated from message tank.review.v1.AddAssetTaskRequest
 */
export type AddAssetTaskRequest = Message<"tank.review.v1.AddAssetTaskRequest"> & {
    /**
     * @generated from field: string asset_id = 1;
     */
    assetId: string;
    /**
     * @generated from field: string title = 2;
     */
    title: string;
    /**
     * @generated from field: string assignee_id = 3;
     */
    assigneeId: string;
    /**
     * @generated from field: google.protobuf.Timestamp due_at = 4;
     */
    dueAt?: Timestamp;
    /**
     * @generated from field: string comment_id = 5;
     */
    commentId: string;
};
/**
 * Describes the message tank.review.v1.AddAssetTaskRequest.
 * Use `create(AddAssetTaskRequestSchema)` to create a new message.
 */
export declare const AddAssetTaskRequestSchema: GenMessage<AddAssetTaskRequest>;
/**
 * @generated from message tank.review.v1.AddAssetTaskResponse
 */
export type AddAssetTaskResponse = Message<"tank.review.v1.AddAssetTaskResponse"> & {
    /**
     * @generated from field: tank.review.v1.AssetTask task = 1;
     */
    task?: AssetTask;
};
/**
 * Describes the message tank.review.v1.AddAssetTaskResponse.
 * Use `create(AddAssetTaskResponseSchema)` to create a new message.
 */
export declare const AddAssetTaskResponseSchema: GenMessage<AddAssetTaskResponse>;
/**
 * @generated from message tank.review.v1.UpdateAssetTaskRequest
 */
export type UpdateAssetTaskRequest = Message<"tank.review.v1.UpdateAssetTaskRequest"> & {
    /**
     * @generated from field: string task_id = 1;
     */
    taskId: string;
    /**
     * @generated from field: string title = 2;
     */
    title: string;
    /**
     * @generated from field: string assignee_id = 3;
     */
    assigneeId: string;
    /**
     * @generated from field: google.protobuf.Timestamp due_at = 4;
     */
    dueAt?: Timestamp;
    /**
     * @generated from field: bool done = 5;
     */
    done: boolean;
    /**
     * Which fields to apply: title, assignee_id, due_at, done.
     *
     * @generated from field: repeated string update = 6;
     */
    update: string[];
};
/**
 * Describes the message tank.review.v1.UpdateAssetTaskRequest.
 * Use `create(UpdateAssetTaskRequestSchema)` to create a new message.
 */
export declare const UpdateAssetTaskRequestSchema: GenMessage<UpdateAssetTaskRequest>;
/**
 * @generated from message tank.review.v1.UpdateAssetTaskResponse
 */
export type UpdateAssetTaskResponse = Message<"tank.review.v1.UpdateAssetTaskResponse"> & {
    /**
     * @generated from field: tank.review.v1.AssetTask task = 1;
     */
    task?: AssetTask;
};
/**
 * Describes the message tank.review.v1.UpdateAssetTaskResponse.
 * Use `create(UpdateAssetTaskResponseSchema)` to create a new message.
 */
export declare const UpdateAssetTaskResponseSchema: GenMessage<UpdateAssetTaskResponse>;
/**
 * @generated from message tank.review.v1.DeleteAssetTaskRequest
 */
export type DeleteAssetTaskRequest = Message<"tank.review.v1.DeleteAssetTaskRequest"> & {
    /**
     * @generated from field: string task_id = 1;
     */
    taskId: string;
};
/**
 * Describes the message tank.review.v1.DeleteAssetTaskRequest.
 * Use `create(DeleteAssetTaskRequestSchema)` to create a new message.
 */
export declare const DeleteAssetTaskRequestSchema: GenMessage<DeleteAssetTaskRequest>;
/**
 * @generated from message tank.review.v1.DeleteAssetTaskResponse
 */
export type DeleteAssetTaskResponse = Message<"tank.review.v1.DeleteAssetTaskResponse"> & {};
/**
 * Describes the message tank.review.v1.DeleteAssetTaskResponse.
 * Use `create(DeleteAssetTaskResponseSchema)` to create a new message.
 */
export declare const DeleteAssetTaskResponseSchema: GenMessage<DeleteAssetTaskResponse>;
/**
 * How long assets are kept (frame.io "Retention policies"). The narrowest policy wins: a
 * channel's over the workspace's. Assets on a legal hold are never touched.
 *
 * @generated from message tank.review.v1.RetentionPolicy
 */
export type RetentionPolicy = Message<"tank.review.v1.RetentionPolicy"> & {
    /**
     * @generated from field: string id = 1;
     */
    id: string;
    /**
     * @generated from field: string workspace_id = 2;
     */
    workspaceId: string;
    /**
     * empty for the whole workspace
     *
     * @generated from field: string channel_id = 3;
     */
    channelId: string;
    /**
     * Days after upload (or after the last change, when from_last_change).
     *
     * @generated from field: int32 days = 4;
     */
    days: number;
    /**
     * @generated from field: bool from_last_change = 5;
     */
    fromLastChange: boolean;
    /**
     * archive (move masters to the archive tier) | delete (to the trash, then gone after 30 days)
     *
     * @generated from field: string action = 6;
     */
    action: string;
    /**
     * Only these kinds; empty for every kind.
     *
     * @generated from field: repeated string kinds = 7;
     */
    kinds: string[];
    /**
     * Assets with any of these approval statuses are kept; e.g. approved.
     *
     * @generated from field: repeated string keep_statuses = 8;
     */
    keepStatuses: string[];
    /**
     * @generated from field: bool enabled = 9;
     */
    enabled: boolean;
    /**
     * @generated from field: string updated_by = 10;
     */
    updatedBy: string;
    /**
     * @generated from field: google.protobuf.Timestamp updated_at = 11;
     */
    updatedAt?: Timestamp;
    /**
     * How many assets the policy would act on at its next run, and when that is.
     *
     * @generated from field: int32 due_count = 12;
     */
    dueCount: number;
    /**
     * @generated from field: google.protobuf.Timestamp next_run_at = 13;
     */
    nextRunAt?: Timestamp;
};
/**
 * Describes the message tank.review.v1.RetentionPolicy.
 * Use `create(RetentionPolicySchema)` to create a new message.
 */
export declare const RetentionPolicySchema: GenMessage<RetentionPolicy>;
/**
 * @generated from message tank.review.v1.ListRetentionPoliciesRequest
 */
export type ListRetentionPoliciesRequest = Message<"tank.review.v1.ListRetentionPoliciesRequest"> & {
    /**
     * @generated from field: string workspace_id = 1;
     */
    workspaceId: string;
};
/**
 * Describes the message tank.review.v1.ListRetentionPoliciesRequest.
 * Use `create(ListRetentionPoliciesRequestSchema)` to create a new message.
 */
export declare const ListRetentionPoliciesRequestSchema: GenMessage<ListRetentionPoliciesRequest>;
/**
 * @generated from message tank.review.v1.ListRetentionPoliciesResponse
 */
export type ListRetentionPoliciesResponse = Message<"tank.review.v1.ListRetentionPoliciesResponse"> & {
    /**
     * @generated from field: repeated tank.review.v1.RetentionPolicy policies = 1;
     */
    policies: RetentionPolicy[];
};
/**
 * Describes the message tank.review.v1.ListRetentionPoliciesResponse.
 * Use `create(ListRetentionPoliciesResponseSchema)` to create a new message.
 */
export declare const ListRetentionPoliciesResponseSchema: GenMessage<ListRetentionPoliciesResponse>;
/**
 * @generated from message tank.review.v1.SetRetentionPolicyRequest
 */
export type SetRetentionPolicyRequest = Message<"tank.review.v1.SetRetentionPolicyRequest"> & {
    /**
     * An empty id makes one.
     *
     * @generated from field: tank.review.v1.RetentionPolicy policy = 1;
     */
    policy?: RetentionPolicy;
};
/**
 * Describes the message tank.review.v1.SetRetentionPolicyRequest.
 * Use `create(SetRetentionPolicyRequestSchema)` to create a new message.
 */
export declare const SetRetentionPolicyRequestSchema: GenMessage<SetRetentionPolicyRequest>;
/**
 * @generated from message tank.review.v1.SetRetentionPolicyResponse
 */
export type SetRetentionPolicyResponse = Message<"tank.review.v1.SetRetentionPolicyResponse"> & {
    /**
     * @generated from field: tank.review.v1.RetentionPolicy policy = 1;
     */
    policy?: RetentionPolicy;
};
/**
 * Describes the message tank.review.v1.SetRetentionPolicyResponse.
 * Use `create(SetRetentionPolicyResponseSchema)` to create a new message.
 */
export declare const SetRetentionPolicyResponseSchema: GenMessage<SetRetentionPolicyResponse>;
/**
 * @generated from message tank.review.v1.DeleteRetentionPolicyRequest
 */
export type DeleteRetentionPolicyRequest = Message<"tank.review.v1.DeleteRetentionPolicyRequest"> & {
    /**
     * @generated from field: string policy_id = 1;
     */
    policyId: string;
};
/**
 * Describes the message tank.review.v1.DeleteRetentionPolicyRequest.
 * Use `create(DeleteRetentionPolicyRequestSchema)` to create a new message.
 */
export declare const DeleteRetentionPolicyRequestSchema: GenMessage<DeleteRetentionPolicyRequest>;
/**
 * @generated from message tank.review.v1.DeleteRetentionPolicyResponse
 */
export type DeleteRetentionPolicyResponse = Message<"tank.review.v1.DeleteRetentionPolicyResponse"> & {};
/**
 * Describes the message tank.review.v1.DeleteRetentionPolicyResponse.
 * Use `create(DeleteRetentionPolicyResponseSchema)` to create a new message.
 */
export declare const DeleteRetentionPolicyResponseSchema: GenMessage<DeleteRetentionPolicyResponse>;
/**
 * Keep one asset whatever the policy says.
 *
 * @generated from message tank.review.v1.SetLegalHoldRequest
 */
export type SetLegalHoldRequest = Message<"tank.review.v1.SetLegalHoldRequest"> & {
    /**
     * @generated from field: string asset_id = 1;
     */
    assetId: string;
    /**
     * @generated from field: bool hold = 2;
     */
    hold: boolean;
};
/**
 * Describes the message tank.review.v1.SetLegalHoldRequest.
 * Use `create(SetLegalHoldRequestSchema)` to create a new message.
 */
export declare const SetLegalHoldRequestSchema: GenMessage<SetLegalHoldRequest>;
/**
 * @generated from message tank.review.v1.SetLegalHoldResponse
 */
export type SetLegalHoldResponse = Message<"tank.review.v1.SetLegalHoldResponse"> & {
    /**
     * @generated from field: bool hold = 1;
     */
    hold: boolean;
};
/**
 * Describes the message tank.review.v1.SetLegalHoldResponse.
 * Use `create(SetLegalHoldResponseSchema)` to create a new message.
 */
export declare const SetLegalHoldResponseSchema: GenMessage<SetLegalHoldResponse>;
/**
 * A bucket the customer owns that the workspace's masters live in (frame.io "Bring your own
 * storage"). TANK reaches it through a role it assumes with the external id; it never holds a key.
 *
 * @generated from message tank.review.v1.StorageTarget
 */
export type StorageTarget = Message<"tank.review.v1.StorageTarget"> & {
    /**
     * @generated from field: string workspace_id = 1;
     */
    workspaceId: string;
    /**
     * s3
     *
     * @generated from field: string provider = 2;
     */
    provider: string;
    /**
     * @generated from field: string bucket = 3;
     */
    bucket: string;
    /**
     * @generated from field: string region = 4;
     */
    region: string;
    /**
     * @generated from field: string prefix = 5;
     */
    prefix: string;
    /**
     * @generated from field: string role_arn = 6;
     */
    roleArn: string;
    /**
     * What the customer puts in the role's trust policy; made by TANK, shown to copy.
     *
     * @generated from field: string external_id = 7;
     */
    externalId: string;
    /**
     * unverified | verified | failed
     *
     * @generated from field: string state = 8;
     */
    state: string;
    /**
     * @generated from field: string error = 9;
     */
    error: string;
    /**
     * @generated from field: google.protobuf.Timestamp verified_at = 10;
     */
    verifiedAt?: Timestamp;
    /**
     * New uploads go to the bucket once verified and enabled; existing ones stay where they are.
     *
     * @generated from field: bool enabled = 11;
     */
    enabled: boolean;
    /**
     * The trust policy and bucket policy to paste, filled in.
     *
     * @generated from field: string trust_policy_json = 12;
     */
    trustPolicyJson: string;
    /**
     * @generated from field: string bucket_policy_json = 13;
     */
    bucketPolicyJson: string;
};
/**
 * Describes the message tank.review.v1.StorageTarget.
 * Use `create(StorageTargetSchema)` to create a new message.
 */
export declare const StorageTargetSchema: GenMessage<StorageTarget>;
/**
 * @generated from message tank.review.v1.GetStorageTargetRequest
 */
export type GetStorageTargetRequest = Message<"tank.review.v1.GetStorageTargetRequest"> & {
    /**
     * @generated from field: string workspace_id = 1;
     */
    workspaceId: string;
};
/**
 * Describes the message tank.review.v1.GetStorageTargetRequest.
 * Use `create(GetStorageTargetRequestSchema)` to create a new message.
 */
export declare const GetStorageTargetRequestSchema: GenMessage<GetStorageTargetRequest>;
/**
 * @generated from message tank.review.v1.GetStorageTargetResponse
 */
export type GetStorageTargetResponse = Message<"tank.review.v1.GetStorageTargetResponse"> & {
    /**
     * Unset when the workspace stores in TANK's bucket; external_id and the policies are still
     * filled in, ready to set one up.
     *
     * @generated from field: tank.review.v1.StorageTarget target = 1;
     */
    target?: StorageTarget;
};
/**
 * Describes the message tank.review.v1.GetStorageTargetResponse.
 * Use `create(GetStorageTargetResponseSchema)` to create a new message.
 */
export declare const GetStorageTargetResponseSchema: GenMessage<GetStorageTargetResponse>;
/**
 * @generated from message tank.review.v1.SetStorageTargetRequest
 */
export type SetStorageTargetRequest = Message<"tank.review.v1.SetStorageTargetRequest"> & {
    /**
     * @generated from field: string workspace_id = 1;
     */
    workspaceId: string;
    /**
     * @generated from field: string bucket = 2;
     */
    bucket: string;
    /**
     * @generated from field: string region = 3;
     */
    region: string;
    /**
     * @generated from field: string prefix = 4;
     */
    prefix: string;
    /**
     * @generated from field: string role_arn = 5;
     */
    roleArn: string;
    /**
     * @generated from field: bool enabled = 6;
     */
    enabled: boolean;
};
/**
 * Describes the message tank.review.v1.SetStorageTargetRequest.
 * Use `create(SetStorageTargetRequestSchema)` to create a new message.
 */
export declare const SetStorageTargetRequestSchema: GenMessage<SetStorageTargetRequest>;
/**
 * @generated from message tank.review.v1.SetStorageTargetResponse
 */
export type SetStorageTargetResponse = Message<"tank.review.v1.SetStorageTargetResponse"> & {
    /**
     * @generated from field: tank.review.v1.StorageTarget target = 1;
     */
    target?: StorageTarget;
};
/**
 * Describes the message tank.review.v1.SetStorageTargetResponse.
 * Use `create(SetStorageTargetResponseSchema)` to create a new message.
 */
export declare const SetStorageTargetResponseSchema: GenMessage<SetStorageTargetResponse>;
/**
 * Assume the role, write, read and delete one small object, and say what failed.
 *
 * @generated from message tank.review.v1.VerifyStorageTargetRequest
 */
export type VerifyStorageTargetRequest = Message<"tank.review.v1.VerifyStorageTargetRequest"> & {
    /**
     * @generated from field: string workspace_id = 1;
     */
    workspaceId: string;
};
/**
 * Describes the message tank.review.v1.VerifyStorageTargetRequest.
 * Use `create(VerifyStorageTargetRequestSchema)` to create a new message.
 */
export declare const VerifyStorageTargetRequestSchema: GenMessage<VerifyStorageTargetRequest>;
/**
 * @generated from message tank.review.v1.VerifyStorageTargetResponse
 */
export type VerifyStorageTargetResponse = Message<"tank.review.v1.VerifyStorageTargetResponse"> & {
    /**
     * @generated from field: tank.review.v1.StorageTarget target = 1;
     */
    target?: StorageTarget;
};
/**
 * Describes the message tank.review.v1.VerifyStorageTargetResponse.
 * Use `create(VerifyStorageTargetResponseSchema)` to create a new message.
 */
export declare const VerifyStorageTargetResponseSchema: GenMessage<VerifyStorageTargetResponse>;
/**
 * @generated from message tank.review.v1.RemoveStorageTargetRequest
 */
export type RemoveStorageTargetRequest = Message<"tank.review.v1.RemoveStorageTargetRequest"> & {
    /**
     * @generated from field: string workspace_id = 1;
     */
    workspaceId: string;
};
/**
 * Describes the message tank.review.v1.RemoveStorageTargetRequest.
 * Use `create(RemoveStorageTargetRequestSchema)` to create a new message.
 */
export declare const RemoveStorageTargetRequestSchema: GenMessage<RemoveStorageTargetRequest>;
/**
 * @generated from message tank.review.v1.RemoveStorageTargetResponse
 */
export type RemoveStorageTargetResponse = Message<"tank.review.v1.RemoveStorageTargetResponse"> & {};
/**
 * Describes the message tank.review.v1.RemoveStorageTargetResponse.
 * Use `create(RemoveStorageTargetResponseSchema)` to create a new message.
 */
export declare const RemoveStorageTargetResponseSchema: GenMessage<RemoveStorageTargetResponse>;
/**
 * The desktop app mounts Keyframe as a drive over WebDAV at drive_url, signed in with a
 * token made here (never the person's password). Folders are channels, then collections.
 *
 * @generated from message tank.review.v1.DriveAccess
 */
export type DriveAccess = Message<"tank.review.v1.DriveAccess"> & {
    /**
     * @generated from field: string drive_url = 1;
     */
    driveUrl: string;
    /**
     * @generated from field: string username = 2;
     */
    username: string;
    /**
     * Shown once, when made.
     *
     * @generated from field: string token = 3;
     */
    token: string;
    /**
     * @generated from field: string token_id = 4;
     */
    tokenId: string;
    /**
     * @generated from field: google.protobuf.Timestamp created_at = 5;
     */
    createdAt?: Timestamp;
    /**
     * @generated from field: google.protobuf.Timestamp last_used_at = 6;
     */
    lastUsedAt?: Timestamp;
    /**
     * read | read_write
     *
     * @generated from field: string mode = 7;
     */
    mode: string;
};
/**
 * Describes the message tank.review.v1.DriveAccess.
 * Use `create(DriveAccessSchema)` to create a new message.
 */
export declare const DriveAccessSchema: GenMessage<DriveAccess>;
/**
 * @generated from message tank.review.v1.CreateDriveAccessRequest
 */
export type CreateDriveAccessRequest = Message<"tank.review.v1.CreateDriveAccessRequest"> & {
    /**
     * @generated from field: string workspace_id = 1;
     */
    workspaceId: string;
    /**
     * @generated from field: string mode = 2;
     */
    mode: string;
    /**
     * Names the token in the list, e.g. "Robby's MacBook".
     *
     * @generated from field: string device_name = 3;
     */
    deviceName: string;
};
/**
 * Describes the message tank.review.v1.CreateDriveAccessRequest.
 * Use `create(CreateDriveAccessRequestSchema)` to create a new message.
 */
export declare const CreateDriveAccessRequestSchema: GenMessage<CreateDriveAccessRequest>;
/**
 * @generated from message tank.review.v1.CreateDriveAccessResponse
 */
export type CreateDriveAccessResponse = Message<"tank.review.v1.CreateDriveAccessResponse"> & {
    /**
     * @generated from field: tank.review.v1.DriveAccess access = 1;
     */
    access?: DriveAccess;
};
/**
 * Describes the message tank.review.v1.CreateDriveAccessResponse.
 * Use `create(CreateDriveAccessResponseSchema)` to create a new message.
 */
export declare const CreateDriveAccessResponseSchema: GenMessage<CreateDriveAccessResponse>;
/**
 * @generated from message tank.review.v1.ListDriveAccessRequest
 */
export type ListDriveAccessRequest = Message<"tank.review.v1.ListDriveAccessRequest"> & {
    /**
     * @generated from field: string workspace_id = 1;
     */
    workspaceId: string;
};
/**
 * Describes the message tank.review.v1.ListDriveAccessRequest.
 * Use `create(ListDriveAccessRequestSchema)` to create a new message.
 */
export declare const ListDriveAccessRequestSchema: GenMessage<ListDriveAccessRequest>;
/**
 * @generated from message tank.review.v1.ListDriveAccessResponse
 */
export type ListDriveAccessResponse = Message<"tank.review.v1.ListDriveAccessResponse"> & {
    /**
     * token is empty here
     *
     * @generated from field: repeated tank.review.v1.DriveAccess access = 1;
     */
    access: DriveAccess[];
};
/**
 * Describes the message tank.review.v1.ListDriveAccessResponse.
 * Use `create(ListDriveAccessResponseSchema)` to create a new message.
 */
export declare const ListDriveAccessResponseSchema: GenMessage<ListDriveAccessResponse>;
/**
 * @generated from message tank.review.v1.RevokeDriveAccessRequest
 */
export type RevokeDriveAccessRequest = Message<"tank.review.v1.RevokeDriveAccessRequest"> & {
    /**
     * @generated from field: string workspace_id = 1;
     */
    workspaceId: string;
    /**
     * @generated from field: string token_id = 2;
     */
    tokenId: string;
};
/**
 * Describes the message tank.review.v1.RevokeDriveAccessRequest.
 * Use `create(RevokeDriveAccessRequestSchema)` to create a new message.
 */
export declare const RevokeDriveAccessRequestSchema: GenMessage<RevokeDriveAccessRequest>;
/**
 * @generated from message tank.review.v1.RevokeDriveAccessResponse
 */
export type RevokeDriveAccessResponse = Message<"tank.review.v1.RevokeDriveAccessResponse"> & {};
/**
 * Describes the message tank.review.v1.RevokeDriveAccessResponse.
 * Use `create(RevokeDriveAccessResponseSchema)` to create a new message.
 */
export declare const RevokeDriveAccessResponseSchema: GenMessage<RevokeDriveAccessResponse>;
/**
 * For people in the workspace.
 *
 * @generated from service tank.review.v1.CollabService
 */
export declare const CollabService: GenService<{
    /**
     * @generated from rpc tank.review.v1.CollabService.CreateUploadLink
     */
    createUploadLink: {
        methodKind: "unary";
        input: typeof CreateUploadLinkRequestSchema;
        output: typeof CreateUploadLinkResponseSchema;
    };
    /**
     * @generated from rpc tank.review.v1.CollabService.ListUploadLinks
     */
    listUploadLinks: {
        methodKind: "unary";
        input: typeof ListUploadLinksRequestSchema;
        output: typeof ListUploadLinksResponseSchema;
    };
    /**
     * @generated from rpc tank.review.v1.CollabService.RevokeUploadLink
     */
    revokeUploadLink: {
        methodKind: "unary";
        input: typeof RevokeUploadLinkRequestSchema;
        output: typeof RevokeUploadLinkResponseSchema;
    };
    /**
     * @generated from rpc tank.review.v1.CollabService.CreatePresentation
     */
    createPresentation: {
        methodKind: "unary";
        input: typeof CreatePresentationRequestSchema;
        output: typeof CreatePresentationResponseSchema;
    };
    /**
     * @generated from rpc tank.review.v1.CollabService.UpdatePresentation
     */
    updatePresentation: {
        methodKind: "unary";
        input: typeof UpdatePresentationRequestSchema;
        output: typeof UpdatePresentationResponseSchema;
    };
    /**
     * @generated from rpc tank.review.v1.CollabService.ListPresentations
     */
    listPresentations: {
        methodKind: "unary";
        input: typeof ListPresentationsRequestSchema;
        output: typeof ListPresentationsResponseSchema;
    };
    /**
     * @generated from rpc tank.review.v1.CollabService.DeletePresentation
     */
    deletePresentation: {
        methodKind: "unary";
        input: typeof DeletePresentationRequestSchema;
        output: typeof DeletePresentationResponseSchema;
    };
    /**
     * @generated from rpc tank.review.v1.CollabService.ListAssetTasks
     */
    listAssetTasks: {
        methodKind: "unary";
        input: typeof ListAssetTasksRequestSchema;
        output: typeof ListAssetTasksResponseSchema;
    };
    /**
     * @generated from rpc tank.review.v1.CollabService.AddAssetTask
     */
    addAssetTask: {
        methodKind: "unary";
        input: typeof AddAssetTaskRequestSchema;
        output: typeof AddAssetTaskResponseSchema;
    };
    /**
     * @generated from rpc tank.review.v1.CollabService.UpdateAssetTask
     */
    updateAssetTask: {
        methodKind: "unary";
        input: typeof UpdateAssetTaskRequestSchema;
        output: typeof UpdateAssetTaskResponseSchema;
    };
    /**
     * @generated from rpc tank.review.v1.CollabService.DeleteAssetTask
     */
    deleteAssetTask: {
        methodKind: "unary";
        input: typeof DeleteAssetTaskRequestSchema;
        output: typeof DeleteAssetTaskResponseSchema;
    };
    /**
     * @generated from rpc tank.review.v1.CollabService.ListRetentionPolicies
     */
    listRetentionPolicies: {
        methodKind: "unary";
        input: typeof ListRetentionPoliciesRequestSchema;
        output: typeof ListRetentionPoliciesResponseSchema;
    };
    /**
     * @generated from rpc tank.review.v1.CollabService.SetRetentionPolicy
     */
    setRetentionPolicy: {
        methodKind: "unary";
        input: typeof SetRetentionPolicyRequestSchema;
        output: typeof SetRetentionPolicyResponseSchema;
    };
    /**
     * @generated from rpc tank.review.v1.CollabService.DeleteRetentionPolicy
     */
    deleteRetentionPolicy: {
        methodKind: "unary";
        input: typeof DeleteRetentionPolicyRequestSchema;
        output: typeof DeleteRetentionPolicyResponseSchema;
    };
    /**
     * @generated from rpc tank.review.v1.CollabService.SetLegalHold
     */
    setLegalHold: {
        methodKind: "unary";
        input: typeof SetLegalHoldRequestSchema;
        output: typeof SetLegalHoldResponseSchema;
    };
    /**
     * @generated from rpc tank.review.v1.CollabService.GetStorageTarget
     */
    getStorageTarget: {
        methodKind: "unary";
        input: typeof GetStorageTargetRequestSchema;
        output: typeof GetStorageTargetResponseSchema;
    };
    /**
     * @generated from rpc tank.review.v1.CollabService.SetStorageTarget
     */
    setStorageTarget: {
        methodKind: "unary";
        input: typeof SetStorageTargetRequestSchema;
        output: typeof SetStorageTargetResponseSchema;
    };
    /**
     * @generated from rpc tank.review.v1.CollabService.VerifyStorageTarget
     */
    verifyStorageTarget: {
        methodKind: "unary";
        input: typeof VerifyStorageTargetRequestSchema;
        output: typeof VerifyStorageTargetResponseSchema;
    };
    /**
     * @generated from rpc tank.review.v1.CollabService.RemoveStorageTarget
     */
    removeStorageTarget: {
        methodKind: "unary";
        input: typeof RemoveStorageTargetRequestSchema;
        output: typeof RemoveStorageTargetResponseSchema;
    };
    /**
     * @generated from rpc tank.review.v1.CollabService.CreateDriveAccess
     */
    createDriveAccess: {
        methodKind: "unary";
        input: typeof CreateDriveAccessRequestSchema;
        output: typeof CreateDriveAccessResponseSchema;
    };
    /**
     * @generated from rpc tank.review.v1.CollabService.ListDriveAccess
     */
    listDriveAccess: {
        methodKind: "unary";
        input: typeof ListDriveAccessRequestSchema;
        output: typeof ListDriveAccessResponseSchema;
    };
    /**
     * @generated from rpc tank.review.v1.CollabService.RevokeDriveAccess
     */
    revokeDriveAccess: {
        methodKind: "unary";
        input: typeof RevokeDriveAccessRequestSchema;
        output: typeof RevokeDriveAccessResponseSchema;
    };
}>;
/**
 * Served without sign-in: upload links and presentations.
 *
 * @generated from service tank.review.v1.PublicCollabService
 */
export declare const PublicCollabService: GenService<{
    /**
     * @generated from rpc tank.review.v1.PublicCollabService.OpenUploadLink
     */
    openUploadLink: {
        methodKind: "unary";
        input: typeof OpenUploadLinkRequestSchema;
        output: typeof OpenUploadLinkResponseSchema;
    };
    /**
     * @generated from rpc tank.review.v1.PublicCollabService.StartLinkUpload
     */
    startLinkUpload: {
        methodKind: "unary";
        input: typeof StartLinkUploadRequestSchema;
        output: typeof StartLinkUploadResponseSchema;
    };
    /**
     * @generated from rpc tank.review.v1.PublicCollabService.SignLinkParts
     */
    signLinkParts: {
        methodKind: "unary";
        input: typeof SignLinkPartsRequestSchema;
        output: typeof SignLinkPartsResponseSchema;
    };
    /**
     * @generated from rpc tank.review.v1.PublicCollabService.FinishLinkUpload
     */
    finishLinkUpload: {
        methodKind: "unary";
        input: typeof FinishLinkUploadRequestSchema;
        output: typeof FinishLinkUploadResponseSchema;
    };
    /**
     * @generated from rpc tank.review.v1.PublicCollabService.OpenPresentation
     */
    openPresentation: {
        methodKind: "unary";
        input: typeof OpenPresentationRequestSchema;
        output: typeof OpenPresentationResponseSchema;
    };
}>;

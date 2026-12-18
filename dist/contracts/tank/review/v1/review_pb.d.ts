import type { GenEnum, GenFile, GenMessage, GenService } from "@bufbuild/protobuf/codegenv1";
import type { Timestamp } from "@bufbuild/protobuf/wkt";
import type { Message } from "@bufbuild/protobuf";
/**
 * Describes the file tank/review/v1/review.proto.
 */
export declare const file_tank_review_v1_review: GenFile;
/**
 * One stroke drawn on the frame, in coordinates normalised to the frame (0 to 1).
 *
 * @generated from message tank.review.v1.Stroke
 */
export type Stroke = Message<"tank.review.v1.Stroke"> & {
    /**
     * pen | arrow | rect | ellipse
     *
     * @generated from field: string tool = 1;
     */
    tool: string;
    /**
     * #rrggbb
     *
     * @generated from field: string color = 2;
     */
    color: string;
    /**
     * a share of the frame's width
     *
     * @generated from field: float width = 3;
     */
    width: number;
    /**
     * x0, y0, x1, y1, ...
     *
     * @generated from field: repeated float points = 4;
     */
    points: number[];
};
/**
 * Describes the message tank.review.v1.Stroke.
 * Use `create(StrokeSchema)` to create a new message.
 */
export declare const StrokeSchema: GenMessage<Stroke>;
/**
 * @generated from message tank.review.v1.Comment
 */
export type Comment = Message<"tank.review.v1.Comment"> & {
    /**
     * @generated from field: string id = 1;
     */
    id: string;
    /**
     * @generated from field: string asset_id = 2;
     */
    assetId: string;
    /**
     * Replies name the comment they answer; a thread is one level deep.
     *
     * @generated from field: string parent_id = 3;
     */
    parentId: string;
    /**
     * @generated from field: string body = 4;
     */
    body: string;
    /**
     * Where on the timeline; -1 for a comment on the whole asset.
     *
     * @generated from field: int64 timecode_ms = 5;
     */
    timecodeMs: bigint;
    /**
     * A range comment ends here; 0 when it is a single frame.
     *
     * @generated from field: int64 end_ms = 6;
     */
    endMs: bigint;
    /**
     * @generated from field: repeated tank.review.v1.Stroke strokes = 7;
     */
    strokes: Stroke[];
    /**
     * empty for a reviewer from a review link
     *
     * @generated from field: string author_id = 8;
     */
    authorId: string;
    /**
     * @generated from field: string author_name = 9;
     */
    authorName: string;
    /**
     * @generated from field: bool guest = 10;
     */
    guest: boolean;
    /**
     * @generated from field: bool resolved = 11;
     */
    resolved: boolean;
    /**
     * @generated from field: google.protobuf.Timestamp created_at = 12;
     */
    createdAt?: Timestamp;
    /**
     * @generated from field: google.protobuf.Timestamp updated_at = 13;
     */
    updatedAt?: Timestamp;
    /**
     * The version number of the stack the comment was made on.
     *
     * @generated from field: int32 version = 14;
     */
    version: number;
    /**
     * Left by Neural (FirstReview, SplitNotes drafts), not by a person.
     *
     * @generated from field: bool neural = 15;
     */
    neural: boolean;
    /**
     * Seen only by people in the workspace: never on a review link or by a guest.
     *
     * @generated from field: bool internal = 16;
     */
    internal: boolean;
    /**
     * Files attached to the comment (tank.files.v1 ids): a reference picture, a PDF of notes.
     *
     * @generated from field: repeated tank.review.v1.CommentAttachment attachments = 17;
     */
    attachments: CommentAttachment[];
};
/**
 * Describes the message tank.review.v1.Comment.
 * Use `create(CommentSchema)` to create a new message.
 */
export declare const CommentSchema: GenMessage<Comment>;
/**
 * A file on a comment. A reviewer on a link reads it through the link's session.
 *
 * @generated from message tank.review.v1.CommentAttachment
 */
export type CommentAttachment = Message<"tank.review.v1.CommentAttachment"> & {
    /**
     * @generated from field: string file_id = 1;
     */
    fileId: string;
    /**
     * @generated from field: string name = 2;
     */
    name: string;
    /**
     * @generated from field: string content_type = 3;
     */
    contentType: string;
    /**
     * @generated from field: int64 size_bytes = 4;
     */
    sizeBytes: bigint;
};
/**
 * Describes the message tank.review.v1.CommentAttachment.
 * Use `create(CommentAttachmentSchema)` to create a new message.
 */
export declare const CommentAttachmentSchema: GenMessage<CommentAttachment>;
/**
 * none | in_progress | needs_review | changes_requested | approved
 *
 * @generated from message tank.review.v1.Approval
 */
export type Approval = Message<"tank.review.v1.Approval"> & {
    /**
     * @generated from field: string asset_id = 1;
     */
    assetId: string;
    /**
     * @generated from field: string status = 2;
     */
    status: string;
    /**
     * @generated from field: string set_by = 3;
     */
    setBy: string;
    /**
     * @generated from field: string set_by_name = 4;
     */
    setByName: string;
    /**
     * @generated from field: google.protobuf.Timestamp set_at = 5;
     */
    setAt?: Timestamp;
};
/**
 * Describes the message tank.review.v1.Approval.
 * Use `create(ApprovalSchema)` to create a new message.
 */
export declare const ApprovalSchema: GenMessage<Approval>;
/**
 * @generated from message tank.review.v1.Version
 */
export type Version = Message<"tank.review.v1.Version"> & {
    /**
     * 1 is the first
     *
     * @generated from field: int32 number = 1;
     */
    number: number;
    /**
     * @generated from field: string asset_id = 2;
     */
    assetId: string;
    /**
     * @generated from field: string title = 3;
     */
    title: string;
    /**
     * @generated from field: string thumbnail_url = 4;
     */
    thumbnailUrl: string;
    /**
     * @generated from field: int64 duration_ms = 5;
     */
    durationMs: bigint;
    /**
     * @generated from field: int32 comment_count = 6;
     */
    commentCount: number;
    /**
     * @generated from field: string approval_status = 7;
     */
    approvalStatus: string;
    /**
     * @generated from field: google.protobuf.Timestamp created_at = 8;
     */
    createdAt?: Timestamp;
    /**
     * @generated from field: string created_by = 9;
     */
    createdBy: string;
};
/**
 * Describes the message tank.review.v1.Version.
 * Use `create(VersionSchema)` to create a new message.
 */
export declare const VersionSchema: GenMessage<Version>;
/**
 * A version stack: every asset uploaded or rendered as a new version of the same piece.
 *
 * @generated from message tank.review.v1.VersionStack
 */
export type VersionStack = Message<"tank.review.v1.VersionStack"> & {
    /**
     * @generated from field: string id = 1;
     */
    id: string;
    /**
     * oldest first
     *
     * @generated from field: repeated tank.review.v1.Version versions = 2;
     */
    versions: Version[];
};
/**
 * Describes the message tank.review.v1.VersionStack.
 * Use `create(VersionStackSchema)` to create a new message.
 */
export declare const VersionStackSchema: GenMessage<VersionStack>;
/**
 * @generated from message tank.review.v1.ShareLink
 */
export type ShareLink = Message<"tank.review.v1.ShareLink"> & {
    /**
     * @generated from field: string id = 1;
     */
    id: string;
    /**
     * @generated from field: string workspace_id = 2;
     */
    workspaceId: string;
    /**
     * What the link opens: the assets named, or every asset in the collection.
     *
     * @generated from field: repeated string asset_ids = 3;
     */
    assetIds: string[];
    /**
     * @generated from field: string collection_id = 4;
     */
    collectionId: string;
    /**
     * @generated from field: string name = 5;
     */
    name: string;
    /**
     * full address to send
     *
     * @generated from field: string url = 6;
     */
    url: string;
    /**
     * @generated from field: bool has_password = 7;
     */
    hasPassword: boolean;
    /**
     * unset when it never expires
     *
     * @generated from field: google.protobuf.Timestamp expires_at = 8;
     */
    expiresAt?: Timestamp;
    /**
     * @generated from field: bool allow_comments = 9;
     */
    allowComments: boolean;
    /**
     * @generated from field: bool allow_download = 10;
     */
    allowDownload: boolean;
    /**
     * Burn the reviewer's name or email and the time over playback.
     *
     * @generated from field: bool watermark = 11;
     */
    watermark: boolean;
    /**
     * @generated from field: bool show_all_versions = 12;
     */
    showAllVersions: boolean;
    /**
     * @generated from field: bool revoked = 13;
     */
    revoked: boolean;
    /**
     * @generated from field: int32 view_count = 14;
     */
    viewCount: number;
    /**
     * @generated from field: string created_by = 15;
     */
    createdBy: string;
    /**
     * @generated from field: google.protobuf.Timestamp created_at = 16;
     */
    createdAt?: Timestamp;
    /**
     * A guest's personal link names them; empty for a link anyone with it may open.
     *
     * @generated from field: string recipient_email = 17;
     */
    recipientEmail: string;
    /**
     * @generated from field: google.protobuf.Timestamp last_viewed_at = 18;
     */
    lastViewedAt?: Timestamp;
    /**
     * none | visible (name and time, as watermark) | session (name, email, address and time,
     * moving across the frame) | forensic (also an invisible per-viewer mark in the picture).
     *
     * @generated from field: string watermark_mode = 19;
     */
    watermarkMode: string;
    /**
     * Ask the viewer's browser to keep the picture off screen captures and recordings where it
     * can (blur on lost focus, no picture-in-picture, no right-click save). A deterrent only.
     *
     * @generated from field: bool capture_deterrence = 20;
     */
    captureDeterrence: boolean;
};
/**
 * Describes the message tank.review.v1.ShareLink.
 * Use `create(ShareLinkSchema)` to create a new message.
 */
export declare const ShareLinkSchema: GenMessage<ShareLink>;
/**
 * A person from outside the workspace invited to one project (a collection) with a role.
 *
 * @generated from message tank.review.v1.Guest
 */
export type Guest = Message<"tank.review.v1.Guest"> & {
    /**
     * @generated from field: string id = 1;
     */
    id: string;
    /**
     * @generated from field: string collection_id = 2;
     */
    collectionId: string;
    /**
     * @generated from field: string email = 3;
     */
    email: string;
    /**
     * @generated from field: string name = 4;
     */
    name: string;
    /**
     * viewer | commenter | reviewer (may approve) | editor (may upload)
     *
     * @generated from field: string role = 5;
     */
    role: string;
    /**
     * @generated from field: string invited_by = 6;
     */
    invitedBy: string;
    /**
     * @generated from field: google.protobuf.Timestamp invited_at = 7;
     */
    invitedAt?: Timestamp;
    /**
     * @generated from field: google.protobuf.Timestamp last_seen_at = 8;
     */
    lastSeenAt?: Timestamp;
    /**
     * The personal review link the invitation sent.
     *
     * @generated from field: string link_url = 9;
     */
    linkUrl: string;
};
/**
 * Describes the message tank.review.v1.Guest.
 * Use `create(GuestSchema)` to create a new message.
 */
export declare const GuestSchema: GenMessage<Guest>;
/**
 * @generated from message tank.review.v1.TranscriptSegment
 */
export type TranscriptSegment = Message<"tank.review.v1.TranscriptSegment"> & {
    /**
     * @generated from field: int64 start_ms = 1;
     */
    startMs: bigint;
    /**
     * @generated from field: int64 end_ms = 2;
     */
    endMs: bigint;
    /**
     * @generated from field: string text = 3;
     */
    text: string;
    /**
     * @generated from field: string speaker = 4;
     */
    speaker: string;
};
/**
 * Describes the message tank.review.v1.TranscriptSegment.
 * Use `create(TranscriptSegmentSchema)` to create a new message.
 */
export declare const TranscriptSegmentSchema: GenMessage<TranscriptSegment>;
/**
 * @generated from message tank.review.v1.ListCommentsRequest
 */
export type ListCommentsRequest = Message<"tank.review.v1.ListCommentsRequest"> & {
    /**
     * Every version's comments when stack is set; otherwise only this asset's.
     *
     * @generated from field: string asset_id = 1;
     */
    assetId: string;
    /**
     * @generated from field: bool stack = 2;
     */
    stack: boolean;
};
/**
 * Describes the message tank.review.v1.ListCommentsRequest.
 * Use `create(ListCommentsRequestSchema)` to create a new message.
 */
export declare const ListCommentsRequestSchema: GenMessage<ListCommentsRequest>;
/**
 * @generated from message tank.review.v1.ListCommentsResponse
 */
export type ListCommentsResponse = Message<"tank.review.v1.ListCommentsResponse"> & {
    /**
     * @generated from field: repeated tank.review.v1.Comment comments = 1;
     */
    comments: Comment[];
};
/**
 * Describes the message tank.review.v1.ListCommentsResponse.
 * Use `create(ListCommentsResponseSchema)` to create a new message.
 */
export declare const ListCommentsResponseSchema: GenMessage<ListCommentsResponse>;
/**
 * @generated from message tank.review.v1.AddCommentRequest
 */
export type AddCommentRequest = Message<"tank.review.v1.AddCommentRequest"> & {
    /**
     * @generated from field: string asset_id = 1;
     */
    assetId: string;
    /**
     * @generated from field: string parent_id = 2;
     */
    parentId: string;
    /**
     * @generated from field: string body = 3;
     */
    body: string;
    /**
     * @generated from field: int64 timecode_ms = 4;
     */
    timecodeMs: bigint;
    /**
     * @generated from field: int64 end_ms = 5;
     */
    endMs: bigint;
    /**
     * @generated from field: repeated tank.review.v1.Stroke strokes = 6;
     */
    strokes: Stroke[];
    /**
     * @generated from field: bool internal = 7;
     */
    internal: boolean;
    /**
     * Files already uploaded through tank.files.v1 (ready), at most 10.
     *
     * @generated from field: repeated string file_ids = 8;
     */
    fileIds: string[];
};
/**
 * Describes the message tank.review.v1.AddCommentRequest.
 * Use `create(AddCommentRequestSchema)` to create a new message.
 */
export declare const AddCommentRequestSchema: GenMessage<AddCommentRequest>;
/**
 * @generated from message tank.review.v1.AddCommentResponse
 */
export type AddCommentResponse = Message<"tank.review.v1.AddCommentResponse"> & {
    /**
     * @generated from field: tank.review.v1.Comment comment = 1;
     */
    comment?: Comment;
};
/**
 * Describes the message tank.review.v1.AddCommentResponse.
 * Use `create(AddCommentResponseSchema)` to create a new message.
 */
export declare const AddCommentResponseSchema: GenMessage<AddCommentResponse>;
/**
 * @generated from message tank.review.v1.UpdateCommentRequest
 */
export type UpdateCommentRequest = Message<"tank.review.v1.UpdateCommentRequest"> & {
    /**
     * @generated from field: string comment_id = 1;
     */
    commentId: string;
    /**
     * @generated from field: string body = 2;
     */
    body: string;
    /**
     * @generated from field: bool resolved = 3;
     */
    resolved: boolean;
    /**
     * Which of the fields above to apply: "body", "resolved".
     *
     * @generated from field: repeated string update = 4;
     */
    update: string[];
};
/**
 * Describes the message tank.review.v1.UpdateCommentRequest.
 * Use `create(UpdateCommentRequestSchema)` to create a new message.
 */
export declare const UpdateCommentRequestSchema: GenMessage<UpdateCommentRequest>;
/**
 * @generated from message tank.review.v1.UpdateCommentResponse
 */
export type UpdateCommentResponse = Message<"tank.review.v1.UpdateCommentResponse"> & {
    /**
     * @generated from field: tank.review.v1.Comment comment = 1;
     */
    comment?: Comment;
};
/**
 * Describes the message tank.review.v1.UpdateCommentResponse.
 * Use `create(UpdateCommentResponseSchema)` to create a new message.
 */
export declare const UpdateCommentResponseSchema: GenMessage<UpdateCommentResponse>;
/**
 * @generated from message tank.review.v1.DeleteCommentRequest
 */
export type DeleteCommentRequest = Message<"tank.review.v1.DeleteCommentRequest"> & {
    /**
     * @generated from field: string comment_id = 1;
     */
    commentId: string;
};
/**
 * Describes the message tank.review.v1.DeleteCommentRequest.
 * Use `create(DeleteCommentRequestSchema)` to create a new message.
 */
export declare const DeleteCommentRequestSchema: GenMessage<DeleteCommentRequest>;
/**
 * @generated from message tank.review.v1.DeleteCommentResponse
 */
export type DeleteCommentResponse = Message<"tank.review.v1.DeleteCommentResponse"> & {};
/**
 * Describes the message tank.review.v1.DeleteCommentResponse.
 * Use `create(DeleteCommentResponseSchema)` to create a new message.
 */
export declare const DeleteCommentResponseSchema: GenMessage<DeleteCommentResponse>;
/**
 * @generated from message tank.review.v1.SetApprovalRequest
 */
export type SetApprovalRequest = Message<"tank.review.v1.SetApprovalRequest"> & {
    /**
     * @generated from field: string asset_id = 1;
     */
    assetId: string;
    /**
     * @generated from field: string status = 2;
     */
    status: string;
};
/**
 * Describes the message tank.review.v1.SetApprovalRequest.
 * Use `create(SetApprovalRequestSchema)` to create a new message.
 */
export declare const SetApprovalRequestSchema: GenMessage<SetApprovalRequest>;
/**
 * @generated from message tank.review.v1.SetApprovalResponse
 */
export type SetApprovalResponse = Message<"tank.review.v1.SetApprovalResponse"> & {
    /**
     * @generated from field: tank.review.v1.Approval approval = 1;
     */
    approval?: Approval;
};
/**
 * Describes the message tank.review.v1.SetApprovalResponse.
 * Use `create(SetApprovalResponseSchema)` to create a new message.
 */
export declare const SetApprovalResponseSchema: GenMessage<SetApprovalResponse>;
/**
 * @generated from message tank.review.v1.GetVersionStackRequest
 */
export type GetVersionStackRequest = Message<"tank.review.v1.GetVersionStackRequest"> & {
    /**
     * any version in the stack
     *
     * @generated from field: string asset_id = 1;
     */
    assetId: string;
};
/**
 * Describes the message tank.review.v1.GetVersionStackRequest.
 * Use `create(GetVersionStackRequestSchema)` to create a new message.
 */
export declare const GetVersionStackRequestSchema: GenMessage<GetVersionStackRequest>;
/**
 * @generated from message tank.review.v1.GetVersionStackResponse
 */
export type GetVersionStackResponse = Message<"tank.review.v1.GetVersionStackResponse"> & {
    /**
     * @generated from field: tank.review.v1.VersionStack stack = 1;
     */
    stack?: VersionStack;
};
/**
 * Describes the message tank.review.v1.GetVersionStackResponse.
 * Use `create(GetVersionStackResponseSchema)` to create a new message.
 */
export declare const GetVersionStackResponseSchema: GenMessage<GetVersionStackResponse>;
/**
 * Put an asset on top of another's stack as its newest version.
 *
 * @generated from message tank.review.v1.AddVersionRequest
 */
export type AddVersionRequest = Message<"tank.review.v1.AddVersionRequest"> & {
    /**
     * any version already in the stack
     *
     * @generated from field: string asset_id = 1;
     */
    assetId: string;
    /**
     * @generated from field: string new_asset_id = 2;
     */
    newAssetId: string;
};
/**
 * Describes the message tank.review.v1.AddVersionRequest.
 * Use `create(AddVersionRequestSchema)` to create a new message.
 */
export declare const AddVersionRequestSchema: GenMessage<AddVersionRequest>;
/**
 * @generated from message tank.review.v1.AddVersionResponse
 */
export type AddVersionResponse = Message<"tank.review.v1.AddVersionResponse"> & {
    /**
     * @generated from field: tank.review.v1.VersionStack stack = 1;
     */
    stack?: VersionStack;
};
/**
 * Describes the message tank.review.v1.AddVersionResponse.
 * Use `create(AddVersionResponseSchema)` to create a new message.
 */
export declare const AddVersionResponseSchema: GenMessage<AddVersionResponse>;
/**
 * Take an asset out of its stack; it stays in the library on its own.
 *
 * @generated from message tank.review.v1.RemoveVersionRequest
 */
export type RemoveVersionRequest = Message<"tank.review.v1.RemoveVersionRequest"> & {
    /**
     * @generated from field: string asset_id = 1;
     */
    assetId: string;
};
/**
 * Describes the message tank.review.v1.RemoveVersionRequest.
 * Use `create(RemoveVersionRequestSchema)` to create a new message.
 */
export declare const RemoveVersionRequestSchema: GenMessage<RemoveVersionRequest>;
/**
 * @generated from message tank.review.v1.RemoveVersionResponse
 */
export type RemoveVersionResponse = Message<"tank.review.v1.RemoveVersionResponse"> & {
    /**
     * @generated from field: tank.review.v1.VersionStack stack = 1;
     */
    stack?: VersionStack;
};
/**
 * Describes the message tank.review.v1.RemoveVersionResponse.
 * Use `create(RemoveVersionResponseSchema)` to create a new message.
 */
export declare const RemoveVersionResponseSchema: GenMessage<RemoveVersionResponse>;
/**
 * @generated from message tank.review.v1.CreateShareLinkRequest
 */
export type CreateShareLinkRequest = Message<"tank.review.v1.CreateShareLinkRequest"> & {
    /**
     * @generated from field: string workspace_id = 1;
     */
    workspaceId: string;
    /**
     * @generated from field: repeated string asset_ids = 2;
     */
    assetIds: string[];
    /**
     * @generated from field: string collection_id = 3;
     */
    collectionId: string;
    /**
     * @generated from field: string name = 4;
     */
    name: string;
    /**
     * empty for none
     *
     * @generated from field: string password = 5;
     */
    password: string;
    /**
     * @generated from field: google.protobuf.Timestamp expires_at = 6;
     */
    expiresAt?: Timestamp;
    /**
     * @generated from field: bool allow_comments = 7;
     */
    allowComments: boolean;
    /**
     * @generated from field: bool allow_download = 8;
     */
    allowDownload: boolean;
    /**
     * @generated from field: bool watermark = 9;
     */
    watermark: boolean;
    /**
     * @generated from field: bool show_all_versions = 10;
     */
    showAllVersions: boolean;
    /**
     * @generated from field: string watermark_mode = 11;
     */
    watermarkMode: string;
    /**
     * @generated from field: bool capture_deterrence = 12;
     */
    captureDeterrence: boolean;
};
/**
 * Describes the message tank.review.v1.CreateShareLinkRequest.
 * Use `create(CreateShareLinkRequestSchema)` to create a new message.
 */
export declare const CreateShareLinkRequestSchema: GenMessage<CreateShareLinkRequest>;
/**
 * @generated from message tank.review.v1.CreateShareLinkResponse
 */
export type CreateShareLinkResponse = Message<"tank.review.v1.CreateShareLinkResponse"> & {
    /**
     * @generated from field: tank.review.v1.ShareLink link = 1;
     */
    link?: ShareLink;
};
/**
 * Describes the message tank.review.v1.CreateShareLinkResponse.
 * Use `create(CreateShareLinkResponseSchema)` to create a new message.
 */
export declare const CreateShareLinkResponseSchema: GenMessage<CreateShareLinkResponse>;
/**
 * @generated from message tank.review.v1.ListShareLinksRequest
 */
export type ListShareLinksRequest = Message<"tank.review.v1.ListShareLinksRequest"> & {
    /**
     * @generated from field: string workspace_id = 1;
     */
    workspaceId: string;
    /**
     * links that open this asset; every link when empty
     *
     * @generated from field: string asset_id = 2;
     */
    assetId: string;
};
/**
 * Describes the message tank.review.v1.ListShareLinksRequest.
 * Use `create(ListShareLinksRequestSchema)` to create a new message.
 */
export declare const ListShareLinksRequestSchema: GenMessage<ListShareLinksRequest>;
/**
 * @generated from message tank.review.v1.ListShareLinksResponse
 */
export type ListShareLinksResponse = Message<"tank.review.v1.ListShareLinksResponse"> & {
    /**
     * @generated from field: repeated tank.review.v1.ShareLink links = 1;
     */
    links: ShareLink[];
};
/**
 * Describes the message tank.review.v1.ListShareLinksResponse.
 * Use `create(ListShareLinksResponseSchema)` to create a new message.
 */
export declare const ListShareLinksResponseSchema: GenMessage<ListShareLinksResponse>;
/**
 * @generated from message tank.review.v1.UpdateShareLinkRequest
 */
export type UpdateShareLinkRequest = Message<"tank.review.v1.UpdateShareLinkRequest"> & {
    /**
     * @generated from field: string link_id = 1;
     */
    linkId: string;
    /**
     * @generated from field: string name = 2;
     */
    name: string;
    /**
     * empty with "password" in update removes it
     *
     * @generated from field: string password = 3;
     */
    password: string;
    /**
     * @generated from field: google.protobuf.Timestamp expires_at = 4;
     */
    expiresAt?: Timestamp;
    /**
     * @generated from field: bool allow_comments = 5;
     */
    allowComments: boolean;
    /**
     * @generated from field: bool allow_download = 6;
     */
    allowDownload: boolean;
    /**
     * @generated from field: bool watermark = 7;
     */
    watermark: boolean;
    /**
     * @generated from field: bool revoked = 8;
     */
    revoked: boolean;
    /**
     * Which fields to apply: name, password, expires_at, allow_comments, allow_download, watermark,
     * revoked, watermark_mode, capture_deterrence.
     *
     * @generated from field: repeated string update = 9;
     */
    update: string[];
    /**
     * @generated from field: string watermark_mode = 10;
     */
    watermarkMode: string;
    /**
     * @generated from field: bool capture_deterrence = 11;
     */
    captureDeterrence: boolean;
};
/**
 * Describes the message tank.review.v1.UpdateShareLinkRequest.
 * Use `create(UpdateShareLinkRequestSchema)` to create a new message.
 */
export declare const UpdateShareLinkRequestSchema: GenMessage<UpdateShareLinkRequest>;
/**
 * @generated from message tank.review.v1.UpdateShareLinkResponse
 */
export type UpdateShareLinkResponse = Message<"tank.review.v1.UpdateShareLinkResponse"> & {
    /**
     * @generated from field: tank.review.v1.ShareLink link = 1;
     */
    link?: ShareLink;
};
/**
 * Describes the message tank.review.v1.UpdateShareLinkResponse.
 * Use `create(UpdateShareLinkResponseSchema)` to create a new message.
 */
export declare const UpdateShareLinkResponseSchema: GenMessage<UpdateShareLinkResponse>;
/**
 * @generated from message tank.review.v1.InviteGuestRequest
 */
export type InviteGuestRequest = Message<"tank.review.v1.InviteGuestRequest"> & {
    /**
     * @generated from field: string collection_id = 1;
     */
    collectionId: string;
    /**
     * @generated from field: string email = 2;
     */
    email: string;
    /**
     * @generated from field: string name = 3;
     */
    name: string;
    /**
     * @generated from field: string role = 4;
     */
    role: string;
    /**
     * @generated from field: string message = 5;
     */
    message: string;
};
/**
 * Describes the message tank.review.v1.InviteGuestRequest.
 * Use `create(InviteGuestRequestSchema)` to create a new message.
 */
export declare const InviteGuestRequestSchema: GenMessage<InviteGuestRequest>;
/**
 * @generated from message tank.review.v1.InviteGuestResponse
 */
export type InviteGuestResponse = Message<"tank.review.v1.InviteGuestResponse"> & {
    /**
     * @generated from field: tank.review.v1.Guest guest = 1;
     */
    guest?: Guest;
};
/**
 * Describes the message tank.review.v1.InviteGuestResponse.
 * Use `create(InviteGuestResponseSchema)` to create a new message.
 */
export declare const InviteGuestResponseSchema: GenMessage<InviteGuestResponse>;
/**
 * @generated from message tank.review.v1.ListGuestsRequest
 */
export type ListGuestsRequest = Message<"tank.review.v1.ListGuestsRequest"> & {
    /**
     * @generated from field: string collection_id = 1;
     */
    collectionId: string;
};
/**
 * Describes the message tank.review.v1.ListGuestsRequest.
 * Use `create(ListGuestsRequestSchema)` to create a new message.
 */
export declare const ListGuestsRequestSchema: GenMessage<ListGuestsRequest>;
/**
 * @generated from message tank.review.v1.ListGuestsResponse
 */
export type ListGuestsResponse = Message<"tank.review.v1.ListGuestsResponse"> & {
    /**
     * @generated from field: repeated tank.review.v1.Guest guests = 1;
     */
    guests: Guest[];
};
/**
 * Describes the message tank.review.v1.ListGuestsResponse.
 * Use `create(ListGuestsResponseSchema)` to create a new message.
 */
export declare const ListGuestsResponseSchema: GenMessage<ListGuestsResponse>;
/**
 * @generated from message tank.review.v1.UpdateGuestRequest
 */
export type UpdateGuestRequest = Message<"tank.review.v1.UpdateGuestRequest"> & {
    /**
     * @generated from field: string guest_id = 1;
     */
    guestId: string;
    /**
     * @generated from field: string role = 2;
     */
    role: string;
};
/**
 * Describes the message tank.review.v1.UpdateGuestRequest.
 * Use `create(UpdateGuestRequestSchema)` to create a new message.
 */
export declare const UpdateGuestRequestSchema: GenMessage<UpdateGuestRequest>;
/**
 * @generated from message tank.review.v1.UpdateGuestResponse
 */
export type UpdateGuestResponse = Message<"tank.review.v1.UpdateGuestResponse"> & {
    /**
     * @generated from field: tank.review.v1.Guest guest = 1;
     */
    guest?: Guest;
};
/**
 * Describes the message tank.review.v1.UpdateGuestResponse.
 * Use `create(UpdateGuestResponseSchema)` to create a new message.
 */
export declare const UpdateGuestResponseSchema: GenMessage<UpdateGuestResponse>;
/**
 * @generated from message tank.review.v1.RemoveGuestRequest
 */
export type RemoveGuestRequest = Message<"tank.review.v1.RemoveGuestRequest"> & {
    /**
     * @generated from field: string guest_id = 1;
     */
    guestId: string;
};
/**
 * Describes the message tank.review.v1.RemoveGuestRequest.
 * Use `create(RemoveGuestRequestSchema)` to create a new message.
 */
export declare const RemoveGuestRequestSchema: GenMessage<RemoveGuestRequest>;
/**
 * @generated from message tank.review.v1.RemoveGuestResponse
 */
export type RemoveGuestResponse = Message<"tank.review.v1.RemoveGuestResponse"> & {};
/**
 * Describes the message tank.review.v1.RemoveGuestResponse.
 * Use `create(RemoveGuestResponseSchema)` to create a new message.
 */
export declare const RemoveGuestResponseSchema: GenMessage<RemoveGuestResponse>;
/**
 * @generated from message tank.review.v1.GetTranscriptRequest
 */
export type GetTranscriptRequest = Message<"tank.review.v1.GetTranscriptRequest"> & {
    /**
     * @generated from field: string asset_id = 1;
     */
    assetId: string;
};
/**
 * Describes the message tank.review.v1.GetTranscriptRequest.
 * Use `create(GetTranscriptRequestSchema)` to create a new message.
 */
export declare const GetTranscriptRequestSchema: GenMessage<GetTranscriptRequest>;
/**
 * @generated from message tank.review.v1.GetTranscriptResponse
 */
export type GetTranscriptResponse = Message<"tank.review.v1.GetTranscriptResponse"> & {
    /**
     * @generated from field: repeated tank.review.v1.TranscriptSegment segments = 1;
     */
    segments: TranscriptSegment[];
    /**
     * @generated from field: string language = 2;
     */
    language: string;
    /**
     * "none", "pending", "ready" or "failed".
     *
     * @generated from field: string state = 3;
     */
    state: string;
};
/**
 * Describes the message tank.review.v1.GetTranscriptResponse.
 * Use `create(GetTranscriptResponseSchema)` to create a new message.
 */
export declare const GetTranscriptResponseSchema: GenMessage<GetTranscriptResponse>;
/**
 * @generated from message tank.review.v1.ExportMarkersRequest
 */
export type ExportMarkersRequest = Message<"tank.review.v1.ExportMarkersRequest"> & {
    /**
     * @generated from field: string asset_id = 1;
     */
    assetId: string;
    /**
     * @generated from field: tank.review.v1.MarkerFormat format = 2;
     */
    format: MarkerFormat;
    /**
     * @generated from field: bool include_resolved = 3;
     */
    includeResolved: boolean;
    /**
     * The timeline's rate and start, when it differs from the asset's; 0 and "" take the asset's.
     *
     * @generated from field: int32 fps_num = 4;
     */
    fpsNum: number;
    /**
     * @generated from field: int32 fps_den = 5;
     */
    fpsDen: number;
    /**
     * @generated from field: string start_timecode = 6;
     */
    startTimecode: string;
};
/**
 * Describes the message tank.review.v1.ExportMarkersRequest.
 * Use `create(ExportMarkersRequestSchema)` to create a new message.
 */
export declare const ExportMarkersRequestSchema: GenMessage<ExportMarkersRequest>;
/**
 * @generated from message tank.review.v1.ExportMarkersResponse
 */
export type ExportMarkersResponse = Message<"tank.review.v1.ExportMarkersResponse"> & {
    /**
     * @generated from field: string filename = 1;
     */
    filename: string;
    /**
     * @generated from field: string mime = 2;
     */
    mime: string;
    /**
     * @generated from field: bytes content = 3;
     */
    content: Uint8Array;
    /**
     * @generated from field: int32 marker_count = 4;
     */
    markerCount: number;
};
/**
 * Describes the message tank.review.v1.ExportMarkersResponse.
 * Use `create(ExportMarkersResponseSchema)` to create a new message.
 */
export declare const ExportMarkersResponseSchema: GenMessage<ExportMarkersResponse>;
/**
 * @generated from message tank.review.v1.ImportMarkersRequest
 */
export type ImportMarkersRequest = Message<"tank.review.v1.ImportMarkersRequest"> & {
    /**
     * @generated from field: string asset_id = 1;
     */
    assetId: string;
    /**
     * @generated from field: tank.review.v1.MarkerFormat format = 2;
     */
    format: MarkerFormat;
    /**
     * @generated from field: bytes content = 3;
     */
    content: Uint8Array;
    /**
     * Markers whose time and text match a comment already there are skipped.
     *
     * @generated from field: bool skip_duplicates = 4;
     */
    skipDuplicates: boolean;
};
/**
 * Describes the message tank.review.v1.ImportMarkersRequest.
 * Use `create(ImportMarkersRequestSchema)` to create a new message.
 */
export declare const ImportMarkersRequestSchema: GenMessage<ImportMarkersRequest>;
/**
 * @generated from message tank.review.v1.ImportMarkersResponse
 */
export type ImportMarkersResponse = Message<"tank.review.v1.ImportMarkersResponse"> & {
    /**
     * @generated from field: repeated tank.review.v1.Comment comments = 1;
     */
    comments: Comment[];
    /**
     * @generated from field: int32 skipped = 2;
     */
    skipped: number;
};
/**
 * Describes the message tank.review.v1.ImportMarkersResponse.
 * Use `create(ImportMarkersResponseSchema)` to create a new message.
 */
export declare const ImportMarkersResponseSchema: GenMessage<ImportMarkersResponse>;
/**
 * @generated from message tank.review.v1.ReviewAsset
 */
export type ReviewAsset = Message<"tank.review.v1.ReviewAsset"> & {
    /**
     * @generated from field: string id = 1;
     */
    id: string;
    /**
     * @generated from field: string title = 2;
     */
    title: string;
    /**
     * @generated from field: string kind = 3;
     */
    kind: string;
    /**
     * @generated from field: int64 duration_ms = 4;
     */
    durationMs: bigint;
    /**
     * @generated from field: int32 width = 5;
     */
    width: number;
    /**
     * @generated from field: int32 height = 6;
     */
    height: number;
    /**
     * @generated from field: string thumbnail_url = 7;
     */
    thumbnailUrl: string;
    /**
     * signed HLS, short-lived
     *
     * @generated from field: string playback_url = 8;
     */
    playbackUrl: string;
    /**
     * only when the link allows it
     *
     * @generated from field: string download_url = 9;
     */
    downloadUrl: string;
    /**
     * @generated from field: string approval_status = 10;
     */
    approvalStatus: string;
    /**
     * when the link shows all versions
     *
     * @generated from field: repeated tank.review.v1.Version versions = 11;
     */
    versions: Version[];
    /**
     * @generated from field: int32 version = 12;
     */
    version: number;
};
/**
 * Describes the message tank.review.v1.ReviewAsset.
 * Use `create(ReviewAssetSchema)` to create a new message.
 */
export declare const ReviewAssetSchema: GenMessage<ReviewAsset>;
/**
 * @generated from message tank.review.v1.OpenReviewRequest
 */
export type OpenReviewRequest = Message<"tank.review.v1.OpenReviewRequest"> & {
    /**
     * @generated from field: string token = 1;
     */
    token: string;
    /**
     * @generated from field: string password = 2;
     */
    password: string;
    /**
     * Who is reviewing; asked once and used for comments and the watermark.
     *
     * @generated from field: string name = 3;
     */
    name: string;
    /**
     * @generated from field: string email = 4;
     */
    email: string;
};
/**
 * Describes the message tank.review.v1.OpenReviewRequest.
 * Use `create(OpenReviewRequestSchema)` to create a new message.
 */
export declare const OpenReviewRequestSchema: GenMessage<OpenReviewRequest>;
/**
 * @generated from message tank.review.v1.OpenReviewResponse
 */
export type OpenReviewResponse = Message<"tank.review.v1.OpenReviewResponse"> & {
    /**
     * Set when the link needs a password that was not given or was wrong.
     *
     * @generated from field: bool needs_password = 1;
     */
    needsPassword: boolean;
    /**
     * Set when the link needs the reviewer's name first.
     *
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
     * the link's name
     *
     * @generated from field: string name = 4;
     */
    name: string;
    /**
     * @generated from field: string workspace_name = 5;
     */
    workspaceName: string;
    /**
     * @generated from field: repeated tank.review.v1.ReviewAsset assets = 6;
     */
    assets: ReviewAsset[];
    /**
     * @generated from field: bool allow_comments = 7;
     */
    allowComments: boolean;
    /**
     * @generated from field: bool allow_download = 8;
     */
    allowDownload: boolean;
    /**
     * The text to burn over playback, when the link watermarks.
     *
     * @generated from field: string watermark = 9;
     */
    watermark: string;
    /**
     * reviewer and editor guests may set approval; anyone else on a link may not.
     *
     * @generated from field: bool can_approve = 10;
     */
    canApprove: boolean;
    /**
     * @generated from field: google.protobuf.Timestamp expires_at = 11;
     */
    expiresAt?: Timestamp;
    /**
     * How to draw the watermark (ShareLink.watermark_mode) and whether to deter capture.
     *
     * @generated from field: string watermark_mode = 12;
     */
    watermarkMode: string;
    /**
     * @generated from field: bool capture_deterrence = 13;
     */
    captureDeterrence: boolean;
    /**
     * The viewer's session mark for a session or forensic watermark: a short code the server
     * can trace back to this session from a leaked frame.
     *
     * @generated from field: string viewer_mark = 14;
     */
    viewerMark: string;
};
/**
 * Describes the message tank.review.v1.OpenReviewResponse.
 * Use `create(OpenReviewResponseSchema)` to create a new message.
 */
export declare const OpenReviewResponseSchema: GenMessage<OpenReviewResponse>;
/**
 * @generated from message tank.review.v1.ListReviewCommentsRequest
 */
export type ListReviewCommentsRequest = Message<"tank.review.v1.ListReviewCommentsRequest"> & {
    /**
     * @generated from field: string session = 1;
     */
    session: string;
    /**
     * @generated from field: string asset_id = 2;
     */
    assetId: string;
};
/**
 * Describes the message tank.review.v1.ListReviewCommentsRequest.
 * Use `create(ListReviewCommentsRequestSchema)` to create a new message.
 */
export declare const ListReviewCommentsRequestSchema: GenMessage<ListReviewCommentsRequest>;
/**
 * @generated from message tank.review.v1.ListReviewCommentsResponse
 */
export type ListReviewCommentsResponse = Message<"tank.review.v1.ListReviewCommentsResponse"> & {
    /**
     * @generated from field: repeated tank.review.v1.Comment comments = 1;
     */
    comments: Comment[];
};
/**
 * Describes the message tank.review.v1.ListReviewCommentsResponse.
 * Use `create(ListReviewCommentsResponseSchema)` to create a new message.
 */
export declare const ListReviewCommentsResponseSchema: GenMessage<ListReviewCommentsResponse>;
/**
 * @generated from message tank.review.v1.AddReviewCommentRequest
 */
export type AddReviewCommentRequest = Message<"tank.review.v1.AddReviewCommentRequest"> & {
    /**
     * @generated from field: string session = 1;
     */
    session: string;
    /**
     * @generated from field: string asset_id = 2;
     */
    assetId: string;
    /**
     * @generated from field: string parent_id = 3;
     */
    parentId: string;
    /**
     * @generated from field: string body = 4;
     */
    body: string;
    /**
     * @generated from field: int64 timecode_ms = 5;
     */
    timecodeMs: bigint;
    /**
     * @generated from field: int64 end_ms = 6;
     */
    endMs: bigint;
    /**
     * @generated from field: repeated tank.review.v1.Stroke strokes = 7;
     */
    strokes: Stroke[];
};
/**
 * Describes the message tank.review.v1.AddReviewCommentRequest.
 * Use `create(AddReviewCommentRequestSchema)` to create a new message.
 */
export declare const AddReviewCommentRequestSchema: GenMessage<AddReviewCommentRequest>;
/**
 * @generated from message tank.review.v1.AddReviewCommentResponse
 */
export type AddReviewCommentResponse = Message<"tank.review.v1.AddReviewCommentResponse"> & {
    /**
     * @generated from field: tank.review.v1.Comment comment = 1;
     */
    comment?: Comment;
};
/**
 * Describes the message tank.review.v1.AddReviewCommentResponse.
 * Use `create(AddReviewCommentResponseSchema)` to create a new message.
 */
export declare const AddReviewCommentResponseSchema: GenMessage<AddReviewCommentResponse>;
/**
 * @generated from message tank.review.v1.SetReviewApprovalRequest
 */
export type SetReviewApprovalRequest = Message<"tank.review.v1.SetReviewApprovalRequest"> & {
    /**
     * @generated from field: string session = 1;
     */
    session: string;
    /**
     * @generated from field: string asset_id = 2;
     */
    assetId: string;
    /**
     * @generated from field: string status = 3;
     */
    status: string;
};
/**
 * Describes the message tank.review.v1.SetReviewApprovalRequest.
 * Use `create(SetReviewApprovalRequestSchema)` to create a new message.
 */
export declare const SetReviewApprovalRequestSchema: GenMessage<SetReviewApprovalRequest>;
/**
 * @generated from message tank.review.v1.SetReviewApprovalResponse
 */
export type SetReviewApprovalResponse = Message<"tank.review.v1.SetReviewApprovalResponse"> & {
    /**
     * @generated from field: tank.review.v1.Approval approval = 1;
     */
    approval?: Approval;
};
/**
 * Describes the message tank.review.v1.SetReviewApprovalResponse.
 * Use `create(SetReviewApprovalResponseSchema)` to create a new message.
 */
export declare const SetReviewApprovalResponseSchema: GenMessage<SetReviewApprovalResponse>;
/**
 * @generated from message tank.review.v1.GetReviewTranscriptRequest
 */
export type GetReviewTranscriptRequest = Message<"tank.review.v1.GetReviewTranscriptRequest"> & {
    /**
     * @generated from field: string session = 1;
     */
    session: string;
    /**
     * @generated from field: string asset_id = 2;
     */
    assetId: string;
};
/**
 * Describes the message tank.review.v1.GetReviewTranscriptRequest.
 * Use `create(GetReviewTranscriptRequestSchema)` to create a new message.
 */
export declare const GetReviewTranscriptRequestSchema: GenMessage<GetReviewTranscriptRequest>;
/**
 * @generated from message tank.review.v1.GetReviewTranscriptResponse
 */
export type GetReviewTranscriptResponse = Message<"tank.review.v1.GetReviewTranscriptResponse"> & {
    /**
     * @generated from field: repeated tank.review.v1.TranscriptSegment segments = 1;
     */
    segments: TranscriptSegment[];
};
/**
 * Describes the message tank.review.v1.GetReviewTranscriptResponse.
 * Use `create(GetReviewTranscriptResponseSchema)` to create a new message.
 */
export declare const GetReviewTranscriptResponseSchema: GenMessage<GetReviewTranscriptResponse>;
/**
 * Comments as markers an editing application reads (2026-12-17): Final Cut Pro (FCPXML),
 * Premiere Pro (its XML), DaVinci Resolve (an EDL of markers) or a CSV. Import is the way
 * back: markers an editor left in Final Cut or Resolve become comments on the asset.
 *
 * @generated from enum tank.review.v1.MarkerFormat
 */
export declare enum MarkerFormat {
    /**
     * @generated from enum value: MARKER_FORMAT_UNSPECIFIED = 0;
     */
    UNSPECIFIED = 0,
    /**
     * @generated from enum value: MARKER_FORMAT_FCPXML = 1;
     */
    FCPXML = 1,
    /**
     * @generated from enum value: MARKER_FORMAT_PREMIERE_XML = 2;
     */
    PREMIERE_XML = 2,
    /**
     * @generated from enum value: MARKER_FORMAT_RESOLVE_EDL = 3;
     */
    RESOLVE_EDL = 3,
    /**
     * @generated from enum value: MARKER_FORMAT_CSV = 4;
     */
    CSV = 4
}
/**
 * Describes the enum tank.review.v1.MarkerFormat.
 */
export declare const MarkerFormatSchema: GenEnum<MarkerFormat>;
/**
 * For people in the workspace (and channels connected into it).
 *
 * @generated from service tank.review.v1.ReviewService
 */
export declare const ReviewService: GenService<{
    /**
     * @generated from rpc tank.review.v1.ReviewService.ListComments
     */
    listComments: {
        methodKind: "unary";
        input: typeof ListCommentsRequestSchema;
        output: typeof ListCommentsResponseSchema;
    };
    /**
     * @generated from rpc tank.review.v1.ReviewService.AddComment
     */
    addComment: {
        methodKind: "unary";
        input: typeof AddCommentRequestSchema;
        output: typeof AddCommentResponseSchema;
    };
    /**
     * @generated from rpc tank.review.v1.ReviewService.UpdateComment
     */
    updateComment: {
        methodKind: "unary";
        input: typeof UpdateCommentRequestSchema;
        output: typeof UpdateCommentResponseSchema;
    };
    /**
     * @generated from rpc tank.review.v1.ReviewService.DeleteComment
     */
    deleteComment: {
        methodKind: "unary";
        input: typeof DeleteCommentRequestSchema;
        output: typeof DeleteCommentResponseSchema;
    };
    /**
     * @generated from rpc tank.review.v1.ReviewService.SetApproval
     */
    setApproval: {
        methodKind: "unary";
        input: typeof SetApprovalRequestSchema;
        output: typeof SetApprovalResponseSchema;
    };
    /**
     * @generated from rpc tank.review.v1.ReviewService.GetVersionStack
     */
    getVersionStack: {
        methodKind: "unary";
        input: typeof GetVersionStackRequestSchema;
        output: typeof GetVersionStackResponseSchema;
    };
    /**
     * @generated from rpc tank.review.v1.ReviewService.AddVersion
     */
    addVersion: {
        methodKind: "unary";
        input: typeof AddVersionRequestSchema;
        output: typeof AddVersionResponseSchema;
    };
    /**
     * @generated from rpc tank.review.v1.ReviewService.RemoveVersion
     */
    removeVersion: {
        methodKind: "unary";
        input: typeof RemoveVersionRequestSchema;
        output: typeof RemoveVersionResponseSchema;
    };
    /**
     * @generated from rpc tank.review.v1.ReviewService.CreateShareLink
     */
    createShareLink: {
        methodKind: "unary";
        input: typeof CreateShareLinkRequestSchema;
        output: typeof CreateShareLinkResponseSchema;
    };
    /**
     * @generated from rpc tank.review.v1.ReviewService.ListShareLinks
     */
    listShareLinks: {
        methodKind: "unary";
        input: typeof ListShareLinksRequestSchema;
        output: typeof ListShareLinksResponseSchema;
    };
    /**
     * @generated from rpc tank.review.v1.ReviewService.UpdateShareLink
     */
    updateShareLink: {
        methodKind: "unary";
        input: typeof UpdateShareLinkRequestSchema;
        output: typeof UpdateShareLinkResponseSchema;
    };
    /**
     * @generated from rpc tank.review.v1.ReviewService.InviteGuest
     */
    inviteGuest: {
        methodKind: "unary";
        input: typeof InviteGuestRequestSchema;
        output: typeof InviteGuestResponseSchema;
    };
    /**
     * @generated from rpc tank.review.v1.ReviewService.ListGuests
     */
    listGuests: {
        methodKind: "unary";
        input: typeof ListGuestsRequestSchema;
        output: typeof ListGuestsResponseSchema;
    };
    /**
     * @generated from rpc tank.review.v1.ReviewService.UpdateGuest
     */
    updateGuest: {
        methodKind: "unary";
        input: typeof UpdateGuestRequestSchema;
        output: typeof UpdateGuestResponseSchema;
    };
    /**
     * @generated from rpc tank.review.v1.ReviewService.RemoveGuest
     */
    removeGuest: {
        methodKind: "unary";
        input: typeof RemoveGuestRequestSchema;
        output: typeof RemoveGuestResponseSchema;
    };
    /**
     * @generated from rpc tank.review.v1.ReviewService.GetTranscript
     */
    getTranscript: {
        methodKind: "unary";
        input: typeof GetTranscriptRequestSchema;
        output: typeof GetTranscriptResponseSchema;
    };
    /**
     * @generated from rpc tank.review.v1.ReviewService.ExportMarkers
     */
    exportMarkers: {
        methodKind: "unary";
        input: typeof ExportMarkersRequestSchema;
        output: typeof ExportMarkersResponseSchema;
    };
    /**
     * @generated from rpc tank.review.v1.ReviewService.ImportMarkers
     */
    importMarkers: {
        methodKind: "unary";
        input: typeof ImportMarkersRequestSchema;
        output: typeof ImportMarkersResponseSchema;
    };
}>;
/**
 * Served without sign-in.
 *
 * @generated from service tank.review.v1.PublicReviewService
 */
export declare const PublicReviewService: GenService<{
    /**
     * @generated from rpc tank.review.v1.PublicReviewService.OpenReview
     */
    openReview: {
        methodKind: "unary";
        input: typeof OpenReviewRequestSchema;
        output: typeof OpenReviewResponseSchema;
    };
    /**
     * @generated from rpc tank.review.v1.PublicReviewService.ListReviewComments
     */
    listReviewComments: {
        methodKind: "unary";
        input: typeof ListReviewCommentsRequestSchema;
        output: typeof ListReviewCommentsResponseSchema;
    };
    /**
     * @generated from rpc tank.review.v1.PublicReviewService.AddReviewComment
     */
    addReviewComment: {
        methodKind: "unary";
        input: typeof AddReviewCommentRequestSchema;
        output: typeof AddReviewCommentResponseSchema;
    };
    /**
     * @generated from rpc tank.review.v1.PublicReviewService.SetReviewApproval
     */
    setReviewApproval: {
        methodKind: "unary";
        input: typeof SetReviewApprovalRequestSchema;
        output: typeof SetReviewApprovalResponseSchema;
    };
    /**
     * @generated from rpc tank.review.v1.PublicReviewService.GetReviewTranscript
     */
    getReviewTranscript: {
        methodKind: "unary";
        input: typeof GetReviewTranscriptRequestSchema;
        output: typeof GetReviewTranscriptResponseSchema;
    };
}>;

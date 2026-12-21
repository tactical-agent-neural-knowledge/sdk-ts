import type { GenFile, GenMessage, GenService } from "@bufbuild/protobuf/codegenv1";
import type { Timestamp } from "@bufbuild/protobuf/wkt";
import type { Message } from "@bufbuild/protobuf";
/**
 * Describes the file tank/assets/v1/assets.proto.
 */
export declare const file_tank_assets_v1_assets: GenFile;
/**
 * @generated from message tank.assets.v1.FieldValue
 */
export type FieldValue = Message<"tank.assets.v1.FieldValue"> & {
    /**
     * @generated from field: string key = 1;
     */
    key: string;
    /**
     * text, or an ISO date for date fields, as the field says
     *
     * @generated from field: string value = 2;
     */
    value: string;
};
/**
 * Describes the message tank.assets.v1.FieldValue.
 * Use `create(FieldValueSchema)` to create a new message.
 */
export declare const FieldValueSchema: GenMessage<FieldValue>;
/**
 * @generated from message tank.assets.v1.Asset
 */
export type Asset = Message<"tank.assets.v1.Asset"> & {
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
     * @generated from field: string file_id = 4;
     */
    fileId: string;
    /**
     * video | image | audio | document | model | other
     *
     * @generated from field: string kind = 5;
     */
    kind: string;
    /**
     * @generated from field: string title = 6;
     */
    title: string;
    /**
     * @generated from field: repeated string tags = 7;
     */
    tags: string[];
    /**
     * @generated from field: repeated tank.assets.v1.FieldValue fields = 8;
     */
    fields: FieldValue[];
    /**
     * @generated from field: repeated string collection_ids = 9;
     */
    collectionIds: string[];
    /**
     * @generated from field: string created_by = 10;
     */
    createdBy: string;
    /**
     * @generated from field: google.protobuf.Timestamp created_at = 11;
     */
    createdAt?: Timestamp;
    /**
     * @generated from field: google.protobuf.Timestamp updated_at = 12;
     */
    updatedAt?: Timestamp;
    /**
     * @generated from field: int64 size = 13;
     */
    size: bigint;
    /**
     * @generated from field: int64 duration_ms = 14;
     */
    durationMs: bigint;
    /**
     * @generated from field: int32 width = 15;
     */
    width: number;
    /**
     * @generated from field: int32 height = 16;
     */
    height: number;
    /**
     * @generated from field: string mime = 17;
     */
    mime: string;
    /**
     * @generated from field: string thumbnail_url = 18;
     */
    thumbnailUrl: string;
    /**
     * "pending", "ready" or "failed" for a video's playback and editing proxies.
     *
     * @generated from field: string proxy_state = 19;
     */
    proxyState: string;
    /**
     * Tags Neural suggested from the transcript and frames that nobody has accepted or dismissed.
     *
     * @generated from field: repeated string suggested_tags = 20;
     */
    suggestedTags: string[];
    /**
     * A cut rendered in Blueprint names the asset it was cut from.
     *
     * @generated from field: string source_asset_id = 21;
     */
    sourceAssetId: string;
    /**
     * The words of the transcript that matched a search, for showing why it came up.
     *
     * @generated from field: string match_snippet = 22;
     */
    matchSnippet: string;
    /**
     * Review (tank.review.v1): none | in_progress | needs_review | changes_requested | approved.
     *
     * @generated from field: string approval_status = 23;
     */
    approvalStatus: string;
    /**
     * @generated from field: int32 comment_count = 24;
     */
    commentCount: number;
    /**
     * The version stack the asset sits in, its number there and how many the stack holds.
     *
     * @generated from field: string version_stack_id = 25;
     */
    versionStackId: string;
    /**
     * @generated from field: int32 version = 26;
     */
    version: number;
    /**
     * @generated from field: int32 version_count = 27;
     */
    versionCount: number;
    /**
     * A Live Photo: a signed link to the motion clip taken with the still (empty for anything else).
     *
     * @generated from field: string live_video_url = 28;
     */
    liveVideoUrl: string;
    /**
     * Neural (2026-12-18): what Neural wrote about the asset from its transcript and frames.
     * A one-line caption, a paragraph for the catalogue and a shot-by-shot log. People may edit
     * the first two through UpdateAsset; Neural does not write over an edited one.
     *
     * @generated from field: string description = 30;
     */
    description: string;
    /**
     * @generated from field: string description_long = 31;
     */
    descriptionLong: string;
    /**
     * @generated from field: repeated tank.assets.v1.ShotLogEntry shot_log = 32;
     */
    shotLog: ShotLogEntry[];
    /**
     * none | pending | ready | failed: whether Neural has read the asset yet.
     *
     * @generated from field: string neural_state = 33;
     */
    neuralState: string;
    /**
     * Where in the asset a search matched by meaning, so the player opens at that second.
     * Zero with match_kind "words" or "".
     *
     * @generated from field: int64 match_start_ms = 34;
     */
    matchStartMs: bigint;
    /**
     * "words" when the search words are in the asset, "meaning" when it matched by meaning.
     *
     * @generated from field: string match_kind = 35;
     */
    matchKind: string;
    /**
     * Assets in the library that look and sound nearly the same ("you already shot this").
     *
     * @generated from field: repeated string similar_asset_ids = 36;
     */
    similarAssetIds: string[];
    /**
     * For a model (kind "model"): the reconstruction it came from, for measurements, rescaling and
     * export through ReconstructService.
     *
     * @generated from field: string reconstruction_id = 37;
     */
    reconstructionId: string;
};
/**
 * Describes the message tank.assets.v1.Asset.
 * Use `create(AssetSchema)` to create a new message.
 */
export declare const AssetSchema: GenMessage<Asset>;
/**
 * One line of an asset's shot log: what is seen or said from start_ms.
 *
 * @generated from message tank.assets.v1.ShotLogEntry
 */
export type ShotLogEntry = Message<"tank.assets.v1.ShotLogEntry"> & {
    /**
     * @generated from field: int64 start_ms = 1;
     */
    startMs: bigint;
    /**
     * @generated from field: string text = 2;
     */
    text: string;
};
/**
 * Describes the message tank.assets.v1.ShotLogEntry.
 * Use `create(ShotLogEntrySchema)` to create a new message.
 */
export declare const ShotLogEntrySchema: GenMessage<ShotLogEntry>;
/**
 * A custom field the workspace defines for its assets: client, shoot date, location, rights expiry.
 *
 * @generated from message tank.assets.v1.FieldDef
 */
export type FieldDef = Message<"tank.assets.v1.FieldDef"> & {
    /**
     * @generated from field: string key = 1;
     */
    key: string;
    /**
     * @generated from field: string label = 2;
     */
    label: string;
    /**
     * text | date | choice
     *
     * @generated from field: string type = 3;
     */
    type: string;
    /**
     * @generated from field: repeated string choices = 4;
     */
    choices: string[];
};
/**
 * Describes the message tank.assets.v1.FieldDef.
 * Use `create(FieldDefSchema)` to create a new message.
 */
export declare const FieldDefSchema: GenMessage<FieldDef>;
/**
 * @generated from message tank.assets.v1.Collection
 */
export type Collection = Message<"tank.assets.v1.Collection"> & {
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
     * @generated from field: string name = 4;
     */
    name: string;
    /**
     * @generated from field: int32 asset_count = 5;
     */
    assetCount: number;
    /**
     * @generated from field: google.protobuf.Timestamp created_at = 6;
     */
    createdAt?: Timestamp;
    /**
     * A smart collection (idea 14): a search by meaning that fills the collection, re-run as new
     * assets are read by Neural. Empty for a collection people fill by hand.
     *
     * @generated from field: string smart_query = 7;
     */
    smartQuery: string;
};
/**
 * Describes the message tank.assets.v1.Collection.
 * Use `create(CollectionSchema)` to create a new message.
 */
export declare const CollectionSchema: GenMessage<Collection>;
/**
 * @generated from message tank.assets.v1.AssetFilter
 */
export type AssetFilter = Message<"tank.assets.v1.AssetFilter"> & {
    /**
     * title, tags, field values, transcript and frame captions
     *
     * @generated from field: string query = 1;
     */
    query: string;
    /**
     * all of them
     *
     * @generated from field: repeated string tags = 2;
     */
    tags: string[];
    /**
     * @generated from field: string kind = 3;
     */
    kind: string;
    /**
     * @generated from field: string channel_id = 4;
     */
    channelId: string;
    /**
     * @generated from field: string collection_id = 5;
     */
    collectionId: string;
    /**
     * @generated from field: repeated tank.assets.v1.FieldValue fields = 6;
     */
    fields: FieldValue[];
};
/**
 * Describes the message tank.assets.v1.AssetFilter.
 * Use `create(AssetFilterSchema)` to create a new message.
 */
export declare const AssetFilterSchema: GenMessage<AssetFilter>;
/**
 * @generated from message tank.assets.v1.SavedView
 */
export type SavedView = Message<"tank.assets.v1.SavedView"> & {
    /**
     * @generated from field: string id = 1;
     */
    id: string;
    /**
     * @generated from field: string workspace_id = 2;
     */
    workspaceId: string;
    /**
     * @generated from field: string name = 3;
     */
    name: string;
    /**
     * @generated from field: tank.assets.v1.AssetFilter filter = 4;
     */
    filter?: AssetFilter;
    /**
     * @generated from field: string created_by = 5;
     */
    createdBy: string;
};
/**
 * Describes the message tank.assets.v1.SavedView.
 * Use `create(SavedViewSchema)` to create a new message.
 */
export declare const SavedViewSchema: GenMessage<SavedView>;
/**
 * @generated from message tank.assets.v1.CreateAssetRequest
 */
export type CreateAssetRequest = Message<"tank.assets.v1.CreateAssetRequest"> & {
    /**
     * @generated from field: string file_id = 1;
     */
    fileId: string;
    /**
     * @generated from field: string channel_id = 2;
     */
    channelId: string;
    /**
     * @generated from field: string title = 3;
     */
    title: string;
    /**
     * @generated from field: repeated string tags = 4;
     */
    tags: string[];
    /**
     * @generated from field: repeated tank.assets.v1.FieldValue fields = 5;
     */
    fields: FieldValue[];
    /**
     * @generated from field: string collection_id = 6;
     */
    collectionId: string;
};
/**
 * Describes the message tank.assets.v1.CreateAssetRequest.
 * Use `create(CreateAssetRequestSchema)` to create a new message.
 */
export declare const CreateAssetRequestSchema: GenMessage<CreateAssetRequest>;
/**
 * @generated from message tank.assets.v1.CreateAssetResponse
 */
export type CreateAssetResponse = Message<"tank.assets.v1.CreateAssetResponse"> & {
    /**
     * @generated from field: tank.assets.v1.Asset asset = 1;
     */
    asset?: Asset;
};
/**
 * Describes the message tank.assets.v1.CreateAssetResponse.
 * Use `create(CreateAssetResponseSchema)` to create a new message.
 */
export declare const CreateAssetResponseSchema: GenMessage<CreateAssetResponse>;
/**
 * @generated from message tank.assets.v1.GetAssetRequest
 */
export type GetAssetRequest = Message<"tank.assets.v1.GetAssetRequest"> & {
    /**
     * @generated from field: string asset_id = 1;
     */
    assetId: string;
};
/**
 * Describes the message tank.assets.v1.GetAssetRequest.
 * Use `create(GetAssetRequestSchema)` to create a new message.
 */
export declare const GetAssetRequestSchema: GenMessage<GetAssetRequest>;
/**
 * @generated from message tank.assets.v1.GetAssetResponse
 */
export type GetAssetResponse = Message<"tank.assets.v1.GetAssetResponse"> & {
    /**
     * @generated from field: tank.assets.v1.Asset asset = 1;
     */
    asset?: Asset;
};
/**
 * Describes the message tank.assets.v1.GetAssetResponse.
 * Use `create(GetAssetResponseSchema)` to create a new message.
 */
export declare const GetAssetResponseSchema: GenMessage<GetAssetResponse>;
/**
 * @generated from message tank.assets.v1.SearchAssetsRequest
 */
export type SearchAssetsRequest = Message<"tank.assets.v1.SearchAssetsRequest"> & {
    /**
     * @generated from field: string workspace_id = 1;
     */
    workspaceId: string;
    /**
     * @generated from field: tank.assets.v1.AssetFilter filter = 2;
     */
    filter?: AssetFilter;
    /**
     * @generated from field: string cursor = 3;
     */
    cursor: string;
    /**
     * 50 when 0, at most 200
     *
     * @generated from field: int32 limit = 4;
     */
    limit: number;
};
/**
 * Describes the message tank.assets.v1.SearchAssetsRequest.
 * Use `create(SearchAssetsRequestSchema)` to create a new message.
 */
export declare const SearchAssetsRequestSchema: GenMessage<SearchAssetsRequest>;
/**
 * @generated from message tank.assets.v1.SearchAssetsResponse
 */
export type SearchAssetsResponse = Message<"tank.assets.v1.SearchAssetsResponse"> & {
    /**
     * @generated from field: repeated tank.assets.v1.Asset assets = 1;
     */
    assets: Asset[];
    /**
     * @generated from field: string next_cursor = 2;
     */
    nextCursor: string;
    /**
     * Tag counts over the whole result, for the filter side.
     *
     * @generated from field: map<string, int32> tag_counts = 3;
     */
    tagCounts: {
        [key: string]: number;
    };
    /**
     * @generated from field: int32 total = 4;
     */
    total: number;
};
/**
 * Describes the message tank.assets.v1.SearchAssetsResponse.
 * Use `create(SearchAssetsResponseSchema)` to create a new message.
 */
export declare const SearchAssetsResponseSchema: GenMessage<SearchAssetsResponse>;
/**
 * @generated from message tank.assets.v1.UpdateAssetRequest
 */
export type UpdateAssetRequest = Message<"tank.assets.v1.UpdateAssetRequest"> & {
    /**
     * @generated from field: string asset_id = 1;
     */
    assetId: string;
    /**
     * @generated from field: string title = 2;
     */
    title: string;
    /**
     * @generated from field: repeated tank.assets.v1.FieldValue fields = 3;
     */
    fields: FieldValue[];
    /**
     * Which of the fields above to apply: "title", "fields", "description", "description_long".
     *
     * @generated from field: repeated string update = 4;
     */
    update: string[];
    /**
     * @generated from field: string description = 5;
     */
    description: string;
    /**
     * @generated from field: string description_long = 6;
     */
    descriptionLong: string;
};
/**
 * Describes the message tank.assets.v1.UpdateAssetRequest.
 * Use `create(UpdateAssetRequestSchema)` to create a new message.
 */
export declare const UpdateAssetRequestSchema: GenMessage<UpdateAssetRequest>;
/**
 * @generated from message tank.assets.v1.UpdateAssetResponse
 */
export type UpdateAssetResponse = Message<"tank.assets.v1.UpdateAssetResponse"> & {
    /**
     * @generated from field: tank.assets.v1.Asset asset = 1;
     */
    asset?: Asset;
};
/**
 * Describes the message tank.assets.v1.UpdateAssetResponse.
 * Use `create(UpdateAssetResponseSchema)` to create a new message.
 */
export declare const UpdateAssetResponseSchema: GenMessage<UpdateAssetResponse>;
/**
 * Add and remove tags on many assets at once. Accepting a suggestion is adding it.
 *
 * @generated from message tank.assets.v1.TagAssetsRequest
 */
export type TagAssetsRequest = Message<"tank.assets.v1.TagAssetsRequest"> & {
    /**
     * @generated from field: repeated string asset_ids = 1;
     */
    assetIds: string[];
    /**
     * @generated from field: repeated string add = 2;
     */
    add: string[];
    /**
     * @generated from field: repeated string remove = 3;
     */
    remove: string[];
    /**
     * Suggestions to drop without adding them.
     *
     * @generated from field: repeated string dismiss_suggested = 4;
     */
    dismissSuggested: string[];
};
/**
 * Describes the message tank.assets.v1.TagAssetsRequest.
 * Use `create(TagAssetsRequestSchema)` to create a new message.
 */
export declare const TagAssetsRequestSchema: GenMessage<TagAssetsRequest>;
/**
 * @generated from message tank.assets.v1.TagAssetsResponse
 */
export type TagAssetsResponse = Message<"tank.assets.v1.TagAssetsResponse"> & {
    /**
     * @generated from field: repeated tank.assets.v1.Asset assets = 1;
     */
    assets: Asset[];
};
/**
 * Describes the message tank.assets.v1.TagAssetsResponse.
 * Use `create(TagAssetsResponseSchema)` to create a new message.
 */
export declare const TagAssetsResponseSchema: GenMessage<TagAssetsResponse>;
/**
 * @generated from message tank.assets.v1.DeleteAssetRequest
 */
export type DeleteAssetRequest = Message<"tank.assets.v1.DeleteAssetRequest"> & {
    /**
     * @generated from field: string asset_id = 1;
     */
    assetId: string;
};
/**
 * Describes the message tank.assets.v1.DeleteAssetRequest.
 * Use `create(DeleteAssetRequestSchema)` to create a new message.
 */
export declare const DeleteAssetRequestSchema: GenMessage<DeleteAssetRequest>;
/**
 * @generated from message tank.assets.v1.DeleteAssetResponse
 */
export type DeleteAssetResponse = Message<"tank.assets.v1.DeleteAssetResponse"> & {};
/**
 * Describes the message tank.assets.v1.DeleteAssetResponse.
 * Use `create(DeleteAssetResponseSchema)` to create a new message.
 */
export declare const DeleteAssetResponseSchema: GenMessage<DeleteAssetResponse>;
/**
 * @generated from message tank.assets.v1.ListFieldDefsRequest
 */
export type ListFieldDefsRequest = Message<"tank.assets.v1.ListFieldDefsRequest"> & {
    /**
     * @generated from field: string workspace_id = 1;
     */
    workspaceId: string;
};
/**
 * Describes the message tank.assets.v1.ListFieldDefsRequest.
 * Use `create(ListFieldDefsRequestSchema)` to create a new message.
 */
export declare const ListFieldDefsRequestSchema: GenMessage<ListFieldDefsRequest>;
/**
 * @generated from message tank.assets.v1.ListFieldDefsResponse
 */
export type ListFieldDefsResponse = Message<"tank.assets.v1.ListFieldDefsResponse"> & {
    /**
     * @generated from field: repeated tank.assets.v1.FieldDef fields = 1;
     */
    fields: FieldDef[];
};
/**
 * Describes the message tank.assets.v1.ListFieldDefsResponse.
 * Use `create(ListFieldDefsResponseSchema)` to create a new message.
 */
export declare const ListFieldDefsResponseSchema: GenMessage<ListFieldDefsResponse>;
/**
 * @generated from message tank.assets.v1.SetFieldDefsRequest
 */
export type SetFieldDefsRequest = Message<"tank.assets.v1.SetFieldDefsRequest"> & {
    /**
     * @generated from field: string workspace_id = 1;
     */
    workspaceId: string;
    /**
     * @generated from field: repeated tank.assets.v1.FieldDef fields = 2;
     */
    fields: FieldDef[];
};
/**
 * Describes the message tank.assets.v1.SetFieldDefsRequest.
 * Use `create(SetFieldDefsRequestSchema)` to create a new message.
 */
export declare const SetFieldDefsRequestSchema: GenMessage<SetFieldDefsRequest>;
/**
 * @generated from message tank.assets.v1.SetFieldDefsResponse
 */
export type SetFieldDefsResponse = Message<"tank.assets.v1.SetFieldDefsResponse"> & {
    /**
     * @generated from field: repeated tank.assets.v1.FieldDef fields = 1;
     */
    fields: FieldDef[];
};
/**
 * Describes the message tank.assets.v1.SetFieldDefsResponse.
 * Use `create(SetFieldDefsResponseSchema)` to create a new message.
 */
export declare const SetFieldDefsResponseSchema: GenMessage<SetFieldDefsResponse>;
/**
 * @generated from message tank.assets.v1.CreateCollectionRequest
 */
export type CreateCollectionRequest = Message<"tank.assets.v1.CreateCollectionRequest"> & {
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
     * Makes it a smart collection (idea 14).
     *
     * @generated from field: string smart_query = 4;
     */
    smartQuery: string;
};
/**
 * Describes the message tank.assets.v1.CreateCollectionRequest.
 * Use `create(CreateCollectionRequestSchema)` to create a new message.
 */
export declare const CreateCollectionRequestSchema: GenMessage<CreateCollectionRequest>;
/**
 * @generated from message tank.assets.v1.CreateCollectionResponse
 */
export type CreateCollectionResponse = Message<"tank.assets.v1.CreateCollectionResponse"> & {
    /**
     * @generated from field: tank.assets.v1.Collection collection = 1;
     */
    collection?: Collection;
};
/**
 * Describes the message tank.assets.v1.CreateCollectionResponse.
 * Use `create(CreateCollectionResponseSchema)` to create a new message.
 */
export declare const CreateCollectionResponseSchema: GenMessage<CreateCollectionResponse>;
/**
 * @generated from message tank.assets.v1.ListCollectionsRequest
 */
export type ListCollectionsRequest = Message<"tank.assets.v1.ListCollectionsRequest"> & {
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
 * Describes the message tank.assets.v1.ListCollectionsRequest.
 * Use `create(ListCollectionsRequestSchema)` to create a new message.
 */
export declare const ListCollectionsRequestSchema: GenMessage<ListCollectionsRequest>;
/**
 * @generated from message tank.assets.v1.ListCollectionsResponse
 */
export type ListCollectionsResponse = Message<"tank.assets.v1.ListCollectionsResponse"> & {
    /**
     * @generated from field: repeated tank.assets.v1.Collection collections = 1;
     */
    collections: Collection[];
};
/**
 * Describes the message tank.assets.v1.ListCollectionsResponse.
 * Use `create(ListCollectionsResponseSchema)` to create a new message.
 */
export declare const ListCollectionsResponseSchema: GenMessage<ListCollectionsResponse>;
/**
 * @generated from message tank.assets.v1.SetCollectionAssetsRequest
 */
export type SetCollectionAssetsRequest = Message<"tank.assets.v1.SetCollectionAssetsRequest"> & {
    /**
     * @generated from field: string collection_id = 1;
     */
    collectionId: string;
    /**
     * @generated from field: repeated string add = 2;
     */
    add: string[];
    /**
     * @generated from field: repeated string remove = 3;
     */
    remove: string[];
};
/**
 * Describes the message tank.assets.v1.SetCollectionAssetsRequest.
 * Use `create(SetCollectionAssetsRequestSchema)` to create a new message.
 */
export declare const SetCollectionAssetsRequestSchema: GenMessage<SetCollectionAssetsRequest>;
/**
 * @generated from message tank.assets.v1.SetCollectionAssetsResponse
 */
export type SetCollectionAssetsResponse = Message<"tank.assets.v1.SetCollectionAssetsResponse"> & {
    /**
     * @generated from field: tank.assets.v1.Collection collection = 1;
     */
    collection?: Collection;
};
/**
 * Describes the message tank.assets.v1.SetCollectionAssetsResponse.
 * Use `create(SetCollectionAssetsResponseSchema)` to create a new message.
 */
export declare const SetCollectionAssetsResponseSchema: GenMessage<SetCollectionAssetsResponse>;
/**
 * @generated from message tank.assets.v1.DeleteCollectionRequest
 */
export type DeleteCollectionRequest = Message<"tank.assets.v1.DeleteCollectionRequest"> & {
    /**
     * @generated from field: string collection_id = 1;
     */
    collectionId: string;
};
/**
 * Describes the message tank.assets.v1.DeleteCollectionRequest.
 * Use `create(DeleteCollectionRequestSchema)` to create a new message.
 */
export declare const DeleteCollectionRequestSchema: GenMessage<DeleteCollectionRequest>;
/**
 * @generated from message tank.assets.v1.DeleteCollectionResponse
 */
export type DeleteCollectionResponse = Message<"tank.assets.v1.DeleteCollectionResponse"> & {};
/**
 * Describes the message tank.assets.v1.DeleteCollectionResponse.
 * Use `create(DeleteCollectionResponseSchema)` to create a new message.
 */
export declare const DeleteCollectionResponseSchema: GenMessage<DeleteCollectionResponse>;
/**
 * @generated from message tank.assets.v1.SaveViewRequest
 */
export type SaveViewRequest = Message<"tank.assets.v1.SaveViewRequest"> & {
    /**
     * @generated from field: string workspace_id = 1;
     */
    workspaceId: string;
    /**
     * @generated from field: string name = 2;
     */
    name: string;
    /**
     * @generated from field: tank.assets.v1.AssetFilter filter = 3;
     */
    filter?: AssetFilter;
};
/**
 * Describes the message tank.assets.v1.SaveViewRequest.
 * Use `create(SaveViewRequestSchema)` to create a new message.
 */
export declare const SaveViewRequestSchema: GenMessage<SaveViewRequest>;
/**
 * @generated from message tank.assets.v1.SaveViewResponse
 */
export type SaveViewResponse = Message<"tank.assets.v1.SaveViewResponse"> & {
    /**
     * @generated from field: tank.assets.v1.SavedView view = 1;
     */
    view?: SavedView;
};
/**
 * Describes the message tank.assets.v1.SaveViewResponse.
 * Use `create(SaveViewResponseSchema)` to create a new message.
 */
export declare const SaveViewResponseSchema: GenMessage<SaveViewResponse>;
/**
 * @generated from message tank.assets.v1.ListViewsRequest
 */
export type ListViewsRequest = Message<"tank.assets.v1.ListViewsRequest"> & {
    /**
     * @generated from field: string workspace_id = 1;
     */
    workspaceId: string;
};
/**
 * Describes the message tank.assets.v1.ListViewsRequest.
 * Use `create(ListViewsRequestSchema)` to create a new message.
 */
export declare const ListViewsRequestSchema: GenMessage<ListViewsRequest>;
/**
 * @generated from message tank.assets.v1.ListViewsResponse
 */
export type ListViewsResponse = Message<"tank.assets.v1.ListViewsResponse"> & {
    /**
     * @generated from field: repeated tank.assets.v1.SavedView views = 1;
     */
    views: SavedView[];
};
/**
 * Describes the message tank.assets.v1.ListViewsResponse.
 * Use `create(ListViewsResponseSchema)` to create a new message.
 */
export declare const ListViewsResponseSchema: GenMessage<ListViewsResponse>;
/**
 * @generated from message tank.assets.v1.DeleteViewRequest
 */
export type DeleteViewRequest = Message<"tank.assets.v1.DeleteViewRequest"> & {
    /**
     * @generated from field: string view_id = 1;
     */
    viewId: string;
};
/**
 * Describes the message tank.assets.v1.DeleteViewRequest.
 * Use `create(DeleteViewRequestSchema)` to create a new message.
 */
export declare const DeleteViewRequestSchema: GenMessage<DeleteViewRequest>;
/**
 * @generated from message tank.assets.v1.DeleteViewResponse
 */
export type DeleteViewResponse = Message<"tank.assets.v1.DeleteViewResponse"> & {};
/**
 * Describes the message tank.assets.v1.DeleteViewResponse.
 * Use `create(DeleteViewResponseSchema)` to create a new message.
 */
export declare const DeleteViewResponseSchema: GenMessage<DeleteViewResponse>;
/**
 * One clip of a cut: a span of a source asset, in its own time.
 *
 * @generated from message tank.assets.v1.CutClip
 */
export type CutClip = Message<"tank.assets.v1.CutClip"> & {
    /**
     * @generated from field: string asset_id = 1;
     */
    assetId: string;
    /**
     * @generated from field: int64 in_ms = 2;
     */
    inMs: bigint;
    /**
     * @generated from field: int64 out_ms = 3;
     */
    outMs: bigint;
    /**
     * Where the subject is in the source frame (0 to 1), so a render to another aspect keeps
     * it in frame (idea 25). Unset centres the crop.
     *
     * @generated from field: optional float focus_x = 4;
     */
    focusX?: number;
    /**
     * @generated from field: optional float focus_y = 5;
     */
    focusY?: number;
};
/**
 * Describes the message tank.assets.v1.CutClip.
 * Use `create(CutClipSchema)` to create a new message.
 */
export declare const CutClipSchema: GenMessage<CutClip>;
/**
 * Render a cut list made on editing proxies from the masters, server-side, into a new asset.
 *
 * @generated from message tank.assets.v1.RenderCutRequest
 */
export type RenderCutRequest = Message<"tank.assets.v1.RenderCutRequest"> & {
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
     * @generated from field: repeated tank.assets.v1.CutClip clips = 4;
     */
    clips: CutClip[];
    /**
     * The board and object the cut was made on, so the result can be placed back there.
     *
     * @generated from field: string board_id = 5;
     */
    boardId: string;
    /**
     * @generated from field: string object_id = 6;
     */
    objectId: string;
    /**
     * Put the render on top of this asset's version stack instead of leaving it on its own.
     *
     * @generated from field: string version_of_asset_id = 7;
     */
    versionOfAssetId: string;
    /**
     * 16:9 | 9:16 | 1:1 | 4:5; empty keeps the sources' own shape.
     *
     * @generated from field: string aspect = 8;
     */
    aspect: string;
};
/**
 * Describes the message tank.assets.v1.RenderCutRequest.
 * Use `create(RenderCutRequestSchema)` to create a new message.
 */
export declare const RenderCutRequestSchema: GenMessage<RenderCutRequest>;
/**
 * @generated from message tank.assets.v1.RenderCutResponse
 */
export type RenderCutResponse = Message<"tank.assets.v1.RenderCutResponse"> & {
    /**
     * @generated from field: tank.assets.v1.RenderJob job = 1;
     */
    job?: RenderJob;
};
/**
 * Describes the message tank.assets.v1.RenderCutResponse.
 * Use `create(RenderCutResponseSchema)` to create a new message.
 */
export declare const RenderCutResponseSchema: GenMessage<RenderCutResponse>;
/**
 * @generated from message tank.assets.v1.RenderJob
 */
export type RenderJob = Message<"tank.assets.v1.RenderJob"> & {
    /**
     * @generated from field: string id = 1;
     */
    id: string;
    /**
     * queued | running | done | failed
     *
     * @generated from field: string state = 2;
     */
    state: string;
    /**
     * @generated from field: int32 percent = 3;
     */
    percent: number;
    /**
     * the rendered asset, once done
     *
     * @generated from field: string asset_id = 4;
     */
    assetId: string;
    /**
     * @generated from field: string error = 5;
     */
    error: string;
    /**
     * @generated from field: google.protobuf.Timestamp created_at = 6;
     */
    createdAt?: Timestamp;
};
/**
 * Describes the message tank.assets.v1.RenderJob.
 * Use `create(RenderJobSchema)` to create a new message.
 */
export declare const RenderJobSchema: GenMessage<RenderJob>;
/**
 * @generated from message tank.assets.v1.GetRenderJobRequest
 */
export type GetRenderJobRequest = Message<"tank.assets.v1.GetRenderJobRequest"> & {
    /**
     * @generated from field: string job_id = 1;
     */
    jobId: string;
};
/**
 * Describes the message tank.assets.v1.GetRenderJobRequest.
 * Use `create(GetRenderJobRequestSchema)` to create a new message.
 */
export declare const GetRenderJobRequestSchema: GenMessage<GetRenderJobRequest>;
/**
 * @generated from message tank.assets.v1.GetRenderJobResponse
 */
export type GetRenderJobResponse = Message<"tank.assets.v1.GetRenderJobResponse"> & {
    /**
     * @generated from field: tank.assets.v1.RenderJob job = 1;
     */
    job?: RenderJob;
};
/**
 * Describes the message tank.assets.v1.GetRenderJobResponse.
 * Use `create(GetRenderJobResponseSchema)` to create a new message.
 */
export declare const GetRenderJobResponseSchema: GenMessage<GetRenderJobResponse>;
/**
 * @generated from message tank.assets.v1.VocabularyTerm
 */
export type VocabularyTerm = Message<"tank.assets.v1.VocabularyTerm"> & {
    /**
     * @generated from field: string term = 1;
     */
    term: string;
    /**
     * "added" by a person, or "learned" from tags and fields.
     *
     * @generated from field: string source = 2;
     */
    source: string;
    /**
     * @generated from field: int32 uses = 3;
     */
    uses: number;
};
/**
 * Describes the message tank.assets.v1.VocabularyTerm.
 * Use `create(VocabularyTermSchema)` to create a new message.
 */
export declare const VocabularyTermSchema: GenMessage<VocabularyTerm>;
/**
 * @generated from message tank.assets.v1.GetVocabularyRequest
 */
export type GetVocabularyRequest = Message<"tank.assets.v1.GetVocabularyRequest"> & {
    /**
     * @generated from field: string workspace_id = 1;
     */
    workspaceId: string;
};
/**
 * Describes the message tank.assets.v1.GetVocabularyRequest.
 * Use `create(GetVocabularyRequestSchema)` to create a new message.
 */
export declare const GetVocabularyRequestSchema: GenMessage<GetVocabularyRequest>;
/**
 * @generated from message tank.assets.v1.GetVocabularyResponse
 */
export type GetVocabularyResponse = Message<"tank.assets.v1.GetVocabularyResponse"> & {
    /**
     * @generated from field: repeated tank.assets.v1.VocabularyTerm terms = 1;
     */
    terms: VocabularyTerm[];
};
/**
 * Describes the message tank.assets.v1.GetVocabularyResponse.
 * Use `create(GetVocabularyResponseSchema)` to create a new message.
 */
export declare const GetVocabularyResponseSchema: GenMessage<GetVocabularyResponse>;
/**
 * Replaces the terms people added; learned terms are kept.
 *
 * @generated from message tank.assets.v1.SetVocabularyRequest
 */
export type SetVocabularyRequest = Message<"tank.assets.v1.SetVocabularyRequest"> & {
    /**
     * @generated from field: string workspace_id = 1;
     */
    workspaceId: string;
    /**
     * @generated from field: repeated string terms = 2;
     */
    terms: string[];
};
/**
 * Describes the message tank.assets.v1.SetVocabularyRequest.
 * Use `create(SetVocabularyRequestSchema)` to create a new message.
 */
export declare const SetVocabularyRequestSchema: GenMessage<SetVocabularyRequest>;
/**
 * @generated from message tank.assets.v1.SetVocabularyResponse
 */
export type SetVocabularyResponse = Message<"tank.assets.v1.SetVocabularyResponse"> & {
    /**
     * @generated from field: repeated tank.assets.v1.VocabularyTerm terms = 1;
     */
    terms: VocabularyTerm[];
};
/**
 * Describes the message tank.assets.v1.SetVocabularyResponse.
 * Use `create(SetVocabularyResponseSchema)` to create a new message.
 */
export declare const SetVocabularyResponseSchema: GenMessage<SetVocabularyResponse>;
/**
 * @generated from message tank.assets.v1.AnalyzeAssetRequest
 */
export type AnalyzeAssetRequest = Message<"tank.assets.v1.AnalyzeAssetRequest"> & {
    /**
     * @generated from field: string asset_id = 1;
     */
    assetId: string;
};
/**
 * Describes the message tank.assets.v1.AnalyzeAssetRequest.
 * Use `create(AnalyzeAssetRequestSchema)` to create a new message.
 */
export declare const AnalyzeAssetRequestSchema: GenMessage<AnalyzeAssetRequest>;
/**
 * @generated from message tank.assets.v1.AnalyzeAssetResponse
 */
export type AnalyzeAssetResponse = Message<"tank.assets.v1.AnalyzeAssetResponse"> & {
    /**
     * @generated from field: tank.assets.v1.Asset asset = 1;
     */
    asset?: Asset;
};
/**
 * Describes the message tank.assets.v1.AnalyzeAssetResponse.
 * Use `create(AnalyzeAssetResponseSchema)` to create a new message.
 */
export declare const AnalyzeAssetResponseSchema: GenMessage<AnalyzeAssetResponse>;
/**
 * @generated from service tank.assets.v1.AssetsService
 */
export declare const AssetsService: GenService<{
    /**
     * @generated from rpc tank.assets.v1.AssetsService.CreateAsset
     */
    createAsset: {
        methodKind: "unary";
        input: typeof CreateAssetRequestSchema;
        output: typeof CreateAssetResponseSchema;
    };
    /**
     * @generated from rpc tank.assets.v1.AssetsService.GetAsset
     */
    getAsset: {
        methodKind: "unary";
        input: typeof GetAssetRequestSchema;
        output: typeof GetAssetResponseSchema;
    };
    /**
     * @generated from rpc tank.assets.v1.AssetsService.SearchAssets
     */
    searchAssets: {
        methodKind: "unary";
        input: typeof SearchAssetsRequestSchema;
        output: typeof SearchAssetsResponseSchema;
    };
    /**
     * @generated from rpc tank.assets.v1.AssetsService.UpdateAsset
     */
    updateAsset: {
        methodKind: "unary";
        input: typeof UpdateAssetRequestSchema;
        output: typeof UpdateAssetResponseSchema;
    };
    /**
     * @generated from rpc tank.assets.v1.AssetsService.TagAssets
     */
    tagAssets: {
        methodKind: "unary";
        input: typeof TagAssetsRequestSchema;
        output: typeof TagAssetsResponseSchema;
    };
    /**
     * @generated from rpc tank.assets.v1.AssetsService.DeleteAsset
     */
    deleteAsset: {
        methodKind: "unary";
        input: typeof DeleteAssetRequestSchema;
        output: typeof DeleteAssetResponseSchema;
    };
    /**
     * @generated from rpc tank.assets.v1.AssetsService.ListFieldDefs
     */
    listFieldDefs: {
        methodKind: "unary";
        input: typeof ListFieldDefsRequestSchema;
        output: typeof ListFieldDefsResponseSchema;
    };
    /**
     * @generated from rpc tank.assets.v1.AssetsService.SetFieldDefs
     */
    setFieldDefs: {
        methodKind: "unary";
        input: typeof SetFieldDefsRequestSchema;
        output: typeof SetFieldDefsResponseSchema;
    };
    /**
     * @generated from rpc tank.assets.v1.AssetsService.CreateCollection
     */
    createCollection: {
        methodKind: "unary";
        input: typeof CreateCollectionRequestSchema;
        output: typeof CreateCollectionResponseSchema;
    };
    /**
     * @generated from rpc tank.assets.v1.AssetsService.ListCollections
     */
    listCollections: {
        methodKind: "unary";
        input: typeof ListCollectionsRequestSchema;
        output: typeof ListCollectionsResponseSchema;
    };
    /**
     * @generated from rpc tank.assets.v1.AssetsService.SetCollectionAssets
     */
    setCollectionAssets: {
        methodKind: "unary";
        input: typeof SetCollectionAssetsRequestSchema;
        output: typeof SetCollectionAssetsResponseSchema;
    };
    /**
     * @generated from rpc tank.assets.v1.AssetsService.DeleteCollection
     */
    deleteCollection: {
        methodKind: "unary";
        input: typeof DeleteCollectionRequestSchema;
        output: typeof DeleteCollectionResponseSchema;
    };
    /**
     * @generated from rpc tank.assets.v1.AssetsService.SaveView
     */
    saveView: {
        methodKind: "unary";
        input: typeof SaveViewRequestSchema;
        output: typeof SaveViewResponseSchema;
    };
    /**
     * @generated from rpc tank.assets.v1.AssetsService.ListViews
     */
    listViews: {
        methodKind: "unary";
        input: typeof ListViewsRequestSchema;
        output: typeof ListViewsResponseSchema;
    };
    /**
     * @generated from rpc tank.assets.v1.AssetsService.DeleteView
     */
    deleteView: {
        methodKind: "unary";
        input: typeof DeleteViewRequestSchema;
        output: typeof DeleteViewResponseSchema;
    };
    /**
     * @generated from rpc tank.assets.v1.AssetsService.RenderCut
     */
    renderCut: {
        methodKind: "unary";
        input: typeof RenderCutRequestSchema;
        output: typeof RenderCutResponseSchema;
    };
    /**
     * @generated from rpc tank.assets.v1.AssetsService.GetRenderJob
     */
    getRenderJob: {
        methodKind: "unary";
        input: typeof GetRenderJobRequestSchema;
        output: typeof GetRenderJobResponseSchema;
    };
    /**
     * The workspace's own words that Neural uses when it tags, describes and transcribes: its
     * names, products and places, learned from accepted tags and field values, plus terms people add.
     *
     * @generated from rpc tank.assets.v1.AssetsService.GetVocabulary
     */
    getVocabulary: {
        methodKind: "unary";
        input: typeof GetVocabularyRequestSchema;
        output: typeof GetVocabularyResponseSchema;
    };
    /**
     * @generated from rpc tank.assets.v1.AssetsService.SetVocabulary
     */
    setVocabulary: {
        methodKind: "unary";
        input: typeof SetVocabularyRequestSchema;
        output: typeof SetVocabularyResponseSchema;
    };
    /**
     * Read the asset again with Neural: description, tags, transcript and search by meaning.
     *
     * @generated from rpc tank.assets.v1.AssetsService.AnalyzeAsset
     */
    analyzeAsset: {
        methodKind: "unary";
        input: typeof AnalyzeAssetRequestSchema;
        output: typeof AnalyzeAssetResponseSchema;
    };
}>;

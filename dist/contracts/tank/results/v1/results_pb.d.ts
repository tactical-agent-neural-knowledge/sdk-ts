import type { GenEnum, GenFile, GenMessage, GenService } from "@bufbuild/protobuf/codegenv1";
import type { Timestamp } from "@bufbuild/protobuf/wkt";
import type { Fidelity } from "../../flow/v1/flow_pb.js";
import type { ReconstructMode, ReconstructParams } from "../../vision/v1/vision_pb.js";
import type { Message } from "@bufbuild/protobuf";
/**
 * Describes the file tank/results/v1/results.proto.
 */
export declare const file_tank_results_v1_results: GenFile;
/**
 * One check a vertical's results are scored on ("wheels_whole").
 *
 * @generated from message tank.results.v1.DefectCheck
 */
export type DefectCheck = Message<"tank.results.v1.DefectCheck"> & {
    /**
     * @generated from field: string key = 1;
     */
    key: string;
    /**
     * What a person reads ("Wheels whole, no holes").
     *
     * @generated from field: string label = 2;
     */
    label: string;
};
/**
 * Describes the message tank.results.v1.DefectCheck.
 * Use `create(DefectCheckSchema)` to create a new message.
 */
export declare const DefectCheckSchema: GenMessage<DefectCheck>;
/**
 * @generated from message tank.results.v1.Vertical
 */
export type Vertical = Message<"tank.results.v1.Vertical"> & {
    /**
     * "cyclist", "runner"; a planned slot without a name yet is "slot-3".
     *
     * @generated from field: string key = 1;
     */
    key: string;
    /**
     * @generated from field: string name = 2;
     */
    name: string;
    /**
     * Its place in the order, from 1.
     *
     * @generated from field: int32 position = 3;
     */
    position: number;
    /**
     * @generated from field: tank.results.v1.VerticalState state = 4;
     */
    state: VerticalState;
    /**
     * @generated from field: repeated tank.results.v1.DefectCheck checks = 5;
     */
    checks: DefectCheck[];
    /**
     * The share of scored entries that must pass every check before the next vertical starts.
     *
     * @generated from field: float pass_mark = 6;
     */
    passMark: number;
    /**
     * Entries filed, scored and passing every check.
     *
     * @generated from field: int32 entries = 7;
     */
    entries: number;
    /**
     * @generated from field: int32 scored = 8;
     */
    scored: number;
    /**
     * @generated from field: int32 passing = 9;
     */
    passing: number;
};
/**
 * Describes the message tank.results.v1.Vertical.
 * Use `create(VerticalSchema)` to create a new message.
 */
export declare const VerticalSchema: GenMessage<Vertical>;
/**
 * One check's verdict on one entry.
 *
 * @generated from message tank.results.v1.DefectScore
 */
export type DefectScore = Message<"tank.results.v1.DefectScore"> & {
    /**
     * @generated from field: string key = 1;
     */
    key: string;
    /**
     * @generated from field: bool pass = 2;
     */
    pass: boolean;
    /**
     * What was seen ("a hole in the rear wheel"), at most 200 characters.
     *
     * @generated from field: string note = 3;
     */
    note: string;
};
/**
 * Describes the message tank.results.v1.DefectScore.
 * Use `create(DefectScoreSchema)` to create a new message.
 */
export declare const DefectScoreSchema: GenMessage<DefectScore>;
/**
 * The Flow numbers of an entry: its latest finished run's, weighted over its directions.
 *
 * @generated from message tank.results.v1.FlowSummary
 */
export type FlowSummary = Message<"tank.results.v1.FlowSummary"> & {
    /**
     * @generated from field: string run_id = 1;
     */
    runId: string;
    /**
     * @generated from field: tank.flow.v1.Fidelity fidelity = 2;
     */
    fidelity: Fidelity;
    /**
     * @generated from field: float speed_mps = 3;
     */
    speedMps: number;
    /**
     * @generated from field: float cda_m2 = 4;
     */
    cdaM2: number;
    /**
     * @generated from field: float cd = 5;
     */
    cd: number;
    /**
     * @generated from field: float drag_n = 6;
     */
    dragN: number;
    /**
     * @generated from field: float lift_n = 7;
     */
    liftN: number;
    /**
     * @generated from field: float side_n = 8;
     */
    sideN: number;
    /**
     * @generated from field: float uncertainty = 9;
     */
    uncertainty: number;
    /**
     * A still of the pressure on the shape.
     *
     * @generated from field: string poster_file_id = 10;
     */
    posterFileId: string;
    /**
     * @generated from field: string surface_glb_file_id = 11;
     */
    surfaceGlbFileId: string;
    /**
     * @generated from field: google.protobuf.Timestamp finished_at = 12;
     */
    finishedAt?: Timestamp;
    /**
     * Finished runs on this model in all.
     *
     * @generated from field: int32 runs = 13;
     */
    runs: number;
};
/**
 * Describes the message tank.results.v1.FlowSummary.
 * Use `create(FlowSummarySchema)` to create a new message.
 */
export declare const FlowSummarySchema: GenMessage<FlowSummary>;
/**
 * @generated from message tank.results.v1.CatalogEntry
 */
export type CatalogEntry = Message<"tank.results.v1.CatalogEntry"> & {
    /**
     * @generated from field: string id = 1;
     */
    id: string;
    /**
     * @generated from field: string workspace_id = 2;
     */
    workspaceId: string;
    /**
     * Empty when Neural's reading did not match a vertical.
     *
     * @generated from field: string vertical = 3;
     */
    vertical: string;
    /**
     * @generated from field: string reconstruction_id = 4;
     */
    reconstructionId: string;
    /**
     * The subject's label ("Cyclist on a road bike").
     *
     * @generated from field: string title = 5;
     */
    title: string;
    /**
     * @generated from field: tank.vision.v1.ReconstructMode mode = 6;
     */
    mode: ReconstructMode;
    /**
     * What Neural read from the frame (subject, parts, visible side, size).
     *
     * @generated from field: tank.vision.v1.ReconstructParams params = 7;
     */
    params?: ReconstructParams;
    /**
     * The pictures the model was built from.
     *
     * @generated from field: repeated string photo_file_ids = 8;
     */
    photoFileIds: string[];
    /**
     * @generated from field: string model_file_id = 9;
     */
    modelFileId: string;
    /**
     * @generated from field: string splat_file_id = 10;
     */
    splatFileId: string;
    /**
     * @generated from field: string preview_file_id = 11;
     */
    previewFileId: string;
    /**
     * @generated from field: repeated float size_m = 12;
     */
    sizeM: number[];
    /**
     * @generated from field: int32 triangles = 13;
     */
    triangles: number;
    /**
     * @generated from field: bool watertight = 14;
     */
    watertight: boolean;
    /**
     * Unset until a Flow run on the model has finished.
     *
     * @generated from field: tank.results.v1.FlowSummary flow = 15;
     */
    flow?: FlowSummary;
    /**
     * @generated from field: tank.results.v1.ReviewState review = 16;
     */
    review: ReviewState;
    /**
     * @generated from field: repeated tank.results.v1.DefectScore scores = 17;
     */
    scores: DefectScore[];
    /**
     * Every check scored and passed.
     *
     * @generated from field: bool passing = 18;
     */
    passing: boolean;
    /**
     * @generated from field: bool published = 19;
     */
    published: boolean;
    /**
     * @generated from field: google.protobuf.Timestamp created_at = 20;
     */
    createdAt?: Timestamp;
    /**
     * @generated from field: google.protobuf.Timestamp updated_at = 21;
     */
    updatedAt?: Timestamp;
    /**
     * Signed links to the files above, set only by PublicResultCatalogService.
     *
     * @generated from field: map<string, string> file_urls = 22;
     */
    fileUrls: {
        [key: string]: string;
    };
};
/**
 * Describes the message tank.results.v1.CatalogEntry.
 * Use `create(CatalogEntrySchema)` to create a new message.
 */
export declare const CatalogEntrySchema: GenMessage<CatalogEntry>;
/**
 * @generated from message tank.results.v1.ListVerticalsRequest
 */
export type ListVerticalsRequest = Message<"tank.results.v1.ListVerticalsRequest"> & {
    /**
     * @generated from field: string workspace_id = 1;
     */
    workspaceId: string;
};
/**
 * Describes the message tank.results.v1.ListVerticalsRequest.
 * Use `create(ListVerticalsRequestSchema)` to create a new message.
 */
export declare const ListVerticalsRequestSchema: GenMessage<ListVerticalsRequest>;
/**
 * @generated from message tank.results.v1.ListVerticalsResponse
 */
export type ListVerticalsResponse = Message<"tank.results.v1.ListVerticalsResponse"> & {
    /**
     * @generated from field: repeated tank.results.v1.Vertical verticals = 1;
     */
    verticals: Vertical[];
};
/**
 * Describes the message tank.results.v1.ListVerticalsResponse.
 * Use `create(ListVerticalsResponseSchema)` to create a new message.
 */
export declare const ListVerticalsResponseSchema: GenMessage<ListVerticalsResponse>;
/**
 * @generated from message tank.results.v1.ListEntriesRequest
 */
export type ListEntriesRequest = Message<"tank.results.v1.ListEntriesRequest"> & {
    /**
     * @generated from field: string workspace_id = 1;
     */
    workspaceId: string;
    /**
     * Empty lists every vertical; "-" lists the entries no vertical matched.
     *
     * @generated from field: string vertical = 2;
     */
    vertical: string;
    /**
     * Only entries with a finished Flow run.
     *
     * @generated from field: bool with_flow = 3;
     */
    withFlow: boolean;
    /**
     * @generated from field: tank.results.v1.ReviewState review = 4;
     */
    review: ReviewState;
    /**
     * @generated from field: bool published_only = 5;
     */
    publishedOnly: boolean;
    /**
     * @generated from field: int32 limit = 6;
     */
    limit: number;
    /**
     * From the last response; empty starts at the newest.
     *
     * @generated from field: string page_token = 7;
     */
    pageToken: string;
};
/**
 * Describes the message tank.results.v1.ListEntriesRequest.
 * Use `create(ListEntriesRequestSchema)` to create a new message.
 */
export declare const ListEntriesRequestSchema: GenMessage<ListEntriesRequest>;
/**
 * @generated from message tank.results.v1.ListEntriesResponse
 */
export type ListEntriesResponse = Message<"tank.results.v1.ListEntriesResponse"> & {
    /**
     * @generated from field: repeated tank.results.v1.CatalogEntry entries = 1;
     */
    entries: CatalogEntry[];
    /**
     * @generated from field: string next_page_token = 2;
     */
    nextPageToken: string;
};
/**
 * Describes the message tank.results.v1.ListEntriesResponse.
 * Use `create(ListEntriesResponseSchema)` to create a new message.
 */
export declare const ListEntriesResponseSchema: GenMessage<ListEntriesResponse>;
/**
 * @generated from message tank.results.v1.GetEntryRequest
 */
export type GetEntryRequest = Message<"tank.results.v1.GetEntryRequest"> & {
    /**
     * @generated from field: string id = 1;
     */
    id: string;
};
/**
 * Describes the message tank.results.v1.GetEntryRequest.
 * Use `create(GetEntryRequestSchema)` to create a new message.
 */
export declare const GetEntryRequestSchema: GenMessage<GetEntryRequest>;
/**
 * @generated from message tank.results.v1.GetEntryResponse
 */
export type GetEntryResponse = Message<"tank.results.v1.GetEntryResponse"> & {
    /**
     * @generated from field: tank.results.v1.CatalogEntry entry = 1;
     */
    entry?: CatalogEntry;
};
/**
 * Describes the message tank.results.v1.GetEntryResponse.
 * Use `create(GetEntryResponseSchema)` to create a new message.
 */
export declare const GetEntryResponseSchema: GenMessage<GetEntryResponse>;
/**
 * @generated from message tank.results.v1.ScoreEntryRequest
 */
export type ScoreEntryRequest = Message<"tank.results.v1.ScoreEntryRequest"> & {
    /**
     * @generated from field: string id = 1;
     */
    id: string;
    /**
     * Every check of the entry's vertical; a key it does not have is refused.
     *
     * @generated from field: repeated tank.results.v1.DefectScore scores = 2;
     */
    scores: DefectScore[];
};
/**
 * Describes the message tank.results.v1.ScoreEntryRequest.
 * Use `create(ScoreEntryRequestSchema)` to create a new message.
 */
export declare const ScoreEntryRequestSchema: GenMessage<ScoreEntryRequest>;
/**
 * @generated from message tank.results.v1.ScoreEntryResponse
 */
export type ScoreEntryResponse = Message<"tank.results.v1.ScoreEntryResponse"> & {
    /**
     * @generated from field: tank.results.v1.CatalogEntry entry = 1;
     */
    entry?: CatalogEntry;
};
/**
 * Describes the message tank.results.v1.ScoreEntryResponse.
 * Use `create(ScoreEntryResponseSchema)` to create a new message.
 */
export declare const ScoreEntryResponseSchema: GenMessage<ScoreEntryResponse>;
/**
 * @generated from message tank.results.v1.SetEntryVerticalRequest
 */
export type SetEntryVerticalRequest = Message<"tank.results.v1.SetEntryVerticalRequest"> & {
    /**
     * @generated from field: string id = 1;
     */
    id: string;
    /**
     * A vertical's key, or empty to take the entry out of every vertical.
     *
     * @generated from field: string vertical = 2;
     */
    vertical: string;
};
/**
 * Describes the message tank.results.v1.SetEntryVerticalRequest.
 * Use `create(SetEntryVerticalRequestSchema)` to create a new message.
 */
export declare const SetEntryVerticalRequestSchema: GenMessage<SetEntryVerticalRequest>;
/**
 * @generated from message tank.results.v1.SetEntryVerticalResponse
 */
export type SetEntryVerticalResponse = Message<"tank.results.v1.SetEntryVerticalResponse"> & {
    /**
     * @generated from field: tank.results.v1.CatalogEntry entry = 1;
     */
    entry?: CatalogEntry;
};
/**
 * Describes the message tank.results.v1.SetEntryVerticalResponse.
 * Use `create(SetEntryVerticalResponseSchema)` to create a new message.
 */
export declare const SetEntryVerticalResponseSchema: GenMessage<SetEntryVerticalResponse>;
/**
 * @generated from message tank.results.v1.PublishEntryRequest
 */
export type PublishEntryRequest = Message<"tank.results.v1.PublishEntryRequest"> & {
    /**
     * @generated from field: string id = 1;
     */
    id: string;
    /**
     * @generated from field: bool published = 2;
     */
    published: boolean;
};
/**
 * Describes the message tank.results.v1.PublishEntryRequest.
 * Use `create(PublishEntryRequestSchema)` to create a new message.
 */
export declare const PublishEntryRequestSchema: GenMessage<PublishEntryRequest>;
/**
 * @generated from message tank.results.v1.PublishEntryResponse
 */
export type PublishEntryResponse = Message<"tank.results.v1.PublishEntryResponse"> & {
    /**
     * @generated from field: tank.results.v1.CatalogEntry entry = 1;
     */
    entry?: CatalogEntry;
};
/**
 * Describes the message tank.results.v1.PublishEntryResponse.
 * Use `create(PublishEntryResponseSchema)` to create a new message.
 */
export declare const PublishEntryResponseSchema: GenMessage<PublishEntryResponse>;
/**
 * @generated from message tank.results.v1.ListPublishedEntriesRequest
 */
export type ListPublishedEntriesRequest = Message<"tank.results.v1.ListPublishedEntriesRequest"> & {
    /**
     * @generated from field: string vertical = 1;
     */
    vertical: string;
    /**
     * @generated from field: int32 limit = 2;
     */
    limit: number;
    /**
     * @generated from field: string page_token = 3;
     */
    pageToken: string;
};
/**
 * Describes the message tank.results.v1.ListPublishedEntriesRequest.
 * Use `create(ListPublishedEntriesRequestSchema)` to create a new message.
 */
export declare const ListPublishedEntriesRequestSchema: GenMessage<ListPublishedEntriesRequest>;
/**
 * @generated from message tank.results.v1.ListPublishedEntriesResponse
 */
export type ListPublishedEntriesResponse = Message<"tank.results.v1.ListPublishedEntriesResponse"> & {
    /**
     * @generated from field: repeated tank.results.v1.CatalogEntry entries = 1;
     */
    entries: CatalogEntry[];
    /**
     * @generated from field: string next_page_token = 2;
     */
    nextPageToken: string;
};
/**
 * Describes the message tank.results.v1.ListPublishedEntriesResponse.
 * Use `create(ListPublishedEntriesResponseSchema)` to create a new message.
 */
export declare const ListPublishedEntriesResponseSchema: GenMessage<ListPublishedEntriesResponse>;
/**
 * @generated from message tank.results.v1.GetPublishedEntryRequest
 */
export type GetPublishedEntryRequest = Message<"tank.results.v1.GetPublishedEntryRequest"> & {
    /**
     * @generated from field: string id = 1;
     */
    id: string;
};
/**
 * Describes the message tank.results.v1.GetPublishedEntryRequest.
 * Use `create(GetPublishedEntryRequestSchema)` to create a new message.
 */
export declare const GetPublishedEntryRequestSchema: GenMessage<GetPublishedEntryRequest>;
/**
 * @generated from message tank.results.v1.GetPublishedEntryResponse
 */
export type GetPublishedEntryResponse = Message<"tank.results.v1.GetPublishedEntryResponse"> & {
    /**
     * @generated from field: tank.results.v1.CatalogEntry entry = 1;
     */
    entry?: CatalogEntry;
};
/**
 * Describes the message tank.results.v1.GetPublishedEntryResponse.
 * Use `create(GetPublishedEntryResponseSchema)` to create a new message.
 */
export declare const GetPublishedEntryResponseSchema: GenMessage<GetPublishedEntryResponse>;
/**
 * @generated from enum tank.results.v1.VerticalState
 */
export declare enum VerticalState {
    /**
     * @generated from enum value: VERTICAL_STATE_UNSPECIFIED = 0;
     */
    UNSPECIFIED = 0,
    /**
     * The vertical being worked on now; one at a time.
     *
     * @generated from enum value: VERTICAL_STATE_ACTIVE = 1;
     */
    ACTIVE = 1,
    /**
     * The one after it.
     *
     * @generated from enum value: VERTICAL_STATE_NEXT = 2;
     */
    NEXT = 2,
    /**
     * @generated from enum value: VERTICAL_STATE_PLANNED = 3;
     */
    PLANNED = 3,
    /**
     * Passed its checks; its entries are kept.
     *
     * @generated from enum value: VERTICAL_STATE_DONE = 4;
     */
    DONE = 4
}
/**
 * Describes the enum tank.results.v1.VerticalState.
 */
export declare const VerticalStateSchema: GenEnum<VerticalState>;
/**
 * @generated from enum tank.results.v1.ReviewState
 */
export declare enum ReviewState {
    /**
     * @generated from enum value: REVIEW_STATE_UNSPECIFIED = 0;
     */
    UNSPECIFIED = 0,
    /**
     * @generated from enum value: REVIEW_STATE_UNSCORED = 1;
     */
    UNSCORED = 1,
    /**
     * Neural scored the checks; no person has yet.
     *
     * @generated from enum value: REVIEW_STATE_AUTO = 2;
     */
    AUTO = 2,
    /**
     * A person scored them.
     *
     * @generated from enum value: REVIEW_STATE_REVIEWED = 3;
     */
    REVIEWED = 3
}
/**
 * Describes the enum tank.results.v1.ReviewState.
 */
export declare const ReviewStateSchema: GenEnum<ReviewState>;
/**
 * @generated from service tank.results.v1.ResultCatalogService
 */
export declare const ResultCatalogService: GenService<{
    /**
     * @generated from rpc tank.results.v1.ResultCatalogService.ListVerticals
     */
    listVerticals: {
        methodKind: "unary";
        input: typeof ListVerticalsRequestSchema;
        output: typeof ListVerticalsResponseSchema;
    };
    /**
     * A person's own entries and every published one in the workspace, newest first.
     *
     * @generated from rpc tank.results.v1.ResultCatalogService.ListEntries
     */
    listEntries: {
        methodKind: "unary";
        input: typeof ListEntriesRequestSchema;
        output: typeof ListEntriesResponseSchema;
    };
    /**
     * @generated from rpc tank.results.v1.ResultCatalogService.GetEntry
     */
    getEntry: {
        methodKind: "unary";
        input: typeof GetEntryRequestSchema;
        output: typeof GetEntryResponseSchema;
    };
    /**
     * @generated from rpc tank.results.v1.ResultCatalogService.ScoreEntry
     */
    scoreEntry: {
        methodKind: "unary";
        input: typeof ScoreEntryRequestSchema;
        output: typeof ScoreEntryResponseSchema;
    };
    /**
     * @generated from rpc tank.results.v1.ResultCatalogService.SetEntryVertical
     */
    setEntryVertical: {
        methodKind: "unary";
        input: typeof SetEntryVerticalRequestSchema;
        output: typeof SetEntryVerticalResponseSchema;
    };
    /**
     * @generated from rpc tank.results.v1.ResultCatalogService.PublishEntry
     */
    publishEntry: {
        methodKind: "unary";
        input: typeof PublishEntryRequestSchema;
        output: typeof PublishEntryResponseSchema;
    };
}>;
/**
 * Published entries for anybody, with no sign-in: the web app that shows the catalog reads
 * these. Who made an entry, its workspace and its photos are left out; its files come as
 * signed links that stop working after an hour.
 *
 * @generated from service tank.results.v1.PublicResultCatalogService
 */
export declare const PublicResultCatalogService: GenService<{
    /**
     * @generated from rpc tank.results.v1.PublicResultCatalogService.ListPublishedEntries
     */
    listPublishedEntries: {
        methodKind: "unary";
        input: typeof ListPublishedEntriesRequestSchema;
        output: typeof ListPublishedEntriesResponseSchema;
    };
    /**
     * @generated from rpc tank.results.v1.PublicResultCatalogService.GetPublishedEntry
     */
    getPublishedEntry: {
        methodKind: "unary";
        input: typeof GetPublishedEntryRequestSchema;
        output: typeof GetPublishedEntryResponseSchema;
    };
}>;

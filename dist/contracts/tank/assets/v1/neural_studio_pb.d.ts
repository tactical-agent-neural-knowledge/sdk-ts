import type { GenFile, GenMessage, GenService } from "@bufbuild/protobuf/codegenv1";
import type { Timestamp } from "@bufbuild/protobuf/wkt";
import type { RenderJob } from "./assets_pb.js";
import type { CutChoice, NeuralCut } from "./neural_edit_pb.js";
import type { Message } from "@bufbuild/protobuf";
/**
 * Describes the file tank/assets/v1/neural_studio.proto.
 */
export declare const file_tank_assets_v1_neural_studio: GenFile;
/**
 * Idea 7: the best frame of a Live Photo's motion clip.
 *
 * @generated from message tank.assets.v1.BestFrameRequest
 */
export type BestFrameRequest = Message<"tank.assets.v1.BestFrameRequest"> & {
    /**
     * @generated from field: string asset_id = 1;
     */
    assetId: string;
    /**
     * Make the frame the asset's thumbnail.
     *
     * @generated from field: bool use_as_thumbnail = 2;
     */
    useAsThumbnail: boolean;
};
/**
 * Describes the message tank.assets.v1.BestFrameRequest.
 * Use `create(BestFrameRequestSchema)` to create a new message.
 */
export declare const BestFrameRequestSchema: GenMessage<BestFrameRequest>;
/**
 * @generated from message tank.assets.v1.BestFrameResponse
 */
export type BestFrameResponse = Message<"tank.assets.v1.BestFrameResponse"> & {
    /**
     * @generated from field: int64 at_ms = 1;
     */
    atMs: bigint;
    /**
     * @generated from field: string reason = 2;
     */
    reason: string;
    /**
     * The asset's thumbnail, once use_as_thumbnail made it.
     *
     * @generated from field: string thumbnail_url = 3;
     */
    thumbnailUrl: string;
};
/**
 * Describes the message tank.assets.v1.BestFrameResponse.
 * Use `create(BestFrameResponseSchema)` to create a new message.
 */
export declare const BestFrameResponseSchema: GenMessage<BestFrameResponse>;
/**
 * Idea 32: a reel of the day's good takes in a channel, posted to the channel when rendered.
 *
 * @generated from message tank.assets.v1.DayReelRequest
 */
export type DayReelRequest = Message<"tank.assets.v1.DayReelRequest"> & {
    /**
     * @generated from field: string workspace_id = 1;
     */
    workspaceId: string;
    /**
     * @generated from field: string channel_id = 2;
     */
    channelId: string;
    /**
     * The day, as YYYY-MM-DD in UTC; empty is today.
     *
     * @generated from field: string day = 3;
     */
    day: string;
    /**
     * 30 when unset
     *
     * @generated from field: int32 target_seconds = 4;
     */
    targetSeconds: number;
    /**
     * @generated from field: bool render = 5;
     */
    render: boolean;
};
/**
 * Describes the message tank.assets.v1.DayReelRequest.
 * Use `create(DayReelRequestSchema)` to create a new message.
 */
export declare const DayReelRequestSchema: GenMessage<DayReelRequest>;
/**
 * @generated from message tank.assets.v1.DayReelResponse
 */
export type DayReelResponse = Message<"tank.assets.v1.DayReelResponse"> & {
    /**
     * @generated from field: tank.assets.v1.NeuralCut cut = 1;
     */
    cut?: NeuralCut;
    /**
     * set when render was asked
     *
     * @generated from field: tank.assets.v1.RenderJob job = 2;
     */
    job?: RenderJob;
};
/**
 * Describes the message tank.assets.v1.DayReelResponse.
 * Use `create(DayReelResponseSchema)` to create a new message.
 */
export declare const DayReelResponseSchema: GenMessage<DayReelResponse>;
/**
 * Idea 33: a brief turned into what to shoot. The shot list and script go straight into the
 * Neural camera (StartTakeRequest), and the prompt into RoughCut once it is shot.
 *
 * @generated from message tank.assets.v1.PlanFromBriefRequest
 */
export type PlanFromBriefRequest = Message<"tank.assets.v1.PlanFromBriefRequest"> & {
    /**
     * @generated from field: string channel_id = 1;
     */
    channelId: string;
    /**
     * @generated from field: string brief = 2;
     */
    brief: string;
};
/**
 * Describes the message tank.assets.v1.PlanFromBriefRequest.
 * Use `create(PlanFromBriefRequestSchema)` to create a new message.
 */
export declare const PlanFromBriefRequestSchema: GenMessage<PlanFromBriefRequest>;
/**
 * @generated from message tank.assets.v1.PlanFromBriefResponse
 */
export type PlanFromBriefResponse = Message<"tank.assets.v1.PlanFromBriefResponse"> & {
    /**
     * @generated from field: repeated string shot_list = 1;
     */
    shotList: string[];
    /**
     * @generated from field: string script = 2;
     */
    script: string;
    /**
     * for an interview
     *
     * @generated from field: repeated string questions = 3;
     */
    questions: string[];
    /**
     * @generated from field: string cut_prompt = 4;
     */
    cutPrompt: string;
    /**
     * @generated from field: int32 target_seconds = 5;
     */
    targetSeconds: number;
};
/**
 * Describes the message tank.assets.v1.PlanFromBriefResponse.
 * Use `create(PlanFromBriefResponseSchema)` to create a new message.
 */
export declare const PlanFromBriefResponseSchema: GenMessage<PlanFromBriefResponse>;
/**
 * Idea 43: what an asset may be used for, and until when.
 *
 * @generated from message tank.assets.v1.AssetRights
 */
export type AssetRights = Message<"tank.assets.v1.AssetRights"> & {
    /**
     * @generated from field: string asset_id = 1;
     */
    assetId: string;
    /**
     * who signed, or empty
     *
     * @generated from field: string talent_release = 2;
     */
    talentRelease: string;
    /**
     * @generated from field: string music_licence = 3;
     */
    musicLicence: string;
    /**
     * @generated from field: string notes = 4;
     */
    notes: string;
    /**
     * When the rights end; unset never.
     *
     * @generated from field: google.protobuf.Timestamp expires_at = 5;
     */
    expiresAt?: Timestamp;
};
/**
 * Describes the message tank.assets.v1.AssetRights.
 * Use `create(AssetRightsSchema)` to create a new message.
 */
export declare const AssetRightsSchema: GenMessage<AssetRights>;
/**
 * @generated from message tank.assets.v1.GetRightsRequest
 */
export type GetRightsRequest = Message<"tank.assets.v1.GetRightsRequest"> & {
    /**
     * @generated from field: string asset_id = 1;
     */
    assetId: string;
};
/**
 * Describes the message tank.assets.v1.GetRightsRequest.
 * Use `create(GetRightsRequestSchema)` to create a new message.
 */
export declare const GetRightsRequestSchema: GenMessage<GetRightsRequest>;
/**
 * @generated from message tank.assets.v1.GetRightsResponse
 */
export type GetRightsResponse = Message<"tank.assets.v1.GetRightsResponse"> & {
    /**
     * @generated from field: tank.assets.v1.AssetRights rights = 1;
     */
    rights?: AssetRights;
};
/**
 * Describes the message tank.assets.v1.GetRightsResponse.
 * Use `create(GetRightsResponseSchema)` to create a new message.
 */
export declare const GetRightsResponseSchema: GenMessage<GetRightsResponse>;
/**
 * @generated from message tank.assets.v1.SetRightsRequest
 */
export type SetRightsRequest = Message<"tank.assets.v1.SetRightsRequest"> & {
    /**
     * @generated from field: tank.assets.v1.AssetRights rights = 1;
     */
    rights?: AssetRights;
};
/**
 * Describes the message tank.assets.v1.SetRightsRequest.
 * Use `create(SetRightsRequestSchema)` to create a new message.
 */
export declare const SetRightsRequestSchema: GenMessage<SetRightsRequest>;
/**
 * @generated from message tank.assets.v1.SetRightsResponse
 */
export type SetRightsResponse = Message<"tank.assets.v1.SetRightsResponse"> & {
    /**
     * @generated from field: tank.assets.v1.AssetRights rights = 1;
     */
    rights?: AssetRights;
};
/**
 * Describes the message tank.assets.v1.SetRightsResponse.
 * Use `create(SetRightsResponseSchema)` to create a new message.
 */
export declare const SetRightsResponseSchema: GenMessage<SetRightsResponse>;
/**
 * Idea 43: a clip whose rights have ended or end soon, where it is used, and what could replace it.
 *
 * @generated from message tank.assets.v1.RightsAlert
 */
export type RightsAlert = Message<"tank.assets.v1.RightsAlert"> & {
    /**
     * @generated from field: tank.assets.v1.AssetRights rights = 1;
     */
    rights?: AssetRights;
    /**
     * @generated from field: string title = 2;
     */
    title: string;
    /**
     * @generated from field: bool expired = 3;
     */
    expired: boolean;
    /**
     * Cuts rendered from it (their asset ids) and live review links showing it.
     *
     * @generated from field: repeated string used_in_asset_ids = 4;
     */
    usedInAssetIds: string[];
    /**
     * @generated from field: repeated string review_link_ids = 5;
     */
    reviewLinkIds: string[];
    /**
     * @generated from field: repeated tank.assets.v1.CutChoice replacements = 6;
     */
    replacements: CutChoice[];
};
/**
 * Describes the message tank.assets.v1.RightsAlert.
 * Use `create(RightsAlertSchema)` to create a new message.
 */
export declare const RightsAlertSchema: GenMessage<RightsAlert>;
/**
 * @generated from message tank.assets.v1.ListRightsAlertsRequest
 */
export type ListRightsAlertsRequest = Message<"tank.assets.v1.ListRightsAlertsRequest"> & {
    /**
     * @generated from field: string channel_id = 1;
     */
    channelId: string;
    /**
     * 30 when unset
     *
     * @generated from field: int32 within_days = 2;
     */
    withinDays: number;
};
/**
 * Describes the message tank.assets.v1.ListRightsAlertsRequest.
 * Use `create(ListRightsAlertsRequestSchema)` to create a new message.
 */
export declare const ListRightsAlertsRequestSchema: GenMessage<ListRightsAlertsRequest>;
/**
 * @generated from message tank.assets.v1.ListRightsAlertsResponse
 */
export type ListRightsAlertsResponse = Message<"tank.assets.v1.ListRightsAlertsResponse"> & {
    /**
     * @generated from field: repeated tank.assets.v1.RightsAlert alerts = 1;
     */
    alerts: RightsAlert[];
};
/**
 * Describes the message tank.assets.v1.ListRightsAlertsResponse.
 * Use `create(ListRightsAlertsResponseSchema)` to create a new message.
 */
export declare const ListRightsAlertsResponseSchema: GenMessage<ListRightsAlertsResponse>;
/**
 * Idea 45: one place over time, from footage shot there.
 *
 * @generated from message tank.assets.v1.TimeMachineRequest
 */
export type TimeMachineRequest = Message<"tank.assets.v1.TimeMachineRequest"> & {
    /**
     * @generated from field: string workspace_id = 1;
     */
    workspaceId: string;
    /**
     * @generated from field: string channel_id = 2;
     */
    channelId: string;
    /**
     * "the storefront"
     *
     * @generated from field: string place = 3;
     */
    place: string;
    /**
     * @generated from field: google.protobuf.Timestamp from = 4;
     */
    from?: Timestamp;
    /**
     * @generated from field: google.protobuf.Timestamp to = 5;
     */
    to?: Timestamp;
    /**
     * each moment's length; 1500 when unset
     *
     * @generated from field: int64 clip_ms = 6;
     */
    clipMs: bigint;
    /**
     * @generated from field: bool render = 7;
     */
    render: boolean;
};
/**
 * Describes the message tank.assets.v1.TimeMachineRequest.
 * Use `create(TimeMachineRequestSchema)` to create a new message.
 */
export declare const TimeMachineRequestSchema: GenMessage<TimeMachineRequest>;
/**
 * @generated from message tank.assets.v1.TimeMachineMoment
 */
export type TimeMachineMoment = Message<"tank.assets.v1.TimeMachineMoment"> & {
    /**
     * @generated from field: tank.assets.v1.CutChoice choice = 1;
     */
    choice?: CutChoice;
    /**
     * @generated from field: google.protobuf.Timestamp shot_at = 2;
     */
    shotAt?: Timestamp;
};
/**
 * Describes the message tank.assets.v1.TimeMachineMoment.
 * Use `create(TimeMachineMomentSchema)` to create a new message.
 */
export declare const TimeMachineMomentSchema: GenMessage<TimeMachineMoment>;
/**
 * @generated from message tank.assets.v1.TimeMachineResponse
 */
export type TimeMachineResponse = Message<"tank.assets.v1.TimeMachineResponse"> & {
    /**
     * @generated from field: repeated tank.assets.v1.TimeMachineMoment moments = 1;
     */
    moments: TimeMachineMoment[];
    /**
     * @generated from field: tank.assets.v1.NeuralCut cut = 2;
     */
    cut?: NeuralCut;
    /**
     * @generated from field: tank.assets.v1.RenderJob job = 3;
     */
    job?: RenderJob;
};
/**
 * Describes the message tank.assets.v1.TimeMachineResponse.
 * Use `create(TimeMachineResponseSchema)` to create a new message.
 */
export declare const TimeMachineResponseSchema: GenMessage<TimeMachineResponse>;
/**
 * Idea 50: a cut that re-cuts itself when new footage matching its query lands, each re-cut a
 * new version in the cut's stack.
 *
 * @generated from message tank.assets.v1.LivingCut
 */
export type LivingCut = Message<"tank.assets.v1.LivingCut"> & {
    /**
     * @generated from field: string id = 1;
     */
    id: string;
    /**
     * @generated from field: string channel_id = 2;
     */
    channelId: string;
    /**
     * The rendered cut it keeps current; re-cuts join its version stack.
     *
     * @generated from field: string asset_id = 3;
     */
    assetId: string;
    /**
     * @generated from field: string prompt = 4;
     */
    prompt: string;
    /**
     * @generated from field: int32 target_seconds = 5;
     */
    targetSeconds: number;
    /**
     * @generated from field: string aspect = 6;
     */
    aspect: string;
    /**
     * @generated from field: bool paused = 7;
     */
    paused: boolean;
    /**
     * @generated from field: google.protobuf.Timestamp last_recut_at = 8;
     */
    lastRecutAt?: Timestamp;
    /**
     * @generated from field: int32 versions = 9;
     */
    versions: number;
};
/**
 * Describes the message tank.assets.v1.LivingCut.
 * Use `create(LivingCutSchema)` to create a new message.
 */
export declare const LivingCutSchema: GenMessage<LivingCut>;
/**
 * @generated from message tank.assets.v1.SetLivingCutRequest
 */
export type SetLivingCutRequest = Message<"tank.assets.v1.SetLivingCutRequest"> & {
    /**
     * @generated from field: tank.assets.v1.LivingCut living = 1;
     */
    living?: LivingCut;
};
/**
 * Describes the message tank.assets.v1.SetLivingCutRequest.
 * Use `create(SetLivingCutRequestSchema)` to create a new message.
 */
export declare const SetLivingCutRequestSchema: GenMessage<SetLivingCutRequest>;
/**
 * @generated from message tank.assets.v1.SetLivingCutResponse
 */
export type SetLivingCutResponse = Message<"tank.assets.v1.SetLivingCutResponse"> & {
    /**
     * @generated from field: tank.assets.v1.LivingCut living = 1;
     */
    living?: LivingCut;
};
/**
 * Describes the message tank.assets.v1.SetLivingCutResponse.
 * Use `create(SetLivingCutResponseSchema)` to create a new message.
 */
export declare const SetLivingCutResponseSchema: GenMessage<SetLivingCutResponse>;
/**
 * @generated from message tank.assets.v1.ListLivingCutsRequest
 */
export type ListLivingCutsRequest = Message<"tank.assets.v1.ListLivingCutsRequest"> & {
    /**
     * @generated from field: string channel_id = 1;
     */
    channelId: string;
};
/**
 * Describes the message tank.assets.v1.ListLivingCutsRequest.
 * Use `create(ListLivingCutsRequestSchema)` to create a new message.
 */
export declare const ListLivingCutsRequestSchema: GenMessage<ListLivingCutsRequest>;
/**
 * @generated from message tank.assets.v1.ListLivingCutsResponse
 */
export type ListLivingCutsResponse = Message<"tank.assets.v1.ListLivingCutsResponse"> & {
    /**
     * @generated from field: repeated tank.assets.v1.LivingCut living = 1;
     */
    living: LivingCut[];
};
/**
 * Describes the message tank.assets.v1.ListLivingCutsResponse.
 * Use `create(ListLivingCutsResponseSchema)` to create a new message.
 */
export declare const ListLivingCutsResponseSchema: GenMessage<ListLivingCutsResponse>;
/**
 * @generated from message tank.assets.v1.RecutNowRequest
 */
export type RecutNowRequest = Message<"tank.assets.v1.RecutNowRequest"> & {
    /**
     * @generated from field: string id = 1;
     */
    id: string;
};
/**
 * Describes the message tank.assets.v1.RecutNowRequest.
 * Use `create(RecutNowRequestSchema)` to create a new message.
 */
export declare const RecutNowRequestSchema: GenMessage<RecutNowRequest>;
/**
 * @generated from message tank.assets.v1.RecutNowResponse
 */
export type RecutNowResponse = Message<"tank.assets.v1.RecutNowResponse"> & {
    /**
     * unset when no new footage matched since the last re-cut
     *
     * @generated from field: tank.assets.v1.RenderJob job = 1;
     */
    job?: RenderJob;
};
/**
 * Describes the message tank.assets.v1.RecutNowResponse.
 * Use `create(RecutNowResponseSchema)` to create a new message.
 */
export declare const RecutNowResponseSchema: GenMessage<RecutNowResponse>;
/**
 * Idea 57: what landed overnight and what is still missing.
 *
 * @generated from message tank.assets.v1.MorningReportItem
 */
export type MorningReportItem = Message<"tank.assets.v1.MorningReportItem"> & {
    /**
     * @generated from field: tank.assets.v1.CutChoice choice = 1;
     */
    choice?: CutChoice;
    /**
     * best | unused | missing
     *
     * @generated from field: string kind = 2;
     */
    kind: string;
};
/**
 * Describes the message tank.assets.v1.MorningReportItem.
 * Use `create(MorningReportItemSchema)` to create a new message.
 */
export declare const MorningReportItemSchema: GenMessage<MorningReportItem>;
/**
 * @generated from message tank.assets.v1.MorningReport
 */
export type MorningReport = Message<"tank.assets.v1.MorningReport"> & {
    /**
     * @generated from field: string channel_id = 1;
     */
    channelId: string;
    /**
     * @generated from field: google.protobuf.Timestamp since = 2;
     */
    since?: Timestamp;
    /**
     * @generated from field: int32 new_assets = 3;
     */
    newAssets: number;
    /**
     * @generated from field: repeated tank.assets.v1.MorningReportItem best = 4;
     */
    best: MorningReportItem[];
    /**
     * @generated from field: repeated tank.assets.v1.MorningReportItem unused = 5;
     */
    unused: MorningReportItem[];
    /**
     * Lines of open shot lists nobody has shot yet.
     *
     * @generated from field: repeated string missing = 6;
     */
    missing: string[];
    /**
     * @generated from field: string summary = 7;
     */
    summary: string;
};
/**
 * Describes the message tank.assets.v1.MorningReport.
 * Use `create(MorningReportSchema)` to create a new message.
 */
export declare const MorningReportSchema: GenMessage<MorningReport>;
/**
 * @generated from message tank.assets.v1.MorningReportRequest
 */
export type MorningReportRequest = Message<"tank.assets.v1.MorningReportRequest"> & {
    /**
     * @generated from field: string channel_id = 1;
     */
    channelId: string;
    /**
     * Post it to the channel as well, as the nightly run does.
     *
     * @generated from field: bool post = 2;
     */
    post: boolean;
};
/**
 * Describes the message tank.assets.v1.MorningReportRequest.
 * Use `create(MorningReportRequestSchema)` to create a new message.
 */
export declare const MorningReportRequestSchema: GenMessage<MorningReportRequest>;
/**
 * @generated from message tank.assets.v1.MorningReportResponse
 */
export type MorningReportResponse = Message<"tank.assets.v1.MorningReportResponse"> & {
    /**
     * @generated from field: tank.assets.v1.MorningReport report = 1;
     */
    report?: MorningReport;
};
/**
 * Describes the message tank.assets.v1.MorningReportResponse.
 * Use `create(MorningReportResponseSchema)` to create a new message.
 */
export declare const MorningReportResponseSchema: GenMessage<MorningReportResponse>;
/**
 * Idea 13: something in a frame or the sound to check before sharing outside.
 *
 * @generated from message tank.assets.v1.RiskFlag
 */
export type RiskFlag = Message<"tank.assets.v1.RiskFlag"> & {
    /**
     * @generated from field: int64 at_ms = 1;
     */
    atMs: bigint;
    /**
     * logo | plate | screen | minor | music | other
     *
     * @generated from field: string kind = 2;
     */
    kind: string;
    /**
     * @generated from field: string text = 3;
     */
    text: string;
};
/**
 * Describes the message tank.assets.v1.RiskFlag.
 * Use `create(RiskFlagSchema)` to create a new message.
 */
export declare const RiskFlagSchema: GenMessage<RiskFlag>;
/**
 * @generated from message tank.assets.v1.CheckRisksRequest
 */
export type CheckRisksRequest = Message<"tank.assets.v1.CheckRisksRequest"> & {
    /**
     * @generated from field: string asset_id = 1;
     */
    assetId: string;
};
/**
 * Describes the message tank.assets.v1.CheckRisksRequest.
 * Use `create(CheckRisksRequestSchema)` to create a new message.
 */
export declare const CheckRisksRequestSchema: GenMessage<CheckRisksRequest>;
/**
 * @generated from message tank.assets.v1.CheckRisksResponse
 */
export type CheckRisksResponse = Message<"tank.assets.v1.CheckRisksResponse"> & {
    /**
     * @generated from field: repeated tank.assets.v1.RiskFlag flags = 1;
     */
    flags: RiskFlag[];
    /**
     * No flag would stop it going on a review link.
     *
     * @generated from field: bool safe_to_share = 2;
     */
    safeToShare: boolean;
};
/**
 * Describes the message tank.assets.v1.CheckRisksResponse.
 * Use `create(CheckRisksResponseSchema)` to create a new message.
 */
export declare const CheckRisksResponseSchema: GenMessage<CheckRisksResponse>;
/**
 * Idea 15: takes that are the same shot, and the one to keep.
 *
 * @generated from message tank.assets.v1.DuplicateGroup
 */
export type DuplicateGroup = Message<"tank.assets.v1.DuplicateGroup"> & {
    /**
     * @generated from field: repeated string asset_ids = 1;
     */
    assetIds: string[];
    /**
     * @generated from field: string keep_asset_id = 2;
     */
    keepAssetId: string;
    /**
     * @generated from field: string reason = 3;
     */
    reason: string;
    /**
     * What deleting the others would free.
     *
     * @generated from field: int64 bytes_saved = 4;
     */
    bytesSaved: bigint;
};
/**
 * Describes the message tank.assets.v1.DuplicateGroup.
 * Use `create(DuplicateGroupSchema)` to create a new message.
 */
export declare const DuplicateGroupSchema: GenMessage<DuplicateGroup>;
/**
 * @generated from message tank.assets.v1.FindDuplicatesRequest
 */
export type FindDuplicatesRequest = Message<"tank.assets.v1.FindDuplicatesRequest"> & {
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
 * Describes the message tank.assets.v1.FindDuplicatesRequest.
 * Use `create(FindDuplicatesRequestSchema)` to create a new message.
 */
export declare const FindDuplicatesRequestSchema: GenMessage<FindDuplicatesRequest>;
/**
 * @generated from message tank.assets.v1.FindDuplicatesResponse
 */
export type FindDuplicatesResponse = Message<"tank.assets.v1.FindDuplicatesResponse"> & {
    /**
     * @generated from field: repeated tank.assets.v1.DuplicateGroup groups = 1;
     */
    groups: DuplicateGroup[];
};
/**
 * Describes the message tank.assets.v1.FindDuplicatesResponse.
 * Use `create(FindDuplicatesResponseSchema)` to create a new message.
 */
export declare const FindDuplicatesResponseSchema: GenMessage<FindDuplicatesResponse>;
/**
 * Idea 16: a question to the library in plain words.
 *
 * @generated from message tank.assets.v1.AskLibraryRequest
 */
export type AskLibraryRequest = Message<"tank.assets.v1.AskLibraryRequest"> & {
    /**
     * @generated from field: string workspace_id = 1;
     */
    workspaceId: string;
    /**
     * @generated from field: string channel_id = 2;
     */
    channelId: string;
    /**
     * @generated from field: string question = 3;
     */
    question: string;
    /**
     * When the answer is a set of clips, keep them as a collection with this name.
     *
     * @generated from field: string collection_name = 4;
     */
    collectionName: string;
};
/**
 * Describes the message tank.assets.v1.AskLibraryRequest.
 * Use `create(AskLibraryRequestSchema)` to create a new message.
 */
export declare const AskLibraryRequestSchema: GenMessage<AskLibraryRequest>;
/**
 * @generated from message tank.assets.v1.AskLibraryResponse
 */
export type AskLibraryResponse = Message<"tank.assets.v1.AskLibraryResponse"> & {
    /**
     * @generated from field: string answer = 1;
     */
    answer: string;
    /**
     * @generated from field: repeated tank.assets.v1.CutChoice clips = 2;
     */
    clips: CutChoice[];
    /**
     * Set when collection_name made one.
     *
     * @generated from field: string collection_id = 3;
     */
    collectionId: string;
};
/**
 * Describes the message tank.assets.v1.AskLibraryResponse.
 * Use `create(AskLibraryResponseSchema)` to create a new message.
 */
export declare const AskLibraryResponseSchema: GenMessage<AskLibraryResponse>;
/**
 * Idea 46: a draft in progress that a new clip fits.
 *
 * @generated from message tank.assets.v1.ClipUse
 */
export type ClipUse = Message<"tank.assets.v1.ClipUse"> & {
    /**
     * A living cut or an unapproved cut the clip could go into.
     *
     * @generated from field: string cut_asset_id = 1;
     */
    cutAssetId: string;
    /**
     * @generated from field: string living_cut_id = 2;
     */
    livingCutId: string;
    /**
     * @generated from field: string title = 3;
     */
    title: string;
    /**
     * @generated from field: string reason = 4;
     */
    reason: string;
    /**
     * @generated from field: tank.assets.v1.CutChoice choice = 5;
     */
    choice?: CutChoice;
};
/**
 * Describes the message tank.assets.v1.ClipUse.
 * Use `create(ClipUseSchema)` to create a new message.
 */
export declare const ClipUseSchema: GenMessage<ClipUse>;
/**
 * @generated from message tank.assets.v1.FindUsesRequest
 */
export type FindUsesRequest = Message<"tank.assets.v1.FindUsesRequest"> & {
    /**
     * @generated from field: string asset_id = 1;
     */
    assetId: string;
};
/**
 * Describes the message tank.assets.v1.FindUsesRequest.
 * Use `create(FindUsesRequestSchema)` to create a new message.
 */
export declare const FindUsesRequestSchema: GenMessage<FindUsesRequest>;
/**
 * @generated from message tank.assets.v1.FindUsesResponse
 */
export type FindUsesResponse = Message<"tank.assets.v1.FindUsesResponse"> & {
    /**
     * @generated from field: repeated tank.assets.v1.ClipUse uses = 1;
     */
    uses: ClipUse[];
};
/**
 * Describes the message tank.assets.v1.FindUsesResponse.
 * Use `create(FindUsesResponseSchema)` to create a new message.
 */
export declare const FindUsesResponseSchema: GenMessage<FindUsesResponse>;
/**
 * @generated from service tank.assets.v1.NeuralStudioService
 */
export declare const NeuralStudioService: GenService<{
    /**
     * @generated from rpc tank.assets.v1.NeuralStudioService.BestFrame
     */
    bestFrame: {
        methodKind: "unary";
        input: typeof BestFrameRequestSchema;
        output: typeof BestFrameResponseSchema;
    };
    /**
     * @generated from rpc tank.assets.v1.NeuralStudioService.DayReel
     */
    dayReel: {
        methodKind: "unary";
        input: typeof DayReelRequestSchema;
        output: typeof DayReelResponseSchema;
    };
    /**
     * @generated from rpc tank.assets.v1.NeuralStudioService.PlanFromBrief
     */
    planFromBrief: {
        methodKind: "unary";
        input: typeof PlanFromBriefRequestSchema;
        output: typeof PlanFromBriefResponseSchema;
    };
    /**
     * @generated from rpc tank.assets.v1.NeuralStudioService.GetRights
     */
    getRights: {
        methodKind: "unary";
        input: typeof GetRightsRequestSchema;
        output: typeof GetRightsResponseSchema;
    };
    /**
     * @generated from rpc tank.assets.v1.NeuralStudioService.SetRights
     */
    setRights: {
        methodKind: "unary";
        input: typeof SetRightsRequestSchema;
        output: typeof SetRightsResponseSchema;
    };
    /**
     * @generated from rpc tank.assets.v1.NeuralStudioService.ListRightsAlerts
     */
    listRightsAlerts: {
        methodKind: "unary";
        input: typeof ListRightsAlertsRequestSchema;
        output: typeof ListRightsAlertsResponseSchema;
    };
    /**
     * @generated from rpc tank.assets.v1.NeuralStudioService.TimeMachine
     */
    timeMachine: {
        methodKind: "unary";
        input: typeof TimeMachineRequestSchema;
        output: typeof TimeMachineResponseSchema;
    };
    /**
     * @generated from rpc tank.assets.v1.NeuralStudioService.SetLivingCut
     */
    setLivingCut: {
        methodKind: "unary";
        input: typeof SetLivingCutRequestSchema;
        output: typeof SetLivingCutResponseSchema;
    };
    /**
     * @generated from rpc tank.assets.v1.NeuralStudioService.ListLivingCuts
     */
    listLivingCuts: {
        methodKind: "unary";
        input: typeof ListLivingCutsRequestSchema;
        output: typeof ListLivingCutsResponseSchema;
    };
    /**
     * @generated from rpc tank.assets.v1.NeuralStudioService.RecutNow
     */
    recutNow: {
        methodKind: "unary";
        input: typeof RecutNowRequestSchema;
        output: typeof RecutNowResponseSchema;
    };
    /**
     * @generated from rpc tank.assets.v1.NeuralStudioService.MorningReport
     */
    morningReport: {
        methodKind: "unary";
        input: typeof MorningReportRequestSchema;
        output: typeof MorningReportResponseSchema;
    };
}>;
/**
 * @generated from service tank.assets.v1.NeuralLibraryService
 */
export declare const NeuralLibraryService: GenService<{
    /**
     * @generated from rpc tank.assets.v1.NeuralLibraryService.CheckRisks
     */
    checkRisks: {
        methodKind: "unary";
        input: typeof CheckRisksRequestSchema;
        output: typeof CheckRisksResponseSchema;
    };
    /**
     * @generated from rpc tank.assets.v1.NeuralLibraryService.FindDuplicates
     */
    findDuplicates: {
        methodKind: "unary";
        input: typeof FindDuplicatesRequestSchema;
        output: typeof FindDuplicatesResponseSchema;
    };
    /**
     * @generated from rpc tank.assets.v1.NeuralLibraryService.AskLibrary
     */
    askLibrary: {
        methodKind: "unary";
        input: typeof AskLibraryRequestSchema;
        output: typeof AskLibraryResponseSchema;
    };
    /**
     * @generated from rpc tank.assets.v1.NeuralLibraryService.FindUses
     */
    findUses: {
        methodKind: "unary";
        input: typeof FindUsesRequestSchema;
        output: typeof FindUsesResponseSchema;
    };
}>;

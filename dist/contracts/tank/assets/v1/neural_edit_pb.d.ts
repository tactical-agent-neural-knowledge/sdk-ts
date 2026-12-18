import type { GenFile, GenMessage, GenService } from "@bufbuild/protobuf/codegenv1";
import type { CutClip, RenderJob } from "./assets_pb.js";
import type { Message } from "@bufbuild/protobuf";
/**
 * Describes the file tank/assets/v1/neural_edit.proto.
 */
export declare const file_tank_assets_v1_neural_edit: GenFile;
/**
 * One clip Neural chose, with why and what is said in it.
 *
 * @generated from message tank.assets.v1.CutChoice
 */
export type CutChoice = Message<"tank.assets.v1.CutChoice"> & {
    /**
     * @generated from field: tank.assets.v1.CutClip clip = 1;
     */
    clip?: CutClip;
    /**
     * @generated from field: string reason = 2;
     */
    reason: string;
    /**
     * @generated from field: string text = 3;
     */
    text: string;
};
/**
 * Describes the message tank.assets.v1.CutChoice.
 * Use `create(CutChoiceSchema)` to create a new message.
 */
export declare const CutChoiceSchema: GenMessage<CutChoice>;
/**
 * @generated from message tank.assets.v1.NeuralCut
 */
export type NeuralCut = Message<"tank.assets.v1.NeuralCut"> & {
    /**
     * Who this version is for (idea 40); empty for a single cut.
     *
     * @generated from field: string audience = 1;
     */
    audience: string;
    /**
     * @generated from field: string title = 2;
     */
    title: string;
    /**
     * @generated from field: repeated tank.assets.v1.CutChoice choices = 3;
     */
    choices: CutChoice[];
    /**
     * @generated from field: int64 duration_ms = 4;
     */
    durationMs: bigint;
};
/**
 * Describes the message tank.assets.v1.NeuralCut.
 * Use `create(NeuralCutSchema)` to create a new message.
 */
export declare const NeuralCutSchema: GenMessage<NeuralCut>;
/**
 * A point on the energy curve a person drew (idea 56): energy 0 (calm) to 1 (peak).
 *
 * @generated from message tank.assets.v1.EnergyPoint
 */
export type EnergyPoint = Message<"tank.assets.v1.EnergyPoint"> & {
    /**
     * @generated from field: int64 at_ms = 1;
     */
    atMs: bigint;
    /**
     * @generated from field: float energy = 2;
     */
    energy: number;
};
/**
 * Describes the message tank.assets.v1.EnergyPoint.
 * Use `create(EnergyPointSchema)` to create a new message.
 */
export declare const EnergyPointSchema: GenMessage<EnergyPoint>;
/**
 * Ideas 23, 40, 41, 56: a cut from a sentence.
 *
 * @generated from message tank.assets.v1.RoughCutRequest
 */
export type RoughCutRequest = Message<"tank.assets.v1.RoughCutRequest"> & {
    /**
     * @generated from field: string workspace_id = 1;
     */
    workspaceId: string;
    /**
     * @generated from field: string channel_id = 2;
     */
    channelId: string;
    /**
     * @generated from field: string prompt = 3;
     */
    prompt: string;
    /**
     * @generated from field: int32 target_seconds = 4;
     */
    targetSeconds: number;
    /**
     * Only from these assets; empty searches the channel's library by meaning.
     *
     * @generated from field: repeated string asset_ids = 5;
     */
    assetIds: string[];
    /**
     * Cut it like this one (idea 41): its shot lengths and order are the model.
     *
     * @generated from field: string style_asset_id = 6;
     */
    styleAssetId: string;
    /**
     * Cut to this shape (idea 56).
     *
     * @generated from field: repeated tank.assets.v1.EnergyPoint curve = 7;
     */
    curve: EnergyPoint[];
    /**
     * One cut per audience from the same footage (idea 40), e.g. investor, customer, recruiting.
     *
     * @generated from field: repeated string audiences = 8;
     */
    audiences: string[];
};
/**
 * Describes the message tank.assets.v1.RoughCutRequest.
 * Use `create(RoughCutRequestSchema)` to create a new message.
 */
export declare const RoughCutRequestSchema: GenMessage<RoughCutRequest>;
/**
 * @generated from message tank.assets.v1.RoughCutResponse
 */
export type RoughCutResponse = Message<"tank.assets.v1.RoughCutResponse"> & {
    /**
     * @generated from field: repeated tank.assets.v1.NeuralCut cuts = 1;
     */
    cuts: NeuralCut[];
};
/**
 * Describes the message tank.assets.v1.RoughCutResponse.
 * Use `create(RoughCutResponseSchema)` to create a new message.
 */
export declare const RoughCutResponseSchema: GenMessage<RoughCutResponse>;
/**
 * Idea 24: the strongest quotes of an interview as subclips.
 *
 * @generated from message tank.assets.v1.SelectsRequest
 */
export type SelectsRequest = Message<"tank.assets.v1.SelectsRequest"> & {
    /**
     * @generated from field: string asset_id = 1;
     */
    assetId: string;
    /**
     * 12 when 0
     *
     * @generated from field: int32 count = 2;
     */
    count: number;
    /**
     * @generated from field: string brief = 3;
     */
    brief: string;
};
/**
 * Describes the message tank.assets.v1.SelectsRequest.
 * Use `create(SelectsRequestSchema)` to create a new message.
 */
export declare const SelectsRequestSchema: GenMessage<SelectsRequest>;
/**
 * @generated from message tank.assets.v1.Select
 */
export type Select = Message<"tank.assets.v1.Select"> & {
    /**
     * @generated from field: tank.assets.v1.CutChoice choice = 1;
     */
    choice?: CutChoice;
    /**
     * quote | story | soundbite
     *
     * @generated from field: string kind = 2;
     */
    kind: string;
};
/**
 * Describes the message tank.assets.v1.Select.
 * Use `create(SelectSchema)` to create a new message.
 */
export declare const SelectSchema: GenMessage<Select>;
/**
 * @generated from message tank.assets.v1.SelectsResponse
 */
export type SelectsResponse = Message<"tank.assets.v1.SelectsResponse"> & {
    /**
     * @generated from field: repeated tank.assets.v1.Select selects = 1;
     */
    selects: Select[];
};
/**
 * Describes the message tank.assets.v1.SelectsResponse.
 * Use `create(SelectsResponseSchema)` to create a new message.
 */
export declare const SelectsResponseSchema: GenMessage<SelectsResponse>;
/**
 * Idea 25: where the subject is in each clip, for a render to another aspect.
 *
 * @generated from message tank.assets.v1.ReframeRequest
 */
export type ReframeRequest = Message<"tank.assets.v1.ReframeRequest"> & {
    /**
     * @generated from field: repeated tank.assets.v1.CutClip clips = 1;
     */
    clips: CutClip[];
    /**
     * 9:16 | 1:1 | 4:5 | 16:9
     *
     * @generated from field: string aspect = 2;
     */
    aspect: string;
};
/**
 * Describes the message tank.assets.v1.ReframeRequest.
 * Use `create(ReframeRequestSchema)` to create a new message.
 */
export declare const ReframeRequestSchema: GenMessage<ReframeRequest>;
/**
 * @generated from message tank.assets.v1.ReframeResponse
 */
export type ReframeResponse = Message<"tank.assets.v1.ReframeResponse"> & {
    /**
     * with focus_x and focus_y set
     *
     * @generated from field: repeated tank.assets.v1.CutClip clips = 1;
     */
    clips: CutClip[];
};
/**
 * Describes the message tank.assets.v1.ReframeResponse.
 * Use `create(ReframeResponseSchema)` to create a new message.
 */
export declare const ReframeResponseSchema: GenMessage<ReframeResponse>;
/**
 * Idea 26: the beats of a music asset, and the cut's edits moved onto the nearest beat.
 *
 * @generated from message tank.assets.v1.BeatsRequest
 */
export type BeatsRequest = Message<"tank.assets.v1.BeatsRequest"> & {
    /**
     * @generated from field: string music_asset_id = 1;
     */
    musicAssetId: string;
    /**
     * @generated from field: repeated tank.assets.v1.CutClip clips = 2;
     */
    clips: CutClip[];
};
/**
 * Describes the message tank.assets.v1.BeatsRequest.
 * Use `create(BeatsRequestSchema)` to create a new message.
 */
export declare const BeatsRequestSchema: GenMessage<BeatsRequest>;
/**
 * @generated from message tank.assets.v1.BeatsResponse
 */
export type BeatsResponse = Message<"tank.assets.v1.BeatsResponse"> & {
    /**
     * @generated from field: repeated int64 beat_ms = 1;
     */
    beatMs: bigint[];
    /**
     * @generated from field: float bpm = 2;
     */
    bpm: number;
    /**
     * @generated from field: repeated tank.assets.v1.CutClip clips = 3;
     */
    clips: CutClip[];
};
/**
 * Describes the message tank.assets.v1.BeatsResponse.
 * Use `create(BeatsResponseSchema)` to create a new message.
 */
export declare const BeatsResponseSchema: GenMessage<BeatsResponse>;
/**
 * Idea 27: B-roll from the library for what is said in one stretch.
 *
 * @generated from message tank.assets.v1.BRollRequest
 */
export type BRollRequest = Message<"tank.assets.v1.BRollRequest"> & {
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
     * 6 when 0
     *
     * @generated from field: int32 limit = 4;
     */
    limit: number;
};
/**
 * Describes the message tank.assets.v1.BRollRequest.
 * Use `create(BRollRequestSchema)` to create a new message.
 */
export declare const BRollRequestSchema: GenMessage<BRollRequest>;
/**
 * @generated from message tank.assets.v1.BRollResponse
 */
export type BRollResponse = Message<"tank.assets.v1.BRollResponse"> & {
    /**
     * What is said in the stretch, as Neural searched for it.
     *
     * @generated from field: string said = 1;
     */
    said: string;
    /**
     * @generated from field: repeated tank.assets.v1.CutChoice choices = 2;
     */
    choices: CutChoice[];
};
/**
 * Describes the message tank.assets.v1.BRollResponse.
 * Use `create(BRollResponseSchema)` to create a new message.
 */
export declare const BRollResponseSchema: GenMessage<BRollResponse>;
/**
 * Idea 28: the cut read back as a story.
 *
 * @generated from message tank.assets.v1.StoryCheckRequest
 */
export type StoryCheckRequest = Message<"tank.assets.v1.StoryCheckRequest"> & {
    /**
     * @generated from field: repeated tank.assets.v1.CutClip clips = 1;
     */
    clips: CutClip[];
};
/**
 * Describes the message tank.assets.v1.StoryCheckRequest.
 * Use `create(StoryCheckRequestSchema)` to create a new message.
 */
export declare const StoryCheckRequestSchema: GenMessage<StoryCheckRequest>;
/**
 * @generated from message tank.assets.v1.StoryNote
 */
export type StoryNote = Message<"tank.assets.v1.StoryNote"> & {
    /**
     * in the cut's own time
     *
     * @generated from field: int64 at_ms = 1;
     */
    atMs: bigint;
    /**
     * @generated from field: string text = 2;
     */
    text: string;
};
/**
 * Describes the message tank.assets.v1.StoryNote.
 * Use `create(StoryNoteSchema)` to create a new message.
 */
export declare const StoryNoteSchema: GenMessage<StoryNote>;
/**
 * @generated from message tank.assets.v1.StoryCheckResponse
 */
export type StoryCheckResponse = Message<"tank.assets.v1.StoryCheckResponse"> & {
    /**
     * @generated from field: repeated tank.assets.v1.StoryNote notes = 1;
     */
    notes: StoryNote[];
    /**
     * When the hook lands, in the cut's time; -1 when Neural found none.
     *
     * @generated from field: int64 hook_ms = 2;
     */
    hookMs: bigint;
};
/**
 * Describes the message tank.assets.v1.StoryCheckResponse.
 * Use `create(StoryCheckResponseSchema)` to create a new message.
 */
export declare const StoryCheckResponseSchema: GenMessage<StoryCheckResponse>;
/**
 * Ideas 29 and 42: change the cut by asking, or ask why a clip is there.
 *
 * @generated from message tank.assets.v1.EditCutRequest
 */
export type EditCutRequest = Message<"tank.assets.v1.EditCutRequest"> & {
    /**
     * @generated from field: repeated tank.assets.v1.CutClip clips = 1;
     */
    clips: CutClip[];
    /**
     * "tighten the pauses", "remove the ums", "swap the second and third shots".
     *
     * @generated from field: string instruction = 2;
     */
    instruction: string;
};
/**
 * Describes the message tank.assets.v1.EditCutRequest.
 * Use `create(EditCutRequestSchema)` to create a new message.
 */
export declare const EditCutRequestSchema: GenMessage<EditCutRequest>;
/**
 * @generated from message tank.assets.v1.EditCutResponse
 */
export type EditCutResponse = Message<"tank.assets.v1.EditCutResponse"> & {
    /**
     * @generated from field: repeated tank.assets.v1.CutClip clips = 1;
     */
    clips: CutClip[];
    /**
     * @generated from field: string summary = 2;
     */
    summary: string;
};
/**
 * Describes the message tank.assets.v1.EditCutResponse.
 * Use `create(EditCutResponseSchema)` to create a new message.
 */
export declare const EditCutResponseSchema: GenMessage<EditCutResponse>;
/**
 * @generated from message tank.assets.v1.ExplainCutRequest
 */
export type ExplainCutRequest = Message<"tank.assets.v1.ExplainCutRequest"> & {
    /**
     * @generated from field: repeated tank.assets.v1.CutClip clips = 1;
     */
    clips: CutClip[];
    /**
     * @generated from field: int32 index = 2;
     */
    index: number;
    /**
     * "why this shot?"; empty asks exactly that
     *
     * @generated from field: string question = 3;
     */
    question: string;
};
/**
 * Describes the message tank.assets.v1.ExplainCutRequest.
 * Use `create(ExplainCutRequestSchema)` to create a new message.
 */
export declare const ExplainCutRequestSchema: GenMessage<ExplainCutRequest>;
/**
 * @generated from message tank.assets.v1.ExplainCutResponse
 */
export type ExplainCutResponse = Message<"tank.assets.v1.ExplainCutResponse"> & {
    /**
     * @generated from field: string answer = 1;
     */
    answer: string;
    /**
     * @generated from field: repeated tank.assets.v1.CutChoice alternatives = 2;
     */
    alternatives: CutChoice[];
};
/**
 * Describes the message tank.assets.v1.ExplainCutResponse.
 * Use `create(ExplainCutResponseSchema)` to create a new message.
 */
export declare const ExplainCutResponseSchema: GenMessage<ExplainCutResponse>;
/**
 * Idea 30: thumbnails and titles for an export.
 *
 * @generated from message tank.assets.v1.TitleLabRequest
 */
export type TitleLabRequest = Message<"tank.assets.v1.TitleLabRequest"> & {
    /**
     * @generated from field: string asset_id = 1;
     */
    assetId: string;
};
/**
 * Describes the message tank.assets.v1.TitleLabRequest.
 * Use `create(TitleLabRequestSchema)` to create a new message.
 */
export declare const TitleLabRequestSchema: GenMessage<TitleLabRequest>;
/**
 * @generated from message tank.assets.v1.ThumbnailPick
 */
export type ThumbnailPick = Message<"tank.assets.v1.ThumbnailPick"> & {
    /**
     * @generated from field: int64 at_ms = 1;
     */
    atMs: bigint;
    /**
     * the words to set on it
     *
     * @generated from field: string text = 2;
     */
    text: string;
    /**
     * @generated from field: string reason = 3;
     */
    reason: string;
};
/**
 * Describes the message tank.assets.v1.ThumbnailPick.
 * Use `create(ThumbnailPickSchema)` to create a new message.
 */
export declare const ThumbnailPickSchema: GenMessage<ThumbnailPick>;
/**
 * @generated from message tank.assets.v1.TitleLabResponse
 */
export type TitleLabResponse = Message<"tank.assets.v1.TitleLabResponse"> & {
    /**
     * @generated from field: repeated string titles = 1;
     */
    titles: string[];
    /**
     * @generated from field: repeated tank.assets.v1.ThumbnailPick thumbnails = 2;
     */
    thumbnails: ThumbnailPick[];
};
/**
 * Describes the message tank.assets.v1.TitleLabResponse.
 * Use `create(TitleLabResponseSchema)` to create a new message.
 */
export declare const TitleLabResponseSchema: GenMessage<TitleLabResponse>;
/**
 * Idea 31: chapters from topic shifts in the transcript.
 *
 * @generated from message tank.assets.v1.ChaptersRequest
 */
export type ChaptersRequest = Message<"tank.assets.v1.ChaptersRequest"> & {
    /**
     * @generated from field: string asset_id = 1;
     */
    assetId: string;
};
/**
 * Describes the message tank.assets.v1.ChaptersRequest.
 * Use `create(ChaptersRequestSchema)` to create a new message.
 */
export declare const ChaptersRequestSchema: GenMessage<ChaptersRequest>;
/**
 * @generated from message tank.assets.v1.Chapter
 */
export type Chapter = Message<"tank.assets.v1.Chapter"> & {
    /**
     * @generated from field: int64 start_ms = 1;
     */
    startMs: bigint;
    /**
     * @generated from field: string title = 2;
     */
    title: string;
};
/**
 * Describes the message tank.assets.v1.Chapter.
 * Use `create(ChapterSchema)` to create a new message.
 */
export declare const ChapterSchema: GenMessage<Chapter>;
/**
 * @generated from message tank.assets.v1.ChaptersResponse
 */
export type ChaptersResponse = Message<"tank.assets.v1.ChaptersResponse"> & {
    /**
     * @generated from field: repeated tank.assets.v1.Chapter chapters = 1;
     */
    chapters: Chapter[];
    /**
     * Ready to paste into a YouTube description ("0:00 Intro").
     *
     * @generated from field: string text = 2;
     */
    text: string;
};
/**
 * Describes the message tank.assets.v1.ChaptersResponse.
 * Use `create(ChaptersResponseSchema)` to create a new message.
 */
export declare const ChaptersResponseSchema: GenMessage<ChaptersResponse>;
/**
 * Idea 21: delete words in the transcript and the cut follows.
 *
 * @generated from message tank.assets.v1.TimeRange
 */
export type TimeRange = Message<"tank.assets.v1.TimeRange"> & {
    /**
     * @generated from field: int64 start_ms = 1;
     */
    startMs: bigint;
    /**
     * @generated from field: int64 end_ms = 2;
     */
    endMs: bigint;
};
/**
 * Describes the message tank.assets.v1.TimeRange.
 * Use `create(TimeRangeSchema)` to create a new message.
 */
export declare const TimeRangeSchema: GenMessage<TimeRange>;
/**
 * @generated from message tank.assets.v1.CutFromTranscriptRequest
 */
export type CutFromTranscriptRequest = Message<"tank.assets.v1.CutFromTranscriptRequest"> & {
    /**
     * @generated from field: string asset_id = 1;
     */
    assetId: string;
    /**
     * @generated from field: repeated tank.assets.v1.TimeRange removed = 2;
     */
    removed: TimeRange[];
};
/**
 * Describes the message tank.assets.v1.CutFromTranscriptRequest.
 * Use `create(CutFromTranscriptRequestSchema)` to create a new message.
 */
export declare const CutFromTranscriptRequestSchema: GenMessage<CutFromTranscriptRequest>;
/**
 * @generated from message tank.assets.v1.CutFromTranscriptResponse
 */
export type CutFromTranscriptResponse = Message<"tank.assets.v1.CutFromTranscriptResponse"> & {
    /**
     * @generated from field: repeated tank.assets.v1.CutClip clips = 1;
     */
    clips: CutClip[];
};
/**
 * Describes the message tank.assets.v1.CutFromTranscriptResponse.
 * Use `create(CutFromTranscriptResponseSchema)` to create a new message.
 */
export declare const CutFromTranscriptResponseSchema: GenMessage<CutFromTranscriptResponse>;
/**
 * Idea 49: what a client always wants and always rejects, learned from their approvals and
 * comments, and applied to every rough cut for them.
 *
 * @generated from message tank.assets.v1.TasteNote
 */
export type TasteNote = Message<"tank.assets.v1.TasteNote"> & {
    /**
     * @generated from field: string text = 1;
     */
    text: string;
    /**
     * approvals and comments it rests on
     *
     * @generated from field: int32 evidence = 2;
     */
    evidence: number;
};
/**
 * Describes the message tank.assets.v1.TasteNote.
 * Use `create(TasteNoteSchema)` to create a new message.
 */
export declare const TasteNoteSchema: GenMessage<TasteNote>;
/**
 * @generated from message tank.assets.v1.GetTasteRequest
 */
export type GetTasteRequest = Message<"tank.assets.v1.GetTasteRequest"> & {
    /**
     * @generated from field: string channel_id = 1;
     */
    channelId: string;
};
/**
 * Describes the message tank.assets.v1.GetTasteRequest.
 * Use `create(GetTasteRequestSchema)` to create a new message.
 */
export declare const GetTasteRequestSchema: GenMessage<GetTasteRequest>;
/**
 * @generated from message tank.assets.v1.GetTasteResponse
 */
export type GetTasteResponse = Message<"tank.assets.v1.GetTasteResponse"> & {
    /**
     * @generated from field: repeated tank.assets.v1.TasteNote notes = 1;
     */
    notes: TasteNote[];
};
/**
 * Describes the message tank.assets.v1.GetTasteResponse.
 * Use `create(GetTasteResponseSchema)` to create a new message.
 */
export declare const GetTasteResponseSchema: GenMessage<GetTasteResponse>;
/**
 * Idea 48: a customer orders a cut in a sentence; Neural cuts and renders it and someone in
 * the channel approves it. Billed per ordered cut.
 *
 * @generated from message tank.assets.v1.OrderCutRequest
 */
export type OrderCutRequest = Message<"tank.assets.v1.OrderCutRequest"> & {
    /**
     * @generated from field: string workspace_id = 1;
     */
    workspaceId: string;
    /**
     * @generated from field: string channel_id = 2;
     */
    channelId: string;
    /**
     * @generated from field: string prompt = 3;
     */
    prompt: string;
    /**
     * @generated from field: int32 target_seconds = 4;
     */
    targetSeconds: number;
    /**
     * @generated from field: string aspect = 5;
     */
    aspect: string;
};
/**
 * Describes the message tank.assets.v1.OrderCutRequest.
 * Use `create(OrderCutRequestSchema)` to create a new message.
 */
export declare const OrderCutRequestSchema: GenMessage<OrderCutRequest>;
/**
 * @generated from message tank.assets.v1.OrderCutResponse
 */
export type OrderCutResponse = Message<"tank.assets.v1.OrderCutResponse"> & {
    /**
     * @generated from field: tank.assets.v1.NeuralCut cut = 1;
     */
    cut?: NeuralCut;
    /**
     * @generated from field: tank.assets.v1.RenderJob job = 2;
     */
    job?: RenderJob;
};
/**
 * Describes the message tank.assets.v1.OrderCutResponse.
 * Use `create(OrderCutResponseSchema)` to create a new message.
 */
export declare const OrderCutResponseSchema: GenMessage<OrderCutResponse>;
/**
 * Idea 51: everything one shoot can become.
 *
 * @generated from message tank.assets.v1.RepurposeRequest
 */
export type RepurposeRequest = Message<"tank.assets.v1.RepurposeRequest"> & {
    /**
     * @generated from field: repeated string asset_ids = 1;
     */
    assetIds: string[];
};
/**
 * Describes the message tank.assets.v1.RepurposeRequest.
 * Use `create(RepurposeRequestSchema)` to create a new message.
 */
export declare const RepurposeRequestSchema: GenMessage<RepurposeRequest>;
/**
 * @generated from message tank.assets.v1.RepurposeResponse
 */
export type RepurposeResponse = Message<"tank.assets.v1.RepurposeResponse"> & {
    /**
     * @generated from field: repeated tank.assets.v1.CutChoice quotes = 1;
     */
    quotes: CutChoice[];
    /**
     * @generated from field: string blog_post = 2;
     */
    blogPost: string;
    /**
     * @generated from field: repeated string social_posts = 3;
     */
    socialPosts: string[];
    /**
     * @generated from field: repeated tank.assets.v1.ThumbnailPick stills = 4;
     */
    stills: ThumbnailPick[];
    /**
     * @generated from field: string press_kit = 5;
     */
    pressKit: string;
};
/**
 * Describes the message tank.assets.v1.RepurposeResponse.
 * Use `create(RepurposeResponseSchema)` to create a new message.
 */
export declare const RepurposeResponseSchema: GenMessage<RepurposeResponse>;
/**
 * @generated from service tank.assets.v1.NeuralEditService
 */
export declare const NeuralEditService: GenService<{
    /**
     * @generated from rpc tank.assets.v1.NeuralEditService.RoughCut
     */
    roughCut: {
        methodKind: "unary";
        input: typeof RoughCutRequestSchema;
        output: typeof RoughCutResponseSchema;
    };
    /**
     * @generated from rpc tank.assets.v1.NeuralEditService.Selects
     */
    selects: {
        methodKind: "unary";
        input: typeof SelectsRequestSchema;
        output: typeof SelectsResponseSchema;
    };
    /**
     * @generated from rpc tank.assets.v1.NeuralEditService.Reframe
     */
    reframe: {
        methodKind: "unary";
        input: typeof ReframeRequestSchema;
        output: typeof ReframeResponseSchema;
    };
    /**
     * @generated from rpc tank.assets.v1.NeuralEditService.Beats
     */
    beats: {
        methodKind: "unary";
        input: typeof BeatsRequestSchema;
        output: typeof BeatsResponseSchema;
    };
    /**
     * @generated from rpc tank.assets.v1.NeuralEditService.BRoll
     */
    bRoll: {
        methodKind: "unary";
        input: typeof BRollRequestSchema;
        output: typeof BRollResponseSchema;
    };
    /**
     * @generated from rpc tank.assets.v1.NeuralEditService.StoryCheck
     */
    storyCheck: {
        methodKind: "unary";
        input: typeof StoryCheckRequestSchema;
        output: typeof StoryCheckResponseSchema;
    };
    /**
     * @generated from rpc tank.assets.v1.NeuralEditService.EditCut
     */
    editCut: {
        methodKind: "unary";
        input: typeof EditCutRequestSchema;
        output: typeof EditCutResponseSchema;
    };
    /**
     * @generated from rpc tank.assets.v1.NeuralEditService.ExplainCut
     */
    explainCut: {
        methodKind: "unary";
        input: typeof ExplainCutRequestSchema;
        output: typeof ExplainCutResponseSchema;
    };
    /**
     * @generated from rpc tank.assets.v1.NeuralEditService.TitleLab
     */
    titleLab: {
        methodKind: "unary";
        input: typeof TitleLabRequestSchema;
        output: typeof TitleLabResponseSchema;
    };
    /**
     * @generated from rpc tank.assets.v1.NeuralEditService.Chapters
     */
    chapters: {
        methodKind: "unary";
        input: typeof ChaptersRequestSchema;
        output: typeof ChaptersResponseSchema;
    };
    /**
     * @generated from rpc tank.assets.v1.NeuralEditService.CutFromTranscript
     */
    cutFromTranscript: {
        methodKind: "unary";
        input: typeof CutFromTranscriptRequestSchema;
        output: typeof CutFromTranscriptResponseSchema;
    };
    /**
     * @generated from rpc tank.assets.v1.NeuralEditService.GetTaste
     */
    getTaste: {
        methodKind: "unary";
        input: typeof GetTasteRequestSchema;
        output: typeof GetTasteResponseSchema;
    };
    /**
     * @generated from rpc tank.assets.v1.NeuralEditService.OrderCut
     */
    orderCut: {
        methodKind: "unary";
        input: typeof OrderCutRequestSchema;
        output: typeof OrderCutResponseSchema;
    };
    /**
     * @generated from rpc tank.assets.v1.NeuralEditService.Repurpose
     */
    repurpose: {
        methodKind: "unary";
        input: typeof RepurposeRequestSchema;
        output: typeof RepurposeResponseSchema;
    };
}>;

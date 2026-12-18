import type { GenFile, GenMessage, GenService } from "@bufbuild/protobuf/codegenv1";
import type { Comment } from "./review_pb.js";
import type { Message } from "@bufbuild/protobuf";
/**
 * Describes the file tank/review/v1/neural.proto.
 */
export declare const file_tank_review_v1_neural: GenFile;
/**
 * A point or span on the asset's timeline with what Neural says about it.
 *
 * @generated from message tank.review.v1.TimedNote
 */
export type TimedNote = Message<"tank.review.v1.TimedNote"> & {
    /**
     * @generated from field: int64 start_ms = 1;
     */
    startMs: bigint;
    /**
     * 0 for a single point
     *
     * @generated from field: int64 end_ms = 2;
     */
    endMs: bigint;
    /**
     * @generated from field: string text = 3;
     */
    text: string;
};
/**
 * Describes the message tank.review.v1.TimedNote.
 * Use `create(TimedNoteSchema)` to create a new message.
 */
export declare const TimedNoteSchema: GenMessage<TimedNote>;
/**
 * Idea 17: Neural leaves timecoded comments before a person opens the cut: long silences,
 * words it heard unsure, filler words, names that do not match the brief.
 *
 * @generated from message tank.review.v1.FirstReviewRequest
 */
export type FirstReviewRequest = Message<"tank.review.v1.FirstReviewRequest"> & {
    /**
     * @generated from field: string asset_id = 1;
     */
    assetId: string;
    /**
     * What the cut is meant to say or show, checked against what is said and seen.
     *
     * @generated from field: string brief = 2;
     */
    brief: string;
};
/**
 * Describes the message tank.review.v1.FirstReviewRequest.
 * Use `create(FirstReviewRequestSchema)` to create a new message.
 */
export declare const FirstReviewRequestSchema: GenMessage<FirstReviewRequest>;
/**
 * @generated from message tank.review.v1.FirstReviewResponse
 */
export type FirstReviewResponse = Message<"tank.review.v1.FirstReviewResponse"> & {
    /**
     * Saved on the asset with neural set, each one resolvable like any other comment.
     *
     * @generated from field: repeated tank.review.v1.Comment comments = 1;
     */
    comments: Comment[];
};
/**
 * Describes the message tank.review.v1.FirstReviewResponse.
 * Use `create(FirstReviewResponseSchema)` to create a new message.
 */
export declare const FirstReviewResponseSchema: GenMessage<FirstReviewResponse>;
/**
 * Idea 18: a spoken note (already transcribed by the client) split into separate comments.
 *
 * @generated from message tank.review.v1.SplitNotesRequest
 */
export type SplitNotesRequest = Message<"tank.review.v1.SplitNotesRequest"> & {
    /**
     * @generated from field: string asset_id = 1;
     */
    assetId: string;
    /**
     * @generated from field: string text = 2;
     */
    text: string;
    /**
     * Where the playhead was when the person started speaking.
     *
     * @generated from field: int64 at_ms = 3;
     */
    atMs: bigint;
    /**
     * Save the comments; false returns drafts for the person to check first.
     *
     * @generated from field: bool save = 4;
     */
    save: boolean;
};
/**
 * Describes the message tank.review.v1.SplitNotesRequest.
 * Use `create(SplitNotesRequestSchema)` to create a new message.
 */
export declare const SplitNotesRequestSchema: GenMessage<SplitNotesRequest>;
/**
 * @generated from message tank.review.v1.SplitNotesResponse
 */
export type SplitNotesResponse = Message<"tank.review.v1.SplitNotesResponse"> & {
    /**
     * @generated from field: repeated tank.review.v1.Comment comments = 1;
     */
    comments: Comment[];
};
/**
 * Describes the message tank.review.v1.SplitNotesResponse.
 * Use `create(SplitNotesResponseSchema)` to create a new message.
 */
export declare const SplitNotesResponseSchema: GenMessage<SplitNotesResponse>;
/**
 * Idea 19: every open comment on the asset rolled up into one change list.
 *
 * @generated from message tank.review.v1.RollUpCommentsRequest
 */
export type RollUpCommentsRequest = Message<"tank.review.v1.RollUpCommentsRequest"> & {
    /**
     * @generated from field: string asset_id = 1;
     */
    assetId: string;
};
/**
 * Describes the message tank.review.v1.RollUpCommentsRequest.
 * Use `create(RollUpCommentsRequestSchema)` to create a new message.
 */
export declare const RollUpCommentsRequestSchema: GenMessage<RollUpCommentsRequest>;
/**
 * @generated from message tank.review.v1.ChangeItem
 */
export type ChangeItem = Message<"tank.review.v1.ChangeItem"> & {
    /**
     * @generated from field: string text = 1;
     */
    text: string;
    /**
     * @generated from field: repeated string comment_ids = 2;
     */
    commentIds: string[];
};
/**
 * Describes the message tank.review.v1.ChangeItem.
 * Use `create(ChangeItemSchema)` to create a new message.
 */
export declare const ChangeItemSchema: GenMessage<ChangeItem>;
/**
 * @generated from message tank.review.v1.ChangeGroup
 */
export type ChangeGroup = Message<"tank.review.v1.ChangeGroup"> & {
    /**
     * audio | picture | colour | copy | pacing | other
     *
     * @generated from field: string kind = 1;
     */
    kind: string;
    /**
     * @generated from field: repeated tank.review.v1.ChangeItem items = 2;
     */
    items: ChangeItem[];
};
/**
 * Describes the message tank.review.v1.ChangeGroup.
 * Use `create(ChangeGroupSchema)` to create a new message.
 */
export declare const ChangeGroupSchema: GenMessage<ChangeGroup>;
/**
 * @generated from message tank.review.v1.RollUpCommentsResponse
 */
export type RollUpCommentsResponse = Message<"tank.review.v1.RollUpCommentsResponse"> & {
    /**
     * @generated from field: repeated tank.review.v1.ChangeGroup groups = 1;
     */
    groups: ChangeGroup[];
    /**
     * Notes that ask for opposite things ("Sam wants it shorter, Lee wants the extra shot").
     *
     * @generated from field: repeated tank.review.v1.ChangeItem conflicts = 2;
     */
    conflicts: ChangeItem[];
};
/**
 * Describes the message tank.review.v1.RollUpCommentsResponse.
 * Use `create(RollUpCommentsResponseSchema)` to create a new message.
 */
export declare const RollUpCommentsResponseSchema: GenMessage<RollUpCommentsResponse>;
/**
 * Idea 20: whether the newest version of a stack fixed the open comments of the one before.
 *
 * @generated from message tank.review.v1.CheckFixesRequest
 */
export type CheckFixesRequest = Message<"tank.review.v1.CheckFixesRequest"> & {
    /**
     * Any asset in the stack; the newest version is checked against the one before it.
     *
     * @generated from field: string asset_id = 1;
     */
    assetId: string;
};
/**
 * Describes the message tank.review.v1.CheckFixesRequest.
 * Use `create(CheckFixesRequestSchema)` to create a new message.
 */
export declare const CheckFixesRequestSchema: GenMessage<CheckFixesRequest>;
/**
 * @generated from message tank.review.v1.FixCheck
 */
export type FixCheck = Message<"tank.review.v1.FixCheck"> & {
    /**
     * @generated from field: string comment_id = 1;
     */
    commentId: string;
    /**
     * @generated from field: bool looks_fixed = 2;
     */
    looksFixed: boolean;
    /**
     * @generated from field: string why = 3;
     */
    why: string;
};
/**
 * Describes the message tank.review.v1.FixCheck.
 * Use `create(FixCheckSchema)` to create a new message.
 */
export declare const FixCheckSchema: GenMessage<FixCheck>;
/**
 * @generated from message tank.review.v1.CheckFixesResponse
 */
export type CheckFixesResponse = Message<"tank.review.v1.CheckFixesResponse"> & {
    /**
     * @generated from field: repeated tank.review.v1.FixCheck checks = 1;
     */
    checks: FixCheck[];
    /**
     * @generated from field: int32 from_version = 2;
     */
    fromVersion: number;
    /**
     * @generated from field: int32 to_version = 3;
     */
    toVersion: number;
};
/**
 * Describes the message tank.review.v1.CheckFixesResponse.
 * Use `create(CheckFixesResponseSchema)` to create a new message.
 */
export declare const CheckFixesResponseSchema: GenMessage<CheckFixesResponse>;
/**
 * Idea 22: a captions file from the transcript, translated when a language is given.
 *
 * @generated from message tank.review.v1.SubtitlesRequest
 */
export type SubtitlesRequest = Message<"tank.review.v1.SubtitlesRequest"> & {
    /**
     * @generated from field: string asset_id = 1;
     */
    assetId: string;
    /**
     * srt | vtt
     *
     * @generated from field: string format = 2;
     */
    format: string;
    /**
     * BCP 47, e.g. "es"; empty keeps the language spoken.
     *
     * @generated from field: string language = 3;
     */
    language: string;
};
/**
 * Describes the message tank.review.v1.SubtitlesRequest.
 * Use `create(SubtitlesRequestSchema)` to create a new message.
 */
export declare const SubtitlesRequestSchema: GenMessage<SubtitlesRequest>;
/**
 * @generated from message tank.review.v1.SubtitlesResponse
 */
export type SubtitlesResponse = Message<"tank.review.v1.SubtitlesResponse"> & {
    /**
     * @generated from field: string text = 1;
     */
    text: string;
    /**
     * @generated from field: string filename = 2;
     */
    filename: string;
    /**
     * @generated from field: string language = 3;
     */
    language: string;
};
/**
 * Describes the message tank.review.v1.SubtitlesResponse.
 * Use `create(SubtitlesResponseSchema)` to create a new message.
 */
export declare const SubtitlesResponseSchema: GenMessage<SubtitlesResponse>;
/**
 * Idea 39: Neural watches the cut as each persona and says where they would stop watching.
 *
 * @generated from message tank.review.v1.PracticeAudienceRequest
 */
export type PracticeAudienceRequest = Message<"tank.review.v1.PracticeAudienceRequest"> & {
    /**
     * @generated from field: string asset_id = 1;
     */
    assetId: string;
    /**
     * e.g. "busy CEO", "Gen Z scroller", "the client"; empty asks for three sensible ones.
     *
     * @generated from field: repeated string personas = 2;
     */
    personas: string[];
};
/**
 * Describes the message tank.review.v1.PracticeAudienceRequest.
 * Use `create(PracticeAudienceRequestSchema)` to create a new message.
 */
export declare const PracticeAudienceRequestSchema: GenMessage<PracticeAudienceRequest>;
/**
 * @generated from message tank.review.v1.PersonaWatch
 */
export type PersonaWatch = Message<"tank.review.v1.PersonaWatch"> & {
    /**
     * @generated from field: string persona = 1;
     */
    persona: string;
    /**
     * Where they would stop; -1 when they would watch to the end.
     *
     * @generated from field: int64 leaves_at_ms = 2;
     */
    leavesAtMs: bigint;
    /**
     * @generated from field: string why = 3;
     */
    why: string;
    /**
     * @generated from field: repeated tank.review.v1.TimedNote moments = 4;
     */
    moments: TimedNote[];
};
/**
 * Describes the message tank.review.v1.PersonaWatch.
 * Use `create(PersonaWatchSchema)` to create a new message.
 */
export declare const PersonaWatchSchema: GenMessage<PersonaWatch>;
/**
 * @generated from message tank.review.v1.PracticeAudienceResponse
 */
export type PracticeAudienceResponse = Message<"tank.review.v1.PracticeAudienceResponse"> & {
    /**
     * @generated from field: repeated tank.review.v1.PersonaWatch watches = 1;
     */
    watches: PersonaWatch[];
};
/**
 * Describes the message tank.review.v1.PracticeAudienceResponse.
 * Use `create(PracticeAudienceResponseSchema)` to create a new message.
 */
export declare const PracticeAudienceResponseSchema: GenMessage<PracticeAudienceResponse>;
/**
 * Idea 47: a question answered from the asset's own words and shots, at the right second.
 *
 * @generated from message tank.review.v1.AskVideoRequest
 */
export type AskVideoRequest = Message<"tank.review.v1.AskVideoRequest"> & {
    /**
     * @generated from field: string asset_id = 1;
     */
    assetId: string;
    /**
     * @generated from field: string question = 2;
     */
    question: string;
};
/**
 * Describes the message tank.review.v1.AskVideoRequest.
 * Use `create(AskVideoRequestSchema)` to create a new message.
 */
export declare const AskVideoRequestSchema: GenMessage<AskVideoRequest>;
/**
 * @generated from message tank.review.v1.AskVideoResponse
 */
export type AskVideoResponse = Message<"tank.review.v1.AskVideoResponse"> & {
    /**
     * @generated from field: string answer = 1;
     */
    answer: string;
    /**
     * @generated from field: repeated tank.review.v1.TimedNote moments = 2;
     */
    moments: TimedNote[];
};
/**
 * Describes the message tank.review.v1.AskVideoResponse.
 * Use `create(AskVideoResponseSchema)` to create a new message.
 */
export declare const AskVideoResponseSchema: GenMessage<AskVideoResponse>;
/**
 * The same question from someone on a review link, without an account.
 *
 * @generated from message tank.review.v1.AskReviewVideoRequest
 */
export type AskReviewVideoRequest = Message<"tank.review.v1.AskReviewVideoRequest"> & {
    /**
     * @generated from field: string session = 1;
     */
    session: string;
    /**
     * @generated from field: string asset_id = 2;
     */
    assetId: string;
    /**
     * @generated from field: string question = 3;
     */
    question: string;
};
/**
 * Describes the message tank.review.v1.AskReviewVideoRequest.
 * Use `create(AskReviewVideoRequestSchema)` to create a new message.
 */
export declare const AskReviewVideoRequestSchema: GenMessage<AskReviewVideoRequest>;
/**
 * @generated from message tank.review.v1.AskReviewVideoResponse
 */
export type AskReviewVideoResponse = Message<"tank.review.v1.AskReviewVideoResponse"> & {
    /**
     * @generated from field: string answer = 1;
     */
    answer: string;
    /**
     * @generated from field: repeated tank.review.v1.TimedNote moments = 2;
     */
    moments: TimedNote[];
};
/**
 * Describes the message tank.review.v1.AskReviewVideoResponse.
 * Use `create(AskReviewVideoResponseSchema)` to create a new message.
 */
export declare const AskReviewVideoResponseSchema: GenMessage<AskReviewVideoResponse>;
/**
 * @generated from service tank.review.v1.NeuralReviewService
 */
export declare const NeuralReviewService: GenService<{
    /**
     * @generated from rpc tank.review.v1.NeuralReviewService.FirstReview
     */
    firstReview: {
        methodKind: "unary";
        input: typeof FirstReviewRequestSchema;
        output: typeof FirstReviewResponseSchema;
    };
    /**
     * @generated from rpc tank.review.v1.NeuralReviewService.SplitNotes
     */
    splitNotes: {
        methodKind: "unary";
        input: typeof SplitNotesRequestSchema;
        output: typeof SplitNotesResponseSchema;
    };
    /**
     * @generated from rpc tank.review.v1.NeuralReviewService.RollUpComments
     */
    rollUpComments: {
        methodKind: "unary";
        input: typeof RollUpCommentsRequestSchema;
        output: typeof RollUpCommentsResponseSchema;
    };
    /**
     * @generated from rpc tank.review.v1.NeuralReviewService.CheckFixes
     */
    checkFixes: {
        methodKind: "unary";
        input: typeof CheckFixesRequestSchema;
        output: typeof CheckFixesResponseSchema;
    };
    /**
     * @generated from rpc tank.review.v1.NeuralReviewService.Subtitles
     */
    subtitles: {
        methodKind: "unary";
        input: typeof SubtitlesRequestSchema;
        output: typeof SubtitlesResponseSchema;
    };
    /**
     * @generated from rpc tank.review.v1.NeuralReviewService.PracticeAudience
     */
    practiceAudience: {
        methodKind: "unary";
        input: typeof PracticeAudienceRequestSchema;
        output: typeof PracticeAudienceResponseSchema;
    };
    /**
     * @generated from rpc tank.review.v1.NeuralReviewService.AskVideo
     */
    askVideo: {
        methodKind: "unary";
        input: typeof AskVideoRequestSchema;
        output: typeof AskVideoResponseSchema;
    };
}>;
/**
 * Served without sign-in, on a review link's session.
 *
 * @generated from service tank.review.v1.PublicNeuralReviewService
 */
export declare const PublicNeuralReviewService: GenService<{
    /**
     * @generated from rpc tank.review.v1.PublicNeuralReviewService.AskReviewVideo
     */
    askReviewVideo: {
        methodKind: "unary";
        input: typeof AskReviewVideoRequestSchema;
        output: typeof AskReviewVideoResponseSchema;
    };
}>;

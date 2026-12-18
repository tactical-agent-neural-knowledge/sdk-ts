import type { GenFile, GenMessage, GenService } from "@bufbuild/protobuf/codegenv1";
import type { Message } from "@bufbuild/protobuf";
/**
 * Describes the file tank/assets/v1/neural_camera.proto.
 */
export declare const file_tank_assets_v1_neural_camera: GenFile;
/**
 * @generated from message tank.assets.v1.LiveNote
 */
export type LiveNote = Message<"tank.assets.v1.LiveNote"> & {
    /**
     * @generated from field: int64 at_ms = 1;
     */
    atMs: bigint;
    /**
     * note | logo | product | name | continuity | coach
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
 * Describes the message tank.assets.v1.LiveNote.
 * Use `create(LiveNoteSchema)` to create a new message.
 */
export declare const LiveNoteSchema: GenMessage<LiveNote>;
/**
 * Idea 2: "mark that", "good take", "bad take", "tag this kitchen".
 *
 * @generated from message tank.assets.v1.LiveCommand
 */
export type LiveCommand = Message<"tank.assets.v1.LiveCommand"> & {
    /**
     * @generated from field: int64 at_ms = 1;
     */
    atMs: bigint;
    /**
     * mark | good_take | bad_take | tag
     *
     * @generated from field: string kind = 2;
     */
    kind: string;
    /**
     * the tag for "tag"
     *
     * @generated from field: string value = 3;
     */
    value: string;
};
/**
 * Describes the message tank.assets.v1.LiveCommand.
 * Use `create(LiveCommandSchema)` to create a new message.
 */
export declare const LiveCommandSchema: GenMessage<LiveCommand>;
/**
 * Idea 3: a line of the shot list and whether Neural has seen it.
 *
 * @generated from message tank.assets.v1.ShotListItem
 */
export type ShotListItem = Message<"tank.assets.v1.ShotListItem"> & {
    /**
     * @generated from field: string text = 1;
     */
    text: string;
    /**
     * @generated from field: bool seen = 2;
     */
    seen: boolean;
    /**
     * @generated from field: int64 seen_at_ms = 3;
     */
    seenAtMs: bigint;
};
/**
 * Describes the message tank.assets.v1.ShotListItem.
 * Use `create(ShotListItemSchema)` to create a new message.
 */
export declare const ShotListItemSchema: GenMessage<ShotListItem>;
/**
 * Idea 4: a line of the script and how it was read.
 *
 * @generated from message tank.assets.v1.ScriptLine
 */
export type ScriptLine = Message<"tank.assets.v1.ScriptLine"> & {
    /**
     * @generated from field: int32 index = 1;
     */
    index: number;
    /**
     * @generated from field: bool covered = 2;
     */
    covered: boolean;
    /**
     * @generated from field: bool fluffed = 3;
     */
    fluffed: boolean;
};
/**
 * Describes the message tank.assets.v1.ScriptLine.
 * Use `create(ScriptLineSchema)` to create a new message.
 */
export declare const ScriptLineSchema: GenMessage<ScriptLine>;
/**
 * @generated from message tank.assets.v1.StartTakeRequest
 */
export type StartTakeRequest = Message<"tank.assets.v1.StartTakeRequest"> & {
    /**
     * @generated from field: string workspace_id = 1;
     */
    workspaceId: string;
    /**
     * @generated from field: string channel_id = 2;
     */
    channelId: string;
    /**
     * @generated from field: repeated string shot_list = 3;
     */
    shotList: string[];
    /**
     * @generated from field: string script = 4;
     */
    script: string;
    /**
     * The take before, for the continuity guard (idea 5) and the ghost take (idea 38).
     *
     * @generated from field: string previous_asset_id = 5;
     */
    previousAssetId: string;
    /**
     * notes | interview | presenter | scout; turns on the interview copilot (idea 6), the earpiece
     * coach (idea 53) or scouting a venue (idea 52) beside the notes every take gets.
     *
     * @generated from field: string mode = 6;
     */
    mode: string;
    /**
     * Idea 37: takes that share a shoot id are one shoot seen from several phones. Neural compares
     * their frames and tells each phone which angle is still missing. Empty starts a new shoot;
     * StartTakeResponse.shoot_id is the id to pass to the other phones.
     *
     * @generated from field: string shoot_id = 7;
     */
    shootId: string;
};
/**
 * Describes the message tank.assets.v1.StartTakeRequest.
 * Use `create(StartTakeRequestSchema)` to create a new message.
 */
export declare const StartTakeRequestSchema: GenMessage<StartTakeRequest>;
/**
 * @generated from message tank.assets.v1.StartTakeResponse
 */
export type StartTakeResponse = Message<"tank.assets.v1.StartTakeResponse"> & {
    /**
     * @generated from field: string take_id = 1;
     */
    takeId: string;
    /**
     * @generated from field: repeated tank.assets.v1.ShotListItem shots = 2;
     */
    shots: ShotListItem[];
    /**
     * A still of the take before to show faintly over the viewfinder (idea 38); empty when none.
     *
     * @generated from field: string ghost_url = 3;
     */
    ghostUrl: string;
    /**
     * @generated from field: string shoot_id = 4;
     */
    shootId: string;
};
/**
 * Describes the message tank.assets.v1.StartTakeResponse.
 * Use `create(StartTakeResponseSchema)` to create a new message.
 */
export declare const StartTakeResponseSchema: GenMessage<StartTakeResponse>;
/**
 * @generated from message tank.assets.v1.TakeTickRequest
 */
export type TakeTickRequest = Message<"tank.assets.v1.TakeTickRequest"> & {
    /**
     * @generated from field: string take_id = 1;
     */
    takeId: string;
    /**
     * @generated from field: int64 at_ms = 2;
     */
    atMs: bigint;
    /**
     * What was said since the last tick, transcribed by the client.
     *
     * @generated from field: string text = 3;
     */
    text: string;
    /**
     * One JPEG frame from now; empty skips the look.
     *
     * @generated from field: bytes frame_jpeg = 4;
     */
    frameJpeg: Uint8Array;
};
/**
 * Describes the message tank.assets.v1.TakeTickRequest.
 * Use `create(TakeTickRequestSchema)` to create a new message.
 */
export declare const TakeTickRequestSchema: GenMessage<TakeTickRequest>;
/**
 * @generated from message tank.assets.v1.TakeTickResponse
 */
export type TakeTickResponse = Message<"tank.assets.v1.TakeTickResponse"> & {
    /**
     * @generated from field: repeated tank.assets.v1.LiveNote notes = 1;
     */
    notes: LiveNote[];
    /**
     * @generated from field: repeated tank.assets.v1.LiveCommand commands = 2;
     */
    commands: LiveCommand[];
    /**
     * @generated from field: repeated tank.assets.v1.ShotListItem shots = 3;
     */
    shots: ShotListItem[];
    /**
     * @generated from field: repeated tank.assets.v1.ScriptLine lines = 4;
     */
    lines: ScriptLine[];
    /**
     * For an interviewer: a follow-up question worth asking now.
     *
     * @generated from field: string follow_up = 5;
     */
    followUp: string;
    /**
     * For a presenter: one or two words ("slower", "look at the lens"); empty when all is well.
     *
     * @generated from field: string whisper = 6;
     */
    whisper: string;
    /**
     * Idea 37: what this phone should get that no other phone in the shoot has ("get the hands").
     *
     * @generated from field: string missing_angle = 7;
     */
    missingAngle: string;
    /**
     * Idea 37: the other phones recording in the same shoot now.
     *
     * @generated from field: int32 other_cameras = 8;
     */
    otherCameras: number;
};
/**
 * Describes the message tank.assets.v1.TakeTickResponse.
 * Use `create(TakeTickResponseSchema)` to create a new message.
 */
export declare const TakeTickResponseSchema: GenMessage<TakeTickResponse>;
/**
 * Idea 52: one spot of a venue walked in scout mode.
 *
 * @generated from message tank.assets.v1.ScoutSpot
 */
export type ScoutSpot = Message<"tank.assets.v1.ScoutSpot"> & {
    /**
     * @generated from field: int64 at_ms = 1;
     */
    atMs: bigint;
    /**
     * where in the venue, from the frame ("by the east window")
     *
     * @generated from field: string place = 2;
     */
    place: string;
    /**
     * the light now and through the day, from window direction
     *
     * @generated from field: string light = 3;
     */
    light: string;
    /**
     * quiet | some | loud, with what makes it
     *
     * @generated from field: string noise = 4;
     */
    noise: string;
    /**
     * outlets and sockets seen
     *
     * @generated from field: repeated string power = 5;
     */
    power: string[];
    /**
     * @generated from field: string best_angle = 6;
     */
    bestAngle: string;
};
/**
 * Describes the message tank.assets.v1.ScoutSpot.
 * Use `create(ScoutSpotSchema)` to create a new message.
 */
export declare const ScoutSpotSchema: GenMessage<ScoutSpot>;
/**
 * Idea 52: the shot plan written from a scouting walk.
 *
 * @generated from message tank.assets.v1.ScoutPlan
 */
export type ScoutPlan = Message<"tank.assets.v1.ScoutPlan"> & {
    /**
     * @generated from field: repeated tank.assets.v1.ScoutSpot spots = 1;
     */
    spots: ScoutSpot[];
    /**
     * A shot list for the room, ready to pass as StartTakeRequest.shot_list.
     *
     * @generated from field: repeated string shot_list = 2;
     */
    shotList: string[];
    /**
     * @generated from field: string summary = 3;
     */
    summary: string;
};
/**
 * Describes the message tank.assets.v1.ScoutPlan.
 * Use `create(ScoutPlanSchema)` to create a new message.
 */
export declare const ScoutPlanSchema: GenMessage<ScoutPlan>;
/**
 * Idea 54: how the take went, scored from its speech and frames.
 *
 * @generated from message tank.assets.v1.TakeScore
 */
export type TakeScore = Message<"tank.assets.v1.TakeScore"> & {
    /**
     * 0 to 1
     *
     * @generated from field: float energy = 1;
     */
    energy: number;
    /**
     * @generated from field: float delivery = 2;
     */
    delivery: number;
    /**
     * @generated from field: int32 filler_words = 3;
     */
    fillerWords: number;
    /**
     * @generated from field: float eyes_on_lens = 4;
     */
    eyesOnLens: number;
    /**
     * @generated from field: float overall = 5;
     */
    overall: number;
    /**
     * @generated from field: string summary = 6;
     */
    summary: string;
};
/**
 * Describes the message tank.assets.v1.TakeScore.
 * Use `create(TakeScoreSchema)` to create a new message.
 */
export declare const TakeScoreSchema: GenMessage<TakeScore>;
/**
 * @generated from message tank.assets.v1.FinishTakeRequest
 */
export type FinishTakeRequest = Message<"tank.assets.v1.FinishTakeRequest"> & {
    /**
     * @generated from field: string take_id = 1;
     */
    takeId: string;
    /**
     * The uploaded take, once its media upload is complete.
     *
     * @generated from field: string asset_id = 2;
     */
    assetId: string;
};
/**
 * Describes the message tank.assets.v1.FinishTakeRequest.
 * Use `create(FinishTakeRequestSchema)` to create a new message.
 */
export declare const FinishTakeRequestSchema: GenMessage<FinishTakeRequest>;
/**
 * @generated from message tank.assets.v1.FinishTakeResponse
 */
export type FinishTakeResponse = Message<"tank.assets.v1.FinishTakeResponse"> & {
    /**
     * @generated from field: tank.assets.v1.TakeScore score = 1;
     */
    score?: TakeScore;
    /**
     * The take's notes, saved on the asset as Neural's comments at their times.
     *
     * @generated from field: repeated tank.assets.v1.LiveNote notes = 2;
     */
    notes: LiveNote[];
    /**
     * Set when this take scored best of the takes for the same shot list, and was starred.
     *
     * @generated from field: bool best_take = 3;
     */
    bestTake: boolean;
    /**
     * Set for a take recorded in scout mode (idea 52).
     *
     * @generated from field: tank.assets.v1.ScoutPlan scout = 4;
     */
    scout?: ScoutPlan;
};
/**
 * Describes the message tank.assets.v1.FinishTakeResponse.
 * Use `create(FinishTakeResponseSchema)` to create a new message.
 */
export declare const FinishTakeResponseSchema: GenMessage<FinishTakeResponse>;
/**
 * @generated from service tank.assets.v1.NeuralCameraService
 */
export declare const NeuralCameraService: GenService<{
    /**
     * @generated from rpc tank.assets.v1.NeuralCameraService.StartTake
     */
    startTake: {
        methodKind: "unary";
        input: typeof StartTakeRequestSchema;
        output: typeof StartTakeResponseSchema;
    };
    /**
     * @generated from rpc tank.assets.v1.NeuralCameraService.TakeTick
     */
    takeTick: {
        methodKind: "unary";
        input: typeof TakeTickRequestSchema;
        output: typeof TakeTickResponseSchema;
    };
    /**
     * @generated from rpc tank.assets.v1.NeuralCameraService.FinishTake
     */
    finishTake: {
        methodKind: "unary";
        input: typeof FinishTakeRequestSchema;
        output: typeof FinishTakeResponseSchema;
    };
}>;

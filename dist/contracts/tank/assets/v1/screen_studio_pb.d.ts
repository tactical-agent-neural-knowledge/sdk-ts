import type { GenFile, GenMessage, GenService } from "@bufbuild/protobuf/codegenv1";
import type { Timestamp } from "@bufbuild/protobuf/wkt";
import type { CutClip, RenderJob } from "./assets_pb.js";
import type { Chapter } from "./neural_edit_pb.js";
import type { Message } from "@bufbuild/protobuf";
/**
 * Describes the file tank/assets/v1/screen_studio.proto.
 */
export declare const file_tank_assets_v1_screen_studio: GenFile;
/**
 * One input recorded in a session, uploaded as its own file (files.v1 media upload).
 *
 * @generated from message tank.assets.v1.RecordingInput
 */
export type RecordingInput = Message<"tank.assets.v1.RecordingInput"> & {
    /**
     * screen | camera | microphone | system_audio
     *
     * @generated from field: string kind = 1;
     */
    kind: string;
    /**
     * @generated from field: string file_id = 2;
     */
    fileId: string;
    /**
     * What was captured: monitor, window, tab or region; the camera's or microphone's name.
     *
     * @generated from field: string source_label = 3;
     */
    sourceLabel: string;
    /**
     * @generated from field: int32 width = 4;
     */
    width: number;
    /**
     * @generated from field: int32 height = 5;
     */
    height: number;
    /**
     * @generated from field: int32 fps = 6;
     */
    fps: number;
    /**
     * Where the input starts against the session's clock.
     *
     * @generated from field: int64 offset_ms = 7;
     */
    offsetMs: bigint;
};
/**
 * Describes the message tank.assets.v1.RecordingInput.
 * Use `create(RecordingInputSchema)` to create a new message.
 */
export declare const RecordingInputSchema: GenMessage<RecordingInput>;
/**
 * The cursor and keyboard while recording, kept as data so the editor can restyle them.
 *
 * @generated from message tank.assets.v1.CursorEvent
 */
export type CursorEvent = Message<"tank.assets.v1.CursorEvent"> & {
    /**
     * @generated from field: int64 t_ms = 1;
     */
    tMs: bigint;
    /**
     * move | down | up | click | double_click | right_click | scroll | key
     *
     * @generated from field: string kind = 2;
     */
    kind: string;
    /**
     * In the screen recording's pixels, 0 to 1.
     *
     * @generated from field: float x = 3;
     */
    x: number;
    /**
     * @generated from field: float y = 4;
     */
    y: number;
    /**
     * For key: what was pressed, e.g. "⌘S"; never typed text, only shortcuts and named keys.
     *
     * @generated from field: string key = 5;
     */
    key: string;
    /**
     * arrow | pointer | text | crosshair | …
     *
     * @generated from field: string cursor = 6;
     */
    cursor: string;
};
/**
 * Describes the message tank.assets.v1.CursorEvent.
 * Use `create(CursorEventSchema)` to create a new message.
 */
export declare const CursorEventSchema: GenMessage<CursorEvent>;
/**
 * A region of the screen recording (0 to 1); unset for the whole screen.
 *
 * @generated from message tank.assets.v1.Region
 */
export type Region = Message<"tank.assets.v1.Region"> & {
    /**
     * @generated from field: float x = 1;
     */
    x: number;
    /**
     * @generated from field: float y = 2;
     */
    y: number;
    /**
     * @generated from field: float w = 3;
     */
    w: number;
    /**
     * @generated from field: float h = 4;
     */
    h: number;
};
/**
 * Describes the message tank.assets.v1.Region.
 * Use `create(RegionSchema)` to create a new message.
 */
export declare const RegionSchema: GenMessage<Region>;
/**
 * @generated from message tank.assets.v1.RecordingSession
 */
export type RecordingSession = Message<"tank.assets.v1.RecordingSession"> & {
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
     * recording | uploading | ready | failed
     *
     * @generated from field: string state = 5;
     */
    state: string;
    /**
     * @generated from field: repeated tank.assets.v1.RecordingInput inputs = 6;
     */
    inputs: RecordingInput[];
    /**
     * @generated from field: int64 duration_ms = 7;
     */
    durationMs: bigint;
    /**
     * @generated from field: tank.assets.v1.Region region = 8;
     */
    region?: Region;
    /**
     * The asset the session became once ready: the screen with camera, audio and cursor tracks.
     *
     * @generated from field: string asset_id = 9;
     */
    assetId: string;
    /**
     * @generated from field: int32 cursor_event_count = 10;
     */
    cursorEventCount: number;
    /**
     * @generated from field: google.protobuf.Timestamp created_at = 11;
     */
    createdAt?: Timestamp;
    /**
     * @generated from field: string error = 12;
     */
    error: string;
};
/**
 * Describes the message tank.assets.v1.RecordingSession.
 * Use `create(RecordingSessionSchema)` to create a new message.
 */
export declare const RecordingSessionSchema: GenMessage<RecordingSession>;
/**
 * @generated from message tank.assets.v1.StartRecordingRequest
 */
export type StartRecordingRequest = Message<"tank.assets.v1.StartRecordingRequest"> & {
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
     * @generated from field: tank.assets.v1.Region region = 4;
     */
    region?: Region;
};
/**
 * Describes the message tank.assets.v1.StartRecordingRequest.
 * Use `create(StartRecordingRequestSchema)` to create a new message.
 */
export declare const StartRecordingRequestSchema: GenMessage<StartRecordingRequest>;
/**
 * @generated from message tank.assets.v1.StartRecordingResponse
 */
export type StartRecordingResponse = Message<"tank.assets.v1.StartRecordingResponse"> & {
    /**
     * @generated from field: tank.assets.v1.RecordingSession session = 1;
     */
    session?: RecordingSession;
};
/**
 * Describes the message tank.assets.v1.StartRecordingResponse.
 * Use `create(StartRecordingResponseSchema)` to create a new message.
 */
export declare const StartRecordingResponseSchema: GenMessage<StartRecordingResponse>;
/**
 * Called once every input's upload has completed.
 *
 * @generated from message tank.assets.v1.FinishRecordingRequest
 */
export type FinishRecordingRequest = Message<"tank.assets.v1.FinishRecordingRequest"> & {
    /**
     * @generated from field: string session_id = 1;
     */
    sessionId: string;
    /**
     * @generated from field: repeated tank.assets.v1.RecordingInput inputs = 2;
     */
    inputs: RecordingInput[];
    /**
     * @generated from field: int64 duration_ms = 3;
     */
    durationMs: bigint;
    /**
     * @generated from field: repeated tank.assets.v1.CursorEvent cursor = 4;
     */
    cursor: CursorEvent[];
};
/**
 * Describes the message tank.assets.v1.FinishRecordingRequest.
 * Use `create(FinishRecordingRequestSchema)` to create a new message.
 */
export declare const FinishRecordingRequestSchema: GenMessage<FinishRecordingRequest>;
/**
 * @generated from message tank.assets.v1.FinishRecordingResponse
 */
export type FinishRecordingResponse = Message<"tank.assets.v1.FinishRecordingResponse"> & {
    /**
     * @generated from field: tank.assets.v1.RecordingSession session = 1;
     */
    session?: RecordingSession;
};
/**
 * Describes the message tank.assets.v1.FinishRecordingResponse.
 * Use `create(FinishRecordingResponseSchema)` to create a new message.
 */
export declare const FinishRecordingResponseSchema: GenMessage<FinishRecordingResponse>;
/**
 * @generated from message tank.assets.v1.GetRecordingRequest
 */
export type GetRecordingRequest = Message<"tank.assets.v1.GetRecordingRequest"> & {
    /**
     * @generated from field: string session_id = 1;
     */
    sessionId: string;
};
/**
 * Describes the message tank.assets.v1.GetRecordingRequest.
 * Use `create(GetRecordingRequestSchema)` to create a new message.
 */
export declare const GetRecordingRequestSchema: GenMessage<GetRecordingRequest>;
/**
 * @generated from message tank.assets.v1.GetRecordingResponse
 */
export type GetRecordingResponse = Message<"tank.assets.v1.GetRecordingResponse"> & {
    /**
     * @generated from field: tank.assets.v1.RecordingSession session = 1;
     */
    session?: RecordingSession;
};
/**
 * Describes the message tank.assets.v1.GetRecordingResponse.
 * Use `create(GetRecordingResponseSchema)` to create a new message.
 */
export declare const GetRecordingResponseSchema: GenMessage<GetRecordingResponse>;
/**
 * @generated from message tank.assets.v1.GetCursorTrackRequest
 */
export type GetCursorTrackRequest = Message<"tank.assets.v1.GetCursorTrackRequest"> & {
    /**
     * @generated from field: string asset_id = 1;
     */
    assetId: string;
};
/**
 * Describes the message tank.assets.v1.GetCursorTrackRequest.
 * Use `create(GetCursorTrackRequestSchema)` to create a new message.
 */
export declare const GetCursorTrackRequestSchema: GenMessage<GetCursorTrackRequest>;
/**
 * @generated from message tank.assets.v1.GetCursorTrackResponse
 */
export type GetCursorTrackResponse = Message<"tank.assets.v1.GetCursorTrackResponse"> & {
    /**
     * @generated from field: repeated tank.assets.v1.CursorEvent events = 1;
     */
    events: CursorEvent[];
};
/**
 * Describes the message tank.assets.v1.GetCursorTrackResponse.
 * Use `create(GetCursorTrackResponseSchema)` to create a new message.
 */
export declare const GetCursorTrackResponseSchema: GenMessage<GetCursorTrackResponse>;
/**
 * A .pptx (or .key exported as .pptx) in the workspace's files becomes one image asset per
 * slide, with its speaker notes as the description, in a collection named after the deck.
 *
 * @generated from message tank.assets.v1.ImportSlidesRequest
 */
export type ImportSlidesRequest = Message<"tank.assets.v1.ImportSlidesRequest"> & {
    /**
     * @generated from field: string workspace_id = 1;
     */
    workspaceId: string;
    /**
     * @generated from field: string channel_id = 2;
     */
    channelId: string;
    /**
     * @generated from field: string file_id = 3;
     */
    fileId: string;
};
/**
 * Describes the message tank.assets.v1.ImportSlidesRequest.
 * Use `create(ImportSlidesRequestSchema)` to create a new message.
 */
export declare const ImportSlidesRequestSchema: GenMessage<ImportSlidesRequest>;
/**
 * @generated from message tank.assets.v1.ImportSlidesResponse
 */
export type ImportSlidesResponse = Message<"tank.assets.v1.ImportSlidesResponse"> & {
    /**
     * @generated from field: string collection_id = 1;
     */
    collectionId: string;
    /**
     * @generated from field: repeated string asset_ids = 2;
     */
    assetIds: string[];
    /**
     * @generated from field: repeated string notes = 3;
     */
    notes: string[];
};
/**
 * Describes the message tank.assets.v1.ImportSlidesResponse.
 * Use `create(ImportSlidesResponseSchema)` to create a new message.
 */
export declare const ImportSlidesResponseSchema: GenMessage<ImportSlidesResponse>;
/**
 * @generated from message tank.assets.v1.Keyframe
 */
export type Keyframe = Message<"tank.assets.v1.Keyframe"> & {
    /**
     * on the sequence's clock
     *
     * @generated from field: int64 t_ms = 1;
     */
    tMs: bigint;
    /**
     * @generated from field: float value = 2;
     */
    value: number;
    /**
     * linear | ease_in | ease_out | ease_in_out | hold
     *
     * @generated from field: string ease = 3;
     */
    ease: string;
};
/**
 * Describes the message tank.assets.v1.Keyframe.
 * Use `create(KeyframeSchema)` to create a new message.
 */
export declare const KeyframeSchema: GenMessage<Keyframe>;
/**
 * A property of a clip or overlay animated over time.
 *
 * @generated from message tank.assets.v1.Animation
 */
export type Animation = Message<"tank.assets.v1.Animation"> & {
    /**
     * x | y | scale | rotation | opacity | crop_x | crop_y | crop_w | crop_h
     *
     * @generated from field: string property = 1;
     */
    property: string;
    /**
     * @generated from field: repeated tank.assets.v1.Keyframe keys = 2;
     */
    keys: Keyframe[];
};
/**
 * Describes the message tank.assets.v1.Animation.
 * Use `create(AnimationSchema)` to create a new message.
 */
export declare const AnimationSchema: GenMessage<Animation>;
/**
 * A filter or effect on a clip.
 *
 * @generated from message tank.assets.v1.ClipEffect
 */
export type ClipEffect = Message<"tank.assets.v1.ClipEffect"> & {
    /**
     * Video: blur | sharpen | brightness | contrast | saturation | hue | grayscale | sepia |
     * vignette | glow | color_lut | chroma_key (green screen) | remove_background (Neural) |
     * device_frame | drop_shadow | corner_round | mosaic.
     * Audio: level | normalize | noise_removal | plosive_removal | fade_in | fade_out |
     * duck (under the track named in params.under) | compressor | eq | pitch | speed.
     *
     * @generated from field: string kind = 1;
     */
    kind: string;
    /**
     * @generated from field: map<string, string> params = 2;
     */
    params: {
        [key: string]: string;
    };
    /**
     * within the clip; 0 and 0 for the whole clip
     *
     * @generated from field: int64 start_ms = 3;
     */
    startMs: bigint;
    /**
     * @generated from field: int64 end_ms = 4;
     */
    endMs: bigint;
};
/**
 * Describes the message tank.assets.v1.ClipEffect.
 * Use `create(ClipEffectSchema)` to create a new message.
 */
export declare const ClipEffectSchema: GenMessage<ClipEffect>;
/**
 * What sits on top of the picture: callouts, highlights, text, shapes, sketch motion, a Lottie.
 *
 * @generated from message tank.assets.v1.Overlay
 */
export type Overlay = Message<"tank.assets.v1.Overlay"> & {
    /**
     * @generated from field: string id = 1;
     */
    id: string;
    /**
     * callout | arrow | highlight | spotlight | blur_region | text | shape | sketch | lottie |
     * image | keystroke | lower_third | visualizer
     *
     * @generated from field: string kind = 2;
     */
    kind: string;
    /**
     * @generated from field: int64 start_ms = 3;
     */
    startMs: bigint;
    /**
     * @generated from field: int64 end_ms = 4;
     */
    endMs: bigint;
    /**
     * @generated from field: tank.assets.v1.Region box = 5;
     */
    box?: Region;
    /**
     * @generated from field: string text = 6;
     */
    text: string;
    /**
     * a named style from the brand kit, or a template's
     *
     * @generated from field: string style = 7;
     */
    style: string;
    /**
     * @generated from field: string fill = 8;
     */
    fill: string;
    /**
     * @generated from field: string stroke = 9;
     */
    stroke: string;
    /**
     * @generated from field: string font = 10;
     */
    font: string;
    /**
     * @generated from field: float font_size = 11;
     */
    fontSize: number;
    /**
     * For lottie and image: the file; for visualizer: bars | wave | circle.
     *
     * @generated from field: string file_id = 12;
     */
    fileId: string;
    /**
     * @generated from field: string variant = 13;
     */
    variant: string;
    /**
     * @generated from field: repeated tank.assets.v1.Animation animations = 14;
     */
    animations: Animation[];
    /**
     * in and out behaviours: fade | slide | pop | type_on | draw | none
     *
     * @generated from field: string enter = 15;
     */
    enter: string;
    /**
     * @generated from field: string exit = 16;
     */
    exit: string;
};
/**
 * Describes the message tank.assets.v1.Overlay.
 * Use `create(OverlaySchema)` to create a new message.
 */
export declare const OverlaySchema: GenMessage<Overlay>;
/**
 * Zoom-n-pan: a move of the virtual camera over the frame.
 *
 * @generated from message tank.assets.v1.CameraMove
 */
export type CameraMove = Message<"tank.assets.v1.CameraMove"> & {
    /**
     * @generated from field: int64 start_ms = 1;
     */
    startMs: bigint;
    /**
     * @generated from field: int64 end_ms = 2;
     */
    endMs: bigint;
    /**
     * @generated from field: tank.assets.v1.Region to = 3;
     */
    to?: Region;
    /**
     * @generated from field: string ease = 4;
     */
    ease: string;
    /**
     * Made by auto zoom from clicks and typing, rather than by a person.
     *
     * @generated from field: bool auto = 5;
     */
    auto: boolean;
};
/**
 * Describes the message tank.assets.v1.CameraMove.
 * Use `create(CameraMoveSchema)` to create a new message.
 */
export declare const CameraMoveSchema: GenMessage<CameraMove>;
/**
 * @generated from message tank.assets.v1.CursorStyle
 */
export type CursorStyle = Message<"tank.assets.v1.CursorStyle"> & {
    /**
     * 1 is as recorded
     *
     * @generated from field: float scale = 1;
     */
    scale: number;
    /**
     * @generated from field: bool highlight = 2;
     */
    highlight: boolean;
    /**
     * @generated from field: string highlight_color = 3;
     */
    highlightColor: string;
    /**
     * @generated from field: bool spotlight = 4;
     */
    spotlight: boolean;
    /**
     * @generated from field: bool magnify = 5;
     */
    magnify: boolean;
    /**
     * ripple | ring | none
     *
     * @generated from field: string click_effect = 6;
     */
    clickEffect: string;
    /**
     * @generated from field: bool click_sound = 7;
     */
    clickSound: boolean;
    /**
     * 0 to 1: how much the path is smoothed
     *
     * @generated from field: float smoothing = 8;
     */
    smoothing: number;
    /**
     * An image file for a custom cursor; empty keeps the recorded cursor.
     *
     * @generated from field: string custom_cursor_file_id = 9;
     */
    customCursorFileId: string;
    /**
     * @generated from field: bool hide = 10;
     */
    hide: boolean;
    /**
     * Hide the cursor when it has not moved for this long; 0 never.
     *
     * @generated from field: int64 hide_idle_ms = 11;
     */
    hideIdleMs: bigint;
};
/**
 * Describes the message tank.assets.v1.CursorStyle.
 * Use `create(CursorStyleSchema)` to create a new message.
 */
export declare const CursorStyleSchema: GenMessage<CursorStyle>;
/**
 * @generated from message tank.assets.v1.Background
 */
export type Background = Message<"tank.assets.v1.Background"> & {
    /**
     * none | color | gradient | image | video | motion (a moving gradient)
     *
     * @generated from field: string kind = 1;
     */
    kind: string;
    /**
     * @generated from field: repeated string colors = 2;
     */
    colors: string[];
    /**
     * @generated from field: string file_id = 3;
     */
    fileId: string;
    /**
     * share of the frame around the recording
     *
     * @generated from field: float padding = 4;
     */
    padding: number;
    /**
     * @generated from field: float corner_radius = 5;
     */
    cornerRadius: number;
    /**
     * @generated from field: bool shadow = 6;
     */
    shadow: boolean;
};
/**
 * Describes the message tank.assets.v1.Background.
 * Use `create(BackgroundSchema)` to create a new message.
 */
export declare const BackgroundSchema: GenMessage<Background>;
/**
 * @generated from message tank.assets.v1.Transition
 */
export type Transition = Message<"tank.assets.v1.Transition"> & {
    /**
     * fade | dissolve | dip_black | dip_white | wipe_left | wipe_right | slide_left |
     * slide_right | push | zoom | cube | page_peel | blur | glitch | circle | barn_door | …
     *
     * @generated from field: string kind = 1;
     */
    kind: string;
    /**
     * @generated from field: string from_clip_id = 2;
     */
    fromClipId: string;
    /**
     * @generated from field: string to_clip_id = 3;
     */
    toClipId: string;
    /**
     * @generated from field: int64 duration_ms = 4;
     */
    durationMs: bigint;
};
/**
 * Describes the message tank.assets.v1.Transition.
 * Use `create(TransitionSchema)` to create a new message.
 */
export declare const TransitionSchema: GenMessage<Transition>;
/**
 * @generated from message tank.assets.v1.SequenceClip
 */
export type SequenceClip = Message<"tank.assets.v1.SequenceClip"> & {
    /**
     * @generated from field: string id = 1;
     */
    id: string;
    /**
     * @generated from field: string track_id = 2;
     */
    trackId: string;
    /**
     * @generated from field: string asset_id = 3;
     */
    assetId: string;
    /**
     * @generated from field: int64 in_ms = 4;
     */
    inMs: bigint;
    /**
     * @generated from field: int64 out_ms = 5;
     */
    outMs: bigint;
    /**
     * on the sequence
     *
     * @generated from field: int64 start_ms = 6;
     */
    startMs: bigint;
    /**
     * 1 when unset
     *
     * @generated from field: float speed = 7;
     */
    speed: number;
    /**
     * 1 when unset
     *
     * @generated from field: float volume = 8;
     */
    volume: number;
    /**
     * @generated from field: repeated tank.assets.v1.ClipEffect effects = 9;
     */
    effects: ClipEffect[];
    /**
     * @generated from field: repeated tank.assets.v1.Animation animations = 10;
     */
    animations: Animation[];
    /**
     * On a screen recording: how its cursor is drawn.
     *
     * @generated from field: tank.assets.v1.CursorStyle cursor = 11;
     */
    cursor?: CursorStyle;
};
/**
 * Describes the message tank.assets.v1.SequenceClip.
 * Use `create(SequenceClipSchema)` to create a new message.
 */
export declare const SequenceClipSchema: GenMessage<SequenceClip>;
/**
 * @generated from message tank.assets.v1.SequenceTrack
 */
export type SequenceTrack = Message<"tank.assets.v1.SequenceTrack"> & {
    /**
     * @generated from field: string id = 1;
     */
    id: string;
    /**
     * video | audio | overlay | captions
     *
     * @generated from field: string kind = 2;
     */
    kind: string;
    /**
     * @generated from field: string name = 3;
     */
    name: string;
    /**
     * @generated from field: bool mute = 4;
     */
    mute: boolean;
    /**
     * @generated from field: repeated tank.assets.v1.ClipEffect effects = 5;
     */
    effects: ClipEffect[];
};
/**
 * Describes the message tank.assets.v1.SequenceTrack.
 * Use `create(SequenceTrackSchema)` to create a new message.
 */
export declare const SequenceTrackSchema: GenMessage<SequenceTrack>;
/**
 * @generated from message tank.assets.v1.CaptionStyle
 */
export type CaptionStyle = Message<"tank.assets.v1.CaptionStyle"> & {
    /**
     * standard (closed captions) | burned (subtitles drawn in) | dynamic (word by word, the
     * spoken word lit)
     *
     * @generated from field: string mode = 1;
     */
    mode: string;
    /**
     * @generated from field: string font = 2;
     */
    font: string;
    /**
     * @generated from field: float font_size = 3;
     */
    fontSize: number;
    /**
     * @generated from field: string color = 4;
     */
    color: string;
    /**
     * @generated from field: string highlight_color = 5;
     */
    highlightColor: string;
    /**
     * @generated from field: string background = 6;
     */
    background: string;
    /**
     * bottom | top | middle
     *
     * @generated from field: string position = 7;
     */
    position: string;
    /**
     * @generated from field: int32 max_words_per_line = 8;
     */
    maxWordsPerLine: number;
    /**
     * The language to show; empty for as spoken. Translated by Neural.
     *
     * @generated from field: string language = 9;
     */
    language: string;
};
/**
 * Describes the message tank.assets.v1.CaptionStyle.
 * Use `create(CaptionStyleSchema)` to create a new message.
 */
export declare const CaptionStyleSchema: GenMessage<CaptionStyle>;
/**
 * What Blueprint's video editor holds, as the server render reads it.
 *
 * @generated from message tank.assets.v1.Sequence
 */
export type Sequence = Message<"tank.assets.v1.Sequence"> & {
    /**
     * @generated from field: int32 width = 1;
     */
    width: number;
    /**
     * @generated from field: int32 height = 2;
     */
    height: number;
    /**
     * @generated from field: int32 fps = 3;
     */
    fps: number;
    /**
     * @generated from field: repeated tank.assets.v1.SequenceTrack tracks = 4;
     */
    tracks: SequenceTrack[];
    /**
     * @generated from field: repeated tank.assets.v1.SequenceClip clips = 5;
     */
    clips: SequenceClip[];
    /**
     * @generated from field: repeated tank.assets.v1.Transition transitions = 6;
     */
    transitions: Transition[];
    /**
     * @generated from field: repeated tank.assets.v1.Overlay overlays = 7;
     */
    overlays: Overlay[];
    /**
     * @generated from field: repeated tank.assets.v1.CameraMove camera = 8;
     */
    camera: CameraMove[];
    /**
     * @generated from field: tank.assets.v1.Background background = 9;
     */
    background?: Background;
    /**
     * @generated from field: tank.assets.v1.CaptionStyle captions = 10;
     */
    captions?: CaptionStyle;
    /**
     * @generated from field: string brand_kit_id = 11;
     */
    brandKitId: string;
};
/**
 * Describes the message tank.assets.v1.Sequence.
 * Use `create(SequenceSchema)` to create a new message.
 */
export declare const SequenceSchema: GenMessage<Sequence>;
/**
 * @generated from message tank.assets.v1.ExportPreset
 */
export type ExportPreset = Message<"tank.assets.v1.ExportPreset"> & {
    /**
     * @generated from field: string id = 1;
     */
    id: string;
    /**
     * @generated from field: string name = 2;
     */
    name: string;
    /**
     * mp4 | webm | gif | mov | mp3 | wav | m4a | srt | vtt
     *
     * @generated from field: string format = 3;
     */
    format: string;
    /**
     * 0 keeps the sequence's
     *
     * @generated from field: int32 width = 4;
     */
    width: number;
    /**
     * @generated from field: int32 height = 5;
     */
    height: number;
    /**
     * @generated from field: int32 fps = 6;
     */
    fps: number;
    /**
     * @generated from field: int32 video_kbps = 7;
     */
    videoKbps: number;
    /**
     * @generated from field: int32 audio_kbps = 8;
     */
    audioKbps: number;
    /**
     * @generated from field: bool burn_captions = 9;
     */
    burnCaptions: boolean;
};
/**
 * Describes the message tank.assets.v1.ExportPreset.
 * Use `create(ExportPresetSchema)` to create a new message.
 */
export declare const ExportPresetSchema: GenMessage<ExportPreset>;
/**
 * Render a sequence from the masters into a new asset (or the next version of one).
 *
 * @generated from message tank.assets.v1.RenderSequenceRequest
 */
export type RenderSequenceRequest = Message<"tank.assets.v1.RenderSequenceRequest"> & {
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
     * @generated from field: tank.assets.v1.Sequence sequence = 4;
     */
    sequence?: Sequence;
    /**
     * one of ListExportPresets; empty for MP4 at the sequence's size
     *
     * @generated from field: string preset_id = 5;
     */
    presetId: string;
    /**
     * @generated from field: string version_of_asset_id = 6;
     */
    versionOfAssetId: string;
    /**
     * @generated from field: string board_id = 7;
     */
    boardId: string;
    /**
     * @generated from field: string object_id = 8;
     */
    objectId: string;
};
/**
 * Describes the message tank.assets.v1.RenderSequenceRequest.
 * Use `create(RenderSequenceRequestSchema)` to create a new message.
 */
export declare const RenderSequenceRequestSchema: GenMessage<RenderSequenceRequest>;
/**
 * @generated from message tank.assets.v1.RenderSequenceResponse
 */
export type RenderSequenceResponse = Message<"tank.assets.v1.RenderSequenceResponse"> & {
    /**
     * @generated from field: tank.assets.v1.RenderJob job = 1;
     */
    job?: RenderJob;
};
/**
 * Describes the message tank.assets.v1.RenderSequenceResponse.
 * Use `create(RenderSequenceResponseSchema)` to create a new message.
 */
export declare const RenderSequenceResponseSchema: GenMessage<RenderSequenceResponse>;
/**
 * @generated from message tank.assets.v1.ListExportPresetsRequest
 */
export type ListExportPresetsRequest = Message<"tank.assets.v1.ListExportPresetsRequest"> & {
    /**
     * @generated from field: string workspace_id = 1;
     */
    workspaceId: string;
};
/**
 * Describes the message tank.assets.v1.ListExportPresetsRequest.
 * Use `create(ListExportPresetsRequestSchema)` to create a new message.
 */
export declare const ListExportPresetsRequestSchema: GenMessage<ListExportPresetsRequest>;
/**
 * @generated from message tank.assets.v1.ListExportPresetsResponse
 */
export type ListExportPresetsResponse = Message<"tank.assets.v1.ListExportPresetsResponse"> & {
    /**
     * @generated from field: repeated tank.assets.v1.ExportPreset presets = 1;
     */
    presets: ExportPreset[];
};
/**
 * Describes the message tank.assets.v1.ListExportPresetsResponse.
 * Use `create(ListExportPresetsResponseSchema)` to create a new message.
 */
export declare const ListExportPresetsResponseSchema: GenMessage<ListExportPresetsResponse>;
/**
 * @generated from message tank.assets.v1.TranscriptWord
 */
export type TranscriptWord = Message<"tank.assets.v1.TranscriptWord"> & {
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
     * filler (um, uh, like) | hesitation (a pause longer than the setting) | repeat | ""
     *
     * @generated from field: string flag = 4;
     */
    flag: string;
};
/**
 * Describes the message tank.assets.v1.TranscriptWord.
 * Use `create(TranscriptWordSchema)` to create a new message.
 */
export declare const TranscriptWordSchema: GenMessage<TranscriptWord>;
/**
 * @generated from message tank.assets.v1.GetWordsRequest
 */
export type GetWordsRequest = Message<"tank.assets.v1.GetWordsRequest"> & {
    /**
     * @generated from field: string asset_id = 1;
     */
    assetId: string;
    /**
     * A pause at least this long is a hesitation; 0 for 700 ms.
     *
     * @generated from field: int64 min_pause_ms = 2;
     */
    minPauseMs: bigint;
};
/**
 * Describes the message tank.assets.v1.GetWordsRequest.
 * Use `create(GetWordsRequestSchema)` to create a new message.
 */
export declare const GetWordsRequestSchema: GenMessage<GetWordsRequest>;
/**
 * @generated from message tank.assets.v1.GetWordsResponse
 */
export type GetWordsResponse = Message<"tank.assets.v1.GetWordsResponse"> & {
    /**
     * @generated from field: repeated tank.assets.v1.TranscriptWord words = 1;
     */
    words: TranscriptWord[];
};
/**
 * Describes the message tank.assets.v1.GetWordsResponse.
 * Use `create(GetWordsResponseSchema)` to create a new message.
 */
export declare const GetWordsResponseSchema: GenMessage<GetWordsResponse>;
/**
 * Deleting words in the transcript cuts them from the clip: the clips that keep what is left.
 *
 * @generated from message tank.assets.v1.EditByTextRequest
 */
export type EditByTextRequest = Message<"tank.assets.v1.EditByTextRequest"> & {
    /**
     * @generated from field: string asset_id = 1;
     */
    assetId: string;
    /**
     * Word index ranges to cut, as [from, to) pairs.
     *
     * @generated from field: repeated int32 cut_ranges = 2;
     */
    cutRanges: number[];
    /**
     * @generated from field: bool remove_fillers = 3;
     */
    removeFillers: boolean;
    /**
     * @generated from field: bool remove_hesitations = 4;
     */
    removeHesitations: boolean;
    /**
     * Keep this much of a hesitation rather than none.
     *
     * @generated from field: int64 keep_pause_ms = 5;
     */
    keepPauseMs: bigint;
};
/**
 * Describes the message tank.assets.v1.EditByTextRequest.
 * Use `create(EditByTextRequestSchema)` to create a new message.
 */
export declare const EditByTextRequestSchema: GenMessage<EditByTextRequest>;
/**
 * @generated from message tank.assets.v1.EditByTextResponse
 */
export type EditByTextResponse = Message<"tank.assets.v1.EditByTextResponse"> & {
    /**
     * @generated from field: repeated tank.assets.v1.CutClip clips = 1;
     */
    clips: CutClip[];
    /**
     * @generated from field: int64 removed_ms = 2;
     */
    removedMs: bigint;
    /**
     * @generated from field: int32 fillers_removed = 3;
     */
    fillersRemoved: number;
};
/**
 * Describes the message tank.assets.v1.EditByTextResponse.
 * Use `create(EditByTextResponseSchema)` to create a new message.
 */
export declare const EditByTextResponseSchema: GenMessage<EditByTextResponse>;
/**
 * Neural reads the audio levels and says what to put on each audio clip: level, normalize,
 * noise and plosive removal, and ducking music under voice.
 *
 * @generated from message tank.assets.v1.SuggestAudioRequest
 */
export type SuggestAudioRequest = Message<"tank.assets.v1.SuggestAudioRequest"> & {
    /**
     * @generated from field: tank.assets.v1.Sequence sequence = 1;
     */
    sequence?: Sequence;
};
/**
 * Describes the message tank.assets.v1.SuggestAudioRequest.
 * Use `create(SuggestAudioRequestSchema)` to create a new message.
 */
export declare const SuggestAudioRequestSchema: GenMessage<SuggestAudioRequest>;
/**
 * @generated from message tank.assets.v1.AudioSuggestion
 */
export type AudioSuggestion = Message<"tank.assets.v1.AudioSuggestion"> & {
    /**
     * @generated from field: string clip_id = 1;
     */
    clipId: string;
    /**
     * @generated from field: repeated tank.assets.v1.ClipEffect effects = 2;
     */
    effects: ClipEffect[];
    /**
     * @generated from field: string why = 3;
     */
    why: string;
};
/**
 * Describes the message tank.assets.v1.AudioSuggestion.
 * Use `create(AudioSuggestionSchema)` to create a new message.
 */
export declare const AudioSuggestionSchema: GenMessage<AudioSuggestion>;
/**
 * @generated from message tank.assets.v1.SuggestAudioResponse
 */
export type SuggestAudioResponse = Message<"tank.assets.v1.SuggestAudioResponse"> & {
    /**
     * @generated from field: repeated tank.assets.v1.AudioSuggestion suggestions = 1;
     */
    suggestions: AudioSuggestion[];
};
/**
 * Describes the message tank.assets.v1.SuggestAudioResponse.
 * Use `create(SuggestAudioResponseSchema)` to create a new message.
 */
export declare const SuggestAudioResponseSchema: GenMessage<SuggestAudioResponse>;
/**
 * @generated from message tank.assets.v1.CaptionCue
 */
export type CaptionCue = Message<"tank.assets.v1.CaptionCue"> & {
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
     * for dynamic captions
     *
     * @generated from field: repeated tank.assets.v1.TranscriptWord words = 4;
     */
    words: TranscriptWord[];
};
/**
 * Describes the message tank.assets.v1.CaptionCue.
 * Use `create(CaptionCueSchema)` to create a new message.
 */
export declare const CaptionCueSchema: GenMessage<CaptionCue>;
/**
 * @generated from message tank.assets.v1.MakeCaptionsRequest
 */
export type MakeCaptionsRequest = Message<"tank.assets.v1.MakeCaptionsRequest"> & {
    /**
     * @generated from field: string asset_id = 1;
     */
    assetId: string;
    /**
     * empty for as spoken; otherwise translated
     *
     * @generated from field: string language = 2;
     */
    language: string;
    /**
     * @generated from field: int32 max_chars_per_line = 3;
     */
    maxCharsPerLine: number;
};
/**
 * Describes the message tank.assets.v1.MakeCaptionsRequest.
 * Use `create(MakeCaptionsRequestSchema)` to create a new message.
 */
export declare const MakeCaptionsRequestSchema: GenMessage<MakeCaptionsRequest>;
/**
 * @generated from message tank.assets.v1.MakeCaptionsResponse
 */
export type MakeCaptionsResponse = Message<"tank.assets.v1.MakeCaptionsResponse"> & {
    /**
     * @generated from field: repeated tank.assets.v1.CaptionCue cues = 1;
     */
    cues: CaptionCue[];
    /**
     * @generated from field: string language = 2;
     */
    language: string;
};
/**
 * Describes the message tank.assets.v1.MakeCaptionsResponse.
 * Use `create(MakeCaptionsResponseSchema)` to create a new message.
 */
export declare const MakeCaptionsResponseSchema: GenMessage<MakeCaptionsResponse>;
/**
 * @generated from message tank.assets.v1.WriteScriptRequest
 */
export type WriteScriptRequest = Message<"tank.assets.v1.WriteScriptRequest"> & {
    /**
     * @generated from field: string workspace_id = 1;
     */
    workspaceId: string;
    /**
     * @generated from field: string brief = 2;
     */
    brief: string;
    /**
     * @generated from field: int32 target_seconds = 3;
     */
    targetSeconds: number;
    /**
     * tutorial | demo | explainer | social | training
     *
     * @generated from field: string style = 4;
     */
    style: string;
    /**
     * The slides (ImportSlides assets) to narrate over, in order.
     *
     * @generated from field: repeated string slide_asset_ids = 5;
     */
    slideAssetIds: string[];
};
/**
 * Describes the message tank.assets.v1.WriteScriptRequest.
 * Use `create(WriteScriptRequestSchema)` to create a new message.
 */
export declare const WriteScriptRequestSchema: GenMessage<WriteScriptRequest>;
/**
 * @generated from message tank.assets.v1.ScriptBeat
 */
export type ScriptBeat = Message<"tank.assets.v1.ScriptBeat"> & {
    /**
     * @generated from field: string narration = 1;
     */
    narration: string;
    /**
     * @generated from field: string on_screen = 2;
     */
    onScreen: string;
    /**
     * @generated from field: int32 seconds = 3;
     */
    seconds: number;
    /**
     * @generated from field: string slide_asset_id = 4;
     */
    slideAssetId: string;
};
/**
 * Describes the message tank.assets.v1.ScriptBeat.
 * Use `create(ScriptBeatSchema)` to create a new message.
 */
export declare const ScriptBeatSchema: GenMessage<ScriptBeat>;
/**
 * @generated from message tank.assets.v1.WriteScriptResponse
 */
export type WriteScriptResponse = Message<"tank.assets.v1.WriteScriptResponse"> & {
    /**
     * @generated from field: string title = 1;
     */
    title: string;
    /**
     * @generated from field: repeated tank.assets.v1.ScriptBeat beats = 2;
     */
    beats: ScriptBeat[];
};
/**
 * Describes the message tank.assets.v1.WriteScriptResponse.
 * Use `create(WriteScriptResponseSchema)` to create a new message.
 */
export declare const WriteScriptResponseSchema: GenMessage<WriteScriptResponse>;
/**
 * @generated from message tank.assets.v1.TranslateTextRequest
 */
export type TranslateTextRequest = Message<"tank.assets.v1.TranslateTextRequest"> & {
    /**
     * @generated from field: string workspace_id = 1;
     */
    workspaceId: string;
    /**
     * @generated from field: repeated string texts = 2;
     */
    texts: string[];
    /**
     * @generated from field: string language = 3;
     */
    language: string;
};
/**
 * Describes the message tank.assets.v1.TranslateTextRequest.
 * Use `create(TranslateTextRequestSchema)` to create a new message.
 */
export declare const TranslateTextRequestSchema: GenMessage<TranslateTextRequest>;
/**
 * @generated from message tank.assets.v1.TranslateTextResponse
 */
export type TranslateTextResponse = Message<"tank.assets.v1.TranslateTextResponse"> & {
    /**
     * @generated from field: repeated string texts = 1;
     */
    texts: string[];
};
/**
 * Describes the message tank.assets.v1.TranslateTextResponse.
 * Use `create(TranslateTextResponseSchema)` to create a new message.
 */
export declare const TranslateTextResponseSchema: GenMessage<TranslateTextResponse>;
/**
 * @generated from message tank.assets.v1.MakeChaptersRequest
 */
export type MakeChaptersRequest = Message<"tank.assets.v1.MakeChaptersRequest"> & {
    /**
     * @generated from field: string asset_id = 1;
     */
    assetId: string;
    /**
     * Also write a title and a description from the transcript and shot log.
     *
     * @generated from field: bool with_title = 2;
     */
    withTitle: boolean;
};
/**
 * Describes the message tank.assets.v1.MakeChaptersRequest.
 * Use `create(MakeChaptersRequestSchema)` to create a new message.
 */
export declare const MakeChaptersRequestSchema: GenMessage<MakeChaptersRequest>;
/**
 * @generated from message tank.assets.v1.MakeChaptersResponse
 */
export type MakeChaptersResponse = Message<"tank.assets.v1.MakeChaptersResponse"> & {
    /**
     * @generated from field: repeated tank.assets.v1.Chapter chapters = 1;
     */
    chapters: Chapter[];
    /**
     * @generated from field: string title = 2;
     */
    title: string;
    /**
     * @generated from field: string description = 3;
     */
    description: string;
};
/**
 * Describes the message tank.assets.v1.MakeChaptersResponse.
 * Use `create(MakeChaptersResponseSchema)` to create a new message.
 */
export declare const MakeChaptersResponseSchema: GenMessage<MakeChaptersResponse>;
/**
 * @generated from message tank.assets.v1.SetChaptersRequest
 */
export type SetChaptersRequest = Message<"tank.assets.v1.SetChaptersRequest"> & {
    /**
     * @generated from field: string asset_id = 1;
     */
    assetId: string;
    /**
     * @generated from field: repeated tank.assets.v1.Chapter chapters = 2;
     */
    chapters: Chapter[];
};
/**
 * Describes the message tank.assets.v1.SetChaptersRequest.
 * Use `create(SetChaptersRequestSchema)` to create a new message.
 */
export declare const SetChaptersRequestSchema: GenMessage<SetChaptersRequest>;
/**
 * @generated from message tank.assets.v1.SetChaptersResponse
 */
export type SetChaptersResponse = Message<"tank.assets.v1.SetChaptersResponse"> & {
    /**
     * @generated from field: repeated tank.assets.v1.Chapter chapters = 1;
     */
    chapters: Chapter[];
};
/**
 * Describes the message tank.assets.v1.SetChaptersResponse.
 * Use `create(SetChaptersResponseSchema)` to create a new message.
 */
export declare const SetChaptersResponseSchema: GenMessage<SetChaptersResponse>;
/**
 * @generated from message tank.assets.v1.QuizQuestion
 */
export type QuizQuestion = Message<"tank.assets.v1.QuizQuestion"> & {
    /**
     * @generated from field: string id = 1;
     */
    id: string;
    /**
     * multiple_choice | multiple_answer | true_false | fill_in | short_answer
     *
     * @generated from field: string kind = 2;
     */
    kind: string;
    /**
     * @generated from field: string text = 3;
     */
    text: string;
    /**
     * @generated from field: repeated string choices = 4;
     */
    choices: string[];
    /**
     * Indexes into choices that are right; for fill_in the accepted answers are in choices.
     *
     * @generated from field: repeated int32 correct = 5;
     */
    correct: number[];
    /**
     * @generated from field: string feedback_right = 6;
     */
    feedbackRight: string;
    /**
     * @generated from field: string feedback_wrong = 7;
     */
    feedbackWrong: string;
};
/**
 * Describes the message tank.assets.v1.QuizQuestion.
 * Use `create(QuizQuestionSchema)` to create a new message.
 */
export declare const QuizQuestionSchema: GenMessage<QuizQuestion>;
/**
 * Questions that pause the player at a time.
 *
 * @generated from message tank.assets.v1.Quiz
 */
export type Quiz = Message<"tank.assets.v1.Quiz"> & {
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
     * @generated from field: int64 at_ms = 4;
     */
    atMs: bigint;
    /**
     * @generated from field: repeated tank.assets.v1.QuizQuestion questions = 5;
     */
    questions: QuizQuestion[];
    /**
     * Must the viewer answer before the video carries on.
     *
     * @generated from field: bool required = 6;
     */
    required: boolean;
    /**
     * @generated from field: bool show_answers = 7;
     */
    showAnswers: boolean;
};
/**
 * Describes the message tank.assets.v1.Quiz.
 * Use `create(QuizSchema)` to create a new message.
 */
export declare const QuizSchema: GenMessage<Quiz>;
/**
 * A clickable area in the player: jump to a time, open a link, or pause.
 *
 * @generated from message tank.assets.v1.Hotspot
 */
export type Hotspot = Message<"tank.assets.v1.Hotspot"> & {
    /**
     * @generated from field: string id = 1;
     */
    id: string;
    /**
     * @generated from field: string asset_id = 2;
     */
    assetId: string;
    /**
     * @generated from field: int64 start_ms = 3;
     */
    startMs: bigint;
    /**
     * @generated from field: int64 end_ms = 4;
     */
    endMs: bigint;
    /**
     * @generated from field: tank.assets.v1.Region box = 5;
     */
    box?: Region;
    /**
     * @generated from field: string label = 6;
     */
    label: string;
    /**
     * seek | link | pause | next_marker
     *
     * @generated from field: string action = 7;
     */
    action: string;
    /**
     * @generated from field: int64 seek_ms = 8;
     */
    seekMs: bigint;
    /**
     * @generated from field: string url = 9;
     */
    url: string;
};
/**
 * Describes the message tank.assets.v1.Hotspot.
 * Use `create(HotspotSchema)` to create a new message.
 */
export declare const HotspotSchema: GenMessage<Hotspot>;
/**
 * @generated from message tank.assets.v1.GetInteractivityRequest
 */
export type GetInteractivityRequest = Message<"tank.assets.v1.GetInteractivityRequest"> & {
    /**
     * @generated from field: string asset_id = 1;
     */
    assetId: string;
};
/**
 * Describes the message tank.assets.v1.GetInteractivityRequest.
 * Use `create(GetInteractivityRequestSchema)` to create a new message.
 */
export declare const GetInteractivityRequestSchema: GenMessage<GetInteractivityRequest>;
/**
 * @generated from message tank.assets.v1.GetInteractivityResponse
 */
export type GetInteractivityResponse = Message<"tank.assets.v1.GetInteractivityResponse"> & {
    /**
     * @generated from field: repeated tank.assets.v1.Quiz quizzes = 1;
     */
    quizzes: Quiz[];
    /**
     * @generated from field: repeated tank.assets.v1.Hotspot hotspots = 2;
     */
    hotspots: Hotspot[];
    /**
     * @generated from field: repeated tank.assets.v1.Chapter chapters = 3;
     */
    chapters: Chapter[];
};
/**
 * Describes the message tank.assets.v1.GetInteractivityResponse.
 * Use `create(GetInteractivityResponseSchema)` to create a new message.
 */
export declare const GetInteractivityResponseSchema: GenMessage<GetInteractivityResponse>;
/**
 * @generated from message tank.assets.v1.SetInteractivityRequest
 */
export type SetInteractivityRequest = Message<"tank.assets.v1.SetInteractivityRequest"> & {
    /**
     * @generated from field: string asset_id = 1;
     */
    assetId: string;
    /**
     * @generated from field: repeated tank.assets.v1.Quiz quizzes = 2;
     */
    quizzes: Quiz[];
    /**
     * @generated from field: repeated tank.assets.v1.Hotspot hotspots = 3;
     */
    hotspots: Hotspot[];
};
/**
 * Describes the message tank.assets.v1.SetInteractivityRequest.
 * Use `create(SetInteractivityRequestSchema)` to create a new message.
 */
export declare const SetInteractivityRequestSchema: GenMessage<SetInteractivityRequest>;
/**
 * @generated from message tank.assets.v1.SetInteractivityResponse
 */
export type SetInteractivityResponse = Message<"tank.assets.v1.SetInteractivityResponse"> & {
    /**
     * @generated from field: repeated tank.assets.v1.Quiz quizzes = 1;
     */
    quizzes: Quiz[];
    /**
     * @generated from field: repeated tank.assets.v1.Hotspot hotspots = 2;
     */
    hotspots: Hotspot[];
};
/**
 * Describes the message tank.assets.v1.SetInteractivityResponse.
 * Use `create(SetInteractivityResponseSchema)` to create a new message.
 */
export declare const SetInteractivityResponseSchema: GenMessage<SetInteractivityResponse>;
/**
 * Neural drafts questions from the transcript.
 *
 * @generated from message tank.assets.v1.DraftQuizRequest
 */
export type DraftQuizRequest = Message<"tank.assets.v1.DraftQuizRequest"> & {
    /**
     * @generated from field: string asset_id = 1;
     */
    assetId: string;
    /**
     * @generated from field: int32 questions = 2;
     */
    questions: number;
};
/**
 * Describes the message tank.assets.v1.DraftQuizRequest.
 * Use `create(DraftQuizRequestSchema)` to create a new message.
 */
export declare const DraftQuizRequestSchema: GenMessage<DraftQuizRequest>;
/**
 * @generated from message tank.assets.v1.DraftQuizResponse
 */
export type DraftQuizResponse = Message<"tank.assets.v1.DraftQuizResponse"> & {
    /**
     * @generated from field: repeated tank.assets.v1.Quiz quizzes = 1;
     */
    quizzes: Quiz[];
};
/**
 * Describes the message tank.assets.v1.DraftQuizResponse.
 * Use `create(DraftQuizResponseSchema)` to create a new message.
 */
export declare const DraftQuizResponseSchema: GenMessage<DraftQuizResponse>;
/**
 * @generated from message tank.assets.v1.QuizAnswer
 */
export type QuizAnswer = Message<"tank.assets.v1.QuizAnswer"> & {
    /**
     * @generated from field: string question_id = 1;
     */
    questionId: string;
    /**
     * @generated from field: repeated int32 choices = 2;
     */
    choices: number[];
    /**
     * @generated from field: string text = 3;
     */
    text: string;
};
/**
 * Describes the message tank.assets.v1.QuizAnswer.
 * Use `create(QuizAnswerSchema)` to create a new message.
 */
export declare const QuizAnswerSchema: GenMessage<QuizAnswer>;
/**
 * From the player: a person in the workspace, or a reviewer through a review link session.
 *
 * @generated from message tank.assets.v1.SubmitQuizRequest
 */
export type SubmitQuizRequest = Message<"tank.assets.v1.SubmitQuizRequest"> & {
    /**
     * @generated from field: string quiz_id = 1;
     */
    quizId: string;
    /**
     * empty when signed in
     *
     * @generated from field: string review_session = 2;
     */
    reviewSession: string;
    /**
     * @generated from field: repeated tank.assets.v1.QuizAnswer answers = 3;
     */
    answers: QuizAnswer[];
    /**
     * @generated from field: string viewer_name = 4;
     */
    viewerName: string;
    /**
     * @generated from field: string viewer_email = 5;
     */
    viewerEmail: string;
};
/**
 * Describes the message tank.assets.v1.SubmitQuizRequest.
 * Use `create(SubmitQuizRequestSchema)` to create a new message.
 */
export declare const SubmitQuizRequestSchema: GenMessage<SubmitQuizRequest>;
/**
 * @generated from message tank.assets.v1.SubmitQuizResponse
 */
export type SubmitQuizResponse = Message<"tank.assets.v1.SubmitQuizResponse"> & {
    /**
     * @generated from field: int32 right = 1;
     */
    right: number;
    /**
     * @generated from field: int32 total = 2;
     */
    total: number;
    /**
     * @generated from field: repeated string feedback = 3;
     */
    feedback: string[];
};
/**
 * Describes the message tank.assets.v1.SubmitQuizResponse.
 * Use `create(SubmitQuizResponseSchema)` to create a new message.
 */
export declare const SubmitQuizResponseSchema: GenMessage<SubmitQuizResponse>;
/**
 * @generated from message tank.assets.v1.QuizResultRow
 */
export type QuizResultRow = Message<"tank.assets.v1.QuizResultRow"> & {
    /**
     * @generated from field: string viewer_name = 1;
     */
    viewerName: string;
    /**
     * @generated from field: string viewer_email = 2;
     */
    viewerEmail: string;
    /**
     * @generated from field: string quiz_id = 3;
     */
    quizId: string;
    /**
     * @generated from field: int32 right = 4;
     */
    right: number;
    /**
     * @generated from field: int32 total = 5;
     */
    total: number;
    /**
     * @generated from field: google.protobuf.Timestamp at = 6;
     */
    at?: Timestamp;
    /**
     * How far they watched, 0 to 1.
     *
     * @generated from field: float watched = 7;
     */
    watched: number;
};
/**
 * Describes the message tank.assets.v1.QuizResultRow.
 * Use `create(QuizResultRowSchema)` to create a new message.
 */
export declare const QuizResultRowSchema: GenMessage<QuizResultRow>;
/**
 * @generated from message tank.assets.v1.ListQuizResultsRequest
 */
export type ListQuizResultsRequest = Message<"tank.assets.v1.ListQuizResultsRequest"> & {
    /**
     * @generated from field: string asset_id = 1;
     */
    assetId: string;
};
/**
 * Describes the message tank.assets.v1.ListQuizResultsRequest.
 * Use `create(ListQuizResultsRequestSchema)` to create a new message.
 */
export declare const ListQuizResultsRequestSchema: GenMessage<ListQuizResultsRequest>;
/**
 * @generated from message tank.assets.v1.ListQuizResultsResponse
 */
export type ListQuizResultsResponse = Message<"tank.assets.v1.ListQuizResultsResponse"> & {
    /**
     * @generated from field: repeated tank.assets.v1.QuizResultRow rows = 1;
     */
    rows: QuizResultRow[];
    /**
     * As CSV, ready to download.
     *
     * @generated from field: string csv = 2;
     */
    csv: string;
};
/**
 * Describes the message tank.assets.v1.ListQuizResultsResponse.
 * Use `create(ListQuizResultsResponseSchema)` to create a new message.
 */
export declare const ListQuizResultsResponseSchema: GenMessage<ListQuizResultsResponse>;
/**
 * @generated from message tank.assets.v1.BrandKit
 */
export type BrandKit = Message<"tank.assets.v1.BrandKit"> & {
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
     * @generated from field: repeated string colors = 4;
     */
    colors: string[];
    /**
     * @generated from field: string heading_font = 5;
     */
    headingFont: string;
    /**
     * @generated from field: string body_font = 6;
     */
    bodyFont: string;
    /**
     * @generated from field: string logo_file_id = 7;
     */
    logoFileId: string;
    /**
     * Named styles for overlays: "callout", "lower third", …
     *
     * @generated from field: repeated tank.assets.v1.Overlay styles = 8;
     */
    styles: Overlay[];
    /**
     * @generated from field: string intro_template_id = 9;
     */
    introTemplateId: string;
    /**
     * @generated from field: string outro_template_id = 10;
     */
    outroTemplateId: string;
    /**
     * @generated from field: tank.assets.v1.CaptionStyle captions = 11;
     */
    captions?: CaptionStyle;
    /**
     * @generated from field: tank.assets.v1.Background background = 12;
     */
    background?: Background;
};
/**
 * Describes the message tank.assets.v1.BrandKit.
 * Use `create(BrandKitSchema)` to create a new message.
 */
export declare const BrandKitSchema: GenMessage<BrandKit>;
/**
 * A saved sequence to start from: an intro, an outro, a tutorial layout, a theme.
 *
 * @generated from message tank.assets.v1.Template
 */
export type Template = Message<"tank.assets.v1.Template"> & {
    /**
     * @generated from field: string id = 1;
     */
    id: string;
    /**
     * empty for TANK's own
     *
     * @generated from field: string workspace_id = 2;
     */
    workspaceId: string;
    /**
     * @generated from field: string name = 3;
     */
    name: string;
    /**
     * intro | outro | lower_third | layout | theme | project
     *
     * @generated from field: string kind = 4;
     */
    kind: string;
    /**
     * @generated from field: tank.assets.v1.Sequence sequence = 5;
     */
    sequence?: Sequence;
    /**
     * @generated from field: string poster_url = 6;
     */
    posterUrl: string;
    /**
     * Text placeholders, by overlay id, a person fills in.
     *
     * @generated from field: map<string, string> placeholders = 7;
     */
    placeholders: {
        [key: string]: string;
    };
};
/**
 * Describes the message tank.assets.v1.Template.
 * Use `create(TemplateSchema)` to create a new message.
 */
export declare const TemplateSchema: GenMessage<Template>;
/**
 * @generated from message tank.assets.v1.ListBrandKitsRequest
 */
export type ListBrandKitsRequest = Message<"tank.assets.v1.ListBrandKitsRequest"> & {
    /**
     * @generated from field: string workspace_id = 1;
     */
    workspaceId: string;
};
/**
 * Describes the message tank.assets.v1.ListBrandKitsRequest.
 * Use `create(ListBrandKitsRequestSchema)` to create a new message.
 */
export declare const ListBrandKitsRequestSchema: GenMessage<ListBrandKitsRequest>;
/**
 * @generated from message tank.assets.v1.ListBrandKitsResponse
 */
export type ListBrandKitsResponse = Message<"tank.assets.v1.ListBrandKitsResponse"> & {
    /**
     * @generated from field: repeated tank.assets.v1.BrandKit kits = 1;
     */
    kits: BrandKit[];
};
/**
 * Describes the message tank.assets.v1.ListBrandKitsResponse.
 * Use `create(ListBrandKitsResponseSchema)` to create a new message.
 */
export declare const ListBrandKitsResponseSchema: GenMessage<ListBrandKitsResponse>;
/**
 * @generated from message tank.assets.v1.SetBrandKitRequest
 */
export type SetBrandKitRequest = Message<"tank.assets.v1.SetBrandKitRequest"> & {
    /**
     * empty id makes one
     *
     * @generated from field: tank.assets.v1.BrandKit kit = 1;
     */
    kit?: BrandKit;
};
/**
 * Describes the message tank.assets.v1.SetBrandKitRequest.
 * Use `create(SetBrandKitRequestSchema)` to create a new message.
 */
export declare const SetBrandKitRequestSchema: GenMessage<SetBrandKitRequest>;
/**
 * @generated from message tank.assets.v1.SetBrandKitResponse
 */
export type SetBrandKitResponse = Message<"tank.assets.v1.SetBrandKitResponse"> & {
    /**
     * @generated from field: tank.assets.v1.BrandKit kit = 1;
     */
    kit?: BrandKit;
};
/**
 * Describes the message tank.assets.v1.SetBrandKitResponse.
 * Use `create(SetBrandKitResponseSchema)` to create a new message.
 */
export declare const SetBrandKitResponseSchema: GenMessage<SetBrandKitResponse>;
/**
 * @generated from message tank.assets.v1.DeleteBrandKitRequest
 */
export type DeleteBrandKitRequest = Message<"tank.assets.v1.DeleteBrandKitRequest"> & {
    /**
     * @generated from field: string kit_id = 1;
     */
    kitId: string;
};
/**
 * Describes the message tank.assets.v1.DeleteBrandKitRequest.
 * Use `create(DeleteBrandKitRequestSchema)` to create a new message.
 */
export declare const DeleteBrandKitRequestSchema: GenMessage<DeleteBrandKitRequest>;
/**
 * @generated from message tank.assets.v1.DeleteBrandKitResponse
 */
export type DeleteBrandKitResponse = Message<"tank.assets.v1.DeleteBrandKitResponse"> & {};
/**
 * Describes the message tank.assets.v1.DeleteBrandKitResponse.
 * Use `create(DeleteBrandKitResponseSchema)` to create a new message.
 */
export declare const DeleteBrandKitResponseSchema: GenMessage<DeleteBrandKitResponse>;
/**
 * @generated from message tank.assets.v1.ListTemplatesRequest
 */
export type ListTemplatesRequest = Message<"tank.assets.v1.ListTemplatesRequest"> & {
    /**
     * @generated from field: string workspace_id = 1;
     */
    workspaceId: string;
    /**
     * @generated from field: string kind = 2;
     */
    kind: string;
};
/**
 * Describes the message tank.assets.v1.ListTemplatesRequest.
 * Use `create(ListTemplatesRequestSchema)` to create a new message.
 */
export declare const ListTemplatesRequestSchema: GenMessage<ListTemplatesRequest>;
/**
 * @generated from message tank.assets.v1.ListTemplatesResponse
 */
export type ListTemplatesResponse = Message<"tank.assets.v1.ListTemplatesResponse"> & {
    /**
     * @generated from field: repeated tank.assets.v1.Template templates = 1;
     */
    templates: Template[];
};
/**
 * Describes the message tank.assets.v1.ListTemplatesResponse.
 * Use `create(ListTemplatesResponseSchema)` to create a new message.
 */
export declare const ListTemplatesResponseSchema: GenMessage<ListTemplatesResponse>;
/**
 * @generated from message tank.assets.v1.SaveTemplateRequest
 */
export type SaveTemplateRequest = Message<"tank.assets.v1.SaveTemplateRequest"> & {
    /**
     * @generated from field: tank.assets.v1.Template template = 1;
     */
    template?: Template;
};
/**
 * Describes the message tank.assets.v1.SaveTemplateRequest.
 * Use `create(SaveTemplateRequestSchema)` to create a new message.
 */
export declare const SaveTemplateRequestSchema: GenMessage<SaveTemplateRequest>;
/**
 * @generated from message tank.assets.v1.SaveTemplateResponse
 */
export type SaveTemplateResponse = Message<"tank.assets.v1.SaveTemplateResponse"> & {
    /**
     * @generated from field: tank.assets.v1.Template template = 1;
     */
    template?: Template;
};
/**
 * Describes the message tank.assets.v1.SaveTemplateResponse.
 * Use `create(SaveTemplateResponseSchema)` to create a new message.
 */
export declare const SaveTemplateResponseSchema: GenMessage<SaveTemplateResponse>;
/**
 * @generated from message tank.assets.v1.DeleteTemplateRequest
 */
export type DeleteTemplateRequest = Message<"tank.assets.v1.DeleteTemplateRequest"> & {
    /**
     * @generated from field: string template_id = 1;
     */
    templateId: string;
};
/**
 * Describes the message tank.assets.v1.DeleteTemplateRequest.
 * Use `create(DeleteTemplateRequestSchema)` to create a new message.
 */
export declare const DeleteTemplateRequestSchema: GenMessage<DeleteTemplateRequest>;
/**
 * @generated from message tank.assets.v1.DeleteTemplateResponse
 */
export type DeleteTemplateResponse = Message<"tank.assets.v1.DeleteTemplateResponse"> & {};
/**
 * Describes the message tank.assets.v1.DeleteTemplateResponse.
 * Use `create(DeleteTemplateResponseSchema)` to create a new message.
 */
export declare const DeleteTemplateResponseSchema: GenMessage<DeleteTemplateResponse>;
/**
 * @generated from message tank.assets.v1.StockItem
 */
export type StockItem = Message<"tank.assets.v1.StockItem"> & {
    /**
     * @generated from field: string id = 1;
     */
    id: string;
    /**
     * music | sound | video | photo | icon
     *
     * @generated from field: string kind = 2;
     */
    kind: string;
    /**
     * @generated from field: string title = 3;
     */
    title: string;
    /**
     * @generated from field: string preview_url = 4;
     */
    previewUrl: string;
    /**
     * @generated from field: int64 duration_ms = 5;
     */
    durationMs: bigint;
    /**
     * Who made it and the licence, shown as the credit.
     *
     * @generated from field: string author = 6;
     */
    author: string;
    /**
     * @generated from field: string licence = 7;
     */
    licence: string;
    /**
     * the library it came from
     *
     * @generated from field: string source = 8;
     */
    source: string;
    /**
     * @generated from field: repeated string tags = 9;
     */
    tags: string[];
};
/**
 * Describes the message tank.assets.v1.StockItem.
 * Use `create(StockItemSchema)` to create a new message.
 */
export declare const StockItemSchema: GenMessage<StockItem>;
/**
 * @generated from message tank.assets.v1.SearchStockRequest
 */
export type SearchStockRequest = Message<"tank.assets.v1.SearchStockRequest"> & {
    /**
     * @generated from field: string workspace_id = 1;
     */
    workspaceId: string;
    /**
     * @generated from field: string kind = 2;
     */
    kind: string;
    /**
     * @generated from field: string query = 3;
     */
    query: string;
    /**
     * @generated from field: int32 limit = 4;
     */
    limit: number;
    /**
     * @generated from field: string cursor = 5;
     */
    cursor: string;
};
/**
 * Describes the message tank.assets.v1.SearchStockRequest.
 * Use `create(SearchStockRequestSchema)` to create a new message.
 */
export declare const SearchStockRequestSchema: GenMessage<SearchStockRequest>;
/**
 * @generated from message tank.assets.v1.SearchStockResponse
 */
export type SearchStockResponse = Message<"tank.assets.v1.SearchStockResponse"> & {
    /**
     * @generated from field: repeated tank.assets.v1.StockItem items = 1;
     */
    items: StockItem[];
    /**
     * @generated from field: string next_cursor = 2;
     */
    nextCursor: string;
};
/**
 * Describes the message tank.assets.v1.SearchStockResponse.
 * Use `create(SearchStockResponseSchema)` to create a new message.
 */
export declare const SearchStockResponseSchema: GenMessage<SearchStockResponse>;
/**
 * Copies a stock item into the channel's Keyframe as an asset, with its credit.
 *
 * @generated from message tank.assets.v1.AddStockRequest
 */
export type AddStockRequest = Message<"tank.assets.v1.AddStockRequest"> & {
    /**
     * @generated from field: string workspace_id = 1;
     */
    workspaceId: string;
    /**
     * @generated from field: string channel_id = 2;
     */
    channelId: string;
    /**
     * @generated from field: string stock_id = 3;
     */
    stockId: string;
};
/**
 * Describes the message tank.assets.v1.AddStockRequest.
 * Use `create(AddStockRequestSchema)` to create a new message.
 */
export declare const AddStockRequestSchema: GenMessage<AddStockRequest>;
/**
 * @generated from message tank.assets.v1.AddStockResponse
 */
export type AddStockResponse = Message<"tank.assets.v1.AddStockResponse"> & {
    /**
     * @generated from field: string asset_id = 1;
     */
    assetId: string;
};
/**
 * Describes the message tank.assets.v1.AddStockResponse.
 * Use `create(AddStockResponseSchema)` to create a new message.
 */
export declare const AddStockResponseSchema: GenMessage<AddStockResponse>;
/**
 * @generated from message tank.assets.v1.MakeImageRequest
 */
export type MakeImageRequest = Message<"tank.assets.v1.MakeImageRequest"> & {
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
     * 16:9 | 9:16 | 1:1 | 4:5
     *
     * @generated from field: string aspect = 4;
     */
    aspect: string;
    /**
     * @generated from field: string brand_kit_id = 5;
     */
    brandKitId: string;
};
/**
 * Describes the message tank.assets.v1.MakeImageRequest.
 * Use `create(MakeImageRequestSchema)` to create a new message.
 */
export declare const MakeImageRequestSchema: GenMessage<MakeImageRequest>;
/**
 * @generated from message tank.assets.v1.MakeImageResponse
 */
export type MakeImageResponse = Message<"tank.assets.v1.MakeImageResponse"> & {
    /**
     * @generated from field: string asset_id = 1;
     */
    assetId: string;
};
/**
 * Describes the message tank.assets.v1.MakeImageResponse.
 * Use `create(MakeImageResponseSchema)` to create a new message.
 */
export declare const MakeImageResponseSchema: GenMessage<MakeImageResponse>;
/**
 * @generated from service tank.assets.v1.ScreenStudioService
 */
export declare const ScreenStudioService: GenService<{
    /**
     * @generated from rpc tank.assets.v1.ScreenStudioService.StartRecording
     */
    startRecording: {
        methodKind: "unary";
        input: typeof StartRecordingRequestSchema;
        output: typeof StartRecordingResponseSchema;
    };
    /**
     * @generated from rpc tank.assets.v1.ScreenStudioService.FinishRecording
     */
    finishRecording: {
        methodKind: "unary";
        input: typeof FinishRecordingRequestSchema;
        output: typeof FinishRecordingResponseSchema;
    };
    /**
     * @generated from rpc tank.assets.v1.ScreenStudioService.GetRecording
     */
    getRecording: {
        methodKind: "unary";
        input: typeof GetRecordingRequestSchema;
        output: typeof GetRecordingResponseSchema;
    };
    /**
     * @generated from rpc tank.assets.v1.ScreenStudioService.GetCursorTrack
     */
    getCursorTrack: {
        methodKind: "unary";
        input: typeof GetCursorTrackRequestSchema;
        output: typeof GetCursorTrackResponseSchema;
    };
    /**
     * @generated from rpc tank.assets.v1.ScreenStudioService.ImportSlides
     */
    importSlides: {
        methodKind: "unary";
        input: typeof ImportSlidesRequestSchema;
        output: typeof ImportSlidesResponseSchema;
    };
    /**
     * @generated from rpc tank.assets.v1.ScreenStudioService.RenderSequence
     */
    renderSequence: {
        methodKind: "unary";
        input: typeof RenderSequenceRequestSchema;
        output: typeof RenderSequenceResponseSchema;
    };
    /**
     * @generated from rpc tank.assets.v1.ScreenStudioService.ListExportPresets
     */
    listExportPresets: {
        methodKind: "unary";
        input: typeof ListExportPresetsRequestSchema;
        output: typeof ListExportPresetsResponseSchema;
    };
    /**
     * @generated from rpc tank.assets.v1.ScreenStudioService.GetWords
     */
    getWords: {
        methodKind: "unary";
        input: typeof GetWordsRequestSchema;
        output: typeof GetWordsResponseSchema;
    };
    /**
     * @generated from rpc tank.assets.v1.ScreenStudioService.EditByText
     */
    editByText: {
        methodKind: "unary";
        input: typeof EditByTextRequestSchema;
        output: typeof EditByTextResponseSchema;
    };
    /**
     * @generated from rpc tank.assets.v1.ScreenStudioService.SuggestAudio
     */
    suggestAudio: {
        methodKind: "unary";
        input: typeof SuggestAudioRequestSchema;
        output: typeof SuggestAudioResponseSchema;
    };
    /**
     * @generated from rpc tank.assets.v1.ScreenStudioService.MakeCaptions
     */
    makeCaptions: {
        methodKind: "unary";
        input: typeof MakeCaptionsRequestSchema;
        output: typeof MakeCaptionsResponseSchema;
    };
    /**
     * @generated from rpc tank.assets.v1.ScreenStudioService.WriteScript
     */
    writeScript: {
        methodKind: "unary";
        input: typeof WriteScriptRequestSchema;
        output: typeof WriteScriptResponseSchema;
    };
    /**
     * @generated from rpc tank.assets.v1.ScreenStudioService.TranslateText
     */
    translateText: {
        methodKind: "unary";
        input: typeof TranslateTextRequestSchema;
        output: typeof TranslateTextResponseSchema;
    };
    /**
     * @generated from rpc tank.assets.v1.ScreenStudioService.MakeChapters
     */
    makeChapters: {
        methodKind: "unary";
        input: typeof MakeChaptersRequestSchema;
        output: typeof MakeChaptersResponseSchema;
    };
    /**
     * @generated from rpc tank.assets.v1.ScreenStudioService.SetChapters
     */
    setChapters: {
        methodKind: "unary";
        input: typeof SetChaptersRequestSchema;
        output: typeof SetChaptersResponseSchema;
    };
    /**
     * @generated from rpc tank.assets.v1.ScreenStudioService.GetInteractivity
     */
    getInteractivity: {
        methodKind: "unary";
        input: typeof GetInteractivityRequestSchema;
        output: typeof GetInteractivityResponseSchema;
    };
    /**
     * @generated from rpc tank.assets.v1.ScreenStudioService.SetInteractivity
     */
    setInteractivity: {
        methodKind: "unary";
        input: typeof SetInteractivityRequestSchema;
        output: typeof SetInteractivityResponseSchema;
    };
    /**
     * @generated from rpc tank.assets.v1.ScreenStudioService.DraftQuiz
     */
    draftQuiz: {
        methodKind: "unary";
        input: typeof DraftQuizRequestSchema;
        output: typeof DraftQuizResponseSchema;
    };
    /**
     * @generated from rpc tank.assets.v1.ScreenStudioService.SubmitQuiz
     */
    submitQuiz: {
        methodKind: "unary";
        input: typeof SubmitQuizRequestSchema;
        output: typeof SubmitQuizResponseSchema;
    };
    /**
     * @generated from rpc tank.assets.v1.ScreenStudioService.ListQuizResults
     */
    listQuizResults: {
        methodKind: "unary";
        input: typeof ListQuizResultsRequestSchema;
        output: typeof ListQuizResultsResponseSchema;
    };
    /**
     * @generated from rpc tank.assets.v1.ScreenStudioService.ListBrandKits
     */
    listBrandKits: {
        methodKind: "unary";
        input: typeof ListBrandKitsRequestSchema;
        output: typeof ListBrandKitsResponseSchema;
    };
    /**
     * @generated from rpc tank.assets.v1.ScreenStudioService.SetBrandKit
     */
    setBrandKit: {
        methodKind: "unary";
        input: typeof SetBrandKitRequestSchema;
        output: typeof SetBrandKitResponseSchema;
    };
    /**
     * @generated from rpc tank.assets.v1.ScreenStudioService.DeleteBrandKit
     */
    deleteBrandKit: {
        methodKind: "unary";
        input: typeof DeleteBrandKitRequestSchema;
        output: typeof DeleteBrandKitResponseSchema;
    };
    /**
     * @generated from rpc tank.assets.v1.ScreenStudioService.ListTemplates
     */
    listTemplates: {
        methodKind: "unary";
        input: typeof ListTemplatesRequestSchema;
        output: typeof ListTemplatesResponseSchema;
    };
    /**
     * @generated from rpc tank.assets.v1.ScreenStudioService.SaveTemplate
     */
    saveTemplate: {
        methodKind: "unary";
        input: typeof SaveTemplateRequestSchema;
        output: typeof SaveTemplateResponseSchema;
    };
    /**
     * @generated from rpc tank.assets.v1.ScreenStudioService.DeleteTemplate
     */
    deleteTemplate: {
        methodKind: "unary";
        input: typeof DeleteTemplateRequestSchema;
        output: typeof DeleteTemplateResponseSchema;
    };
    /**
     * @generated from rpc tank.assets.v1.ScreenStudioService.SearchStock
     */
    searchStock: {
        methodKind: "unary";
        input: typeof SearchStockRequestSchema;
        output: typeof SearchStockResponseSchema;
    };
    /**
     * @generated from rpc tank.assets.v1.ScreenStudioService.AddStock
     */
    addStock: {
        methodKind: "unary";
        input: typeof AddStockRequestSchema;
        output: typeof AddStockResponseSchema;
    };
    /**
     * @generated from rpc tank.assets.v1.ScreenStudioService.MakeImage
     */
    makeImage: {
        methodKind: "unary";
        input: typeof MakeImageRequestSchema;
        output: typeof MakeImageResponseSchema;
    };
}>;

import type { GenEnum, GenFile, GenMessage, GenService } from "@bufbuild/protobuf/codegenv1";
import type { Timestamp } from "@bufbuild/protobuf/wkt";
import type { Message } from "@bufbuild/protobuf";
/**
 * Describes the file tank/guide/v1/guide.proto.
 */
export declare const file_tank_guide_v1_guide: GenFile;
/**
 * Surface is where the person is being guided.
 *
 * @generated from message tank.guide.v1.Surface
 */
export type Surface = Message<"tank.guide.v1.Surface"> & {
    /**
     * @generated from oneof tank.guide.v1.Surface.where
     */
    where: {
        /**
         * A webpage connected to a Neural conversation (tank.browse.v1.Page.id).
         *
         * @generated from field: string page_id = 1;
         */
        value: string;
        case: "pageId";
    } | {
        /**
         * An app that embeds Guide.
         *
         * @generated from field: tank.guide.v1.Embed embed = 2;
         */
        value: Embed;
        case: "embed";
    } | {
        case: undefined;
        value?: undefined;
    };
};
/**
 * Describes the message tank.guide.v1.Surface.
 * Use `create(SurfaceSchema)` to create a new message.
 */
export declare const SurfaceSchema: GenMessage<Surface>;
/**
 * Embed is one visitor on one screen of an app that embeds Guide.
 *
 * @generated from message tank.guide.v1.Embed
 */
export type Embed = Message<"tank.guide.v1.Embed"> & {
    /**
     * The published app (tank.yaml neural_app), as tank.ai.v1 names it. "tank" is TANK's own
     * web and mobile apps guiding a signed-in person on TANK's own screens: the server takes it
     * from a person's session (any other app id only from the Neural door), the person is the
     * caller, and visitor stays empty.
     *
     * @generated from field: string app_id = 1;
     */
    appId: string;
    /**
     * The app's own opaque name for its visitor: a random id it keeps for them, never an email
     * or a name. The server stores only a keyed hash of it. Empty: nothing is kept for them.
     *
     * @generated from field: string visitor = 2;
     */
    visitor: string;
    /**
     * What is on the visitor's screen now.
     *
     * @generated from field: tank.guide.v1.Outline outline = 3;
     */
    outline?: Outline;
};
/**
 * Describes the message tank.guide.v1.Embed.
 * Use `create(EmbedSchema)` to create a new message.
 */
export declare const EmbedSchema: GenMessage<Embed>;
/**
 * Outline is a screen as an embedding app reports it: what can be used and where. It carries
 * no values: not what a field holds, not what was typed.
 *
 * @generated from message tank.guide.v1.Outline
 */
export type Outline = Message<"tank.guide.v1.Outline"> & {
    /**
     * The screen's path. The server drops any query and fragment and replaces ids in the path.
     *
     * @generated from field: string path = 1;
     */
    path: string;
    /**
     * @generated from field: string title = 2;
     */
    title: string;
    /**
     * The screen's size in CSS pixels, and how far it is scrolled.
     *
     * @generated from field: int32 width = 3;
     */
    width: number;
    /**
     * @generated from field: int32 height = 4;
     */
    height: number;
    /**
     * @generated from field: int32 scroll_y = 5;
     */
    scrollY: number;
    /**
     * @generated from field: repeated tank.guide.v1.Element elements = 6;
     */
    elements: Element[];
    /**
     * The screen's headings, top to bottom.
     *
     * @generated from field: repeated string headings = 7;
     */
    headings: string[];
};
/**
 * Describes the message tank.guide.v1.Outline.
 * Use `create(OutlineSchema)` to create a new message.
 */
export declare const OutlineSchema: GenMessage<Outline>;
/**
 * Element is something on a screen a person could use.
 *
 * @generated from message tank.guide.v1.Element
 */
export type Element = Message<"tank.guide.v1.Element"> & {
    /**
     * The reporter's own number for it on this outline; Target.ref names it back.
     *
     * @generated from field: int32 ref = 1;
     */
    ref: number;
    /**
     * "link", "button", "input", "search", "select", "checkbox", "tab", "menu".
     *
     * @generated from field: string kind = 2;
     */
    kind: string;
    /**
     * Its visible or accessible name. Never a field's value.
     *
     * @generated from field: string name = 3;
     */
    name: string;
    /**
     * A link's path on the same app.
     *
     * @generated from field: string href = 4;
     */
    href: string;
    /**
     * Using it submits, saves, pays, deletes, sends or signs.
     *
     * @generated from field: bool commits = 5;
     */
    commits: boolean;
    /**
     * Where it is, in CSS pixels from the top left of the whole screen (not the viewport).
     *
     * @generated from field: double x = 6;
     */
    x: number;
    /**
     * @generated from field: double y = 7;
     */
    y: number;
    /**
     * @generated from field: double w = 8;
     */
    w: number;
    /**
     * @generated from field: double h = 9;
     */
    h: number;
    /**
     * @generated from field: bool on_screen = 10;
     */
    onScreen: boolean;
    /**
     * The app's own stable name for it (data-guide="..."), if it gave one: how a learned step
     * finds it again after the layout changes.
     *
     * @generated from field: string key = 11;
     */
    key: string;
};
/**
 * Describes the message tank.guide.v1.Element.
 * Use `create(ElementSchema)` to create a new message.
 */
export declare const ElementSchema: GenMessage<Element>;
/**
 * Task is something a person can get done on a site or app, or a place in it worth knowing.
 *
 * @generated from message tank.guide.v1.Task
 */
export type Task = Message<"tank.guide.v1.Task"> & {
    /**
     * @generated from field: string id = 1;
     */
    id: string;
    /**
     * "Send an invoice", "Change your password".
     *
     * @generated from field: string title = 2;
     */
    title: string;
    /**
     * One line on what it gets them.
     *
     * @generated from field: string detail = 3;
     */
    detail: string;
    /**
     * @generated from field: tank.guide.v1.TaskKind kind = 4;
     */
    kind: TaskKind;
    /**
     * How many steps it has taken people; 0 when nobody has walked it yet.
     *
     * @generated from field: int32 steps = 5;
     */
    steps: number;
    /**
     * People have finished this walk-through before, so its steps are known.
     *
     * @generated from field: bool learned = 6;
     */
    learned: boolean;
    /**
     * The task starts on another screen: its path on the same site.
     *
     * @generated from field: string path = 7;
     */
    path: string;
};
/**
 * Describes the message tank.guide.v1.Task.
 * Use `create(TaskSchema)` to create a new message.
 */
export declare const TaskSchema: GenMessage<Task>;
/**
 * @generated from message tank.guide.v1.ListTasksRequest
 */
export type ListTasksRequest = Message<"tank.guide.v1.ListTasksRequest"> & {
    /**
     * @generated from field: tank.guide.v1.Surface surface = 1;
     */
    surface?: Surface;
    /**
     * At most this many; 0 lets the server choose (about five).
     *
     * @generated from field: int32 limit = 2;
     */
    limit: number;
    /**
     * The workspace the person is in, which decides how involved Guide is (its default and its
     * off switch). Empty: the server uses the workspace the surface belongs to when it knows
     * one (a connected page's conversation), else the person's own choice alone.
     *
     * @generated from field: string workspace_id = 3;
     */
    workspaceId: string;
};
/**
 * Describes the message tank.guide.v1.ListTasksRequest.
 * Use `create(ListTasksRequestSchema)` to create a new message.
 */
export declare const ListTasksRequestSchema: GenMessage<ListTasksRequest>;
/**
 * @generated from message tank.guide.v1.ListTasksResponse
 */
export type ListTasksResponse = Message<"tank.guide.v1.ListTasksResponse"> & {
    /**
     * @generated from field: repeated tank.guide.v1.Task tasks = 1;
     */
    tasks: Task[];
    /**
     * The site is still being read: more may be offered on the next ask.
     *
     * @generated from field: bool reading = 2;
     */
    reading: boolean;
    /**
     * Nothing can be offered here, with the sentence to show ("I can't guide a page that asks
     * you to sign in first.").
     *
     * @generated from field: string unavailable = 3;
     */
    unavailable: string;
    /**
     * What the client does with the tasks, decided by the server from the person's involvement
     * in use and whether they have used this screen before. Clients follow it and never work
     * the rule out themselves.
     *
     * @generated from field: tank.guide.v1.Show show = 4;
     */
    show: Show;
    /**
     * This person has used this screen before (MarkSeen was called for it).
     *
     * @generated from field: bool seen_before = 5;
     */
    seenBefore: boolean;
    /**
     * Above 0: offer "Stuck?" once the person has done nothing on the screen for this many
     * seconds (INVOLVEMENT_LEAD). 0: never offer it unasked.
     *
     * @generated from field: int32 stall_seconds = 6;
     */
    stallSeconds: number;
};
/**
 * Describes the message tank.guide.v1.ListTasksResponse.
 * Use `create(ListTasksResponseSchema)` to create a new message.
 */
export declare const ListTasksResponseSchema: GenMessage<ListTasksResponse>;
/**
 * @generated from message tank.guide.v1.MarkSeenRequest
 */
export type MarkSeenRequest = Message<"tank.guide.v1.MarkSeenRequest"> & {
    /**
     * The screen: an embed with its outline's path, or a connected page as it is now.
     *
     * @generated from field: tank.guide.v1.Surface surface = 1;
     */
    surface?: Surface;
};
/**
 * Describes the message tank.guide.v1.MarkSeenRequest.
 * Use `create(MarkSeenRequestSchema)` to create a new message.
 */
export declare const MarkSeenRequestSchema: GenMessage<MarkSeenRequest>;
/**
 * @generated from message tank.guide.v1.MarkSeenResponse
 */
export type MarkSeenResponse = Message<"tank.guide.v1.MarkSeenResponse"> & {};
/**
 * Describes the message tank.guide.v1.MarkSeenResponse.
 * Use `create(MarkSeenResponseSchema)` to create a new message.
 */
export declare const MarkSeenResponseSchema: GenMessage<MarkSeenResponse>;
/**
 * @generated from message tank.guide.v1.StartGuideRequest
 */
export type StartGuideRequest = Message<"tank.guide.v1.StartGuideRequest"> & {
    /**
     * @generated from field: tank.guide.v1.Surface surface = 1;
     */
    surface?: Surface;
    /**
     * @generated from oneof tank.guide.v1.StartGuideRequest.what
     */
    what: {
        /**
         * A task from ListTasks.
         *
         * @generated from field: string task_id = 2;
         */
        value: string;
        case: "taskId";
    } | {
        /**
         * The person's own words: "how do I export this as a PDF?".
         *
         * @generated from field: string ask = 3;
         */
        value: string;
        case: "ask";
    } | {
        case: undefined;
        value?: undefined;
    };
    /**
     * Neural may take the harmless steps itself (opening a menu, following a link, scrolling)
     * and stops at the first step that is the person's. Off: the person does every step,
     * unless their own Settings.drive is on, which the server applies to every walk-through
     * they start without the client passing it here.
     *
     * @generated from field: bool drive = 4;
     */
    drive: boolean;
};
/**
 * Describes the message tank.guide.v1.StartGuideRequest.
 * Use `create(StartGuideRequestSchema)` to create a new message.
 */
export declare const StartGuideRequestSchema: GenMessage<StartGuideRequest>;
/**
 * @generated from message tank.guide.v1.StartGuideResponse
 */
export type StartGuideResponse = Message<"tank.guide.v1.StartGuideResponse"> & {
    /**
     * @generated from field: tank.guide.v1.Guide guide = 1;
     */
    guide?: Guide;
};
/**
 * Describes the message tank.guide.v1.StartGuideResponse.
 * Use `create(StartGuideResponseSchema)` to create a new message.
 */
export declare const StartGuideResponseSchema: GenMessage<StartGuideResponse>;
/**
 * @generated from message tank.guide.v1.GetGuideRequest
 */
export type GetGuideRequest = Message<"tank.guide.v1.GetGuideRequest"> & {
    /**
     * @generated from field: tank.guide.v1.Surface surface = 1;
     */
    surface?: Surface;
};
/**
 * Describes the message tank.guide.v1.GetGuideRequest.
 * Use `create(GetGuideRequestSchema)` to create a new message.
 */
export declare const GetGuideRequestSchema: GenMessage<GetGuideRequest>;
/**
 * @generated from message tank.guide.v1.GetGuideResponse
 */
export type GetGuideResponse = Message<"tank.guide.v1.GetGuideResponse"> & {
    /**
     * Absent when no walk-through is under way.
     *
     * @generated from field: tank.guide.v1.Guide guide = 1;
     */
    guide?: Guide;
};
/**
 * Describes the message tank.guide.v1.GetGuideResponse.
 * Use `create(GetGuideResponseSchema)` to create a new message.
 */
export declare const GetGuideResponseSchema: GenMessage<GetGuideResponse>;
/**
 * @generated from message tank.guide.v1.AdvanceRequest
 */
export type AdvanceRequest = Message<"tank.guide.v1.AdvanceRequest"> & {
    /**
     * @generated from field: string guide_id = 1;
     */
    guideId: string;
    /**
     * @generated from field: tank.guide.v1.Signal signal = 2;
     */
    signal: Signal;
    /**
     * What is on the screen now, from an embedding app. A connected webpage leaves it empty:
     * the server reads the page itself.
     *
     * @generated from field: tank.guide.v1.Outline outline = 3;
     */
    outline?: Outline;
    /**
     * With SIGNAL_STUCK, what the person said about it, in their words. Used for this step's
     * answer and not kept.
     *
     * @generated from field: string say = 4;
     */
    say: string;
};
/**
 * Describes the message tank.guide.v1.AdvanceRequest.
 * Use `create(AdvanceRequestSchema)` to create a new message.
 */
export declare const AdvanceRequestSchema: GenMessage<AdvanceRequest>;
/**
 * @generated from message tank.guide.v1.AdvanceResponse
 */
export type AdvanceResponse = Message<"tank.guide.v1.AdvanceResponse"> & {
    /**
     * @generated from field: tank.guide.v1.Guide guide = 1;
     */
    guide?: Guide;
};
/**
 * Describes the message tank.guide.v1.AdvanceResponse.
 * Use `create(AdvanceResponseSchema)` to create a new message.
 */
export declare const AdvanceResponseSchema: GenMessage<AdvanceResponse>;
/**
 * @generated from message tank.guide.v1.WatchGuideRequest
 */
export type WatchGuideRequest = Message<"tank.guide.v1.WatchGuideRequest"> & {
    /**
     * @generated from field: tank.guide.v1.Surface surface = 1;
     */
    surface?: Surface;
};
/**
 * Describes the message tank.guide.v1.WatchGuideRequest.
 * Use `create(WatchGuideRequestSchema)` to create a new message.
 */
export declare const WatchGuideRequestSchema: GenMessage<WatchGuideRequest>;
/**
 * @generated from message tank.guide.v1.WatchGuideResponse
 */
export type WatchGuideResponse = Message<"tank.guide.v1.WatchGuideResponse"> & {
    /**
     * The walk-through as it is now; state says whether it is still going.
     *
     * @generated from field: tank.guide.v1.Guide guide = 1;
     */
    guide?: Guide;
};
/**
 * Describes the message tank.guide.v1.WatchGuideResponse.
 * Use `create(WatchGuideResponseSchema)` to create a new message.
 */
export declare const WatchGuideResponseSchema: GenMessage<WatchGuideResponse>;
/**
 * Guide is one walk-through of one task by one person.
 *
 * @generated from message tank.guide.v1.Guide
 */
export type Guide = Message<"tank.guide.v1.Guide"> & {
    /**
     * @generated from field: string id = 1;
     */
    id: string;
    /**
     * @generated from field: string task_id = 2;
     */
    taskId: string;
    /**
     * The task's title, or the person's ask shortened.
     *
     * @generated from field: string title = 3;
     */
    title: string;
    /**
     * @generated from field: tank.guide.v1.GuideState state = 4;
     */
    state: GuideState;
    /**
     * The step to do now. Absent once the walk-through has ended.
     *
     * @generated from field: tank.guide.v1.Step step = 5;
     */
    step?: Step;
    /**
     * Steps done so far, and how many this task usually has (0 when not known yet).
     *
     * @generated from field: int32 done = 6;
     */
    done: number;
    /**
     * @generated from field: int32 total = 7;
     */
    total: number;
    /**
     * How it is being worded for this person.
     *
     * @generated from field: tank.guide.v1.Level level = 8;
     */
    level: Level;
    /**
     * The last sentence when it ended: "That's it: the invoice is sent." or why it stopped.
     *
     * @generated from field: string closing = 9;
     */
    closing: string;
    /**
     * @generated from field: google.protobuf.Timestamp started_at = 10;
     */
    startedAt?: Timestamp;
    /**
     * The connected webpage it runs on, if it does.
     *
     * @generated from field: string page_id = 11;
     */
    pageId: string;
    /**
     * @generated from field: bool drive = 12;
     */
    drive: boolean;
};
/**
 * Describes the message tank.guide.v1.Guide.
 * Use `create(GuideSchema)` to create a new message.
 */
export declare const GuideSchema: GenMessage<Guide>;
/**
 * Step is one thing for the person to do.
 *
 * @generated from message tank.guide.v1.Step
 */
export type Step = Message<"tank.guide.v1.Step"> & {
    /**
     * 1 for the first.
     *
     * @generated from field: int32 index = 1;
     */
    index: number;
    /**
     * The sentence, worded for this person: "Tap the blue Send button at the bottom."
     *
     * @generated from field: string say = 2;
     */
    say: string;
    /**
     * Two to five words for the ring: "Send".
     *
     * @generated from field: string label = 3;
     */
    label: string;
    /**
     * @generated from field: tank.guide.v1.StepAction action = 4;
     */
    action: StepAction;
    /**
     * What to use. Absent for a step with nothing to point at ("Wait for the page to load.").
     *
     * @generated from field: tank.guide.v1.Target target = 5;
     */
    target?: Target;
    /**
     * This step submits, saves, pays, deletes, sends or signs. It is always the person's, even
     * when Neural is driving.
     *
     * @generated from field: bool yours = 6;
     */
    yours: boolean;
    /**
     * For ACTION_TYPE, what belongs in the field, as a description ("your work email"). Never
     * a value.
     *
     * @generated from field: string enter = 7;
     */
    enter: string;
    /**
     * Why this step, for someone who wants to understand and not only follow. May be empty.
     *
     * @generated from field: string why = 8;
     */
    why: string;
    /**
     * People often stall here; the client may offer "Stuck?" straight away.
     *
     * @generated from field: bool hard = 9;
     */
    hard: boolean;
};
/**
 * Describes the message tank.guide.v1.Step.
 * Use `create(StepSchema)` to create a new message.
 */
export declare const StepSchema: GenMessage<Step>;
/**
 * Target is the thing a step points at.
 *
 * @generated from message tank.guide.v1.Target
 */
export type Target = Message<"tank.guide.v1.Target"> & {
    /**
     * @generated from field: string name = 1;
     */
    name: string;
    /**
     * An Element kind.
     *
     * @generated from field: string kind = 2;
     */
    kind: string;
    /**
     * Its box in CSS pixels from the top left of the whole page or screen, as a Capture's
     * targets and an Outline's elements are given.
     *
     * @generated from field: double x = 3;
     */
    x: number;
    /**
     * @generated from field: double y = 4;
     */
    y: number;
    /**
     * @generated from field: double w = 5;
     */
    w: number;
    /**
     * @generated from field: double h = 6;
     */
    h: number;
    /**
     * @generated from field: bool on_screen = 7;
     */
    onScreen: boolean;
    /**
     * An embedding app's own number for it on the outline it last sent, and its stable key if
     * it has one.
     *
     * @generated from field: int32 ref = 8;
     */
    ref: number;
    /**
     * @generated from field: string key = 9;
     */
    key: string;
};
/**
 * Describes the message tank.guide.v1.Target.
 * Use `create(TargetSchema)` to create a new message.
 */
export declare const TargetSchema: GenMessage<Target>;
/**
 * @generated from message tank.guide.v1.GetLevelRequest
 */
export type GetLevelRequest = Message<"tank.guide.v1.GetLevelRequest"> & {
    /**
     * Empty for the signed-in person. An embedding app names its visitor.
     *
     * @generated from field: tank.guide.v1.Embed embed = 1;
     */
    embed?: Embed;
};
/**
 * Describes the message tank.guide.v1.GetLevelRequest.
 * Use `create(GetLevelRequestSchema)` to create a new message.
 */
export declare const GetLevelRequestSchema: GenMessage<GetLevelRequest>;
/**
 * @generated from message tank.guide.v1.GetLevelResponse
 */
export type GetLevelResponse = Message<"tank.guide.v1.GetLevelResponse"> & {
    /**
     * @generated from field: tank.guide.v1.LevelChoice choice = 1;
     */
    choice: LevelChoice;
    /**
     * What is in use now.
     *
     * @generated from field: tank.guide.v1.Level level = 2;
     */
    level: Level;
    /**
     * Walk-throughs this person has finished.
     *
     * @generated from field: int32 finished = 3;
     */
    finished: number;
};
/**
 * Describes the message tank.guide.v1.GetLevelResponse.
 * Use `create(GetLevelResponseSchema)` to create a new message.
 */
export declare const GetLevelResponseSchema: GenMessage<GetLevelResponse>;
/**
 * @generated from message tank.guide.v1.SetLevelRequest
 */
export type SetLevelRequest = Message<"tank.guide.v1.SetLevelRequest"> & {
    /**
     * @generated from field: tank.guide.v1.LevelChoice choice = 1;
     */
    choice: LevelChoice;
    /**
     * @generated from field: tank.guide.v1.Embed embed = 2;
     */
    embed?: Embed;
};
/**
 * Describes the message tank.guide.v1.SetLevelRequest.
 * Use `create(SetLevelRequestSchema)` to create a new message.
 */
export declare const SetLevelRequestSchema: GenMessage<SetLevelRequest>;
/**
 * @generated from message tank.guide.v1.SetLevelResponse
 */
export type SetLevelResponse = Message<"tank.guide.v1.SetLevelResponse"> & {
    /**
     * @generated from field: tank.guide.v1.LevelChoice choice = 1;
     */
    choice: LevelChoice;
    /**
     * @generated from field: tank.guide.v1.Level level = 2;
     */
    level: Level;
};
/**
 * Describes the message tank.guide.v1.SetLevelResponse.
 * Use `create(SetLevelResponseSchema)` to create a new message.
 */
export declare const SetLevelResponseSchema: GenMessage<SetLevelResponse>;
/**
 * Settings is how involved Guide gets for one person. The person's own choices are theirs
 * everywhere; what is in use depends on the workspace they are in.
 *
 * @generated from message tank.guide.v1.Settings
 */
export type Settings = Message<"tank.guide.v1.Settings"> & {
    /**
     * The person's own choice. Unspecified: they follow the workspace's default.
     *
     * @generated from field: tank.guide.v1.Involvement involvement = 1;
     */
    involvement: Involvement;
    /**
     * "Do the easy steps for me": Guide takes the harmless steps of a walk-through itself
     * (opening a menu, following a link, scrolling) and stops at the first step that is the
     * person's. It never sends, pays, signs or deletes (Step.yours).
     *
     * @generated from field: bool drive = 2;
     */
    drive: boolean;
    /**
     * What is in use now, never unspecified: OFF when workspace_off, else the person's choice,
     * else the workspace's default, else OFF. Set by the server only.
     *
     * @generated from field: tank.guide.v1.Involvement effective = 3;
     */
    effective: Involvement;
    /**
     * The workspace's default for its members, never unspecified (OFF when the workspace
     * has not chosen). Set by the server only.
     *
     * @generated from field: tank.guide.v1.Involvement workspace_default = 4;
     */
    workspaceDefault: Involvement;
    /**
     * An admin turned Guide off for the whole workspace. It wins over every choice here: the
     * client shows the settings disabled with a sentence saying so. Set by the server only.
     *
     * @generated from field: bool workspace_off = 5;
     */
    workspaceOff: boolean;
    /**
     * How Guide words things for this person: what GetLevel answers. Changed with SetLevel.
     * Set by the server only.
     *
     * @generated from field: tank.guide.v1.LevelChoice level_choice = 6;
     */
    levelChoice: LevelChoice;
    /**
     * @generated from field: tank.guide.v1.Level level = 7;
     */
    level: Level;
};
/**
 * Describes the message tank.guide.v1.Settings.
 * Use `create(SettingsSchema)` to create a new message.
 */
export declare const SettingsSchema: GenMessage<Settings>;
/**
 * @generated from message tank.guide.v1.GetSettingsRequest
 */
export type GetSettingsRequest = Message<"tank.guide.v1.GetSettingsRequest"> & {
    /**
     * The workspace the person is in. Empty: no workspace default or off switch applies, and
     * effective is the person's own choice, or OFF.
     *
     * @generated from field: string workspace_id = 1;
     */
    workspaceId: string;
    /**
     * Empty for the signed-in person. An embedding app names its visitor, as in GetLevel.
     *
     * @generated from field: tank.guide.v1.Embed embed = 2;
     */
    embed?: Embed;
};
/**
 * Describes the message tank.guide.v1.GetSettingsRequest.
 * Use `create(GetSettingsRequestSchema)` to create a new message.
 */
export declare const GetSettingsRequestSchema: GenMessage<GetSettingsRequest>;
/**
 * @generated from message tank.guide.v1.GetSettingsResponse
 */
export type GetSettingsResponse = Message<"tank.guide.v1.GetSettingsResponse"> & {
    /**
     * @generated from field: tank.guide.v1.Settings settings = 1;
     */
    settings?: Settings;
};
/**
 * Describes the message tank.guide.v1.GetSettingsResponse.
 * Use `create(GetSettingsResponseSchema)` to create a new message.
 */
export declare const GetSettingsResponseSchema: GenMessage<GetSettingsResponse>;
/**
 * @generated from message tank.guide.v1.SetSettingsRequest
 */
export type SetSettingsRequest = Message<"tank.guide.v1.SetSettingsRequest"> & {
    /**
     * The workspace the answer's effective values are worked out for. The choices themselves
     * are the person's and are not kept per workspace.
     *
     * @generated from field: string workspace_id = 1;
     */
    workspaceId: string;
    /**
     * @generated from field: tank.guide.v1.Embed embed = 2;
     */
    embed?: Embed;
    /**
     * Each is changed only when present, so one can be set without the other. An involvement
     * present and unspecified goes back to following the workspace's default.
     *
     * @generated from field: optional tank.guide.v1.Involvement involvement = 3;
     */
    involvement?: Involvement;
    /**
     * @generated from field: optional bool drive = 4;
     */
    drive?: boolean;
};
/**
 * Describes the message tank.guide.v1.SetSettingsRequest.
 * Use `create(SetSettingsRequestSchema)` to create a new message.
 */
export declare const SetSettingsRequestSchema: GenMessage<SetSettingsRequest>;
/**
 * @generated from message tank.guide.v1.SetSettingsResponse
 */
export type SetSettingsResponse = Message<"tank.guide.v1.SetSettingsResponse"> & {
    /**
     * @generated from field: tank.guide.v1.Settings settings = 1;
     */
    settings?: Settings;
};
/**
 * Describes the message tank.guide.v1.SetSettingsResponse.
 * Use `create(SetSettingsResponseSchema)` to create a new message.
 */
export declare const SetSettingsResponseSchema: GenMessage<SetSettingsResponse>;
/**
 * WorkspaceSettings is what a workspace's admins decide about Guide for everyone in it.
 *
 * @generated from message tank.guide.v1.WorkspaceSettings
 */
export type WorkspaceSettings = Message<"tank.guide.v1.WorkspaceSettings"> & {
    /**
     * What a member gets until they choose for themselves. Unspecified means OFF.
     *
     * @generated from field: tank.guide.v1.Involvement default_involvement = 1;
     */
    defaultInvolvement: Involvement;
    /**
     * Guide is off for everyone in the workspace, whatever they chose.
     *
     * @generated from field: bool off = 2;
     */
    off: boolean;
};
/**
 * Describes the message tank.guide.v1.WorkspaceSettings.
 * Use `create(WorkspaceSettingsSchema)` to create a new message.
 */
export declare const WorkspaceSettingsSchema: GenMessage<WorkspaceSettings>;
/**
 * @generated from message tank.guide.v1.GetWorkspaceSettingsRequest
 */
export type GetWorkspaceSettingsRequest = Message<"tank.guide.v1.GetWorkspaceSettingsRequest"> & {
    /**
     * @generated from field: string workspace_id = 1;
     */
    workspaceId: string;
};
/**
 * Describes the message tank.guide.v1.GetWorkspaceSettingsRequest.
 * Use `create(GetWorkspaceSettingsRequestSchema)` to create a new message.
 */
export declare const GetWorkspaceSettingsRequestSchema: GenMessage<GetWorkspaceSettingsRequest>;
/**
 * @generated from message tank.guide.v1.GetWorkspaceSettingsResponse
 */
export type GetWorkspaceSettingsResponse = Message<"tank.guide.v1.GetWorkspaceSettingsResponse"> & {
    /**
     * @generated from field: tank.guide.v1.WorkspaceSettings settings = 1;
     */
    settings?: WorkspaceSettings;
};
/**
 * Describes the message tank.guide.v1.GetWorkspaceSettingsResponse.
 * Use `create(GetWorkspaceSettingsResponseSchema)` to create a new message.
 */
export declare const GetWorkspaceSettingsResponseSchema: GenMessage<GetWorkspaceSettingsResponse>;
/**
 * @generated from message tank.guide.v1.SetWorkspaceSettingsRequest
 */
export type SetWorkspaceSettingsRequest = Message<"tank.guide.v1.SetWorkspaceSettingsRequest"> & {
    /**
     * @generated from field: string workspace_id = 1;
     */
    workspaceId: string;
    /**
     * Each is changed only when present.
     *
     * @generated from field: optional tank.guide.v1.Involvement default_involvement = 2;
     */
    defaultInvolvement?: Involvement;
    /**
     * @generated from field: optional bool off = 3;
     */
    off?: boolean;
};
/**
 * Describes the message tank.guide.v1.SetWorkspaceSettingsRequest.
 * Use `create(SetWorkspaceSettingsRequestSchema)` to create a new message.
 */
export declare const SetWorkspaceSettingsRequestSchema: GenMessage<SetWorkspaceSettingsRequest>;
/**
 * @generated from message tank.guide.v1.SetWorkspaceSettingsResponse
 */
export type SetWorkspaceSettingsResponse = Message<"tank.guide.v1.SetWorkspaceSettingsResponse"> & {
    /**
     * @generated from field: tank.guide.v1.WorkspaceSettings settings = 1;
     */
    settings?: WorkspaceSettings;
};
/**
 * Describes the message tank.guide.v1.SetWorkspaceSettingsResponse.
 * Use `create(SetWorkspaceSettingsResponseSchema)` to create a new message.
 */
export declare const SetWorkspaceSettingsResponseSchema: GenMessage<SetWorkspaceSettingsResponse>;
/**
 * @generated from message tank.guide.v1.GetMapRequest
 */
export type GetMapRequest = Message<"tank.guide.v1.GetMapRequest"> & {
    /**
     * @generated from oneof tank.guide.v1.GetMapRequest.of
     */
    of: {
        /**
         * A site, by host: "app.example.com".
         *
         * @generated from field: string host = 1;
         */
        value: string;
        case: "host";
    } | {
        /**
         * An embedding app. Its makers only.
         *
         * @generated from field: string app_id = 2;
         */
        value: string;
        case: "appId";
    } | {
        case: undefined;
        value?: undefined;
    };
};
/**
 * Describes the message tank.guide.v1.GetMapRequest.
 * Use `create(GetMapRequestSchema)` to create a new message.
 */
export declare const GetMapRequestSchema: GenMessage<GetMapRequest>;
/**
 * @generated from message tank.guide.v1.GetMapResponse
 */
export type GetMapResponse = Message<"tank.guide.v1.GetMapResponse"> & {
    /**
     * @generated from field: tank.guide.v1.GuideMap map = 1;
     */
    map?: GuideMap;
};
/**
 * Describes the message tank.guide.v1.GetMapResponse.
 * Use `create(GetMapResponseSchema)` to create a new message.
 */
export declare const GetMapResponseSchema: GenMessage<GetMapResponse>;
/**
 * GuideMap is what Guide has learned about one site or app. Counts and wording only: nothing
 * in it came from what a person typed, and no address in it carries a query or an id.
 *
 * @generated from message tank.guide.v1.GuideMap
 */
export type GuideMap = Message<"tank.guide.v1.GuideMap"> & {
    /**
     * @generated from field: string host = 1;
     */
    host: string;
    /**
     * @generated from field: string app_id = 2;
     */
    appId: string;
    /**
     * @generated from field: repeated tank.guide.v1.MapTask tasks = 3;
     */
    tasks: MapTask[];
    /**
     * People guided here, and walk-throughs finished.
     *
     * @generated from field: int32 people = 4;
     */
    people: number;
    /**
     * @generated from field: int32 finished = 5;
     */
    finished: number;
    /**
     * @generated from field: google.protobuf.Timestamp updated_at = 6;
     */
    updatedAt?: Timestamp;
};
/**
 * Describes the message tank.guide.v1.GuideMap.
 * Use `create(GuideMapSchema)` to create a new message.
 */
export declare const GuideMapSchema: GenMessage<GuideMap>;
/**
 * @generated from message tank.guide.v1.MapTask
 */
export type MapTask = Message<"tank.guide.v1.MapTask"> & {
    /**
     * @generated from field: tank.guide.v1.Task task = 1;
     */
    task?: Task;
    /**
     * @generated from field: int32 starts = 2;
     */
    starts: number;
    /**
     * @generated from field: int32 completions = 3;
     */
    completions: number;
    /**
     * @generated from field: repeated tank.guide.v1.MapStep steps = 4;
     */
    steps: MapStep[];
    /**
     * Where it came from: "read" (the site's own pages), "declared" (the app said so),
     * "asked" (a person's words), "learned" (walked through).
     *
     * @generated from field: string source = 5;
     */
    source: string;
};
/**
 * Describes the message tank.guide.v1.MapTask.
 * Use `create(MapTaskSchema)` to create a new message.
 */
export declare const MapTaskSchema: GenMessage<MapTask>;
/**
 * @generated from message tank.guide.v1.MapStep
 */
export type MapStep = Message<"tank.guide.v1.MapStep"> & {
    /**
     * @generated from field: int32 index = 1;
     */
    index: number;
    /**
     * The path the step happens on, ids replaced: "/invoices/:id".
     *
     * @generated from field: string path = 2;
     */
    path: string;
    /**
     * @generated from field: tank.guide.v1.StepAction action = 3;
     */
    action: StepAction;
    /**
     * @generated from field: string target_name = 4;
     */
    targetName: string;
    /**
     * @generated from field: string target_kind = 5;
     */
    targetKind: string;
    /**
     * @generated from field: string target_key = 6;
     */
    targetKey: string;
    /**
     * @generated from field: bool yours = 7;
     */
    yours: boolean;
    /**
     * How often it was shown, finished, stalled on ("stuck" or a long wait) and left at.
     *
     * @generated from field: int32 reached = 8;
     */
    reached: number;
    /**
     * @generated from field: int32 finished = 9;
     */
    finished: number;
    /**
     * @generated from field: int32 stalls = 10;
     */
    stalls: number;
    /**
     * @generated from field: int32 left = 11;
     */
    left: number;
};
/**
 * Describes the message tank.guide.v1.MapStep.
 * Use `create(MapStepSchema)` to create a new message.
 */
export declare const MapStepSchema: GenMessage<MapStep>;
/**
 * @generated from message tank.guide.v1.DescribeAppRequest
 */
export type DescribeAppRequest = Message<"tank.guide.v1.DescribeAppRequest"> & {
    /**
     * @generated from field: string app_id = 1;
     */
    appId: string;
    /**
     * The app's screens and what each is for, from its tank.yaml (neural_app.guide) or its
     * routes.
     *
     * @generated from field: repeated tank.guide.v1.Screen screens = 2;
     */
    screens: Screen[];
    /**
     * Tasks its makers want offered, in their words. Guide still learns the steps.
     *
     * @generated from field: repeated tank.guide.v1.DeclaredTask tasks = 3;
     */
    tasks: DeclaredTask[];
};
/**
 * Describes the message tank.guide.v1.DescribeAppRequest.
 * Use `create(DescribeAppRequestSchema)` to create a new message.
 */
export declare const DescribeAppRequestSchema: GenMessage<DescribeAppRequest>;
/**
 * @generated from message tank.guide.v1.Screen
 */
export type Screen = Message<"tank.guide.v1.Screen"> & {
    /**
     * "/invoices/:id".
     *
     * @generated from field: string path = 1;
     */
    path: string;
    /**
     * @generated from field: string name = 2;
     */
    name: string;
    /**
     * @generated from field: string about = 3;
     */
    about: string;
};
/**
 * Describes the message tank.guide.v1.Screen.
 * Use `create(ScreenSchema)` to create a new message.
 */
export declare const ScreenSchema: GenMessage<Screen>;
/**
 * @generated from message tank.guide.v1.DeclaredTask
 */
export type DeclaredTask = Message<"tank.guide.v1.DeclaredTask"> & {
    /**
     * @generated from field: string title = 1;
     */
    title: string;
    /**
     * @generated from field: string detail = 2;
     */
    detail: string;
    /**
     * The screen it starts on.
     *
     * @generated from field: string path = 3;
     */
    path: string;
};
/**
 * Describes the message tank.guide.v1.DeclaredTask.
 * Use `create(DeclaredTaskSchema)` to create a new message.
 */
export declare const DeclaredTaskSchema: GenMessage<DeclaredTask>;
/**
 * @generated from message tank.guide.v1.DescribeAppResponse
 */
export type DescribeAppResponse = Message<"tank.guide.v1.DescribeAppResponse"> & {
    /**
     * How many screens and tasks were taken.
     *
     * @generated from field: int32 screens = 1;
     */
    screens: number;
    /**
     * @generated from field: int32 tasks = 2;
     */
    tasks: number;
};
/**
 * Describes the message tank.guide.v1.DescribeAppResponse.
 * Use `create(DescribeAppResponseSchema)` to create a new message.
 */
export declare const DescribeAppResponseSchema: GenMessage<DescribeAppResponse>;
/**
 * @generated from enum tank.guide.v1.TaskKind
 */
export declare enum TaskKind {
    /**
     * @generated from enum value: TASK_KIND_UNSPECIFIED = 0;
     */
    UNSPECIFIED = 0,
    /**
     * Something to get done, in steps.
     *
     * @generated from enum value: TASK_KIND_TASK = 1;
     */
    TASK = 1,
    /**
     * Somewhere to go: one step.
     *
     * @generated from enum value: TASK_KIND_PLACE = 2;
     */
    PLACE = 2,
    /**
     * A feature of this screen worth pointing out.
     *
     * @generated from enum value: TASK_KIND_FEATURE = 3;
     */
    FEATURE = 3
}
/**
 * Describes the enum tank.guide.v1.TaskKind.
 */
export declare const TaskKindSchema: GenEnum<TaskKind>;
/**
 * Show is what a client does with a ListTasksResponse.
 *
 * @generated from enum tank.guide.v1.Show
 */
export declare enum Show {
    /**
     * A server from before involvement existed: show the tasks as the client always has.
     *
     * @generated from enum value: SHOW_UNSPECIFIED = 0;
     */
    UNSPECIFIED = 0,
    /**
     * Show nothing of Guide here, not even a way to open it. Guide is off for this person or
     * their workspace, and tasks is empty.
     *
     * @generated from enum value: SHOW_HIDDEN = 1;
     */
    HIDDEN = 1,
    /**
     * Keep the tasks out of sight until the person opens Guide (the help button, or asking
     * Neural how to do something).
     *
     * @generated from enum value: SHOW_ON_ASK = 2;
     */
    ON_ASK = 2,
    /**
     * Show the "What you can do here" row unprompted. Call MarkSeen once the person starts a
     * task, closes the row or leaves the screen.
     *
     * @generated from enum value: SHOW_ROW = 3;
     */
    ROW = 3,
    /**
     * Show the row and offer a walk-through of the screen. MarkSeen as for SHOW_ROW.
     *
     * @generated from enum value: SHOW_LEAD = 4;
     */
    LEAD = 4
}
/**
 * Describes the enum tank.guide.v1.Show.
 */
export declare const ShowSchema: GenEnum<Show>;
/**
 * @generated from enum tank.guide.v1.Signal
 */
export declare enum Signal {
    /**
     * @generated from enum value: SIGNAL_UNSPECIFIED = 0;
     */
    UNSPECIFIED = 0,
    /**
     * The screen changed (an embedding app reports this after each navigation or click).
     *
     * @generated from enum value: SIGNAL_MOVED = 1;
     */
    MOVED = 1,
    /**
     * "I did it": move on even if the server saw no change.
     *
     * @generated from enum value: SIGNAL_DONE = 2;
     */
    DONE = 2,
    /**
     * "I'm stuck": say the step another way, smaller.
     *
     * @generated from enum value: SIGNAL_STUCK = 3;
     */
    STUCK = 3,
    /**
     * Back to the step before.
     *
     * @generated from enum value: SIGNAL_BACK = 4;
     */
    BACK = 4,
    /**
     * Leave this step out.
     *
     * @generated from enum value: SIGNAL_SKIP = 5;
     */
    SKIP = 5,
    /**
     * End the walk-through.
     *
     * @generated from enum value: SIGNAL_STOP = 6;
     */
    STOP = 6
}
/**
 * Describes the enum tank.guide.v1.Signal.
 */
export declare const SignalSchema: GenEnum<Signal>;
/**
 * @generated from enum tank.guide.v1.GuideState
 */
export declare enum GuideState {
    /**
     * @generated from enum value: GUIDE_STATE_UNSPECIFIED = 0;
     */
    UNSPECIFIED = 0,
    /**
     * Working out the next step.
     *
     * @generated from enum value: GUIDE_STATE_THINKING = 1;
     */
    THINKING = 1,
    /**
     * A step is shown and the person has not done it yet.
     *
     * @generated from enum value: GUIDE_STATE_WAITING = 2;
     */
    WAITING = 2,
    /**
     * @generated from enum value: GUIDE_STATE_DONE = 3;
     */
    DONE = 3,
    /**
     * The person stopped it.
     *
     * @generated from enum value: GUIDE_STATE_STOPPED = 4;
     */
    STOPPED = 4,
    /**
     * Neural could not find the way: the closing says so plainly.
     *
     * @generated from enum value: GUIDE_STATE_LOST = 5;
     */
    LOST = 5
}
/**
 * Describes the enum tank.guide.v1.GuideState.
 */
export declare const GuideStateSchema: GenEnum<GuideState>;
/**
 * @generated from enum tank.guide.v1.StepAction
 */
export declare enum StepAction {
    /**
     * @generated from enum value: STEP_ACTION_UNSPECIFIED = 0;
     */
    UNSPECIFIED = 0,
    /**
     * @generated from enum value: STEP_ACTION_TAP = 1;
     */
    TAP = 1,
    /**
     * @generated from enum value: STEP_ACTION_TYPE = 2;
     */
    TYPE = 2,
    /**
     * @generated from enum value: STEP_ACTION_CHOOSE = 3;
     */
    CHOOSE = 3,
    /**
     * @generated from enum value: STEP_ACTION_SCROLL = 4;
     */
    SCROLL = 4,
    /**
     * Only look: this is where it is.
     *
     * @generated from enum value: STEP_ACTION_LOOK = 5;
     */
    LOOK = 5,
    /**
     * @generated from enum value: STEP_ACTION_WAIT = 6;
     */
    WAIT = 6
}
/**
 * Describes the enum tank.guide.v1.StepAction.
 */
export declare const StepActionSchema: GenEnum<StepAction>;
/**
 * Level is how much a person is assumed to know already, which shapes the words and the size
 * of a step. It never changes what is true, only how it is said.
 *
 * @generated from enum tank.guide.v1.Level
 */
export declare enum Level {
    /**
     * @generated from enum value: LEVEL_UNSPECIFIED = 0;
     */
    UNSPECIFIED = 0,
    /**
     * Small steps, everyday words, where things are and what they look like.
     *
     * @generated from enum value: LEVEL_SIMPLER = 1;
     */
    SIMPLER = 1,
    /**
     * @generated from enum value: LEVEL_STANDARD = 2;
     */
    STANDARD = 2,
    /**
     * Short, with the proper names and shortcuts.
     *
     * @generated from enum value: LEVEL_EXPERT = 3;
     */
    EXPERT = 3
}
/**
 * Describes the enum tank.guide.v1.Level.
 */
export declare const LevelSchema: GenEnum<Level>;
/**
 * @generated from enum tank.guide.v1.LevelChoice
 */
export declare enum LevelChoice {
    /**
     * @generated from enum value: LEVEL_CHOICE_UNSPECIFIED = 0;
     */
    UNSPECIFIED = 0,
    /**
     * Neural works it out from how the person gets on, and keeps adjusting.
     *
     * @generated from enum value: LEVEL_CHOICE_AUTO = 1;
     */
    AUTO = 1,
    /**
     * @generated from enum value: LEVEL_CHOICE_SIMPLER = 2;
     */
    SIMPLER = 2,
    /**
     * @generated from enum value: LEVEL_CHOICE_STANDARD = 3;
     */
    STANDARD = 3,
    /**
     * @generated from enum value: LEVEL_CHOICE_EXPERT = 4;
     */
    EXPERT = 4
}
/**
 * Describes the enum tank.guide.v1.LevelChoice.
 */
export declare const LevelChoiceSchema: GenEnum<LevelChoice>;
/**
 * Involvement is how much of Guide a person sees without asking for it.
 *
 * @generated from enum tank.guide.v1.Involvement
 */
export declare enum Involvement {
    /**
     * As a person's own choice: follow the workspace's default.
     *
     * @generated from enum value: INVOLVEMENT_UNSPECIFIED = 0;
     */
    UNSPECIFIED = 0,
    /**
     * Nothing of Guide is shown anywhere. What everyone gets until they, or their workspace,
     * choose otherwise: Guide is off until someone turns it on (Robby, 2026-12-01).
     *
     * @generated from enum value: INVOLVEMENT_OFF = 1;
     */
    OFF = 1,
    /**
     * "When I ask": hidden until the person opens it (the help button, or asking Neural how to
     * do something).
     *
     * @generated from enum value: INVOLVEMENT_ASK = 2;
     */
    ASK = 2,
    /**
     * The "What you can do here" row appears on screens the person has not used before, then
     * gets out of the way.
     *
     * @generated from enum value: INVOLVEMENT_SUGGEST = 3;
     */
    SUGGEST = 3,
    /**
     * Offers a walk-through on the first visit to a screen, and offers "Stuck?" when the
     * person stalls.
     *
     * @generated from enum value: INVOLVEMENT_LEAD = 4;
     */
    LEAD = 4
}
/**
 * Describes the enum tank.guide.v1.Involvement.
 */
export declare const InvolvementSchema: GenEnum<Involvement>;
/**
 * Guide (Robby, 2026-11-30): Neural onboards anyone to any application, whether or not TANK
 * helped build it. Add a webpage to Neural and it says what can be done there, walks the
 * person through a task one step at a time by pointing at the thing to use, learns from every
 * walk-through, and words each step for the person in front of it.
 *
 * Two surfaces, one service:
 *   - a webpage connected to a Neural conversation (tank.browse.v1): TANK's browser holds the
 *     page, so TANK reads what is on it and rings the step on the picture the person sees;
 *   - an app that embeds Guide through the agentic development kit: the app's own page
 *     reports what is on its screen (names, kinds and boxes; never what was typed) and draws
 *     the ring itself.
 *
 * Rules that hold on both:
 *   - The person does the step. Neural points and explains; it never signs in, saves, submits,
 *     buys, deletes, sends or signs, and the server decides that from the element, not from
 *     the model (Step.yours).
 *   - What is learned about a site (GuideMap) holds no personal data: no typed text, no
 *     address beyond a path with its ids replaced, nobody's name. It is shared by everyone who
 *     is guided on that site.
 *   - What is learned about a person (Level) stays with the person and never enters a map.
 *   - Every model call is TANK Neural's own.
 *
 * @generated from service tank.guide.v1.GuideService
 */
export declare const GuideService: GenService<{
    /**
     * What can be done here: a few tasks and places for the surface as it is now. Computed by
     * the server from the site's read pages, its map and what is on the screen, and kept per
     * site, so the second person to ask gets it at once.
     *
     * @generated from rpc tank.guide.v1.GuideService.ListTasks
     */
    listTasks: {
        methodKind: "unary";
        input: typeof ListTasksRequestSchema;
        output: typeof ListTasksResponseSchema;
    };
    /**
     * Start walking through a task: one from ListTasks, or the person's own words.
     *
     * @generated from rpc tank.guide.v1.GuideService.StartGuide
     */
    startGuide: {
        methodKind: "unary";
        input: typeof StartGuideRequestSchema;
        output: typeof StartGuideResponseSchema;
    };
    /**
     * The walk-through under way on a surface, if any.
     *
     * @generated from rpc tank.guide.v1.GuideService.GetGuide
     */
    getGuide: {
        methodKind: "unary";
        input: typeof GetGuideRequestSchema;
        output: typeof GetGuideResponseSchema;
    };
    /**
     * The person moved, or said something about the step: done it, stuck, go back, skip, stop.
     * On a connected webpage the server also moves the guide on by itself when the page changes.
     *
     * @generated from rpc tank.guide.v1.GuideService.Advance
     */
    advance: {
        methodKind: "unary";
        input: typeof AdvanceRequestSchema;
        output: typeof AdvanceResponseSchema;
    };
    /**
     * The walk-through as it moves: every new step, and its end.
     *
     * @generated from rpc tank.guide.v1.GuideService.WatchGuide
     */
    watchGuide: {
        methodKind: "server_streaming";
        input: typeof WatchGuideRequestSchema;
        output: typeof WatchGuideResponseSchema;
    };
    /**
     * How Neural words things for this person, and their own choice of it.
     *
     * @generated from rpc tank.guide.v1.GuideService.GetLevel
     */
    getLevel: {
        methodKind: "unary";
        input: typeof GetLevelRequestSchema;
        output: typeof GetLevelResponseSchema;
    };
    /**
     * @generated from rpc tank.guide.v1.GuideService.SetLevel
     */
    setLevel: {
        methodKind: "unary";
        input: typeof SetLevelRequestSchema;
        output: typeof SetLevelResponseSchema;
    };
    /**
     * How involved Guide gets for this person (Robby, 2026-12-01): their own choice, whether
     * Guide may take the easy steps, and what is in use now once the workspace's default and its
     * off switch are counted. One call feeds the whole settings screen, wording level included.
     *
     * @generated from rpc tank.guide.v1.GuideService.GetSettings
     */
    getSettings: {
        methodKind: "unary";
        input: typeof GetSettingsRequestSchema;
        output: typeof GetSettingsResponseSchema;
    };
    /**
     * @generated from rpc tank.guide.v1.GuideService.SetSettings
     */
    setSettings: {
        methodKind: "unary";
        input: typeof SetSettingsRequestSchema;
        output: typeof SetSettingsResponseSchema;
    };
    /**
     * A workspace's own Guide settings: the default for its members and the off switch for
     * everyone in it. Admins and owners of the workspace only, for both: the server refuses
     * anyone else with permission_denied. A member reads what applies to them from GetSettings.
     *
     * @generated from rpc tank.guide.v1.GuideService.GetWorkspaceSettings
     */
    getWorkspaceSettings: {
        methodKind: "unary";
        input: typeof GetWorkspaceSettingsRequestSchema;
        output: typeof GetWorkspaceSettingsResponseSchema;
    };
    /**
     * @generated from rpc tank.guide.v1.GuideService.SetWorkspaceSettings
     */
    setWorkspaceSettings: {
        methodKind: "unary";
        input: typeof SetWorkspaceSettingsRequestSchema;
        output: typeof SetWorkspaceSettingsResponseSchema;
    };
    /**
     * The person has now used this screen: they started a task from the row, closed the row,
     * or left the screen after it was shown. The server remembers the screen (its path with ids
     * replaced, never a query) for this person, and the next ListTasks there answers
     * seen_before, so the row no longer shows unprompted. Safe to call more than once.
     *
     * @generated from rpc tank.guide.v1.GuideService.MarkSeen
     */
    markSeen: {
        methodKind: "unary";
        input: typeof MarkSeenRequestSchema;
        output: typeof MarkSeenResponseSchema;
    };
    /**
     * What Guide has learned about a site or an app: its tasks, their steps, and how often each
     * step was reached, finished and stalled on. Counts only.
     *
     * @generated from rpc tank.guide.v1.GuideService.GetMap
     */
    getMap: {
        methodKind: "unary";
        input: typeof GetMapRequestSchema;
        output: typeof GetMapResponseSchema;
    };
    /**
     * An embedding app says what it is made of (its screens and what each is for), so its tasks
     * do not have to be discovered. Called by the app's server with its Neural app credentials.
     *
     * @generated from rpc tank.guide.v1.GuideService.DescribeApp
     */
    describeApp: {
        methodKind: "unary";
        input: typeof DescribeAppRequestSchema;
        output: typeof DescribeAppResponseSchema;
    };
}>;

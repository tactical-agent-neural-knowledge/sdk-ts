import { type Guide, Involvement, LevelChoice, type Outline, type Settings, type Step, type Surface, type Target, type WorkspaceSettings } from "../contracts/tank/guide/v1/guide_pb.js";
import type { TankClient } from "./client.js";
export declare const GUIDE_WORDS: {
    /** Above the tasks offered for a connected page. */
    readonly tasksTitle: "What you can do here";
    /** Under the tasks while the site is still being read. */
    readonly reading: "Still reading this site. More soon.";
    /** Nothing can be offered and the server gave no sentence of its own. */
    readonly none: "I can't guide this page yet.";
    /** A walk-through's progress: "Step 2 of 5", or "Step 2" while the length is not known. */
    readonly step: (n: number, total: number) => string;
    /** The walk-through reached its end and the server gave no closing of its own. */
    readonly done: "That's it. You're done.";
    readonly stopped: "Stopped. Ask me anytime to pick it up again.";
    readonly lost: "I couldn't find the next step on this page.";
    /** A step that submits, saves, pays, deletes, sends or signs. */
    readonly yours: (name: string) => string;
    /** A step people often stall on. */
    readonly hard: "People often get stuck here.";
    /** The step's target is further down the page. */
    readonly scroll: "Scroll down a little.";
    readonly stuck: "Stuck";
    readonly back: "Back";
    readonly skip: "Skip";
    readonly stop: "Stop";
    /** Brings the ringed thing back into view. */
    readonly show: "Show me";
    /** Neural takes the harmless steps itself. */
    readonly drive: "Do the easy steps for me";
    /** Settings: how steps are worded. */
    readonly levelTitle: "How Neural explains things";
    readonly levelAuto: "Automatic: Neural adjusts as you go";
    readonly levelSimpler: "Simpler: smaller steps, everyday words";
    readonly levelStandard: "Standard";
    readonly levelExpert: "Expert: short, with the proper names";
    /** Settings: how much of Guide a person sees without asking. Proposed 2026-12-01. */
    readonly involvementTitle: "How involved Guide gets";
    readonly involvementOff: "Off";
    readonly involvementOffLine: "Nothing is shown anywhere.";
    readonly involvementAsk: "When I ask";
    readonly involvementAskLine: "Hidden until you open it or ask Neural how to do something.";
    readonly involvementSuggest: "Suggest";
    readonly involvementSuggestLine: "Shows what you can do on screens you haven't used before, then gets out of the way.";
    readonly involvementLead: "Lead";
    readonly involvementLeadLine: "Offers a walk-through the first time you open a screen, and offers help when you stall.";
    /** Under the drive toggle. */
    readonly driveLine: "Guide never sends, pays, signs or deletes for you.";
    /** Workspace settings, for its admins. */
    readonly workspaceTitle: "Guide for this workspace";
    readonly workspaceDefault: "Default for members";
    readonly workspaceOff: "Turn Guide off for everyone";
    /** What a member reads in their own settings when an admin turned it off. */
    readonly workspaceIsOff: "Guide is off for this workspace.";
};
/** The app id of TANK's own web and mobile apps as a Guide surface. */
export declare const TANK_APP_ID = "tank";
/** The involvement choices in the order settings show them. */
export declare const INVOLVEMENT_CHOICES: readonly [Involvement.OFF, Involvement.ASK, Involvement.SUGGEST, Involvement.LEAD];
/**
 * The name and the line under it for one involvement. Pass what is in use
 * (Settings.effective, or the workspace's default), which the server never leaves unset; an
 * unset value reads as Suggest, which is what the server does with it.
 */
export declare function involvementWords(involvement: Involvement): {
    label: string;
    line: string;
};
/**
 * The surface of one of TANK's own screens: an embed with app id "tank" and what is on the
 * screen now. The person is whoever is signed in, so no visitor is named.
 */
export declare function tankSurface(outline: Partial<Omit<Outline, "$typeName" | "$unknown">>): Surface;
/** A change to a person's Guide settings: only what is named is changed. */
export interface GuideSettingsChange {
    /** Involvement.UNSPECIFIED goes back to following the workspace's default. */
    involvement?: Involvement;
    drive?: boolean;
}
/** A change to a workspace's Guide settings: only what is named is changed. */
export interface GuideWorkspaceSettingsChange {
    defaultInvolvement?: Involvement;
    off?: boolean;
}
type GuideRpc = Pick<TankClient, "guide">;
/**
 * How involved Guide gets for the signed-in person in a workspace: their own choice, what is
 * in use now, the workspace's default and off switch, and the wording level.
 */
export declare function getGuideSettings(client: GuideRpc, workspaceId: string): Promise<Settings | undefined>;
/** Changes the person's own choices and answers the settings as they now stand. */
export declare function setGuideSettings(client: GuideRpc, workspaceId: string, change: GuideSettingsChange): Promise<Settings | undefined>;
/** A workspace's Guide settings. The server refuses anyone but its admins and owners. */
export declare function getGuideWorkspaceSettings(client: GuideRpc, workspaceId: string): Promise<WorkspaceSettings | undefined>;
/** Changes a workspace's Guide settings. Admins and owners only. */
export declare function setGuideWorkspaceSettings(client: GuideRpc, workspaceId: string, change: GuideWorkspaceSettingsChange): Promise<WorkspaceSettings | undefined>;
/** The choices in the order settings show them. */
export declare const LEVEL_CHOICES: readonly [LevelChoice.AUTO, LevelChoice.SIMPLER, LevelChoice.STANDARD, LevelChoice.EXPERT];
/** The sentence for one choice. An unset choice reads as automatic, which is what the server does with it. */
export declare function levelChoiceLabel(choice: LevelChoice): string;
/** The surface of a webpage connected to a Neural conversation. */
export declare function pageSurface(pageId: string): Surface;
/** Whether a walk-through is over (done, stopped or lost): nothing more will be shown for it. */
export declare function guideEnded(guide: Pick<Guide, "state"> | undefined): boolean;
/**
 * What the step card shows for a walk-through: the progress line, the sentence, and the
 * closing once it has ended. The server's own closing wins over the sentences here.
 */
export declare function guideProgress(guide: Guide): {
    line: string;
    say: string;
    ended: boolean;
};
/** A box as fractions (0..1) of what it is drawn over. */
export interface GuideBox {
    x: number;
    y: number;
    w: number;
    h: number;
}
/**
 * A target's box as fractions of a surface `width` × `height` CSS pixels (a whole-page
 * capture: its width and captured height; an embedding screen: its own size), clamped to
 * the surface. Undefined when the target has no box or lies wholly outside it, so a ring is
 * never drawn somewhere the thing is not.
 */
export declare function guideBox(target: Pick<Target, "x" | "y" | "w" | "h"> | undefined, width: number, height: number): GuideBox | undefined;
/**
 * The ring for a step over a surface: its box, the label to put on it, and whether it is in
 * the part of the surface on screen now (`scrollY`..`scrollY + viewportHeight`, in the same
 * CSS pixels). When it is not, the client offers GUIDE_WORDS.show and scrolls to `scrollTo`.
 */
export declare function guideRing(step: Pick<Step, "label" | "target" | "yours"> | undefined, surface: {
    width: number;
    height: number;
    scrollY: number;
    viewportHeight: number;
}): {
    box: GuideBox;
    label: string;
    yours: boolean;
    inView: boolean;
    scrollTo: number;
} | undefined;
export {};

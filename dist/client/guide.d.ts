import { type Guide, LevelChoice, type Step, type Surface, type Target } from "../contracts/tank/guide/v1/guide_pb.js";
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
};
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

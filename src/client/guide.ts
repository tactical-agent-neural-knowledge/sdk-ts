/**
 * Guide (Robby, 2026-11-30): Neural walks a person through any webpage or app. The server
 * (tank.guide.v1.GuideService) decides the tasks, the steps, what a step may never do and
 * how it is worded for the person; this file is what the browser and both phones share on
 * top of it: the sentences people read, and the arithmetic that puts a step's ring on the
 * picture they are looking at.
 *
 * Every sentence is in GUIDE_WORDS and nowhere else, so one is changed in one place for the
 * web, the TANK app and the Neural app. They are copy people read: change one only with
 * Robby's yes. A step's own sentence (Step.say) comes from the server, already worded.
 */
import { create } from "@bufbuild/protobuf";
import {
  type Guide,
  GuideState,
  LevelChoice,
  type Step,
  type Surface,
  SurfaceSchema,
  type Target,
} from "../contracts/tank/guide/v1/guide_pb.js";

export const GUIDE_WORDS = {
  /** Above the tasks offered for a connected page. */
  tasksTitle: "What you can do here",
  /** Under the tasks while the site is still being read. */
  reading: "Still reading this site. More soon.",
  /** Nothing can be offered and the server gave no sentence of its own. */
  none: "I can't guide this page yet.",
  /** A walk-through's progress: "Step 2 of 5", or "Step 2" while the length is not known. */
  step: (n: number, total: number) => (total > 0 && total >= n ? `Step ${n} of ${total}` : `Step ${n}`),
  /** The walk-through reached its end and the server gave no closing of its own. */
  done: "That's it. You're done.",
  stopped: "Stopped. Ask me anytime to pick it up again.",
  lost: "I couldn't find the next step on this page.",
  /** A step that submits, saves, pays, deletes, sends or signs. */
  yours: (name: string) => `This one is yours: tap ${name} when you're ready.`,
  /** A step people often stall on. */
  hard: "People often get stuck here.",
  /** The step's target is further down the page. */
  scroll: "Scroll down a little.",
  stuck: "Stuck",
  back: "Back",
  skip: "Skip",
  stop: "Stop",
  /** Brings the ringed thing back into view. */
  show: "Show me",
  /** Neural takes the harmless steps itself. */
  drive: "Do the easy steps for me",
  /** Settings: how steps are worded. */
  levelTitle: "How Neural explains things",
  levelAuto: "Automatic: Neural adjusts as you go",
  levelSimpler: "Simpler: smaller steps, everyday words",
  levelStandard: "Standard",
  levelExpert: "Expert: short, with the proper names",
} as const;

/** The choices in the order settings show them. */
export const LEVEL_CHOICES = [
  LevelChoice.AUTO,
  LevelChoice.SIMPLER,
  LevelChoice.STANDARD,
  LevelChoice.EXPERT,
] as const;

/** The sentence for one choice. An unset choice reads as automatic, which is what the server does with it. */
export function levelChoiceLabel(choice: LevelChoice): string {
  switch (choice) {
    case LevelChoice.SIMPLER:
      return GUIDE_WORDS.levelSimpler;
    case LevelChoice.STANDARD:
      return GUIDE_WORDS.levelStandard;
    case LevelChoice.EXPERT:
      return GUIDE_WORDS.levelExpert;
    default:
      return GUIDE_WORDS.levelAuto;
  }
}

/** The surface of a webpage connected to a Neural conversation. */
export function pageSurface(pageId: string): Surface {
  return create(SurfaceSchema, { where: { case: "pageId", value: pageId } });
}

/** Whether a walk-through is over (done, stopped or lost): nothing more will be shown for it. */
export function guideEnded(guide: Pick<Guide, "state"> | undefined): boolean {
  if (!guide) return true;
  return (
    guide.state === GuideState.DONE || guide.state === GuideState.STOPPED || guide.state === GuideState.LOST
  );
}

/**
 * What the step card shows for a walk-through: the progress line, the sentence, and the
 * closing once it has ended. The server's own closing wins over the sentences here.
 */
export function guideProgress(guide: Guide): { line: string; say: string; ended: boolean } {
  if (guideEnded(guide)) {
    const fallback =
      guide.state === GuideState.DONE
        ? GUIDE_WORDS.done
        : guide.state === GuideState.LOST
          ? GUIDE_WORDS.lost
          : GUIDE_WORDS.stopped;
    return { line: "", say: guide.closing || fallback, ended: true };
  }
  const n = guide.step?.index || guide.done + 1;
  return { line: GUIDE_WORDS.step(n, guide.total), say: guide.step?.say ?? "", ended: false };
}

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
export function guideBox(
  target: Pick<Target, "x" | "y" | "w" | "h"> | undefined,
  width: number,
  height: number,
): GuideBox | undefined {
  if (!target || !(width > 0) || !(height > 0)) return undefined;
  if (!(target.w > 0) || !(target.h > 0)) return undefined;
  const left = Math.max(0, target.x);
  const top = Math.max(0, target.y);
  const right = Math.min(width, target.x + target.w);
  const bottom = Math.min(height, target.y + target.h);
  if (right <= left || bottom <= top) return undefined;
  return { x: left / width, y: top / height, w: (right - left) / width, h: (bottom - top) / height };
}

/**
 * The ring for a step over a surface: its box, the label to put on it, and whether it is in
 * the part of the surface on screen now (`scrollY`..`scrollY + viewportHeight`, in the same
 * CSS pixels). When it is not, the client offers GUIDE_WORDS.show and scrolls to `scrollTo`.
 */
export function guideRing(
  step: Pick<Step, "label" | "target" | "yours"> | undefined,
  surface: { width: number; height: number; scrollY: number; viewportHeight: number },
): { box: GuideBox; label: string; yours: boolean; inView: boolean; scrollTo: number } | undefined {
  const t = step?.target;
  const box = guideBox(t, surface.width, surface.height);
  if (!step || !t || !box) return undefined;
  const top = Math.max(0, t.y);
  const bottom = t.y + t.h;
  const inView = top >= surface.scrollY && bottom <= surface.scrollY + surface.viewportHeight;
  // Leave the target a third of the way down the screen, never past either end of the page.
  const want = Math.round(top - surface.viewportHeight / 3);
  const max = Math.max(0, surface.height - surface.viewportHeight);
  return {
    box,
    label: step.label || t.name,
    yours: step.yours,
    inView,
    scrollTo: Math.min(max, Math.max(0, want)),
  };
}

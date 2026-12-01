import { create } from "@bufbuild/protobuf";
import { describe, expect, it } from "vitest";
import {
  GuideSchema,
  GuideState,
  Involvement,
  LevelChoice,
  type SetSettingsRequest,
  type SetWorkspaceSettingsRequest,
  StepSchema,
  TargetSchema,
} from "../contracts/tank/guide/v1/guide_pb.js";
import {
  GUIDE_WORDS,
  getGuideSettings,
  getGuideWorkspaceSettings,
  guideBox,
  guideEnded,
  guideProgress,
  guideRing,
  INVOLVEMENT_CHOICES,
  involvementWords,
  LEVEL_CHOICES,
  levelChoiceLabel,
  pageSurface,
  setGuideSettings,
  setGuideWorkspaceSettings,
  tankSurface,
} from "./guide.js";

const target = (x: number, y: number, w: number, h: number) =>
  create(TargetSchema, { name: "Send", x, y, w, h });

describe("guide words", () => {
  it("counts a step against the total only when the total is known and not behind", () => {
    expect(GUIDE_WORDS.step(2, 5)).toBe("Step 2 of 5");
    expect(GUIDE_WORDS.step(2, 0)).toBe("Step 2");
    expect(GUIDE_WORDS.step(6, 5)).toBe("Step 6");
  });

  it("offers the four ways of explaining, automatic first", () => {
    expect(LEVEL_CHOICES.map(levelChoiceLabel)).toEqual([
      GUIDE_WORDS.levelAuto,
      GUIDE_WORDS.levelSimpler,
      GUIDE_WORDS.levelStandard,
      GUIDE_WORDS.levelExpert,
    ]);
    expect(levelChoiceLabel(LevelChoice.UNSPECIFIED)).toBe(GUIDE_WORDS.levelAuto);
  });
});

describe("pageSurface", () => {
  it("names a connected webpage", () => {
    expect(pageSurface("42").where).toEqual({ case: "pageId", value: "42" });
  });
});

describe("guideProgress", () => {
  it("shows the step under way with its place in the task", () => {
    const g = create(GuideSchema, {
      state: GuideState.WAITING,
      done: 1,
      total: 4,
      step: create(StepSchema, { index: 2, say: "Tap Send." }),
    });
    expect(guideProgress(g)).toEqual({ line: "Step 2 of 4", say: "Tap Send.", ended: false });
  });

  it("counts from the steps done while the next one is being worked out", () => {
    const g = create(GuideSchema, { state: GuideState.THINKING, done: 2 });
    expect(guideProgress(g)).toEqual({ line: "Step 3", say: "", ended: false });
  });

  it("ends with the server's closing, or the sentence for how it ended", () => {
    expect(
      guideProgress(create(GuideSchema, { state: GuideState.DONE, closing: "The invoice is sent." })).say,
    ).toBe("The invoice is sent.");
    expect(guideProgress(create(GuideSchema, { state: GuideState.DONE })).say).toBe(GUIDE_WORDS.done);
    expect(guideProgress(create(GuideSchema, { state: GuideState.STOPPED })).say).toBe(GUIDE_WORDS.stopped);
    expect(guideProgress(create(GuideSchema, { state: GuideState.LOST })).say).toBe(GUIDE_WORDS.lost);
    expect(guideProgress(create(GuideSchema, { state: GuideState.LOST })).ended).toBe(true);
  });

  it("treats no walk-through as ended", () => {
    expect(guideEnded(undefined)).toBe(true);
    expect(guideEnded(create(GuideSchema, { state: GuideState.WAITING }))).toBe(false);
  });
});

describe("guideBox", () => {
  it("gives the box as fractions of the surface", () => {
    expect(guideBox(target(100, 200, 50, 20), 1000, 2000)).toEqual({ x: 0.1, y: 0.1, w: 0.05, h: 0.01 });
  });

  it("clamps a box that runs off the surface", () => {
    expect(guideBox(target(-10, 1990, 60, 40), 1000, 2000)).toEqual({ x: 0, y: 0.995, w: 0.05, h: 0.005 });
  });

  it("draws nothing for a target with no box, outside the surface, or on a surface with no size", () => {
    expect(guideBox(target(0, 0, 0, 0), 1000, 2000)).toBeUndefined();
    expect(guideBox(target(1200, 10, 50, 20), 1000, 2000)).toBeUndefined();
    expect(guideBox(target(10, 10, 50, 20), 0, 2000)).toBeUndefined();
    expect(guideBox(undefined, 1000, 2000)).toBeUndefined();
  });
});

describe("guideRing", () => {
  const surface = { width: 1000, height: 3000, scrollY: 0, viewportHeight: 800 };

  it("rings a target on screen with the step's label", () => {
    const step = create(StepSchema, { label: "Send", target: target(100, 400, 80, 40), yours: true });
    expect(guideRing(step, surface)).toMatchObject({ label: "Send", yours: true, inView: true });
  });

  it("falls back to the target's name for the label", () => {
    const step = create(StepSchema, { target: target(100, 400, 80, 40) });
    expect(guideRing(step, surface)?.label).toBe("Send");
  });

  it("says where to scroll for a target further down, a third of the way down the screen", () => {
    const step = create(StepSchema, { target: target(100, 1500, 80, 40) });
    const ring = guideRing(step, surface);
    expect(ring?.inView).toBe(false);
    expect(ring?.scrollTo).toBe(1500 - Math.round(800 / 3));
  });

  it("never scrolls past the end of the page or above its top", () => {
    expect(guideRing(create(StepSchema, { target: target(0, 2990, 80, 10) }), surface)?.scrollTo).toBe(2200);
    expect(
      guideRing(create(StepSchema, { target: target(0, 10, 80, 10) }), { ...surface, scrollY: 900 })
        ?.scrollTo,
    ).toBe(0);
  });

  it("is absent when the step points at nothing", () => {
    expect(guideRing(create(StepSchema, { say: "Wait for the page." }), surface)).toBeUndefined();
    expect(guideRing(undefined, surface)).toBeUndefined();
  });
});

describe("guide involvement", () => {
  it("names every choice, in the order settings show them", () => {
    expect(INVOLVEMENT_CHOICES.map((c) => involvementWords(c).label)).toEqual([
      "Off",
      "When I ask",
      "Suggest",
      "Lead",
    ]);
    expect(involvementWords(Involvement.OFF).line).toBe("Nothing is shown anywhere.");
  });

  it("reads an unset involvement as Suggest, as the server does", () => {
    expect(involvementWords(Involvement.UNSPECIFIED).label).toBe(GUIDE_WORDS.involvementSuggest);
  });

  it("makes TANK's own screen an embed with app id tank and no visitor", () => {
    const s = tankSurface({ path: "/w/acme/treads", title: "Treads" });
    expect(s.where.case).toBe("embed");
    if (s.where.case !== "embed") return;
    expect(s.where.value.appId).toBe("tank");
    expect(s.where.value.visitor).toBe("");
    expect(s.where.value.outline?.path).toBe("/w/acme/treads");
  });
});

describe("guide settings calls", () => {
  const sent: Record<string, unknown>[] = [];
  const answer = async (req: Record<string, unknown>) => {
    sent.push(req);
    return { settings: undefined };
  };
  const client = {
    guide: {
      getSettings: answer,
      setSettings: answer,
      getWorkspaceSettings: answer,
      setWorkspaceSettings: answer,
    },
  } as unknown as Parameters<typeof getGuideSettings>[0];

  it("sends only what was changed, so one setting never resets another", async () => {
    sent.length = 0;
    await setGuideSettings(client, "W1", { drive: true });
    await setGuideSettings(client, "W1", { involvement: Involvement.UNSPECIFIED });
    await setGuideWorkspaceSettings(client, "W1", { off: true });
    const [a, b, c] = sent as [
      Partial<SetSettingsRequest>,
      Partial<SetSettingsRequest>,
      Partial<SetWorkspaceSettingsRequest>,
    ];
    expect(a).toEqual({ workspaceId: "W1", drive: true });
    expect("involvement" in a).toBe(false);
    // Present and unspecified: back to the workspace's default.
    expect(b).toEqual({ workspaceId: "W1", involvement: Involvement.UNSPECIFIED });
    expect(c).toEqual({ workspaceId: "W1", off: true });
  });

  it("asks for a workspace by id", async () => {
    sent.length = 0;
    await getGuideSettings(client, "W1");
    await getGuideWorkspaceSettings(client, "W1");
    expect(sent).toEqual([{ workspaceId: "W1" }, { workspaceId: "W1" }]);
  });
});

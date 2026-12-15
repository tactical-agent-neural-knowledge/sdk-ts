import { create, fromBinary, toBinary } from "@bufbuild/protobuf";
import { describe, expect, it } from "vitest";
import { ThinkTankContextSchema, ThinkTankLayersChangedSchema } from "./tank/events/v1/events_pb.js";
import {
  BackgroundMode,
  BackgroundSettingsSchema,
  GuestService,
  ThinkTankService,
} from "./tank/thinktank/v1/thinktank_pb.js";

// Robby, 2026-12-15: backgrounds, Neural layers behind the speaker, a shared board on the stage, and a recap card
// and highlight reel after the call all reach web and mobile through these contracts.
describe("Think Tank effects contracts", () => {
  it("carries a person's background settings across the wire", () => {
    const s = create(BackgroundSettingsSchema, {
      mode: BackgroundMode.BLUR,
      blurStrength: 70,
      studioLight: 40,
      privacyGuard: true,
      gestures: true,
    });
    const back = fromBinary(BackgroundSettingsSchema, toBinary(BackgroundSettingsSchema, s));
    expect(back.mode).toBe(BackgroundMode.BLUR);
    expect(back.blurStrength).toBe(70);
    expect(back.privacyGuard).toBe(true);
  });

  it("exposes every new call method", () => {
    const m = ThinkTankService.method;
    for (const name of [
      "getBackgroundSettings",
      "setBackgroundSettings",
      "listBackgrounds",
      "uploadBackground",
      "deleteBackground",
      "generateBackground",
      "getLiveLayers",
      "setAgenda",
      "setSubtitlesLanguage",
      "sendWhiteboardSnapshot",
      "shareBoard",
      "stopSharingBoard",
      "getRecap",
    ] as const) {
      expect(m[name]).toBeDefined();
    }
    expect(GuestService.method.getGuestSharedBoard).toBeDefined();
  });

  it("round-trips live layers and a context card", () => {
    const ev = create(ThinkTankLayersChangedSchema, {
      layers: { thinkTankId: "tt1", speakers: [{ point: "arguing for option B" }] },
    });
    const back = fromBinary(ThinkTankLayersChangedSchema, toBinary(ThinkTankLayersChangedSchema, ev));
    expect(back.layers?.speakers[0]?.point).toBe("arguing for option B");
    const ctx = create(ThinkTankContextSchema, { thinkTankId: "tt1", card: { title: "Q3 numbers" } });
    expect(ctx.card?.title).toBe("Q3 numbers");
  });
});

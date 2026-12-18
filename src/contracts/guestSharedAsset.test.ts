import { create, fromBinary, toBinary } from "@bufbuild/protobuf";
import { describe, expect, it } from "vitest";
import { GetGuestSharedAssetResponseSchema, GuestService } from "./tank/thinktank/v1/thinktank_pb.js";

// Robby, 2026-12-18: a guest from the outside link sees the Library clip on the stage, with its
// own signed playback, because a guest cannot read the Library.
describe("guest shared clip contracts", () => {
  it("has the guest call", () => {
    expect(GuestService.method.getGuestSharedAsset).toBeDefined();
  });

  it("carries the clip, its playhead and its playback across the wire", () => {
    const res = create(GetGuestSharedAssetResponseSchema, {
      sharedAsset: {
        assetId: "a1",
        title: "Harbour week",
        positionMs: 42000n,
        playing: true,
        durationMs: 90000n,
      },
      playbackUrl: "https://cdn.test/a1/index.m3u8",
      thumbnailUrl: "https://cdn.test/a1/poster.jpg",
    });
    const back = fromBinary(
      GetGuestSharedAssetResponseSchema,
      toBinary(GetGuestSharedAssetResponseSchema, res),
    );
    expect(back.sharedAsset?.positionMs).toBe(42000n);
    expect(back.sharedAsset?.playing).toBe(true);
    expect(back.playbackUrl).toBe("https://cdn.test/a1/index.m3u8");
  });
});

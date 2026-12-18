import { create, fromBinary, toBinary } from "@bufbuild/protobuf";
import { describe, expect, it } from "vitest";
import { AssetSchema, AssetsService, VocabularyTermSchema } from "../contracts/tank/assets/v1/assets_pb.js";

describe("Neural in the Library", () => {
  it("keeps Neural's description, shot log and meaning match through the wire", () => {
    const a = create(AssetSchema, {
      id: "a1",
      kind: "video",
      description: "Aerial over the lake at sunset",
      descriptionLong: "A slow aerial, ending on the jetty.",
      shotLog: [{ startMs: 10000n, text: "the jetty" }],
      neuralState: "ready",
      matchStartMs: 10000n,
      matchKind: "meaning",
      similarAssetIds: ["a2"],
      liveVideoUrl: "https://cdn/live.mov",
    });
    const back = fromBinary(AssetSchema, toBinary(AssetSchema, a));
    expect(back.description).toBe("Aerial over the lake at sunset");
    expect(back.shotLog[0]?.startMs).toBe(10000n);
    expect(back.matchKind).toBe("meaning");
    expect(back.similarAssetIds).toEqual(["a2"]);
    expect(back.liveVideoUrl).toBe("https://cdn/live.mov");
    const t = create(VocabularyTermSchema, { term: "Acme Roast", source: "added" });
    expect(fromBinary(VocabularyTermSchema, toBinary(VocabularyTermSchema, t)).term).toBe("Acme Roast");
  });

  it("has the vocabulary and analyze calls", () => {
    expect(Object.keys(AssetsService.method)).toEqual(
      expect.arrayContaining(["getVocabulary", "setVocabulary", "analyzeAsset"]),
    );
  });
});

import { create, fromBinary, toBinary } from "@bufbuild/protobuf";
import { describe, expect, it } from "vitest";
import { AiService, TranscribeResponseSchema } from "./tank/ai/v1/ai_pb.js";
import { ThinkTankService, TranscriptSegmentSchema } from "./tank/thinktank/v1/thinktank_pb.js";

// Robby, 2026-12-15: words whisper was unsure of are underlined with a one-tap fix, and the person
// sharing their screen sends stills the call is heard with. Web and mobile reach them through these.
describe("speech words contracts", () => {
  it("carries a line's unsure words and whether it was fixed", () => {
    const s = create(TranscriptSegmentSchema, {
      text: "we ship friday",
      fixed: true,
      words: [{ text: "friday", startMs: 900n, endMs: 1300n, confidence: 0.31, unsure: true }],
    });
    const back = fromBinary(TranscriptSegmentSchema, toBinary(TranscriptSegmentSchema, s));
    expect(back.fixed).toBe(true);
    expect(back.words[0]?.unsure).toBe(true);
    expect(back.words[0]?.endMs).toBe(1300n);
  });

  it("gives the composer the words heard and the transcript id", () => {
    const r = create(TranscribeResponseSchema, {
      transcriptId: "t1",
      words: [{ text: "Robby", confidence: 0.4, unsure: true }],
    });
    const back = fromBinary(TranscribeResponseSchema, toBinary(TranscribeResponseSchema, r));
    expect(back.transcriptId).toBe("t1");
    expect(back.words[0]?.unsure).toBe(true);
  });

  it("exposes the fix and screen methods", () => {
    expect(ThinkTankService.method.fixTranscript).toBeDefined();
    expect(ThinkTankService.method.sendScreenFrame).toBeDefined();
    expect(AiService.method.recordTranscriptFix).toBeDefined();
  });
});

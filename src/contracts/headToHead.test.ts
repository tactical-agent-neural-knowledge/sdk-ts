import { create, fromBinary, toBinary } from "@bufbuild/protobuf";
import { describe, expect, it } from "vitest";
import { HeadToHeadRunSchema, PlatformService } from "./platform.js";

describe("a nightly head-to-head run", () => {
  it("reaches the client with its tasks, entries and sources", () => {
    const sent = create(HeadToHeadRunSchema, {
      id: "7",
      state: "done",
      trigger: "nightly",
      contestants: ["neural", "neural-router", "tank", "claude-opus-5-5"],
      tasks: [
        {
          id: "calc-compound",
          size: "small",
          title: "Compound interest",
          entries: [
            {
              contestant: "neural-router",
              score: 1,
              correct: true,
              inputTokens: 0n,
              sources: [{ agent: "neural-router", source: "tool", usedFor: "tool · calculator", calls: 1n }],
            },
            { contestant: "tank", score: 1, correct: true, runId: "397562142424352974" },
          ],
        },
      ],
      totals: [{ contestant: "neural-router", tasks: 3, correct: 3, meanScore: 0.93 }],
    });
    const got = fromBinary(HeadToHeadRunSchema, toBinary(HeadToHeadRunSchema, sent));
    expect(got.contestants).toEqual(["neural", "neural-router", "tank", "claude-opus-5-5"]);
    expect(got.tasks[0]?.entries[0]?.sources[0]?.usedFor).toBe("tool · calculator");
    expect(got.totals[0]?.correct).toBe(3);
    expect(got.tasks[0]?.entries[1]?.runId).toBe("397562142424352974");
    expect(got.tasks[0]?.entries[0]?.runId).toBe("");
  });

  it("is listed, read and started through PlatformService", () => {
    expect(Object.keys(PlatformService.method)).toEqual(
      expect.arrayContaining(["listHeadToHeadRuns", "getHeadToHeadRun", "startHeadToHeadRun"]),
    );
  });
});

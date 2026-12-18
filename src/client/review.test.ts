import { create, fromBinary, toBinary } from "@bufbuild/protobuf";
import { createRouterTransport } from "@connectrpc/connect";
import { describe, expect, it } from "vitest";
import * as flatReview from "../contracts/review.js";
import {
  CommentSchema,
  PublicReviewService,
  ReviewService,
  StrokeSchema,
} from "../contracts/tank/review/v1/review_pb.js";
import { createTankClient } from "./client.js";
import { approvalLabel, createPublicCollabClient, formatTimecode, reviewTokenFromPath } from "./review.js";

describe("review on library assets", () => {
  it("keeps a comment's timecode and drawing through the wire", () => {
    const sent = create(CommentSchema, {
      id: "c1",
      assetId: "a1",
      body: "Tighten this cut",
      timecodeMs: 62_500n,
      strokes: [
        create(StrokeSchema, { tool: "arrow", color: "#ff3b30", width: 0.004, points: [0.1, 0.2, 0.5, 0.5] }),
      ],
      version: 2,
    });
    const got = fromBinary(CommentSchema, toBinary(CommentSchema, sent));
    expect(got.timecodeMs).toBe(62_500n);
    expect(got.strokes[0]?.tool).toBe("arrow");
    expect(got.strokes[0]?.points).toHaveLength(4);
    expect(got.version).toBe(2);
  });

  it("adds a comment through the TankClient", async () => {
    const transport = createRouterTransport(({ service }) => {
      service(ReviewService, {
        addComment: (req) => ({
          comment: create(CommentSchema, { id: "c2", assetId: req.assetId, body: req.body }),
        }),
      });
    });
    const c = createTankClient({
      baseUrl: "http://unused",
      auth: "cookie",
      transport,
      realtime: { enabled: false },
    } as never);
    const res = await c.review.addComment({ assetId: "a1", body: "Nice", timecodeMs: 1000n });
    expect(res.comment?.assetId).toBe("a1");
  });

  it("has the collab client and the public collab service", () => {
    const c = createTankClient({
      baseUrl: "http://unused",
      auth: "cookie",
      realtime: { enabled: false },
    } as never);
    expect(typeof c.collab.createUploadLink).toBe("function");
    expect(flatReview.PublicCollabService.typeName).toBe("tank.review.v1.PublicCollabService");
    const pub = createPublicCollabClient({ baseUrl: "http://unused/" });
    expect(typeof pub.openUploadLink).toBe("function");
  });

  it("reaches the flat path with the public service", () => {
    expect(flatReview.PublicReviewService).toBe(PublicReviewService);
  });

  it("reads review links and timecodes", () => {
    expect(reviewTokenFromPath("/r/abcdefghijklmnop1234")).toBe("abcdefghijklmnop1234");
    expect(reviewTokenFromPath("/g/abcdefghijklmnop1234")).toBe("");
    expect(formatTimecode(62_500)).toBe("1:02");
    expect(formatTimecode(3_723_000)).toBe("1:02:03");
    expect(formatTimecode(62_500, 24)).toBe("00:01:02:12");
    expect(formatTimecode(-1)).toBe("");
    expect(approvalLabel("changes_requested")).toBe("Changes requested");
    expect(approvalLabel("bogus")).toBe("No status");
  });
});

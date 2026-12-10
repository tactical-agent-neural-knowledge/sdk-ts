import { create, fromBinary, toBinary } from "@bufbuild/protobuf";
import { describe, expect, it } from "vitest";
import {
  BlockKind,
  BlockSchema,
  TaskProposalSchema,
  TaskProposalStatus,
} from "./tank/canvas/v1/canvas_pb.js";
import {
  ThinkTankCandidatesChangedSchema,
  ThinkTankTranscriptAppendedSchema,
} from "./tank/events/v1/events_pb.js";
import {
  RecordingSchema,
  SendLiveAudioRequestSchema,
  ThinkTankService,
} from "./tank/thinktank/v1/thinktank_pb.js";

// Robby, 2026-12-09: a recorded Think Tank is transcribed while people speak, its proposed tasks are approved or
// rejected during the call, and afterwards the notes are an Atlas page whose tasks are approved or denied there.
describe("Think Tank live transcript and Atlas tasks", () => {
  it("lets a caller send their microphone and hear the lines back during the call", () => {
    expect(ThinkTankService.method.sendLiveAudio).toBeDefined();
    const req = create(SendLiveAudioRequestSchema, {
      thinkTankId: "tt1",
      audio: new Uint8Array([1, 2, 3]),
      mimeType: "audio/webm",
    });
    expect(fromBinary(SendLiveAudioRequestSchema, toBinary(SendLiveAudioRequestSchema, req)).audio).toEqual(
      new Uint8Array([1, 2, 3]),
    );
    const line = create(ThinkTankTranscriptAppendedSchema, {
      thinkTankId: "tt1",
      segment: { id: "s1", speakerName: "cache7", text: "Dana sends the notes Friday." },
    });
    expect(line.segment?.text).toBe("Dana sends the notes Friday.");
    const changed = create(ThinkTankCandidatesChangedSchema, {
      thinkTankId: "tt1",
      candidates: [{ id: "c1" }],
    });
    expect(changed.candidates.map((c) => c.id)).toEqual(["c1"]);
  });

  it("carries the notes' Atlas page and task blocks that say who has decided", () => {
    expect(create(RecordingSchema, { canvasId: "cv1" }).canvasId).toBe("cv1");
    expect(BlockKind.TASK).toBe(14);
    const block = create(BlockSchema, {
      kind: BlockKind.TASK,
      task: create(TaskProposalSchema, {
        candidateId: "c1",
        title: "Send the notes",
        status: TaskProposalStatus.PROPOSED,
        deciderUserIds: ["u1", "u2"],
        approvedBy: ["u1"],
      }),
    });
    const back = fromBinary(BlockSchema, toBinary(BlockSchema, block));
    expect(back.task?.candidateId).toBe("c1");
    expect(back.task?.approvedBy).toEqual(["u1"]);
    expect(back.task?.deciderUserIds).toHaveLength(2);
  });
});

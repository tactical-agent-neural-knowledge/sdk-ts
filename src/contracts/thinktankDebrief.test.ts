import { create, fromBinary, toBinary } from "@bufbuild/protobuf";
import { describe, expect, it } from "vitest";
import { MeetingTodoSchema, RecordingSchema } from "./tank/thinktank/v1/thinktank_pb.js";

// Robby, 2026-12-10: after a transcribed call Neural writes a summary and the todos the people in it took on.
describe("Think Tank summary and todos", () => {
  it("carries the summary and each todo's owner on the recording", () => {
    const rec = create(RecordingSchema, {
      summary: ["The pricing page ships Friday"],
      todos: [create(MeetingTodoSchema, { text: "Review the copy", ownerUserId: "u2", ownerName: "Brent" })],
    });
    const back = fromBinary(RecordingSchema, toBinary(RecordingSchema, rec));
    expect(back.summary).toEqual(["The pricing page ships Friday"]);
    expect(back.todos[0]?.ownerName).toBe("Brent");
    expect(back.todos[0]?.ownerUserId).toBe("u2");
  });
});

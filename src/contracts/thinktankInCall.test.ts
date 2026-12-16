import { create, fromBinary, toBinary } from "@bufbuild/protobuf";
import { describe, expect, it } from "vitest";
import { ThinkTankBreakoutsChangedSchema, ThinkTankPollsChangedSchema } from "./tank/events/v1/events_pb.js";
import {
  CalendarProvider,
  ListCalendarConnectionsRequestSchema,
  StartCalendarConnectRequestSchema,
  ThinkTankService,
} from "./tank/thinktank/v1/thinktank_pb.js";

// Robby, 2026-12-15 ("Finish it all"): reactions, captions, polls, Q&A, breakouts, the whiteboard and calendar sync
// in a Think Tank reach web and mobile through these contracts.
describe("Think Tank in-call contracts", () => {
  it("exposes every in-call method", () => {
    const m = ThinkTankService.method;
    for (const name of [
      "sendReaction",
      "sendCaption",
      "createPoll",
      "votePoll",
      "closePoll",
      "listPolls",
      "askQuestion",
      "upvoteQuestion",
      "markQuestionAnswered",
      "listQuestions",
      "createBreakouts",
      "listBreakouts",
      "joinBreakout",
      "closeBreakouts",
      "openWhiteboard",
      "startCalendarConnect",
      "listCalendarConnections",
      "disconnectCalendar",
    ] as const) {
      expect(m[name]).toBeDefined();
    }
  });

  it("round-trips the room's polls and breakouts", () => {
    const polls = create(ThinkTankPollsChangedSchema, {
      thinkTankId: "tt1",
      polls: [{ id: "p1", question: "Ship?", options: [{ id: "o1", text: "Yes", votes: 2n }] }],
    });
    const back = fromBinary(ThinkTankPollsChangedSchema, toBinary(ThinkTankPollsChangedSchema, polls));
    expect(back.polls[0]?.options[0]?.votes).toBe(2n);
    const rooms = create(ThinkTankBreakoutsChangedSchema, {
      thinkTankId: "tt1",
      rooms: [{ id: "b1", name: "Room 1" }],
    });
    expect(rooms.rooms[0]?.name).toBe("Room 1");
  });

  it("names the workspace a calendar connection fills", () => {
    const s = create(StartCalendarConnectRequestSchema, {
      provider: CalendarProvider.GOOGLE,
      returnTo: "https://app.tank.chat/calendar",
      workspaceId: "w1",
    });
    expect(s.workspaceId).toBe("w1");
    expect(create(ListCalendarConnectionsRequestSchema, { workspaceId: "w1" }).workspaceId).toBe("w1");
  });
});

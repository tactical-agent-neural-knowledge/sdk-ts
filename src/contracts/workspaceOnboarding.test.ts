import { create, fromBinary, toBinary } from "@bufbuild/protobuf";
import { describe, expect, it } from "vitest";
import { GetBootstrapResponseSchema, WorkspaceSchema, WorkspaceToolSchema } from "./workspace.js";

describe("a skeleton workspace's bootstrap", () => {
  it("carries the onboarding flag and the tools, in order", () => {
    const sent = create(GetBootstrapResponseSchema, {
      workspace: create(WorkspaceSchema, { id: "ws1", name: "Acme", onboarding: true }),
      tools: [
        create(WorkspaceToolSchema, {
          name: "Figma",
          category: "design",
          status: "inactive",
          source: "picked",
          offer: "blueprint",
        }),
        create(WorkspaceToolSchema, { name: "Notion", status: "inactive", source: "typed" }),
      ],
    });
    const got = fromBinary(GetBootstrapResponseSchema, toBinary(GetBootstrapResponseSchema, sent));
    expect(got.workspace?.onboarding).toBe(true);
    expect(got.tools.map((t) => [t.name, t.status, t.source, t.offer])).toEqual([
      ["Figma", "inactive", "picked", "blueprint"],
      ["Notion", "inactive", "typed", ""],
    ]);
  });

  it("is an ordinary workspace with no tools when the server sets neither", () => {
    const got = fromBinary(
      GetBootstrapResponseSchema,
      toBinary(GetBootstrapResponseSchema, create(GetBootstrapResponseSchema, { workspace: { id: "ws2" } })),
    );
    expect(got.workspace?.onboarding).toBe(false);
    expect(got.tools).toEqual([]);
  });
});

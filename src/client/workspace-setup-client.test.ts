import { create } from "@bufbuild/protobuf";
import { Code, ConnectError, createRouterTransport } from "@connectrpc/connect";
import { describe, expect, it } from "vitest";
import {
  ProductTrialSchema,
  SetupPieceSchema,
  WorkspaceSchema,
  WorkspaceService,
  WorkspaceSetupSchema,
} from "../contracts/tank/workspace/v1/workspace_pb.js";
import { createTankClient } from "./client.js";
import { MemoryStorage } from "./storage.js";

function makeClient(calls: Array<{ workspaceId: string; addon: string }>) {
  const transport = createRouterTransport(({ service }) => {
    service(WorkspaceService, {
      startProductTrial: (req) => {
        calls.push({ workspaceId: req.workspaceId, addon: req.addon });
        // The server refuses a product that was already tried.
        if (req.addon === "books") throw new ConnectError("trial already used", Code.FailedPrecondition);
        return { trial: create(ProductTrialSchema, { addon: req.addon }) };
      },
    });
  });
  return createTankClient({
    baseUrl: "http://unused",
    wsUrl: "ws://127.0.0.1:1",
    auth: "cookie",
    storage: new MemoryStorage(),
    transport,
  });
}

function bootstrapWithSetup(c: ReturnType<typeof makeClient>): void {
  c.store.dispatch({
    type: "bootstrap",
    workspace: create(WorkspaceSchema, { id: "ws1", name: "Acme" }),
    me: undefined,
    channels: [],
    readStates: [],
    members: [],
    setup: create(WorkspaceSetupSchema, {
      state: "asking",
      answered: 1,
      total: 3,
      pieces: [create(SetupPieceSchema, { kind: "blueprint", label: "Blueprint", refId: "blueprint" })],
      trials: [],
    }),
  });
}

describe("startProductTrial", () => {
  it("starts the trial for the workspace and adds it to the setup at once", async () => {
    const calls: Array<{ workspaceId: string; addon: string }> = [];
    const c = makeClient(calls);
    bootstrapWithSetup(c);

    const trial = await c.startProductTrial("ws1", "blueprint");

    expect(calls).toEqual([{ workspaceId: "ws1", addon: "blueprint" }]);
    expect(trial?.addon).toBe("blueprint");
    expect(c.store.getState().workspaceSetup.ws1?.trials.map((t) => t.addon)).toEqual(["blueprint"]);
    // The pieces the setup already had are kept; the event brings the rest.
    expect(c.store.getState().workspaceSetup.ws1?.pieces.map((p) => p.label)).toEqual(["Blueprint"]);
  });

  it("a refused trial rejects and leaves the setup as it was", async () => {
    const calls: Array<{ workspaceId: string; addon: string }> = [];
    const c = makeClient(calls);
    bootstrapWithSetup(c);

    await expect(c.startProductTrial("ws1", "books")).rejects.toThrow();
    expect(c.store.getState().workspaceSetup.ws1?.trials).toEqual([]);
  });
});

import { create } from "@bufbuild/protobuf";
import { anyPack, timestampFromMs } from "@bufbuild/protobuf/wkt";
import { createRouterTransport } from "@connectrpc/connect";
import { describe, expect, it } from "vitest";
import { AuthService } from "../contracts/tank/auth/v1/auth_pb.js";
import { EnvelopeSchema, WorkspaceSetupUpdatedSchema } from "../contracts/tank/events/v1/events_pb.js";
import {
  EntitlementsSchema,
  ProductTrialSchema,
  SetupPieceSchema,
  type StartProductTrialRequest,
  WorkspaceSchema,
  WorkspaceService,
  type WorkspaceSetup,
  WorkspaceSetupSchema,
} from "../contracts/tank/workspace/v1/workspace_pb.js";
import { createTankClient } from "./client.js";
import { envelopeToActions, initialState, reduce, type TankState } from "./store.js";

const asking = create(WorkspaceSetupSchema, {
  state: "asking",
  answered: 2,
  total: 6,
  pieces: [
    create(SetupPieceSchema, { kind: "channel", label: "design", refId: "c1", because: "You design" }),
  ],
});

function bootstrap(state: TankState, id: string, setup?: WorkspaceSetup): TankState {
  return reduce(state, {
    type: "bootstrap",
    workspace: create(WorkspaceSchema, { id }),
    me: undefined,
    channels: [],
    readStates: [],
    members: [],
    setup,
  });
}

function setupEvent(workspaceId: string, payloadWorkspaceId: string, setup: WorkspaceSetup) {
  return create(EnvelopeSchema, {
    workspaceId,
    type: "workspace_setup.updated",
    payload: anyPack(
      WorkspaceSetupUpdatedSchema,
      create(WorkspaceSetupUpdatedSchema, { workspaceId: payloadWorkspaceId, setup }),
    ),
  });
}

function applyAll(state: TankState, env: ReturnType<typeof setupEvent>): TankState {
  return envelopeToActions(env, 0).reduce(reduce, state);
}

describe("workspace setup in the store", () => {
  it("bootstrap keeps the setup, and an ordinary workspace has none", () => {
    let s = bootstrap(initialState(), "ws1", asking);
    s = bootstrap(s, "ws2");
    expect(s.setup.ws1?.answered).toBe(2);
    expect(s.setup.ws1?.pieces.map((p) => p.label)).toEqual(["design"]);
    expect(s.setup.ws2).toBeUndefined();
  });

  it("workspace_setup.updated replaces the whole setup", () => {
    const next = create(WorkspaceSetupSchema, {
      state: "done",
      answered: 6,
      total: 6,
      pieces: [
        ...asking.pieces,
        create(SetupPieceSchema, { kind: "crew", label: "Design crew", refId: "k1" }),
      ],
    });
    const s = applyAll(bootstrap(initialState(), "ws1", asking), setupEvent("ws1", "ws1", next));
    expect(s.setup.ws1?.state).toBe("done");
    expect(s.setup.ws1?.pieces.map((p) => p.kind)).toEqual(["channel", "crew"]);
  });

  it("an event for another workspace leaves this one alone", () => {
    const other = create(WorkspaceSetupSchema, { state: "done", answered: 9, total: 9 });
    const before = bootstrap(bootstrap(initialState(), "ws1", asking), "ws2");
    const s = applyAll(before, setupEvent("ws2", "ws2", other));
    expect(s.setup.ws1).toBe(asking);
    expect(s.setup.ws2?.answered).toBe(9);
    // A payload naming a different workspace than its envelope is not applied anywhere.
    expect(envelopeToActions(setupEvent("ws1", "ws2", other), 0)).toEqual([]);
  });

  it("a later bootstrap without setup keeps what the store holds", () => {
    const s = bootstrap(bootstrap(initialState(), "ws1", asking), "ws1");
    expect(s.setup.ws1).toBe(asking);
  });
});

describe("startProductTrial", () => {
  it("asks for the add-on, returns the trial and adds it to the stored setup", async () => {
    const calls: StartProductTrialRequest[] = [];
    const trial = create(ProductTrialSchema, {
      addon: "blueprint",
      startedAt: timestampFromMs(Date.UTC(2026, 11, 18)),
      endsAt: timestampFromMs(Date.UTC(2026, 11, 25)),
    });
    const transport = createRouterTransport(({ service }) => {
      service(AuthService, {});
      service(WorkspaceService, {
        getBootstrap: () => ({ workspace: create(WorkspaceSchema, { id: "ws1" }), setup: asking }),
        startProductTrial: (req) => {
          calls.push(req);
          return { trial };
        },
      });
    });
    const client = createTankClient({
      baseUrl: "http://unused",
      wsUrl: "ws://unused",
      auth: "cookie",
      transport,
    });
    await client.bootstrap("ws1");

    const got = await client.startProductTrial("ws1", "blueprint");

    expect(calls.map((c) => [c.workspaceId, c.addon])).toEqual([["ws1", "blueprint"]]);
    expect(got?.addon).toBe("blueprint");
    expect(got?.endsAt?.seconds).toBe(trial.endsAt?.seconds);
    const setup = client.store.getState().setup.ws1;
    expect(setup?.trials.map((t) => t.addon)).toEqual(["blueprint"]);
    expect(setup?.pieces).toEqual(asking.pieces);
  });
});

// Robby, 2026-12-19: "atlas wasn't enabled for a week". Guide's "Try Atlas" started the trial,
// but the entitlements bootstrap had read stayed as they were, so Atlas stayed locked.
describe("a free week opens the product at once", () => {
  const week = (addon: string, endsInMs: number) =>
    create(ProductTrialSchema, { addon, endsAt: timestampFromMs(Date.now() + endsInMs) });
  const free = create(EntitlementsSchema, { plan: "free", addons: [] });

  it("startProductTrial counts the trial among the entitlements' add-ons", async () => {
    const transport = createRouterTransport(({ service }) => {
      service(AuthService, {});
      service(WorkspaceService, {
        getBootstrap: () => ({
          workspace: create(WorkspaceSchema, { id: "ws1" }),
          setup: asking,
          entitlements: free,
        }),
        startProductTrial: (req) => ({ trial: week(req.addon, 7 * 86_400_000) }),
      });
    });
    const client = createTankClient({
      baseUrl: "http://unused",
      wsUrl: "ws://unused",
      auth: "cookie",
      transport,
    });
    await client.bootstrap("ws1");
    expect(client.store.getState().entitlements.ws1?.addons).toEqual([]);

    await client.startProductTrial("ws1", "atlas");

    expect(client.store.getState().entitlements.ws1?.addons).toEqual(["atlas"]);
  });

  it("workspace_setup.updated with a running trial turns the add-on on; a lapsed one does not", () => {
    const before = reduce(initialState(), {
      type: "bootstrap",
      workspace: create(WorkspaceSchema, { id: "ws1" }),
      me: undefined,
      channels: [],
      readStates: [],
      members: [],
      entitlements: free,
      setup: asking,
    });
    const next = create(WorkspaceSetupSchema, {
      ...asking,
      trials: [week("atlas", 86_400_000), week("books", -86_400_000)],
    });
    const s = applyAll(before, setupEvent("ws1", "ws1", next));
    expect(s.entitlements.ws1?.addons).toEqual(["atlas"]);
  });
});

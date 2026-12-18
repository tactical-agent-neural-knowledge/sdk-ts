import { create } from "@bufbuild/protobuf";
import { anyPack } from "@bufbuild/protobuf/wkt";
import { describe, expect, it } from "vitest";
import { EnvelopeSchema, WorkspaceSetupUpdatedSchema } from "../contracts/tank/events/v1/events_pb.js";
import {
  ProductTrialSchema,
  SetupPieceSchema,
  WorkspaceSchema,
  type WorkspaceSetup,
  WorkspaceSetupSchema,
} from "../contracts/tank/workspace/v1/workspace_pb.js";
import { envelopeToActions, TankStore, unpackEnvelope } from "./store.js";

const piece = (kind: string, label: string, refId: string) =>
  create(SetupPieceSchema, { kind, label, refId });

const setup = (pieces: ReturnType<typeof piece>[], over: Partial<WorkspaceSetup> = {}): WorkspaceSetup =>
  create(WorkspaceSetupSchema, { state: "asking", answered: 2, total: 9, pieces, trials: [], ...over });

function bootstrap(store: TankStore, s: WorkspaceSetup | null | undefined): void {
  store.dispatch({
    type: "bootstrap",
    workspace: create(WorkspaceSchema, { id: "ws1", name: "Acme" }),
    me: undefined,
    channels: [],
    readStates: [],
    members: [],
    setup: s,
  });
}

function setupEvent(s: WorkspaceSetup | undefined) {
  return create(EnvelopeSchema, {
    workspaceId: "ws1",
    payload: anyPack(
      WorkspaceSetupUpdatedSchema,
      create(WorkspaceSetupUpdatedSchema, { workspaceId: "ws1", setup: s }),
    ),
  });
}

describe("workspace setup in the store", () => {
  it("a bootstrap sets the setup, a bootstrap that says there is none clears it, and an absent field leaves it", () => {
    const store = new TankStore();
    bootstrap(store, setup([piece("channel", "#design", "c1")]));
    expect(store.getState().workspaceSetup.ws1?.pieces.map((p) => p.label)).toEqual(["#design"]);

    // A cached snapshot from before the field existed says nothing about setup.
    bootstrap(store, undefined);
    expect(store.getState().workspaceSetup.ws1?.pieces.map((p) => p.label)).toEqual(["#design"]);

    bootstrap(store, null);
    expect(store.getState().workspaceSetup.ws1).toBeUndefined();
  });

  it("workspace_setup.updated replaces the whole setup, pieces in the order Guide built them", () => {
    const store = new TankStore();
    bootstrap(store, setup([piece("channel", "#design", "c1")]));

    store.applyEnvelope(
      setupEvent(
        setup(
          [
            piece("channel", "#design", "c1"),
            piece("crew", "@researcher", "u9"),
            piece("blueprint", "Blueprint", "blueprint"),
          ],
          {
            answered: 3,
            trials: [create(ProductTrialSchema, { addon: "blueprint" })],
          },
        ),
      ),
    );

    const got = store.getState().workspaceSetup.ws1;
    expect(got?.answered).toBe(3);
    expect(got?.pieces.map((p) => [p.kind, p.label])).toEqual([
      ["channel", "#design"],
      ["crew", "@researcher"],
      ["blueprint", "Blueprint"],
    ]);
    expect(got?.trials.map((t) => t.addon)).toEqual(["blueprint"]);
  });

  it("an event without a setup clears the workspace's setup", () => {
    const store = new TankStore();
    bootstrap(store, setup([piece("channel", "#design", "c1")]));
    store.applyEnvelope(setupEvent(undefined));
    expect(store.getState().workspaceSetup.ws1).toBeUndefined();
  });

  it("decodes the event as WorkspaceSetupUpdated and maps it to one setup action", () => {
    const env = setupEvent(setup([piece("code", "acme/site", "acme/site")]));
    expect(unpackEnvelope(env)?.$typeName).toBe("tank.events.v1.WorkspaceSetupUpdated");
    const actions = envelopeToActions(env, 0);
    expect(actions).toHaveLength(1);
    expect(actions[0]).toMatchObject({
      type: "workspaceSetup/set",
      workspaceId: "ws1",
      setup: { state: "asking" },
    });
  });
});

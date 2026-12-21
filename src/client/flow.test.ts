import { describe, expect, it } from "vitest";
import { Fidelity, FlowService, RunKind, RunState, Scenario } from "../contracts/flow.js";
import { createTankClient } from "./index.js";

describe("Flow", () => {
  it("is on the client and the flat contracts", () => {
    const c = createTankClient({
      baseUrl: "https://api.tank.chat",
      wsUrl: "wss://api.tank.chat/ws",
      auth: "cookie",
    });
    expect(typeof c.flow.quoteFlow).toBe("function");
    expect(typeof c.flow.startFlow).toBe("function");
    expect(typeof c.flow.watchFlow).toBe("function");
    expect(typeof c.flow.approveFlow).toBe("function");
    expect(FlowService.typeName).toBe("tank.flow.v1.FlowService");
    expect(Scenario.GROUND_VEHICLE).toBe(1);
    expect(RunKind.SOLVE).toBe(1);
    expect(Fidelity.STANDARD).toBe(2);
    expect(RunState.NEEDS_APPROVAL).toBe(9);
  });
});

import { describe, expect, it } from "vitest";
import { ReconstructMode, ReconstructService, ReconstructState } from "../contracts/vision.js";
import { createTankClient } from "./index.js";

describe("Camera to 3D", () => {
  it("is on the client and the flat contracts", () => {
    const c = createTankClient({
      baseUrl: "https://api.tank.chat",
      wsUrl: "wss://api.tank.chat/ws",
      auth: "cookie",
    });
    expect(typeof c.reconstruct.readFrame).toBe("function");
    expect(typeof c.reconstruct.startReconstruction).toBe("function");
    expect(typeof c.reconstruct.watchReconstruction).toBe("function");
    expect(typeof c.reconstruct.placeOnBoard).toBe("function");
    expect(ReconstructService.typeName).toBe("tank.vision.v1.ReconstructService");
    expect(ReconstructMode.SINGLE).toBe(1);
    expect(ReconstructState.DONE).toBe(7);
  });
});

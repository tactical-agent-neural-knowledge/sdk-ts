import { describe, expect, it } from "vitest";
import {
  NeuralCameraService,
  NeuralEditService,
  NeuralLibraryService,
  NeuralStudioService,
  RoughCutRequestSchema,
  ScreenStudioService,
} from "../contracts/assets.js";
import { NeuralReviewService, PublicNeuralReviewService } from "../contracts/review.js";
import { createPublicNeuralReviewClient, createTankClient } from "./index.js";

describe("Neural video services", () => {
  it("are on the client and the flat contracts", () => {
    const c = createTankClient({
      baseUrl: "https://api.tank.chat",
      wsUrl: "wss://api.tank.chat/ws",
      auth: "cookie",
    });
    expect(typeof c.neuralReview.firstReview).toBe("function");
    expect(typeof c.neuralEdit.roughCut).toBe("function");
    expect(typeof c.neuralCamera.takeTick).toBe("function");
    expect(typeof c.neuralStudio.morningReport).toBe("function");
    expect(typeof c.neuralLibrary.askLibrary).toBe("function");
    expect(typeof c.screenStudio.startRecording).toBe("function");
    expect(ScreenStudioService.typeName).toBe("tank.assets.v1.ScreenStudioService");
    expect(NeuralLibraryService.typeName).toBe("tank.assets.v1.NeuralLibraryService");
    expect(NeuralStudioService.typeName).toBe("tank.assets.v1.NeuralStudioService");
    expect(NeuralReviewService.typeName).toBe("tank.review.v1.NeuralReviewService");
    expect(NeuralEditService.typeName).toBe("tank.assets.v1.NeuralEditService");
    expect(NeuralCameraService.typeName).toBe("tank.assets.v1.NeuralCameraService");
    expect(RoughCutRequestSchema.typeName).toBe("tank.assets.v1.RoughCutRequest");
  });
  it("lets a review link ask the video without a cookie", () => {
    const pub = createPublicNeuralReviewClient({ baseUrl: "https://api.tank.chat/" });
    expect(typeof pub.askReviewVideo).toBe("function");
    expect(PublicNeuralReviewService.methods.length).toBe(1);
  });
});

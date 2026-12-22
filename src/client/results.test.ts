import { describe, expect, it } from "vitest";
import {
  PublicResultCatalogService,
  ResultCatalogService,
  ReviewState,
  VerticalState,
} from "../contracts/results.js";
import { createTankClient } from "./index.js";

describe("client.results", () => {
  it("reaches the results catalog and its public read", () => {
    const c = createTankClient({
      baseUrl: "https://api.tank.chat",
      wsUrl: "wss://api.tank.chat/ws",
      auth: "cookie",
    });
    expect(typeof c.results.listVerticals).toBe("function");
    expect(typeof c.results.listEntries).toBe("function");
    expect(typeof c.results.scoreEntry).toBe("function");
    expect(typeof c.results.publishEntry).toBe("function");
    expect(typeof c.publicResults.listPublishedEntries).toBe("function");
    expect(ResultCatalogService.typeName).toBe("tank.results.v1.ResultCatalogService");
    expect(PublicResultCatalogService.typeName).toBe("tank.results.v1.PublicResultCatalogService");
    expect(VerticalState.ACTIVE).toBe(1);
    expect(ReviewState.REVIEWED).toBe(3);
  });
});

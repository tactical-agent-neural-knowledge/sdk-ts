import { create } from "@bufbuild/protobuf";
import { createRouterTransport } from "@connectrpc/connect";
import { describe, expect, it } from "vitest";
import * as flatChannel from "../contracts/channel.js";
import * as flatFiles from "../contracts/files.js";
import { AssetSchema, AssetsService } from "../contracts/tank/assets/v1/assets_pb.js";
import { ChannelConnectionService } from "../contracts/tank/channel/v1/connections_pb.js";
import { MediaService } from "../contracts/tank/files/v1/media_pb.js";
import { createTankClient } from "./client.js";

// The content library reaches web and mobile through this package: its clients on the
// TankClient, and its second-file messages on the flat contracts paths.
describe("content library clients", () => {
  it("searches assets through the TankClient", async () => {
    const transport = createRouterTransport(({ service }) => {
      service(AssetsService, {
        searchAssets: (req) => ({
          assets: [create(AssetSchema, { id: "a1", title: "Drone", tags: req.filter?.tags ?? [] })],
          total: 1,
        }),
      });
    });
    const c = createTankClient({
      baseUrl: "http://unused",
      auth: "cookie",
      transport,
      realtime: { enabled: false },
    } as never);
    const res = await c.assets.searchAssets({ workspaceId: "w1", filter: { tags: ["aerial"] } });
    expect(res.assets[0]?.tags).toEqual(["aerial"]);
    expect(c.media).toBeDefined();
    expect(c.connections).toBeDefined();
    expect(c.breakout).toBeDefined();
  });

  it("exports the second file of a package on its flat path", () => {
    expect(flatChannel.ChannelConnectionService).toBe(ChannelConnectionService);
    expect(flatFiles.MediaService).toBe(MediaService);
  });
});

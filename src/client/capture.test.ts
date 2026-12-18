import { create, fromBinary, toBinary } from "@bufbuild/protobuf";
import { createRouterTransport } from "@connectrpc/connect";
import { describe, expect, it } from "vitest";
import * as flatCapture from "../contracts/capture.js";
import {
  CaptureDeviceSchema,
  CaptureService,
  CreateClipUploadRequestSchema,
  DeviceKind,
} from "../contracts/tank/capture/v1/capture_pb.js";
import { MarkerFormat, ReviewService } from "../contracts/tank/review/v1/review_pb.js";
import { deviceKindLabel, markerFormatOf, normalizePairingCode } from "./capture.js";
import { createTankClient } from "./client.js";

const client = (transport: ReturnType<typeof createRouterTransport>) =>
  createTankClient({
    baseUrl: "http://unused",
    auth: "cookie",
    transport,
    realtime: { enabled: false },
  } as never);

describe("camera to cloud", () => {
  it("keeps a take's metadata through the wire", () => {
    const sent = create(CreateClipUploadRequestSchema, {
      name: "A001C003.mov",
      size: 5n << 30n,
      proxyClipId: "clip1",
      metadata: { reel: "A001", scene: "12", take: "3", fpsNum: 24000, fpsDen: 1001, extra: { iso: "800" } },
    });
    const got = fromBinary(CreateClipUploadRequestSchema, toBinary(CreateClipUploadRequestSchema, sent));
    expect(got.size).toBe(5n << 30n);
    expect(got.metadata?.extra.iso).toBe("800");
    expect(got.proxyClipId).toBe("clip1");
  });

  it("approves a pairing through the TankClient", async () => {
    const transport = createRouterTransport(({ service }) => {
      service(CaptureService, {
        approvePairing: (req) => ({
          device: create(CaptureDeviceSchema, {
            id: "d1",
            channelId: req.channelId,
            kind: DeviceKind.CAMERA,
          }),
        }),
      });
      service(ReviewService, {
        exportMarkers: (req) => ({
          filename: "a.edl",
          content: new TextEncoder().encode("TITLE"),
          markerCount: req.format,
        }),
      });
    });
    const c = client(transport);
    const res = await c.capture.approvePairing({ userCode: "KQ7-4MZ", workspaceId: "w1", channelId: "c1" });
    expect(res.device?.channelId).toBe("c1");
    const m = await c.review.exportMarkers({ assetId: "a1", format: MarkerFormat.RESOLVE_EDL });
    expect(m.filename).toBe("a.edl");
    expect(c.captureDevice).toBeDefined();
  });

  it("reaches the flat path", () => {
    expect(flatCapture.CaptureService).toBe(CaptureService);
  });

  it("reads codes, kinds and marker files", () => {
    expect(normalizePairingCode(" kq7 4mz ")).toBe("KQ7-4MZ");
    expect(normalizePairingCode("KQ7")).toBe("");
    expect(deviceKindLabel(DeviceKind.EDITOR, "resolve")).toBe("DaVinci Resolve");
    expect(deviceKindLabel(DeviceKind.CAMERA)).toBe("Camera");
    expect(markerFormatOf("Cut 1.fcpxml")).toBe(MarkerFormat.FCPXML);
    expect(markerFormatOf("markers.EDL")).toBe(MarkerFormat.RESOLVE_EDL);
    expect(markerFormatOf("x.mov")).toBe(MarkerFormat.UNSPECIFIED);
  });
});

import { create, fromBinary, toBinary } from "@bufbuild/protobuf";
import { describe, expect, it } from "vitest";
import { AssetSchema } from "../contracts/tank/assets/v1/assets_pb.js";
import { CreateMediaUploadRequestSchema } from "../contracts/tank/files/v1/media_pb.js";

describe("Live Photos", () => {
  it("keeps the motion clip's still and the asset's motion link through the wire", () => {
    const up = create(CreateMediaUploadRequestSchema, { name: "IMG_0001.mov", livePhotoOfFileId: "f-still" });
    const back = fromBinary(CreateMediaUploadRequestSchema, toBinary(CreateMediaUploadRequestSchema, up));
    expect(back.livePhotoOfFileId).toBe("f-still");
    const a = create(AssetSchema, { id: "a1", kind: "image", liveVideoUrl: "https://cdn/live.mov" });
    expect(fromBinary(AssetSchema, toBinary(AssetSchema, a)).liveVideoUrl).toBe("https://cdn/live.mov");
  });
});

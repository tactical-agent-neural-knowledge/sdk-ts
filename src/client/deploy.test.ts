import { create, fromBinary, toBinary } from "@bufbuild/protobuf";
import { describe, expect, it } from "vitest";
import { RepoDeliverySchema } from "../contracts/tank/agent/v1/agent_pb.js";
import { AwsConfigSchema } from "../contracts/tank/infra/v1/infra_pb.js";
import {
  deployCount,
  deployForm,
  deployFromForm,
  parseClusters,
  parseNames,
  releaseSecretNameOk,
  releaseState,
} from "./deploy.js";

describe("releaseState", () => {
  it("reads the server's state", () => {
    expect(releaseState(create(RepoDeliverySchema, { releaseState: "on_tank" }))).toBe("on_tank");
    expect(releaseState(create(RepoDeliverySchema, { releaseState: "needs_release_spec" }))).toBe(
      "needs_release_spec",
    );
  });
  it("reads today's reasons when the server sends no state", () => {
    expect(
      releaseState(
        create(RepoDeliverySchema, {
          reason:
            "TANK checks this repository now. To build and deploy it too, TANK needs access to the cloud it deploys to: connect that account for deploys under Infrastructure.",
        }),
      ),
    ).toBe("needs_deploy_target");
    expect(
      releaseState(
        create(RepoDeliverySchema, { reason: "… add .tank/release.yaml to the repository, or …" }),
      ),
    ).toBe("needs_release_spec");
    expect(releaseState(create(RepoDeliverySchema, { reason: "something else" }))).toBe("");
    expect(releaseState(undefined)).toBe("");
  });
});

describe("deploy form", () => {
  it("parses names and clusters", () => {
    expect(parseNames("web, api\napi  core ")).toEqual(["web", "api", "core"]);
    const c = parseClusters("prod web api\n\nstaging");
    expect(c.map((x) => [x.name, x.namespaces])).toEqual([
      ["prod", ["web", "api"]],
      ["staging", []],
    ]);
  });
  it("round-trips through the wire with every field set", () => {
    const f = {
      roleArn: "arn:aws:iam::1:role/tank-deploy",
      region: "us-east-1",
      ecr: "web\napi",
      eks: "prod web",
      buckets: "site",
      distributions: "E123",
      lambdas: "socket",
    };
    const aws = create(AwsConfigSchema, { deployRoleArn: f.roleArn, deploy: deployFromForm(f) });
    const back = fromBinary(AwsConfigSchema, toBinary(AwsConfigSchema, aws));
    expect(deployForm(back)).toEqual(f);
    expect(deployCount(back.deploy)).toBe(6);
    expect(deployCount(undefined)).toBe(0);
  });
});

describe("releaseSecretNameOk", () => {
  it("takes the names a release.yaml uses", () => {
    expect(releaseSecretNameOk("EXPO_TOKEN")).toBe(true);
    expect(releaseSecretNameOk("_x.y-z")).toBe(true);
    expect(releaseSecretNameOk("1BAD")).toBe(false);
    expect(releaseSecretNameOk("has space")).toBe(false);
    expect(releaseSecretNameOk("")).toBe(false);
  });
});

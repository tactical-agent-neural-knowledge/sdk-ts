import { create } from "@bufbuild/protobuf";
import type { RepoDelivery } from "../contracts/tank/agent/v1/agent_pb.js";
import {
  type AwsConfig,
  type AwsDeploy,
  AwsDeployClusterSchema,
  AwsDeploySchema,
} from "../contracts/tank/infra/v1/infra_pb.js";

/**
 * TANK deploys external workspaces (2026-12-03): an AWS connection's deploy access, and where
 * TANK building and deploying another organization's repository stands. The sentences and
 * rules live here so web and mobile cannot drift.
 */
export const DEPLOY_COPY = {
  title: "Deploys",
  intro: "Let TANK build and deploy into this account. TANK only touches what you list here.",
  roleLabel: "Deploy role ARN",
  roleHelp: "The tank-deploy role from the setup below. It uses the same external ID as the read role.",
  regionLabel: "Region",
  ecrLabel: "ECR repositories",
  eksLabel: "EKS clusters",
  eksHelp: "One per line: cluster, then its namespaces. For example: prod web api",
  bucketsLabel: "S3 buckets",
  distributionsLabel: "CloudFront distributions",
  lambdaLabel: "Lambda functions",
  listHelp: "Separate names with commas or new lines.",
  save: "Save deploy access",
  saved: "Deploy access saved.",
  test: "Test deploy access",
  testing: "Testing…",
  setupTitle: "Set up the deploy role",
  setupIntro: "Create the tank-deploy role with one of these. It grants exactly the resources listed above.",
  setupPending: "The deploy setup is not available yet. It shows here as soon as it is.",
  setupSaveFirst: "Save the resources first. The setup grants exactly what is listed.",
  testUnavailable: "Deploy tests are not available yet.",
  off: "TANK does not deploy here yet.",
  onFor: (n: number) =>
    n === 1 ? "TANK can deploy 1 resource here." : `TANK can deploy ${n} resources here.`,
  adminsOnly: "Workspace admins on Premium set up deploys.",
} as const;

/**
 * Release secrets: values a release into the workspace's own cloud reads by exact name (a helm
 * step's secrets:, an eas step's Expo token and App Store Connect key). Write only.
 */
export const RELEASE_SECRETS_COPY = {
  title: "Release secrets",
  intro:
    "Values your releases read by name, like EXPO_TOKEN. TANK keeps them in Lockbox and never shows them again.",
  none: "No release secrets yet.",
  nameLabel: "Name",
  valueLabel: "Value",
  add: "Add secret",
  replace: "Replace",
  remove: "Delete",
  removeConfirm: (name: string) => `Delete ${name}? Releases that use it will stop until it is added again.`,
  saved: "Secret saved.",
  removed: "Secret deleted.",
  updated: (when: string) => `Set ${when}`,
  unavailable: "Release secrets are not available yet.",
  adminsOnly: "Workspace admins on Premium manage release secrets.",
} as const;

/** The names releases commonly read, offered as one-tap starts. */
export const SUGGESTED_RELEASE_SECRETS = [
  "EXPO_TOKEN",
  "ASC_KEY_ID",
  "ASC_ISSUER_ID",
  "ASC_API_KEY_P8",
] as const;

/** A release secret's name as a release.yaml can use it. Same rule as the control plane. */
export function releaseSecretNameOk(name: string): boolean {
  return /^[A-Za-z_][A-Za-z0-9_.-]{0,99}$/.test(name);
}

/** Where TANK building and deploying another organization's repository stands. */
export type ReleaseState = "needs_deploy_target" | "needs_release_spec" | "on_tank" | "";

export const RELEASE_COPY = {
  needs_deploy_target: {
    text: "TANK checks this repository. To build and deploy it, connect the cloud it deploys to.",
    action: "Set up deploys",
  },
  needs_release_spec: {
    text: "TANK needs a release definition for this repository. TANK will open a pull request that adds one.",
    action: "Open the pull request",
  },
  on_tank: { text: "TANK builds and deploys this repository into your cloud.", action: "" },
} as const;

/**
 * The release state of a repository. The server's release_state when it sends one; until
 * every control plane does, the two reasons it already gives are read for the same states.
 */
export function releaseState(r: Pick<RepoDelivery, "releaseState" | "reason"> | undefined): ReleaseState {
  if (!r) return "";
  const s = r.releaseState ?? "";
  if (s === "needs_deploy_target" || s === "needs_release_spec" || s === "on_tank") return s;
  const reason = r.reason ?? "";
  if (reason.includes("needs access to the cloud it deploys to")) return "needs_deploy_target";
  if (reason.includes(".tank/release.yaml")) return "needs_release_spec";
  return "";
}

/** Names typed into a list field: split on commas, spaces and new lines; trimmed, no repeats. */
export function parseNames(text: string): string[] {
  const out: string[] = [];
  for (const part of text.split(/[\s,]+/)) {
    const p = part.trim();
    if (p && !out.includes(p)) out.push(p);
  }
  return out;
}

/** EKS clusters typed one per line: the cluster, then its namespaces. */
export function parseClusters(text: string): AwsDeploy["eksClusters"] {
  const out: AwsDeploy["eksClusters"] = [];
  for (const line of text.split("\n")) {
    const [name, ...namespaces] = parseNames(line);
    if (!name) continue;
    out.push(create(AwsDeployClusterSchema, { name, namespaces }));
  }
  return out;
}

export function formatClusters(clusters: AwsDeploy["eksClusters"] | undefined): string {
  return (clusters ?? []).map((c) => [c.name, ...c.namespaces].join(" ")).join("\n");
}

/** The deploy fields as a form edits them. */
export interface DeployForm {
  roleArn: string;
  region: string;
  ecr: string;
  eks: string;
  buckets: string;
  distributions: string;
  lambdas: string;
}

export function deployForm(aws: AwsConfig | undefined): DeployForm {
  const d = aws?.deploy;
  return {
    roleArn: aws?.deployRoleArn ?? "",
    region: d?.region ?? "",
    ecr: (d?.ecrRepositories ?? []).join("\n"),
    eks: formatClusters(d?.eksClusters),
    buckets: (d?.buckets ?? []).join("\n"),
    distributions: (d?.distributions ?? []).join("\n"),
    lambdas: (d?.lambdaFunctions ?? []).join("\n"),
  };
}

/** The AwsDeploy a form describes, built with create() so every field is set on the wire. */
export function deployFromForm(f: DeployForm): AwsDeploy {
  return create(AwsDeploySchema, {
    region: f.region.trim(),
    ecrRepositories: parseNames(f.ecr),
    eksClusters: parseClusters(f.eks),
    buckets: parseNames(f.buckets),
    distributions: parseNames(f.distributions),
    lambdaFunctions: parseNames(f.lambdas),
  });
}

/** How many resources a deploy list names. */
export function deployCount(d: AwsDeploy | undefined): number {
  if (!d) return 0;
  return (
    d.ecrRepositories.length +
    d.eksClusters.length +
    d.buckets.length +
    d.distributions.length +
    d.lambdaFunctions.length
  );
}

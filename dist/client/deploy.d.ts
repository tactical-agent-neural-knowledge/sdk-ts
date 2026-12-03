import type { RepoDelivery } from "../contracts/tank/agent/v1/agent_pb.js";
import { type AwsConfig, type AwsDeploy } from "../contracts/tank/infra/v1/infra_pb.js";
/**
 * TANK deploys external workspaces (2026-12-03): an AWS connection's deploy access, and where
 * TANK building and deploying another organization's repository stands. The sentences and
 * rules live here so web and mobile cannot drift.
 */
export declare const DEPLOY_COPY: {
    readonly title: "Deploys";
    readonly intro: "Let TANK build and deploy into this account. TANK only touches what you list here.";
    readonly roleLabel: "Deploy role ARN";
    readonly roleHelp: "The tank-deploy role from the setup below. It uses the same external ID as the read role.";
    readonly regionLabel: "Region";
    readonly ecrLabel: "ECR repositories";
    readonly eksLabel: "EKS clusters";
    readonly eksHelp: "One per line: cluster, then its namespaces. For example: prod web api";
    readonly bucketsLabel: "S3 buckets";
    readonly distributionsLabel: "CloudFront distributions";
    readonly lambdaLabel: "Lambda functions";
    readonly listHelp: "Separate names with commas or new lines.";
    readonly save: "Save deploy access";
    readonly saved: "Deploy access saved.";
    readonly test: "Test deploy access";
    readonly testing: "Testing…";
    readonly setupTitle: "Set up the deploy role";
    readonly setupIntro: "Create the tank-deploy role with one of these. It grants exactly the resources listed above.";
    readonly setupPending: "The deploy setup is not available yet. It shows here as soon as it is.";
    readonly setupSaveFirst: "Save the resources first. The setup grants exactly what is listed.";
    readonly testUnavailable: "Deploy tests are not available yet.";
    readonly off: "TANK does not deploy here yet.";
    readonly onFor: (n: number) => string;
    readonly adminsOnly: "Workspace admins on Premium set up deploys.";
};
/** Where TANK building and deploying another organization's repository stands. */
export type ReleaseState = "needs_deploy_target" | "needs_release_spec" | "on_tank" | "";
export declare const RELEASE_COPY: {
    readonly needs_deploy_target: {
        readonly text: "TANK checks this repository. To build and deploy it, connect the cloud it deploys to.";
        readonly action: "Set up deploys";
    };
    readonly needs_release_spec: {
        readonly text: "TANK needs a release definition for this repository. TANK will open a pull request that adds one.";
        readonly action: "Open the pull request";
    };
    readonly on_tank: {
        readonly text: "TANK builds and deploys this repository into your cloud.";
        readonly action: "";
    };
};
/**
 * The release state of a repository. The server's release_state when it sends one; until
 * every control plane does, the two reasons it already gives are read for the same states.
 */
export declare function releaseState(r: Pick<RepoDelivery, "releaseState" | "reason"> | undefined): ReleaseState;
/** Names typed into a list field: split on commas, spaces and new lines; trimmed, no repeats. */
export declare function parseNames(text: string): string[];
/** EKS clusters typed one per line: the cluster, then its namespaces. */
export declare function parseClusters(text: string): AwsDeploy["eksClusters"];
export declare function formatClusters(clusters: AwsDeploy["eksClusters"] | undefined): string;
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
export declare function deployForm(aws: AwsConfig | undefined): DeployForm;
/** The AwsDeploy a form describes, built with create() so every field is set on the wire. */
export declare function deployFromForm(f: DeployForm): AwsDeploy;
/** How many resources a deploy list names. */
export declare function deployCount(d: AwsDeploy | undefined): number;

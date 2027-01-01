import type { GenEnum, GenFile, GenMessage, GenService } from "@bufbuild/protobuf/codegenv1";
import type { Timestamp } from "@bufbuild/protobuf/wkt";
import type { DismissPredictedWorkRequest, ListPredictedWorkRequest, ListPredictedWorkResponse, ListRepoDeliveryRequest, ListRepoDeliveryResponse, Run, SetRepoDeliveryRequest, SetRepoDeliveryResponse, SetWorkspaceAutoRequest, SetWorkspaceAutoResponse, SetWorkspaceDeliveryRequest, SetWorkspaceDeliveryResponse, TakePredictedWorkRequest, TakePredictedWorkResponse, TreadPlan, TreadPlanItem, TreadSettings } from "../../agent/v1/agent_pb.js";
import type { AppAccount, CallToolRequest, CallToolResponse, GetToolsRequest, GetToolsResponse, ListAppsRequest, ListAppsResponse } from "../../apps/v1/apps_pb.js";
import type { Asset, AssetFilter } from "../../assets/v1/assets_pb.js";
import type { Blocks, Check, GateKind, PlanStep, StepStatus } from "../../blocks/v1/blocks_pb.js";
import type { Board, RunReplay } from "../../board/v1/board_pb.js";
import type { CashSummary, Customer, Expense, Goal, Invoice, InvoiceLine, Recurring, Report } from "../../books/v1/books_pb.js";
import type { Answer, Canvas } from "../../canvas/v1/canvas_pb.js";
import type { CritiqueResponse, Rule, SearchResponse } from "../../gallery/v1/gallery_pb.js";
import type { Guardrail, GuardrailKind, GuardrailScope, Rating, Verdict } from "../../guardrails/v1/guardrails_pb.js";
import type { CreateConnectionRequest, CreateConnectionResponse, CreateRelayRequest, CreateRelayResponse, DeleteConnectionRequest, DeleteConnectionResponse, DeleteReleaseSecretRequest, DeleteReleaseSecretResponse, DeleteRunbookRequest, DeleteRunbookResponse, GetConnectionRequest, GetConnectionResponse, GetSetupGuideRequest, GetSetupGuideResponse, ListConnectionsRequest, ListConnectionsResponse, ListRelaysRequest, ListRelaysResponse, ListReleaseSecretsRequest, ListReleaseSecretsResponse, ListRunbooksRequest as ListRunbooksRequest$1, ListRunbooksResponse as ListRunbooksResponse$1, ListUsesRequest, ListUsesResponse, ListWorkflowCandidatesRequest, ListWorkflowCandidatesResponse, Provider, PutReleaseSecretRequest, PutReleaseSecretResponse, PutRunbookRequest, PutRunbookResponse, RevokeRelayRequest, RevokeRelayResponse, Runbook, SignInTestLoginRequest, TestConnectionRequest, TestConnectionResponse, UpdateConnectionRequest, UpdateConnectionResponse } from "../../infra/v1/infra_pb.js";
import type { ApiKey, GetApiUsageResponse } from "../../neural/v1/neural_pb.js";
import type { Account, Platform, Post } from "../../social/v1/social_pb.js";
import type { Reconstruction, ReconstructMode } from "../../vision/v1/vision_pb.js";
import type { PreparationState } from "../../workspace/v1/workspace_pb.js";
import type { JsonObject, Message } from "@bufbuild/protobuf";
/**
 * Describes the file tank/agentctl/v1/agentctl.proto.
 */
export declare const file_tank_agentctl_v1_agentctl: GenFile;
/**
 * A file a human put in the thread. The sandbox has no route to the file
 * store, so the bytes come back through GetAttachment; this is only what the
 * agent needs to decide whether it wants them.
 *
 * @generated from message tank.agentctl.v1.Attachment
 */
export type Attachment = Message<"tank.agentctl.v1.Attachment"> & {
    /**
     * @generated from field: string file_id = 1;
     */
    fileId: string;
    /**
     * @generated from field: string name = 2;
     */
    name: string;
    /**
     * @generated from field: string mime = 3;
     */
    mime: string;
    /**
     * @generated from field: int64 size = 4;
     */
    size: bigint;
    /**
     * the message it arrived on
     *
     * @generated from field: string message_id = 5;
     */
    messageId: string;
};
/**
 * Describes the message tank.agentctl.v1.Attachment.
 * Use `create(AttachmentSchema)` to create a new message.
 */
export declare const AttachmentSchema: GenMessage<Attachment>;
/**
 * @generated from message tank.agentctl.v1.ThreadMessage
 */
export type ThreadMessage = Message<"tank.agentctl.v1.ThreadMessage"> & {
    /**
     * @generated from field: string message_id = 1;
     */
    messageId: string;
    /**
     * @generated from field: string author_id = 2;
     */
    authorId: string;
    /**
     * @generated from field: string author_name = 3;
     */
    authorName: string;
    /**
     * user | bot | agent
     *
     * @generated from field: string author_kind = 4;
     */
    authorKind: string;
    /**
     * @generated from field: string text = 5;
     */
    text: string;
    /**
     * @generated from field: google.protobuf.Timestamp created_at = 6;
     */
    createdAt?: Timestamp;
    /**
     * @generated from field: repeated tank.agentctl.v1.Attachment attachments = 7;
     */
    attachments: Attachment[];
};
/**
 * Describes the message tank.agentctl.v1.ThreadMessage.
 * Use `create(ThreadMessageSchema)` to create a new message.
 */
export declare const ThreadMessageSchema: GenMessage<ThreadMessage>;
/**
 * The subset of policy.v1 the runner enforces locally (deny lists, models,
 * limits). The control plane remains authoritative; this is a mirror.
 *
 * @generated from message tank.agentctl.v1.PolicySummary
 */
export type PolicySummary = Message<"tank.agentctl.v1.PolicySummary"> & {
    /**
     * propose_only | can_merge
     *
     * @generated from field: string mode = 1;
     */
    mode: string;
    /**
     * @generated from field: repeated string tools_deny = 2;
     */
    toolsDeny: string[];
    /**
     * @generated from field: repeated string network_allowed_hosts = 3;
     */
    networkAllowedHosts: string[];
    /**
     * @generated from field: string default_model = 4;
     */
    defaultModel: string;
    /**
     * @generated from field: string subagent_model = 5;
     */
    subagentModel: string;
    /**
     * @generated from field: int32 max_turns = 6;
     */
    maxTurns: number;
    /**
     * @generated from field: double max_budget_usd = 7;
     */
    maxBudgetUsd: number;
    /**
     * advisory rules surfaced to the model
     *
     * @generated from field: repeated string rules = 8;
     */
    rules: string[];
    /**
     * policy's tools.gate.destructive_tool: the patterns that must open a
     * destructive_tool gate instead of running.
     *
     * This field was absent until 2026-10-07, and its absence was not a weak
     * control but no control at all. The patterns were in every workspace's
     * policy, the control plane evaluated them, and nothing inside a sandbox was
     * ever told about them — so the gate the policy promised could not open and
     * the command simply ran. A deny list the runner cannot see denies nothing.
     *
     * @generated from field: repeated string tools_gate_destructive = 9;
     */
    toolsGateDestructive: string[];
    /**
     * True for a run of a pinned agent (@neural): default_model is the only model the run may
     * use. The runner refuses any other model, including subagent_model, never escalates or
     * falls back, and records the resolved model in the run record.
     *
     * @generated from field: bool model_locked = 10;
     */
    modelLocked: boolean;
};
/**
 * Describes the message tank.agentctl.v1.PolicySummary.
 * Use `create(PolicySummarySchema)` to create a new message.
 */
export declare const PolicySummarySchema: GenMessage<PolicySummary>;
/**
 * @generated from message tank.agentctl.v1.ApprovedPlan
 */
export type ApprovedPlan = Message<"tank.agentctl.v1.ApprovedPlan"> & {
    /**
     * @generated from field: string plan_hash = 1;
     */
    planHash: string;
    /**
     * @generated from field: string summary = 2;
     */
    summary: string;
    /**
     * @generated from field: repeated tank.blocks.v1.PlanStep steps = 3;
     */
    steps: PlanStep[];
    /**
     * @generated from field: repeated string risks = 4;
     */
    risks: string[];
    /**
     * @generated from field: string approved_by = 5;
     */
    approvedBy: string;
    /**
     * @generated from field: google.protobuf.Timestamp approved_at = 6;
     */
    approvedAt?: Timestamp;
    /**
     * approver comments carried into implementation
     *
     * @generated from field: string feedback = 7;
     */
    feedback: string;
};
/**
 * Describes the message tank.agentctl.v1.ApprovedPlan.
 * Use `create(ApprovedPlanSchema)` to create a new message.
 */
export declare const ApprovedPlanSchema: GenMessage<ApprovedPlan>;
/**
 * @generated from message tank.agentctl.v1.RunContext
 */
export type RunContext = Message<"tank.agentctl.v1.RunContext"> & {
    /**
     * @generated from field: string run_id = 1;
     */
    runId: string;
    /**
     * @generated from field: string workspace_id = 2;
     */
    workspaceId: string;
    /**
     * @generated from field: string channel_id = 3;
     */
    channelId: string;
    /**
     * @generated from field: string thread_root_id = 4;
     */
    threadRootId: string;
    /**
     * @generated from field: string agent_id = 5;
     */
    agentId: string;
    /**
     * @generated from field: string agent_name = 6;
     */
    agentName: string;
    /**
     * @generated from field: string requested_by = 7;
     */
    requestedBy: string;
    /**
     * @generated from field: tank.agentctl.v1.RunPhase phase = 8;
     */
    phase: RunPhase;
    /**
     * the user's ask, e.g. "fix the typo in README"
     *
     * @generated from field: string instructions = 9;
     */
    instructions: string;
    /**
     * @generated from field: repeated tank.agentctl.v1.ThreadMessage thread_excerpt = 10;
     */
    threadExcerpt: ThreadMessage[];
    /**
     * owner/name, or a file:// / https:// URL for local dev
     *
     * @generated from field: string repo = 11;
     */
    repo: string;
    /**
     * @generated from field: string base_branch = 12;
     */
    baseBranch: string;
    /**
     * agent/<channel>/<run>-<slug>
     *
     * @generated from field: string branch = 13;
     */
    branch: string;
    /**
     * @generated from field: string toolchain = 14;
     */
    toolchain: string;
    /**
     * @generated from field: tank.agentctl.v1.PolicySummary policy = 15;
     */
    policy?: PolicySummary;
    /**
     * TANK.md for the channel/workspace
     *
     * @generated from field: string operating_rules = 16;
     */
    operatingRules: string;
    /**
     * set when resuming after plan approval
     *
     * @generated from field: tank.agentctl.v1.ApprovedPlan approved_plan = 17;
     */
    approvedPlan?: ApprovedPlan;
    /**
     * set when resuming an SDK session
     *
     * @generated from field: string sdk_session_id = 18;
     */
    sdkSessionId: string;
    /**
     * deterministic cwd so projectKey matches across pods
     *
     * @generated from field: string workspace_dir = 19;
     */
    workspaceDir: string;
    /**
     * clone URL; credentials come from GetGitCredential
     *
     * @generated from field: string git_remote_url = 20;
     */
    gitRemoteUrl: string;
    /**
     * Everything attached in this thread, newest last. Present from the first
     * turn so the agent knows an image or a video exists without asking for it:
     * "add a filter to this image" is unanswerable otherwise.
     *
     * @generated from field: repeated tank.agentctl.v1.Attachment attachments = 21;
     */
    attachments: Attachment[];
    /**
     * Further repositories this Tread may reach, and how far; the run's own repo is
     * always writable in the implementing phase.
     *
     * @generated from field: repeated tank.agentctl.v1.RepoAccess repo_access = 22;
     */
    repoAccess: RepoAccess[];
    /**
     * True for a run inside one of TANK's own board products. The board's tools —
     * commit_files, set_brand, set_landing, record_finding, board_research — exist only
     * for those; a customer's run never sees them.
     *
     * @generated from field: bool product_run = 23;
     */
    productRun: boolean;
    /**
     * The Tread's own purpose and goal, so an agent reading the code knows what the
     * Tread is for and can offer the first step towards it.
     *
     * @generated from field: string channel_purpose = 24;
     */
    channelPurpose: string;
    /**
     * @generated from field: string channel_goal = 25;
     */
    channelGoal: string;
    /**
     * A Crew member's title and skill: who this agent is and what it does, from the
     * switchboard; empty for the workspace agent.
     *
     * @generated from field: string agent_title = 28;
     */
    agentTitle: string;
    /**
     * @generated from field: string agent_skill = 29;
     */
    agentSkill: string;
    /**
     * True when this run must not read or write the repository's Neural Knowledge:
     * the Tread turned it off, or the run is the control half of a measurement.
     *
     * @generated from field: bool skip_neural_knowledge = 26;
     */
    skipNeuralKnowledge: boolean;
    /**
     * How the control plane classed the ask: "single_area" (one place in the code, implemented
     * without a plan stage, on the cheaper model) or "multi_area". Empty on older runs and
     * special modes.
     *
     * @generated from field: string task_class = 27;
     */
    taskClass: string;
    /**
     * The thread's Workbench: the board the agent lays its steps and its work on while
     * people watch in the thread. Empty for runs nobody watches (neural, recon, remediation).
     *
     * @generated from field: string workbench_board_id = 30;
     */
    workbenchBoardId: string;
    /**
     * Everything the Tread holds, as one brief the control plane writes: its settings, what
     * TANK hosts for it and anything waiting on an owner, recent runs, boards and pages, the
     * latest messages with who wrote them (the agent's own notices included), and what the
     * Neural Vault knows about the ask. The same brief the agent's thread replies are written
     * from, so a run and a reply never disagree about the Tread.
     *
     * @generated from field: string tread_brief = 31;
     */
    treadBrief: string;
    /**
     * The Tread's plan ledger as it stands, so the run works against the whole plan and keeps
     * it current with UpdateTreadPlan. Unset when the Tread has none yet.
     *
     * @generated from field: tank.agent.v1.TreadPlan tread_plan = 32;
     */
    treadPlan?: TreadPlan;
    /**
     * How the run was started: "" (a summon), recon, neural, remediation, continue,
     * verify, crew, ops (an Ops team member at work), or router (a neural-router agent's ask
     * that its cheaper tiers escalated: a lean preamble and its project type's tools only).
     *
     * @generated from field: string mode = 33;
     */
    mode: string;
    /**
     * The Ops team this run's agent is on, when it is on one: the roster, who may hand
     * work to whom, and the triggers that route an ask.
     *
     * @generated from field: tank.agentctl.v1.TeamContext team = 34;
     */
    team?: TeamContext;
    /**
     * The run that handed this one its work, for a hand-off; empty otherwise.
     *
     * @generated from field: string parent_run_id = 35;
     */
    parentRunId: string;
    /**
     * The hand-off this run is: what was asked, what to return, how it will be checked,
     * and what it may spend. Empty for a run a person started.
     *
     * @generated from field: tank.agentctl.v1.Handoff handoff = 36;
     */
    handoff?: Handoff;
    /**
     * What this run may still hand out: its own envelope less what its hand-offs have
     * taken. Zero means no envelope (the policy's budget applies).
     *
     * @generated from field: tank.agentctl.v1.Envelope envelope_left = 37;
     */
    envelopeLeft?: Envelope;
    /**
     * TANK's git proxy (Guardrails phase 0, 2026-11-01): the base URL git reads from
     * instead of github.com, authenticated with the run's LLM token as the password of
     * the user "run". It serves upload-pack for the repositories the run may read and
     * answers every receive-pack with 403; a push is PushBranch. Empty when the control
     * plane hands out credentials the old way.
     *
     * @generated from field: string git_proxy_url = 38;
     */
    gitProxyUrl: string;
    /**
     * Every guardrail this run carries (workspace, Tread and platform), snapshotted at
     * admission. TANK enforces them at the action; the runner shows them to the model and
     * stops and asks when one is hit.
     *
     * @generated from field: repeated tank.guardrails.v1.Guardrail guardrails = 39;
     */
    guardrails: Guardrail[];
    /**
     * The workspace's infrastructure connections this Tread may use (names, what each is
     * for, regions and clusters), never a credential. Read them with infra_run.
     *
     * @generated from field: repeated tank.agentctl.v1.InfraConnectionBrief infra_connections = 40;
     */
    infraConnections: InfraConnectionBrief[];
    /**
     * The workspace's test logins this run may use (2026-11-13): accounts on the workspace's
     * own apps that TANK's browser signs in with (test_login_open). Never a password.
     *
     * @generated from field: repeated tank.agentctl.v1.TestLoginBrief test_logins = 41;
     */
    testLogins: TestLoginBrief[];
    /**
     * True for a run started by PrepareRun that no message has adopted yet: `instructions`
     * is empty, the sandbox is up, and the runner does its setup (clone, tools) and then
     * calls AwaitStart instead of beginning work. The run's token is the same one every run
     * gets; adoption changes nothing about who holds it.
     *
     * @generated from field: bool standby = 42;
     */
    standby: boolean;
    /**
     * Preview secrets (Overdrive, 2026-11-24): what the app this run serves gets in its
     * environment for each of the workspace's preview secrets. Never a real value: a
     * `LOCKBOX:<NAME>` placeholder the egress proxy swaps for the preview value on the way
     * to the hosts that secret is bound to, a relay address for a database, or a value
     * made for this run alone. Empty unless preview secrets are on for the workspace.
     *
     * @generated from field: repeated tank.agentctl.v1.PreviewSecretEnv preview_env = 43;
     */
    previewEnv: PreviewSecretEnv[];
    /**
     * The certificate of TANK's preview CA, which the egress proxy signs with when it
     * reads a request to a host a preview secret is bound to. Only the certificate; the key
     * lives in the egress pod alone. Empty when preview_env has no http secret.
     *
     * @generated from field: string preview_ca_pem = 44;
     */
    previewCaPem: string;
    /**
     * Reproduce first (2026-11-30): set when the control plane classed the ask as a report
     * of broken behavior. The text is the control plane's rule for this run, the same for
     * every engine and model; a runner shows it as it is. The control plane enforces it at
     * open_pull_request and report_completion whatever the runner does.
     *
     * @generated from field: bool bug_fix = 45;
     */
    bugFix: boolean;
    /**
     * @generated from field: string reproduce_first = 46;
     */
    reproduceFirst: string;
    /**
     * Thread memory: what TANK's records hold about the earlier runs in this thread (files
     * that mattered, checks that passed and failed, the thread's constraints verbatim, pull
     * requests and their state, what is left). Built by the control plane once per run and
     * the same on every phase of it, so a runner places it after its cached prefix, at the
     * end of the prompt. Empty when the thread has no earlier run or the workspace is off.
     *
     * @generated from field: string thread_memory = 47;
     */
    threadMemory: string;
    /**
     * Acceptance first: the control plane's rule for this run, shown as it is. Before it
     * implements, the run states with set_acceptance_check how done will be proven (test
     * commands, URLs that must answer 200 with a marker); report_completion is refused until
     * TANK has run that check on the pushed commit, or on the live URLs after the deploy.
     *
     * @generated from field: string acceptance_first = 48;
     */
    acceptanceFirst: string;
    /**
     * A router run's project type: code | search | database | calculator | general; "" for
     * every other run.
     *
     * @generated from field: string router_project = 49;
     */
    routerProject: string;
};
/**
 * Describes the message tank.agentctl.v1.RunContext.
 * Use `create(RunContextSchema)` to create a new message.
 */
export declare const RunContextSchema: GenMessage<RunContext>;
/**
 * One preview secret as the app sees it (RunContext.preview_env).
 *
 * @generated from message tank.agentctl.v1.PreviewSecretEnv
 */
export type PreviewSecretEnv = Message<"tank.agentctl.v1.PreviewSecretEnv"> & {
    /**
     * @generated from field: string name = 1;
     */
    name: string;
    /**
     * http: "LOCKBOX:<name>". postgres, mysql, redis: a relay address carrying a
     * placeholder. generated: a value made for this run.
     *
     * @generated from field: string value = 2;
     */
    value: string;
    /**
     * http | postgres | mysql | redis | generated
     *
     * @generated from field: string kind = 3;
     */
    kind: string;
    /**
     * Where the value is sent (http) or which database it is (db kinds). Not secret: the app
     * and a probe may read it, so a request can be aimed at the right host.
     *
     * @generated from field: repeated string hosts = 4;
     */
    hosts: string[];
};
/**
 * Describes the message tank.agentctl.v1.PreviewSecretEnv.
 * Use `create(PreviewSecretEnvSchema)` to create a new message.
 */
export declare const PreviewSecretEnvSchema: GenMessage<PreviewSecretEnv>;
/**
 * A workspace's preview secret as the control plane keeps it. The value is write-only:
 * it is kept in the Lockbox Agent vault and never returned.
 *
 * @generated from message tank.agentctl.v1.PreviewSecret
 */
export type PreviewSecret = Message<"tank.agentctl.v1.PreviewSecret"> & {
    /**
     * @generated from field: string name = 1;
     */
    name: string;
    /**
     * http | postgres | mysql | redis | generated
     *
     * @generated from field: string kind = 2;
     */
    kind: string;
    /**
     * Where the value may be sent: hostnames (or "*.example.com") for http; host:port of the
     * real database for postgres, mysql and redis.
     *
     * @generated from field: repeated string hosts = 3;
     */
    hosts: string[];
    /**
     * http only: the proxy may also put the value in a request's body, not just its headers.
     *
     * @generated from field: bool in_body = 4;
     */
    inBody: boolean;
    /**
     * Whether a preview value is stored. A secret without one gives a preview nothing.
     *
     * @generated from field: bool is_set = 5;
     */
    isSet: boolean;
    /**
     * @generated from field: google.protobuf.Timestamp updated_at = 6;
     */
    updatedAt?: Timestamp;
};
/**
 * Describes the message tank.agentctl.v1.PreviewSecret.
 * Use `create(PreviewSecretSchema)` to create a new message.
 */
export declare const PreviewSecretSchema: GenMessage<PreviewSecret>;
/**
 * @generated from message tank.agentctl.v1.ListPreviewSecretsRequest
 */
export type ListPreviewSecretsRequest = Message<"tank.agentctl.v1.ListPreviewSecretsRequest"> & {
    /**
     * @generated from field: string workspace_id = 1;
     */
    workspaceId: string;
};
/**
 * Describes the message tank.agentctl.v1.ListPreviewSecretsRequest.
 * Use `create(ListPreviewSecretsRequestSchema)` to create a new message.
 */
export declare const ListPreviewSecretsRequestSchema: GenMessage<ListPreviewSecretsRequest>;
/**
 * @generated from message tank.agentctl.v1.ListPreviewSecretsResponse
 */
export type ListPreviewSecretsResponse = Message<"tank.agentctl.v1.ListPreviewSecretsResponse"> & {
    /**
     * @generated from field: repeated tank.agentctl.v1.PreviewSecret secrets = 1;
     */
    secrets: PreviewSecret[];
};
/**
 * Describes the message tank.agentctl.v1.ListPreviewSecretsResponse.
 * Use `create(ListPreviewSecretsResponseSchema)` to create a new message.
 */
export declare const ListPreviewSecretsResponseSchema: GenMessage<ListPreviewSecretsResponse>;
/**
 * @generated from message tank.agentctl.v1.PutPreviewSecretRequest
 */
export type PutPreviewSecretRequest = Message<"tank.agentctl.v1.PutPreviewSecretRequest"> & {
    /**
     * @generated from field: string workspace_id = 1;
     */
    workspaceId: string;
    /**
     * @generated from field: tank.agentctl.v1.PreviewSecret secret = 2;
     */
    secret?: PreviewSecret;
    /**
     * The preview value. Empty keeps the stored one; a value is never echoed.
     *
     * @generated from field: string value = 3;
     */
    value: string;
    /**
     * user id, for the audit record
     *
     * @generated from field: string requested_by = 4;
     */
    requestedBy: string;
};
/**
 * Describes the message tank.agentctl.v1.PutPreviewSecretRequest.
 * Use `create(PutPreviewSecretRequestSchema)` to create a new message.
 */
export declare const PutPreviewSecretRequestSchema: GenMessage<PutPreviewSecretRequest>;
/**
 * @generated from message tank.agentctl.v1.PutPreviewSecretResponse
 */
export type PutPreviewSecretResponse = Message<"tank.agentctl.v1.PutPreviewSecretResponse"> & {
    /**
     * @generated from field: tank.agentctl.v1.PreviewSecret secret = 1;
     */
    secret?: PreviewSecret;
};
/**
 * Describes the message tank.agentctl.v1.PutPreviewSecretResponse.
 * Use `create(PutPreviewSecretResponseSchema)` to create a new message.
 */
export declare const PutPreviewSecretResponseSchema: GenMessage<PutPreviewSecretResponse>;
/**
 * @generated from message tank.agentctl.v1.DeletePreviewSecretRequest
 */
export type DeletePreviewSecretRequest = Message<"tank.agentctl.v1.DeletePreviewSecretRequest"> & {
    /**
     * @generated from field: string workspace_id = 1;
     */
    workspaceId: string;
    /**
     * @generated from field: string name = 2;
     */
    name: string;
    /**
     * @generated from field: string requested_by = 3;
     */
    requestedBy: string;
};
/**
 * Describes the message tank.agentctl.v1.DeletePreviewSecretRequest.
 * Use `create(DeletePreviewSecretRequestSchema)` to create a new message.
 */
export declare const DeletePreviewSecretRequestSchema: GenMessage<DeletePreviewSecretRequest>;
/**
 * @generated from message tank.agentctl.v1.DeletePreviewSecretResponse
 */
export type DeletePreviewSecretResponse = Message<"tank.agentctl.v1.DeletePreviewSecretResponse"> & {};
/**
 * Describes the message tank.agentctl.v1.DeletePreviewSecretResponse.
 * Use `create(DeletePreviewSecretResponseSchema)` to create a new message.
 */
export declare const DeletePreviewSecretResponseSchema: GenMessage<DeletePreviewSecretResponse>;
/**
 * An Ops team as a run sees it (tank.agentops.v1 holds the full record).
 *
 * @generated from message tank.agentctl.v1.TeamContext
 */
export type TeamContext = Message<"tank.agentctl.v1.TeamContext"> & {
    /**
     * @generated from field: string team_id = 1;
     */
    teamId: string;
    /**
     * @generated from field: string name = 2;
     */
    name: string;
    /**
     * @generated from field: string handle = 3;
     */
    handle: string;
    /**
     * @generated from field: string purpose = 4;
     */
    purpose: string;
    /**
     * @generated from field: repeated tank.agentctl.v1.TeamMember members = 5;
     */
    members: TeamMember[];
    /**
     * This run's own seat on the team.
     *
     * @generated from field: string member_id = 6;
     */
    memberId: string;
    /**
     * @generated from field: bool coordinator = 7;
     */
    coordinator: boolean;
    /**
     * The team's formation board, which the run draws its lane and edges on.
     *
     * @generated from field: string board_id = 8;
     */
    boardId: string;
    /**
     * Draining: make no new hand-off; finish what is in hand.
     *
     * @generated from field: bool paused = 9;
     */
    paused: boolean;
    /**
     * Set near the daily cap: finish, do not start.
     *
     * @generated from field: string cap_note = 10;
     */
    capNote: string;
    /**
     * What the team learned, newest last, from its hand-offs' reports and what members
     * chose to remember.
     *
     * @generated from field: repeated string memory = 11;
     */
    memory: string[];
};
/**
 * Describes the message tank.agentctl.v1.TeamContext.
 * Use `create(TeamContextSchema)` to create a new message.
 */
export declare const TeamContextSchema: GenMessage<TeamContext>;
/**
 * Claims: a run holds files, tables, routes or Treads for its duration, so two
 * members of a team never work the same thing at once. Held means another run has
 * it; the caller waits for it to end or works on something else.
 *
 * @generated from message tank.agentctl.v1.ClaimItem
 */
export type ClaimItem = Message<"tank.agentctl.v1.ClaimItem"> & {
    /**
     * path | table | route | tread
     *
     * @generated from field: string kind = 1;
     */
    kind: string;
    /**
     * @generated from field: string key = 2;
     */
    key: string;
};
/**
 * Describes the message tank.agentctl.v1.ClaimItem.
 * Use `create(ClaimItemSchema)` to create a new message.
 */
export declare const ClaimItemSchema: GenMessage<ClaimItem>;
/**
 * @generated from message tank.agentctl.v1.HeldClaim
 */
export type HeldClaim = Message<"tank.agentctl.v1.HeldClaim"> & {
    /**
     * @generated from field: tank.agentctl.v1.ClaimItem item = 1;
     */
    item?: ClaimItem;
    /**
     * @generated from field: string run_id = 2;
     */
    runId: string;
    /**
     * who holds it
     *
     * @generated from field: string title = 3;
     */
    title: string;
    /**
     * what for
     *
     * @generated from field: string ask = 4;
     */
    ask: string;
    /**
     * @generated from field: google.protobuf.Timestamp since = 5;
     */
    since?: Timestamp;
};
/**
 * Describes the message tank.agentctl.v1.HeldClaim.
 * Use `create(HeldClaimSchema)` to create a new message.
 */
export declare const HeldClaimSchema: GenMessage<HeldClaim>;
/**
 * @generated from message tank.agentctl.v1.ClaimRequest
 */
export type ClaimRequest = Message<"tank.agentctl.v1.ClaimRequest"> & {
    /**
     * @generated from field: repeated tank.agentctl.v1.ClaimItem items = 1;
     */
    items: ClaimItem[];
    /**
     * what for, shown to whoever is refused
     *
     * @generated from field: string note = 2;
     */
    note: string;
};
/**
 * Describes the message tank.agentctl.v1.ClaimRequest.
 * Use `create(ClaimRequestSchema)` to create a new message.
 */
export declare const ClaimRequestSchema: GenMessage<ClaimRequest>;
/**
 * @generated from message tank.agentctl.v1.ClaimResponse
 */
export type ClaimResponse = Message<"tank.agentctl.v1.ClaimResponse"> & {
    /**
     * @generated from field: repeated tank.agentctl.v1.ClaimItem granted = 1;
     */
    granted: ClaimItem[];
    /**
     * @generated from field: repeated tank.agentctl.v1.HeldClaim held = 2;
     */
    held: HeldClaim[];
};
/**
 * Describes the message tank.agentctl.v1.ClaimResponse.
 * Use `create(ClaimResponseSchema)` to create a new message.
 */
export declare const ClaimResponseSchema: GenMessage<ClaimResponse>;
/**
 * @generated from message tank.agentctl.v1.ReleaseClaimsRequest
 */
export type ReleaseClaimsRequest = Message<"tank.agentctl.v1.ReleaseClaimsRequest"> & {
    /**
     * empty = everything this run holds
     *
     * @generated from field: repeated tank.agentctl.v1.ClaimItem items = 1;
     */
    items: ClaimItem[];
};
/**
 * Describes the message tank.agentctl.v1.ReleaseClaimsRequest.
 * Use `create(ReleaseClaimsRequestSchema)` to create a new message.
 */
export declare const ReleaseClaimsRequestSchema: GenMessage<ReleaseClaimsRequest>;
/**
 * @generated from message tank.agentctl.v1.ReleaseClaimsResponse
 */
export type ReleaseClaimsResponse = Message<"tank.agentctl.v1.ReleaseClaimsResponse"> & {};
/**
 * Describes the message tank.agentctl.v1.ReleaseClaimsResponse.
 * Use `create(ReleaseClaimsResponseSchema)` to create a new message.
 */
export declare const ReleaseClaimsResponseSchema: GenMessage<ReleaseClaimsResponse>;
/**
 * A single file about to be edited: held by somebody else, or claimed for this run
 * now if it was free.
 *
 * @generated from message tank.agentctl.v1.CheckClaimRequest
 */
export type CheckClaimRequest = Message<"tank.agentctl.v1.CheckClaimRequest"> & {
    /**
     * @generated from field: tank.agentctl.v1.ClaimItem item = 1;
     */
    item?: ClaimItem;
};
/**
 * Describes the message tank.agentctl.v1.CheckClaimRequest.
 * Use `create(CheckClaimRequestSchema)` to create a new message.
 */
export declare const CheckClaimRequestSchema: GenMessage<CheckClaimRequest>;
/**
 * @generated from message tank.agentctl.v1.CheckClaimResponse
 */
export type CheckClaimResponse = Message<"tank.agentctl.v1.CheckClaimResponse"> & {
    /**
     * @generated from field: bool ok = 1;
     */
    ok: boolean;
    /**
     * @generated from field: tank.agentctl.v1.HeldClaim held = 2;
     */
    held?: HeldClaim;
};
/**
 * Describes the message tank.agentctl.v1.CheckClaimResponse.
 * Use `create(CheckClaimResponseSchema)` to create a new message.
 */
export declare const CheckClaimResponseSchema: GenMessage<CheckClaimResponse>;
/**
 * @generated from message tank.agentctl.v1.ListClaimsRequest
 */
export type ListClaimsRequest = Message<"tank.agentctl.v1.ListClaimsRequest"> & {};
/**
 * Describes the message tank.agentctl.v1.ListClaimsRequest.
 * Use `create(ListClaimsRequestSchema)` to create a new message.
 */
export declare const ListClaimsRequestSchema: GenMessage<ListClaimsRequest>;
/**
 * @generated from message tank.agentctl.v1.ListClaimsResponse
 */
export type ListClaimsResponse = Message<"tank.agentctl.v1.ListClaimsResponse"> & {
    /**
     * @generated from field: repeated tank.agentctl.v1.HeldClaim mine = 1;
     */
    mine: HeldClaim[];
    /**
     * held by other runs of the team
     *
     * @generated from field: repeated tank.agentctl.v1.HeldClaim others = 2;
     */
    others: HeldClaim[];
};
/**
 * Describes the message tank.agentctl.v1.ListClaimsResponse.
 * Use `create(ListClaimsResponseSchema)` to create a new message.
 */
export declare const ListClaimsResponseSchema: GenMessage<ListClaimsResponse>;
/**
 * @generated from message tank.agentctl.v1.TeamMember
 */
export type TeamMember = Message<"tank.agentctl.v1.TeamMember"> & {
    /**
     * @generated from field: string member_id = 1;
     */
    memberId: string;
    /**
     * @generated from field: string agent_id = 2;
     */
    agentId: string;
    /**
     * @generated from field: string title = 3;
     */
    title: string;
    /**
     * @generated from field: string handle = 4;
     */
    handle: string;
    /**
     * @generated from field: bool coordinator = 5;
     */
    coordinator: boolean;
    /**
     * @generated from field: repeated string triggers = 6;
     */
    triggers: string[];
    /**
     * @generated from field: bool delegate = 7;
     */
    delegate: boolean;
    /**
     * member ids; empty with delegate = any specialist
     *
     * @generated from field: repeated string delegate_to = 8;
     */
    delegateTo: string[];
    /**
     * the default for a hand-off to this member
     *
     * @generated from field: tank.agentctl.v1.Envelope envelope = 9;
     */
    envelope?: Envelope;
    /**
     * @generated from field: bool enabled = 10;
     */
    enabled: boolean;
    /**
     * @generated from field: bool is_me = 11;
     */
    isMe: boolean;
    /**
     * A person on the team (seat person): a hand-off to them is a question in a new
     * thread with a deadline; their reply is the result.
     *
     * @generated from field: bool person = 12;
     */
    person: boolean;
    /**
     * @generated from field: string user_id = 13;
     */
    userId: string;
    /**
     * The member's record, as a line the coordinator reads: "12 done, 1 failed; 9 of 10
     * hand-offs accepted; ~$1.80 and 6 min each; best at: tests, review".
     *
     * @generated from field: string record = 14;
     */
    record: string;
};
/**
 * Describes the message tank.agentctl.v1.TeamMember.
 * Use `create(TeamMemberSchema)` to create a new message.
 */
export declare const TeamMemberSchema: GenMessage<TeamMember>;
/**
 * @generated from message tank.agentctl.v1.Envelope
 */
export type Envelope = Message<"tank.agentctl.v1.Envelope"> & {
    /**
     * @generated from field: double usd = 1;
     */
    usd: number;
    /**
     * @generated from field: int32 turns = 2;
     */
    turns: number;
    /**
     * @generated from field: int32 minutes = 3;
     */
    minutes: number;
};
/**
 * Describes the message tank.agentctl.v1.Envelope.
 * Use `create(EnvelopeSchema)` to create a new message.
 */
export declare const EnvelopeSchema: GenMessage<Envelope>;
/**
 * A hand-off contract: a delegation carries what is asked, the shape of what comes
 * back, and how the result will be checked. The coordinator cannot mark it done until
 * the check passes (proof, not claims, between agents).
 *
 * @generated from message tank.agentctl.v1.Handoff
 */
export type Handoff = Message<"tank.agentctl.v1.Handoff"> & {
    /**
     * @generated from field: string ask = 1;
     */
    ask: string;
    /**
     * @generated from field: string return_shape = 2;
     */
    returnShape: string;
    /**
     * @generated from field: string acceptance_check = 3;
     */
    acceptanceCheck: string;
    /**
     * @generated from field: tank.agentctl.v1.Envelope envelope = 4;
     */
    envelope?: Envelope;
    /**
     * who handed it
     *
     * @generated from field: string from_title = 5;
     */
    fromTitle: string;
    /**
     * who took it
     *
     * @generated from field: string to_title = 6;
     */
    toTitle: string;
};
/**
 * Describes the message tank.agentctl.v1.Handoff.
 * Use `create(HandoffSchema)` to create a new message.
 */
export declare const HandoffSchema: GenMessage<Handoff>;
/**
 * Where a hand-off stands, for the run that made it.
 *
 * @generated from message tank.agentctl.v1.HandoffStatus
 */
export type HandoffStatus = Message<"tank.agentctl.v1.HandoffStatus"> & {
    /**
     * @generated from field: string child_run_id = 1;
     */
    childRunId: string;
    /**
     * @generated from field: string member_id = 2;
     */
    memberId: string;
    /**
     * @generated from field: string title = 3;
     */
    title: string;
    /**
     * @generated from field: string handle = 4;
     */
    handle: string;
    /**
     * running | done | failed | budget_exhausted | timed_out | cancelled
     *
     * @generated from field: string state = 5;
     */
    state: string;
    /**
     * @generated from field: double cost_usd = 6;
     */
    costUsd: number;
    /**
     * @generated from field: tank.agentctl.v1.Envelope envelope = 7;
     */
    envelope?: Envelope;
    /**
     * @generated from field: tank.agentctl.v1.Handoff handoff = 8;
     */
    handoff?: Handoff;
    /**
     * the child's completion, as text, once it ended
     *
     * @generated from field: string result = 9;
     */
    result: string;
    /**
     * @generated from field: string thread_root_id = 10;
     */
    threadRootId: string;
    /**
     * accepted: the coordinator checked the result against the acceptance check.
     * "" until it decides; "accepted" or "rejected" after.
     *
     * @generated from field: string verdict = 11;
     */
    verdict: string;
    /**
     * @generated from field: string verdict_note = 12;
     */
    verdictNote: string;
    /**
     * The other hand-off this one was paired with for a quorum, if any.
     *
     * @generated from field: string quorum_with = 13;
     */
    quorumWith: string;
    /**
     * A hand-off to a person: their user id and the deadline; state is "waiting" until
     * they reply or the deadline passes ("done" with their reply, "timed_out" without).
     *
     * @generated from field: string person_user_id = 14;
     */
    personUserId: string;
    /**
     * @generated from field: google.protobuf.Timestamp deadline = 15;
     */
    deadline?: Timestamp;
};
/**
 * Describes the message tank.agentctl.v1.HandoffStatus.
 * Use `create(HandoffStatusSchema)` to create a new message.
 */
export declare const HandoffStatusSchema: GenMessage<HandoffStatus>;
/**
 * Hand a bounded piece of work to a team member: a child run in a new sub-thread of
 * this Tread, with an envelope carved from this run's. Refused when this run may not
 * delegate, the member is not one it may hand to, or the envelope is more than it has left.
 *
 * @generated from message tank.agentctl.v1.DelegateRequest
 */
export type DelegateRequest = Message<"tank.agentctl.v1.DelegateRequest"> & {
    /**
     * @generated from field: string member_handle = 1;
     */
    memberHandle: string;
    /**
     * @generated from field: string ask = 2;
     */
    ask: string;
    /**
     * @generated from field: string return_shape = 3;
     */
    returnShape: string;
    /**
     * @generated from field: string acceptance_check = 4;
     */
    acceptanceCheck: string;
    /**
     * zero fields take the member's default, bounded by what is left
     *
     * @generated from field: tank.agentctl.v1.Envelope envelope = 5;
     */
    envelope?: Envelope;
    /**
     * Quorum: the same ask goes to this second member too; both results come back and
     * the coordinator accepts the one that passes the check (or both, or neither).
     *
     * @generated from field: string quorum_handle = 6;
     */
    quorumHandle: string;
    /**
     * For a hand-off to a person: how long to wait for their reply before carrying on
     * without it (0 = a day).
     *
     * @generated from field: int32 deadline_minutes = 7;
     */
    deadlineMinutes: number;
};
/**
 * Describes the message tank.agentctl.v1.DelegateRequest.
 * Use `create(DelegateRequestSchema)` to create a new message.
 */
export declare const DelegateRequestSchema: GenMessage<DelegateRequest>;
/**
 * @generated from message tank.agentctl.v1.DelegateResponse
 */
export type DelegateResponse = Message<"tank.agentctl.v1.DelegateResponse"> & {
    /**
     * @generated from field: string child_run_id = 1;
     */
    childRunId: string;
    /**
     * @generated from field: string thread_root_id = 2;
     */
    threadRootId: string;
    /**
     * what the child actually got
     *
     * @generated from field: tank.agentctl.v1.Envelope envelope = 3;
     */
    envelope?: Envelope;
    /**
     * what this run has left to hand out
     *
     * @generated from field: tank.agentctl.v1.Envelope envelope_left = 4;
     */
    envelopeLeft?: Envelope;
    /**
     * the second hand-off, for a quorum
     *
     * @generated from field: string quorum_child_run_id = 5;
     */
    quorumChildRunId: string;
    /**
     * Hand-offs the control plane refused as already in hand: who is on it and where.
     *
     * @generated from field: string already = 6;
     */
    already: string;
};
/**
 * Describes the message tank.agentctl.v1.DelegateResponse.
 * Use `create(DelegateResponseSchema)` to create a new message.
 */
export declare const DelegateResponseSchema: GenMessage<DelegateResponse>;
/**
 * The coordinator's verdict on a hand-off, after checking the result against the
 * acceptance check. A rejected hand-off may be handed again.
 *
 * @generated from message tank.agentctl.v1.AcceptHandoffRequest
 */
export type AcceptHandoffRequest = Message<"tank.agentctl.v1.AcceptHandoffRequest"> & {
    /**
     * @generated from field: string child_run_id = 1;
     */
    childRunId: string;
    /**
     * @generated from field: bool accepted = 2;
     */
    accepted: boolean;
    /**
     * @generated from field: string note = 3;
     */
    note: string;
};
/**
 * Describes the message tank.agentctl.v1.AcceptHandoffRequest.
 * Use `create(AcceptHandoffRequestSchema)` to create a new message.
 */
export declare const AcceptHandoffRequestSchema: GenMessage<AcceptHandoffRequest>;
/**
 * @generated from message tank.agentctl.v1.AcceptHandoffResponse
 */
export type AcceptHandoffResponse = Message<"tank.agentctl.v1.AcceptHandoffResponse"> & {};
/**
 * Describes the message tank.agentctl.v1.AcceptHandoffResponse.
 * Use `create(AcceptHandoffResponseSchema)` to create a new message.
 */
export declare const AcceptHandoffResponseSchema: GenMessage<AcceptHandoffResponse>;
/**
 * @generated from message tank.agentctl.v1.ListHandoffsRequest
 */
export type ListHandoffsRequest = Message<"tank.agentctl.v1.ListHandoffsRequest"> & {};
/**
 * Describes the message tank.agentctl.v1.ListHandoffsRequest.
 * Use `create(ListHandoffsRequestSchema)` to create a new message.
 */
export declare const ListHandoffsRequestSchema: GenMessage<ListHandoffsRequest>;
/**
 * @generated from message tank.agentctl.v1.ListHandoffsResponse
 */
export type ListHandoffsResponse = Message<"tank.agentctl.v1.ListHandoffsResponse"> & {
    /**
     * @generated from field: repeated tank.agentctl.v1.HandoffStatus handoffs = 1;
     */
    handoffs: HandoffStatus[];
    /**
     * @generated from field: tank.agentctl.v1.Envelope envelope_left = 2;
     */
    envelopeLeft?: Envelope;
};
/**
 * Describes the message tank.agentctl.v1.ListHandoffsResponse.
 * Use `create(ListHandoffsResponseSchema)` to create a new message.
 */
export declare const ListHandoffsResponseSchema: GenMessage<ListHandoffsResponse>;
/**
 * @generated from message tank.agentctl.v1.GetRunContextRequest
 */
export type GetRunContextRequest = Message<"tank.agentctl.v1.GetRunContextRequest"> & {};
/**
 * Describes the message tank.agentctl.v1.GetRunContextRequest.
 * Use `create(GetRunContextRequestSchema)` to create a new message.
 */
export declare const GetRunContextRequestSchema: GenMessage<GetRunContextRequest>;
/**
 * @generated from message tank.agentctl.v1.GetRunContextResponse
 */
export type GetRunContextResponse = Message<"tank.agentctl.v1.GetRunContextResponse"> & {
    /**
     * @generated from field: tank.agentctl.v1.RunContext context = 1;
     */
    context?: RunContext;
};
/**
 * Describes the message tank.agentctl.v1.GetRunContextResponse.
 * Use `create(GetRunContextResponseSchema)` to create a new message.
 */
export declare const GetRunContextResponseSchema: GenMessage<GetRunContextResponse>;
/**
 * @generated from message tank.agentctl.v1.RepoAccess
 */
export type RepoAccess = Message<"tank.agentctl.v1.RepoAccess"> & {
    /**
     * owner/name
     *
     * @generated from field: string repo = 1;
     */
    repo: string;
    /**
     * read | write
     *
     * @generated from field: string access = 2;
     */
    access: string;
};
/**
 * Describes the message tank.agentctl.v1.RepoAccess.
 * Use `create(RepoAccessSchema)` to create a new message.
 */
export declare const RepoAccessSchema: GenMessage<RepoAccess>;
/**
 * @generated from message tank.agentctl.v1.GetGitCredentialRequest
 */
export type GetGitCredentialRequest = Message<"tank.agentctl.v1.GetGitCredentialRequest"> & {
    /**
     * read | write
     *
     * @generated from field: string scope = 1;
     */
    scope: string;
    /**
     * owner/name git is asking about; empty means the run's own repository
     *
     * @generated from field: string repo = 2;
     */
    repo: string;
};
/**
 * Describes the message tank.agentctl.v1.GetGitCredentialRequest.
 * Use `create(GetGitCredentialRequestSchema)` to create a new message.
 */
export declare const GetGitCredentialRequestSchema: GenMessage<GetGitCredentialRequest>;
/**
 * @generated from message tank.agentctl.v1.GetGitCredentialResponse
 */
export type GetGitCredentialResponse = Message<"tank.agentctl.v1.GetGitCredentialResponse"> & {
    /**
     * x-access-token for GitHub
     *
     * @generated from field: string username = 1;
     */
    username: string;
    /**
     * @generated from field: string password = 2;
     */
    password: string;
    /**
     * @generated from field: google.protobuf.Timestamp expires_at = 3;
     */
    expiresAt?: Timestamp;
    /**
     * remote to use with these credentials
     *
     * @generated from field: string remote_url = 4;
     */
    remoteUrl: string;
};
/**
 * Describes the message tank.agentctl.v1.GetGitCredentialResponse.
 * Use `create(GetGitCredentialResponseSchema)` to create a new message.
 */
export declare const GetGitCredentialResponseSchema: GenMessage<GetGitCredentialResponse>;
/**
 * PushBranch (Guardrails phase 0): the one way a commit leaves the sandbox. The runner
 * streams a git bundle of the commits since the base branch; the control plane applies
 * it to its own clone, inspects the diff against the guarded paths, and pushes the ref
 * with the App's own token, which the sandbox never holds. A refused push leaves no
 * commit on GitHub. wip writes refs/agent/wip/<run> (a checkpoint, force-updated, not
 * inspected); otherwise refs/heads/<branch> in the run's repository or, with repo set,
 * in another repository the Tread may write to.
 *
 * @generated from message tank.agentctl.v1.PushBranchRequest
 */
export type PushBranchRequest = Message<"tank.agentctl.v1.PushBranchRequest"> & {
    /**
     * The first message names the target; every message may carry a chunk.
     *
     * @generated from field: string branch = 1;
     */
    branch: string;
    /**
     * @generated from field: bool wip = 2;
     */
    wip: boolean;
    /**
     * owner/name; empty = the run's own repository
     *
     * @generated from field: string repo = 3;
     */
    repo: string;
    /**
     * what the bundle's head is expected to be
     *
     * @generated from field: string head_sha = 4;
     */
    headSha: string;
    /**
     * a piece of `git bundle create` output, in order
     *
     * @generated from field: bytes chunk = 5;
     */
    chunk: Uint8Array;
};
/**
 * Describes the message tank.agentctl.v1.PushBranchRequest.
 * Use `create(PushBranchRequestSchema)` to create a new message.
 */
export declare const PushBranchRequestSchema: GenMessage<PushBranchRequest>;
/**
 * @generated from message tank.agentctl.v1.PushBranchResponse
 */
export type PushBranchResponse = Message<"tank.agentctl.v1.PushBranchResponse"> & {
    /**
     * @generated from field: string head_sha = 1;
     */
    headSha: string;
    /**
     * the ref written
     *
     * @generated from field: string ref = 2;
     */
    ref: string;
    /**
     * Set when nothing was written: what the control plane would not push and why. The
     * run stops and asks; it never tries another way.
     *
     * @generated from field: string refused = 3;
     */
    refused: string;
    /**
     * @generated from field: int32 changed_files = 4;
     */
    changedFiles: number;
};
/**
 * Describes the message tank.agentctl.v1.PushBranchResponse.
 * Use `create(PushBranchResponseSchema)` to create a new message.
 */
export declare const PushBranchResponseSchema: GenMessage<PushBranchResponse>;
/**
 * @generated from message tank.agentctl.v1.PostToThreadRequest
 */
export type PostToThreadRequest = Message<"tank.agentctl.v1.PostToThreadRequest"> & {
    /**
     * @generated from field: string text = 1;
     */
    text: string;
    /**
     * idempotency key
     *
     * @generated from field: string client_msg_id = 2;
     */
    clientMsgId: string;
    /**
     * the message shows in the Tread too, not only in the thread
     *
     * @generated from field: bool also_send_to_tread = 3;
     */
    alsoSendToTread: boolean;
};
/**
 * Describes the message tank.agentctl.v1.PostToThreadRequest.
 * Use `create(PostToThreadRequestSchema)` to create a new message.
 */
export declare const PostToThreadRequestSchema: GenMessage<PostToThreadRequest>;
/**
 * @generated from message tank.agentctl.v1.PostToThreadResponse
 */
export type PostToThreadResponse = Message<"tank.agentctl.v1.PostToThreadResponse"> & {
    /**
     * @generated from field: string message_id = 1;
     */
    messageId: string;
};
/**
 * Describes the message tank.agentctl.v1.PostToThreadResponse.
 * Use `create(PostToThreadResponseSchema)` to create a new message.
 */
export declare const PostToThreadResponseSchema: GenMessage<PostToThreadResponse>;
/**
 * Ask another agent in this workspace to do a task, in this run's thread. The control plane
 * posts the ask as this agent with an explicit mention; the other agent answers in the thread.
 *
 * @generated from message tank.agentctl.v1.RequestAgentTaskRequest
 */
export type RequestAgentTaskRequest = Message<"tank.agentctl.v1.RequestAgentTaskRequest"> & {
    /**
     * the other agent's name, or its title (for example "CFO")
     *
     * @generated from field: string agent = 1;
     */
    agent: string;
    /**
     * what to do, with the context it needs: it does not see this run's transcript
     *
     * @generated from field: string task = 2;
     */
    task: string;
};
/**
 * Describes the message tank.agentctl.v1.RequestAgentTaskRequest.
 * Use `create(RequestAgentTaskRequestSchema)` to create a new message.
 */
export declare const RequestAgentTaskRequestSchema: GenMessage<RequestAgentTaskRequest>;
/**
 * @generated from message tank.agentctl.v1.RequestAgentTaskResponse
 */
export type RequestAgentTaskResponse = Message<"tank.agentctl.v1.RequestAgentTaskResponse"> & {
    /**
     * @generated from field: string message_id = 1;
     */
    messageId: string;
    /**
     * who was asked, as the workspace names them
     *
     * @generated from field: string agent_name = 2;
     */
    agentName: string;
};
/**
 * Describes the message tank.agentctl.v1.RequestAgentTaskResponse.
 * Use `create(RequestAgentTaskResponseSchema)` to create a new message.
 */
export declare const RequestAgentTaskResponseSchema: GenMessage<RequestAgentTaskResponse>;
/**
 * @generated from message tank.agentctl.v1.PostPlanRequest
 */
export type PostPlanRequest = Message<"tank.agentctl.v1.PostPlanRequest"> & {
    /**
     * @generated from field: string summary = 1;
     */
    summary: string;
    /**
     * @generated from field: repeated tank.blocks.v1.PlanStep steps = 2;
     */
    steps: PlanStep[];
    /**
     * @generated from field: repeated string risks = 3;
     */
    risks: string[];
    /**
     * @generated from field: repeated string questions = 4;
     */
    questions: string[];
    /**
     * Artifacts from AttachArtifact, rendered above the approve buttons so a
     * human can see what the agent is proposing to change before approving it:
     * the page as it looks now, the slide being rewritten, the source image.
     *
     * @generated from field: repeated string preview_file_ids = 5;
     */
    previewFileIds: string[];
};
/**
 * Describes the message tank.agentctl.v1.PostPlanRequest.
 * Use `create(PostPlanRequestSchema)` to create a new message.
 */
export declare const PostPlanRequestSchema: GenMessage<PostPlanRequest>;
/**
 * @generated from message tank.agentctl.v1.PostPlanResponse
 */
export type PostPlanResponse = Message<"tank.agentctl.v1.PostPlanResponse"> & {
    /**
     * run_cards.id
     *
     * @generated from field: string card_id = 1;
     */
    cardId: string;
    /**
     * run_gates.id (plan gate)
     *
     * @generated from field: string gate_id = 2;
     */
    gateId: string;
    /**
     * @generated from field: string plan_hash = 3;
     */
    planHash: string;
};
/**
 * Describes the message tank.agentctl.v1.PostPlanResponse.
 * Use `create(PostPlanResponseSchema)` to create a new message.
 */
export declare const PostPlanResponseSchema: GenMessage<PostPlanResponse>;
/**
 * AttachArtifact publishes one file the sandbox produced (a screenshot, a
 * rendered slide, an exported image) into the run's channel, and returns the
 * file id to put on a card. The sandbox has no storage credentials and no
 * egress to S3: the bytes go through the control plane, which uploads them as
 * the agent principal. Capped at max_artifact_bytes; anything larger belongs
 * in the repo, not in a card.
 *
 * @generated from message tank.agentctl.v1.AttachArtifactRequest
 */
export type AttachArtifactRequest = Message<"tank.agentctl.v1.AttachArtifactRequest"> & {
    /**
     * @generated from field: string name = 1;
     */
    name: string;
    /**
     * @generated from field: string mime = 2;
     */
    mime: string;
    /**
     * @generated from field: bytes content = 3;
     */
    content: Uint8Array;
    /**
     * Shown under the preview. Say what the reader is looking at.
     *
     * @generated from field: string caption = 4;
     */
    caption: string;
    /**
     * This is the finished thing, not something to look at before deciding. The
     * control plane posts it into the thread on its own message immediately,
     * which is both how a person gets it and the only way it becomes readable:
     * file_shares rows come from a message's file_ids and nothing else. A
     * preview waits instead for the plan card that will carry it.
     *
     * @generated from field: bool deliver = 5;
     */
    deliver: boolean;
};
/**
 * Describes the message tank.agentctl.v1.AttachArtifactRequest.
 * Use `create(AttachArtifactRequestSchema)` to create a new message.
 */
export declare const AttachArtifactRequestSchema: GenMessage<AttachArtifactRequest>;
/**
 * @generated from message tank.agentctl.v1.AttachArtifactResponse
 */
export type AttachArtifactResponse = Message<"tank.agentctl.v1.AttachArtifactResponse"> & {
    /**
     * @generated from field: string file_id = 1;
     */
    fileId: string;
};
/**
 * Describes the message tank.agentctl.v1.AttachArtifactResponse.
 * Use `create(AttachArtifactResponseSchema)` to create a new message.
 */
export declare const AttachArtifactResponseSchema: GenMessage<AttachArtifactResponse>;
/**
 * GetAttachment streams one attachment's bytes into the sandbox. Server
 * streaming because a video is not a message-sized thing, and because the
 * runner writes each chunk straight to disk rather than holding the file in
 * memory.
 *
 * @generated from message tank.agentctl.v1.GetAttachmentRequest
 */
export type GetAttachmentRequest = Message<"tank.agentctl.v1.GetAttachmentRequest"> & {
    /**
     * @generated from field: string file_id = 1;
     */
    fileId: string;
};
/**
 * Describes the message tank.agentctl.v1.GetAttachmentRequest.
 * Use `create(GetAttachmentRequestSchema)` to create a new message.
 */
export declare const GetAttachmentRequestSchema: GenMessage<GetAttachmentRequest>;
/**
 * @generated from message tank.agentctl.v1.GetAttachmentResponse
 */
export type GetAttachmentResponse = Message<"tank.agentctl.v1.GetAttachmentResponse"> & {
    /**
     * Set on the first response only.
     *
     * @generated from field: tank.agentctl.v1.Attachment attachment = 1;
     */
    attachment?: Attachment;
    /**
     * @generated from field: bytes chunk = 2;
     */
    chunk: Uint8Array;
};
/**
 * Describes the message tank.agentctl.v1.GetAttachmentResponse.
 * Use `create(GetAttachmentResponseSchema)` to create a new message.
 */
export declare const GetAttachmentResponseSchema: GenMessage<GetAttachmentResponse>;
/**
 * @generated from message tank.agentctl.v1.UpdateCardRequest
 */
export type UpdateCardRequest = Message<"tank.agentctl.v1.UpdateCardRequest"> & {
    /**
     * @generated from field: string card_id = 1;
     */
    cardId: string;
    /**
     * @generated from field: tank.blocks.v1.Blocks blocks = 2;
     */
    blocks?: Blocks;
    /**
     * plain-text fallback
     *
     * @generated from field: string text = 3;
     */
    text: string;
};
/**
 * Describes the message tank.agentctl.v1.UpdateCardRequest.
 * Use `create(UpdateCardRequestSchema)` to create a new message.
 */
export declare const UpdateCardRequestSchema: GenMessage<UpdateCardRequest>;
/**
 * @generated from message tank.agentctl.v1.UpdateCardResponse
 */
export type UpdateCardResponse = Message<"tank.agentctl.v1.UpdateCardResponse"> & {};
/**
 * Describes the message tank.agentctl.v1.UpdateCardResponse.
 * Use `create(UpdateCardResponseSchema)` to create a new message.
 */
export declare const UpdateCardResponseSchema: GenMessage<UpdateCardResponse>;
/**
 * @generated from message tank.agentctl.v1.AskForApprovalRequest
 */
export type AskForApprovalRequest = Message<"tank.agentctl.v1.AskForApprovalRequest"> & {
    /**
     * @generated from field: tank.blocks.v1.GateKind kind = 1;
     */
    kind: GateKind;
    /**
     * what is being approved (scope change description, command, ...)
     *
     * @generated from field: string subject = 2;
     */
    subject: string;
    /**
     * @generated from field: string reason = 3;
     */
    reason: string;
    /**
     * For kind GUARDRAIL: which guardrail stopped the run.
     *
     * @generated from field: string guardrail_id = 4;
     */
    guardrailId: string;
};
/**
 * Describes the message tank.agentctl.v1.AskForApprovalRequest.
 * Use `create(AskForApprovalRequestSchema)` to create a new message.
 */
export declare const AskForApprovalRequestSchema: GenMessage<AskForApprovalRequest>;
/**
 * @generated from message tank.agentctl.v1.AskForApprovalResponse
 */
export type AskForApprovalResponse = Message<"tank.agentctl.v1.AskForApprovalResponse"> & {
    /**
     * @generated from field: string gate_id = 1;
     */
    gateId: string;
    /**
     * approved | rejected | expired (empty when async)
     *
     * @generated from field: string decision = 2;
     */
    decision: string;
    /**
     * @generated from field: string feedback = 3;
     */
    feedback: string;
};
/**
 * Describes the message tank.agentctl.v1.AskForApprovalResponse.
 * Use `create(AskForApprovalResponseSchema)` to create a new message.
 */
export declare const AskForApprovalResponseSchema: GenMessage<AskForApprovalResponse>;
/**
 * @generated from message tank.agentctl.v1.AskQuestionRequest
 */
export type AskQuestionRequest = Message<"tank.agentctl.v1.AskQuestionRequest"> & {
    /**
     * @generated from field: string question = 1;
     */
    question: string;
    /**
     * @generated from field: repeated string options = 2;
     */
    options: string[];
    /**
     * @generated from field: bool multi_select = 3;
     */
    multiSelect: boolean;
};
/**
 * Describes the message tank.agentctl.v1.AskQuestionRequest.
 * Use `create(AskQuestionRequestSchema)` to create a new message.
 */
export declare const AskQuestionRequestSchema: GenMessage<AskQuestionRequest>;
/**
 * @generated from message tank.agentctl.v1.AskQuestionResponse
 */
export type AskQuestionResponse = Message<"tank.agentctl.v1.AskQuestionResponse"> & {
    /**
     * @generated from field: string card_id = 1;
     */
    cardId: string;
    /**
     * empty when async; the answer arrives as a steer message
     *
     * @generated from field: string answer = 2;
     */
    answer: string;
};
/**
 * Describes the message tank.agentctl.v1.AskQuestionResponse.
 * Use `create(AskQuestionResponseSchema)` to create a new message.
 */
export declare const AskQuestionResponseSchema: GenMessage<AskQuestionResponse>;
/**
 * @generated from message tank.agentctl.v1.ReportStatusRequest
 */
export type ReportStatusRequest = Message<"tank.agentctl.v1.ReportStatusRequest"> & {
    /**
     * "reading repo", "running tests"
     *
     * @generated from field: string status = 1;
     */
    status: string;
    /**
     * @generated from field: string detail = 2;
     */
    detail: string;
};
/**
 * Describes the message tank.agentctl.v1.ReportStatusRequest.
 * Use `create(ReportStatusRequestSchema)` to create a new message.
 */
export declare const ReportStatusRequestSchema: GenMessage<ReportStatusRequest>;
/**
 * @generated from message tank.agentctl.v1.ReportStatusResponse
 */
export type ReportStatusResponse = Message<"tank.agentctl.v1.ReportStatusResponse"> & {};
/**
 * Describes the message tank.agentctl.v1.ReportStatusResponse.
 * Use `create(ReportStatusResponseSchema)` to create a new message.
 */
export declare const ReportStatusResponseSchema: GenMessage<ReportStatusResponse>;
/**
 * Progress through the approved plan, shown on the plan card as it moves: a step is
 * running when the run starts it and done when it is proven. Steps are named by the id
 * they were posted with, or by their 1-based position ("3"). A continuation run updates
 * the plan card of the thread's approved plan, whichever run posted it.
 * Keeps the Tread's plan ledger. Items are matched by key: a new key adds an item, a known
 * key updates its title, status, phase or note. replace_all sets the whole list (a new
 * version; keys left out are dropped), for creating the ledger or when the scope changes.
 *
 * @generated from message tank.agentctl.v1.UpdateTreadPlanRequest
 */
export type UpdateTreadPlanRequest = Message<"tank.agentctl.v1.UpdateTreadPlanRequest"> & {
    /**
     * @generated from field: string title = 1;
     */
    title: string;
    /**
     * @generated from field: string source = 2;
     */
    source: string;
    /**
     * @generated from field: repeated tank.agent.v1.TreadPlanItem items = 3;
     */
    items: TreadPlanItem[];
    /**
     * @generated from field: bool replace_all = 4;
     */
    replaceAll: boolean;
};
/**
 * Describes the message tank.agentctl.v1.UpdateTreadPlanRequest.
 * Use `create(UpdateTreadPlanRequestSchema)` to create a new message.
 */
export declare const UpdateTreadPlanRequestSchema: GenMessage<UpdateTreadPlanRequest>;
/**
 * @generated from message tank.agentctl.v1.UpdateTreadPlanResponse
 */
export type UpdateTreadPlanResponse = Message<"tank.agentctl.v1.UpdateTreadPlanResponse"> & {
    /**
     * @generated from field: tank.agent.v1.TreadPlan plan = 1;
     */
    plan?: TreadPlan;
};
/**
 * Describes the message tank.agentctl.v1.UpdateTreadPlanResponse.
 * Use `create(UpdateTreadPlanResponseSchema)` to create a new message.
 */
export declare const UpdateTreadPlanResponseSchema: GenMessage<UpdateTreadPlanResponse>;
/**
 * @generated from message tank.agentctl.v1.UpdatePlanStepsRequest
 */
export type UpdatePlanStepsRequest = Message<"tank.agentctl.v1.UpdatePlanStepsRequest"> & {
    /**
     * @generated from field: repeated tank.agentctl.v1.PlanStepUpdate steps = 1;
     */
    steps: PlanStepUpdate[];
};
/**
 * Describes the message tank.agentctl.v1.UpdatePlanStepsRequest.
 * Use `create(UpdatePlanStepsRequestSchema)` to create a new message.
 */
export declare const UpdatePlanStepsRequestSchema: GenMessage<UpdatePlanStepsRequest>;
/**
 * @generated from message tank.agentctl.v1.PlanStepUpdate
 */
export type PlanStepUpdate = Message<"tank.agentctl.v1.PlanStepUpdate"> & {
    /**
     * @generated from field: string id = 1;
     */
    id: string;
    /**
     * @generated from field: tank.blocks.v1.StepStatus status = 2;
     */
    status: StepStatus;
};
/**
 * Describes the message tank.agentctl.v1.PlanStepUpdate.
 * Use `create(PlanStepUpdateSchema)` to create a new message.
 */
export declare const PlanStepUpdateSchema: GenMessage<PlanStepUpdate>;
/**
 * @generated from message tank.agentctl.v1.UpdatePlanStepsResponse
 */
export type UpdatePlanStepsResponse = Message<"tank.agentctl.v1.UpdatePlanStepsResponse"> & {
    /**
     * ids that matched no step on the card
     *
     * @generated from field: repeated string unknown_ids = 1;
     */
    unknownIds: string[];
};
/**
 * Describes the message tank.agentctl.v1.UpdatePlanStepsResponse.
 * Use `create(UpdatePlanStepsResponseSchema)` to create a new message.
 */
export declare const UpdatePlanStepsResponseSchema: GenMessage<UpdatePlanStepsResponse>;
/**
 * @generated from message tank.agentctl.v1.ReportCompletionRequest
 */
export type ReportCompletionRequest = Message<"tank.agentctl.v1.ReportCompletionRequest"> & {
    /**
     * parts of the ask finished and pushed
     *
     * @generated from field: repeated string done = 1;
     */
    done: string[];
    /**
     * parts not started or not finished, in order
     *
     * @generated from field: repeated string remaining = 2;
     */
    remaining: string[];
    /**
     * parts that need a person: a decision, access, money
     *
     * @generated from field: repeated string blocked = 3;
     */
    blocked: string[];
};
/**
 * Describes the message tank.agentctl.v1.ReportCompletionRequest.
 * Use `create(ReportCompletionRequestSchema)` to create a new message.
 */
export declare const ReportCompletionRequestSchema: GenMessage<ReportCompletionRequest>;
/**
 * @generated from message tank.agentctl.v1.ReportCompletionResponse
 */
export type ReportCompletionResponse = Message<"tank.agentctl.v1.ReportCompletionResponse"> & {
    /**
     * Guardrails judged unmet for the whole run: the run is blocked, not finished, until
     * each is met or the guardrail changes.
     *
     * @generated from field: repeated tank.agentctl.v1.GuardrailRefusal unmet = 1;
     */
    unmet: GuardrailRefusal[];
};
/**
 * Describes the message tank.agentctl.v1.ReportCompletionResponse.
 * Use `create(ReportCompletionResponseSchema)` to create a new message.
 */
export declare const ReportCompletionResponseSchema: GenMessage<ReportCompletionResponse>;
/**
 * @generated from message tank.agentctl.v1.ReadProductRequest
 */
export type ReadProductRequest = Message<"tank.agentctl.v1.ReadProductRequest"> & {
    /**
     * 0 = 200, at most 2000
     *
     * @generated from field: int32 tail_lines = 1;
     */
    tailLines: number;
    /**
     * read that pull request's preview instead of the live product
     *
     * @generated from field: int32 pull_request = 2;
     */
    pullRequest: number;
};
/**
 * Describes the message tank.agentctl.v1.ReadProductRequest.
 * Use `create(ReadProductRequestSchema)` to create a new message.
 */
export declare const ReadProductRequestSchema: GenMessage<ReadProductRequest>;
/**
 * @generated from message tank.agentctl.v1.ReadProductResponse
 */
export type ReadProductResponse = Message<"tank.agentctl.v1.ReadProductResponse"> & {
    /**
     * @generated from field: string slug = 1;
     */
    slug: string;
    /**
     * @generated from field: tank.agentctl.v1.ProductState state = 2;
     */
    state?: ProductState;
    /**
     * @generated from field: string logs = 3;
     */
    logs: string;
    /**
     * why nothing could be read (no product for this repository)
     *
     * @generated from field: string note = 4;
     */
    note: string;
};
/**
 * Describes the message tank.agentctl.v1.ReadProductResponse.
 * Use `create(ReadProductResponseSchema)` to create a new message.
 */
export declare const ReadProductResponseSchema: GenMessage<ReadProductResponse>;
/**
 * @generated from message tank.agentctl.v1.CheckLiveRequest
 */
export type CheckLiveRequest = Message<"tank.agentctl.v1.CheckLiveRequest"> & {
    /**
     * "/map"; the host is the product TANK runs for this repository
     *
     * @generated from field: string path = 1;
     */
    path: string;
    /**
     * 0 = 1440
     *
     * @generated from field: int32 viewport_width = 2;
     */
    viewportWidth: number;
    /**
     * 0 = 900
     *
     * @generated from field: int32 viewport_height = 3;
     */
    viewportHeight: number;
    /**
     * wait (up to ten minutes) until the live build is this commit
     *
     * @generated from field: string expect_sha = 4;
     */
    expectSha: string;
    /**
     * open that pull request's preview (<slug>--pr<n>) instead of the live product
     *
     * @generated from field: int32 pull_request = 5;
     */
    pullRequest: number;
};
/**
 * Describes the message tank.agentctl.v1.CheckLiveRequest.
 * Use `create(CheckLiveRequestSchema)` to create a new message.
 */
export declare const CheckLiveRequestSchema: GenMessage<CheckLiveRequest>;
/**
 * @generated from message tank.agentctl.v1.CheckLiveResponse
 */
export type CheckLiveResponse = Message<"tank.agentctl.v1.CheckLiveResponse"> & {
    /**
     * @generated from field: string url = 1;
     */
    url: string;
    /**
     * the page's HTTP status; 0 when it did not load
     *
     * @generated from field: int32 status = 2;
     */
    status: number;
    /**
     * what the live product says it is (/healthz X-Build-Sha)
     *
     * @generated from field: string build_sha = 3;
     */
    buildSha: string;
    /**
     * build_sha matches expect_sha (or none was asked for)
     *
     * @generated from field: bool deployed = 4;
     */
    deployed: boolean;
    /**
     * @generated from field: string title = 5;
     */
    title: string;
    /**
     * characters of visible text; near zero is a blank page
     *
     * @generated from field: int32 text_length = 6;
     */
    textLength: number;
    /**
     * console errors and failed loads
     *
     * @generated from field: repeated string errors = 7;
     */
    errors: string[];
    /**
     * @generated from field: bytes screenshot_png = 8;
     */
    screenshotPng: Uint8Array;
    /**
     * why nothing could be checked
     *
     * @generated from field: string note = 9;
     */
    note: string;
};
/**
 * Describes the message tank.agentctl.v1.CheckLiveResponse.
 * Use `create(CheckLiveResponseSchema)` to create a new message.
 */
export declare const CheckLiveResponseSchema: GenMessage<CheckLiveResponse>;
/**
 * @generated from message tank.agentctl.v1.ReadThreadRequest
 */
export type ReadThreadRequest = Message<"tank.agentctl.v1.ReadThreadRequest"> & {
    /**
     * @generated from field: int64 after_thread_seq = 1;
     */
    afterThreadSeq: bigint;
    /**
     * @generated from field: int32 limit = 2;
     */
    limit: number;
};
/**
 * Describes the message tank.agentctl.v1.ReadThreadRequest.
 * Use `create(ReadThreadRequestSchema)` to create a new message.
 */
export declare const ReadThreadRequestSchema: GenMessage<ReadThreadRequest>;
/**
 * @generated from message tank.agentctl.v1.ReadThreadResponse
 */
export type ReadThreadResponse = Message<"tank.agentctl.v1.ReadThreadResponse"> & {
    /**
     * @generated from field: repeated tank.agentctl.v1.ThreadMessage messages = 1;
     */
    messages: ThreadMessage[];
};
/**
 * Describes the message tank.agentctl.v1.ReadThreadResponse.
 * Use `create(ReadThreadResponseSchema)` to create a new message.
 */
export declare const ReadThreadResponseSchema: GenMessage<ReadThreadResponse>;
/**
 * What the board already found, from every product's research: the tools people use,
 * what each gets right and wrong, prices, verdicts. Asked before fetching the web, so
 * a trade is researched once and every product in it inherits the finding.
 *
 * @generated from message tank.agentctl.v1.BoardResearchRequest
 */
export type BoardResearchRequest = Message<"tank.agentctl.v1.BoardResearchRequest"> & {
    /**
     * @generated from field: string query = 1;
     */
    query: string;
    /**
     * @generated from field: int32 limit = 2;
     */
    limit: number;
};
/**
 * Describes the message tank.agentctl.v1.BoardResearchRequest.
 * Use `create(BoardResearchRequestSchema)` to create a new message.
 */
export declare const BoardResearchRequestSchema: GenMessage<BoardResearchRequest>;
/**
 * @generated from message tank.agentctl.v1.ResearchHit
 */
export type ResearchHit = Message<"tank.agentctl.v1.ResearchHit"> & {
    /**
     * @generated from field: string product = 1;
     */
    product: string;
    /**
     * @generated from field: string slug = 2;
     */
    slug: string;
    /**
     * @generated from field: string url = 3;
     */
    url: string;
    /**
     * @generated from field: string industry = 4;
     */
    industry: string;
    /**
     * @generated from field: string stage = 5;
     */
    stage: string;
    /**
     * @generated from field: string excerpt = 6;
     */
    excerpt: string;
};
/**
 * Describes the message tank.agentctl.v1.ResearchHit.
 * Use `create(ResearchHitSchema)` to create a new message.
 */
export declare const ResearchHitSchema: GenMessage<ResearchHit>;
/**
 * @generated from message tank.agentctl.v1.BoardResearchResponse
 */
export type BoardResearchResponse = Message<"tank.agentctl.v1.BoardResearchResponse"> & {
    /**
     * @generated from field: repeated tank.agentctl.v1.ResearchHit hits = 1;
     */
    hits: ResearchHit[];
};
/**
 * Describes the message tank.agentctl.v1.BoardResearchResponse.
 * Use `create(BoardResearchResponseSchema)` to create a new message.
 */
export declare const BoardResearchResponseSchema: GenMessage<BoardResearchResponse>;
/**
 * Progress in the repository from every stage, without a sandbox: the control plane
 * commits the files as the App. Commits skip CI unless build is set, so a page of
 * writing does not build an image nobody runs.
 *
 * @generated from message tank.agentctl.v1.RepoFile
 */
export type RepoFile = Message<"tank.agentctl.v1.RepoFile"> & {
    /**
     * @generated from field: string path = 1;
     */
    path: string;
    /**
     * @generated from field: string content = 2;
     */
    content: string;
};
/**
 * Describes the message tank.agentctl.v1.RepoFile.
 * Use `create(RepoFileSchema)` to create a new message.
 */
export declare const RepoFileSchema: GenMessage<RepoFile>;
/**
 * @generated from message tank.agentctl.v1.CommitFilesRequest
 */
export type CommitFilesRequest = Message<"tank.agentctl.v1.CommitFilesRequest"> & {
    /**
     * @generated from field: repeated tank.agentctl.v1.RepoFile files = 1;
     */
    files: RepoFile[];
    /**
     * @generated from field: string message = 2;
     */
    message: string;
    /**
     * @generated from field: bool build = 3;
     */
    build: boolean;
};
/**
 * Describes the message tank.agentctl.v1.CommitFilesRequest.
 * Use `create(CommitFilesRequestSchema)` to create a new message.
 */
export declare const CommitFilesRequestSchema: GenMessage<CommitFilesRequest>;
/**
 * @generated from message tank.agentctl.v1.CommitFilesResponse
 */
export type CommitFilesResponse = Message<"tank.agentctl.v1.CommitFilesResponse"> & {
    /**
     * @generated from field: int32 committed = 1;
     */
    committed: number;
};
/**
 * Describes the message tank.agentctl.v1.CommitFilesResponse.
 * Use `create(CommitFilesResponseSchema)` to create a new message.
 */
export declare const CommitFilesResponseSchema: GenMessage<CommitFilesResponse>;
/**
 * The product's brand and landing page, through the run's own identity.
 *
 * @generated from message tank.agentctl.v1.SetBrandRequest
 */
export type SetBrandRequest = Message<"tank.agentctl.v1.SetBrandRequest"> & {
    /**
     * @generated from field: string icon_svg = 1;
     */
    iconSvg: string;
    /**
     * @generated from field: string primary = 2;
     */
    primary: string;
    /**
     * @generated from field: string secondary = 3;
     */
    secondary: string;
    /**
     * @generated from field: string background = 4;
     */
    background: string;
    /**
     * @generated from field: string accent = 5;
     */
    accent: string;
    /**
     * @generated from field: string tagline = 6;
     */
    tagline: string;
};
/**
 * Describes the message tank.agentctl.v1.SetBrandRequest.
 * Use `create(SetBrandRequestSchema)` to create a new message.
 */
export declare const SetBrandRequestSchema: GenMessage<SetBrandRequest>;
/**
 * @generated from message tank.agentctl.v1.SetBrandResponse
 */
export type SetBrandResponse = Message<"tank.agentctl.v1.SetBrandResponse"> & {
    /**
     * @generated from field: string icon_url = 1;
     */
    iconUrl: string;
};
/**
 * Describes the message tank.agentctl.v1.SetBrandResponse.
 * Use `create(SetBrandResponseSchema)` to create a new message.
 */
export declare const SetBrandResponseSchema: GenMessage<SetBrandResponse>;
/**
 * @generated from message tank.agentctl.v1.SetLandingRequest
 */
export type SetLandingRequest = Message<"tank.agentctl.v1.SetLandingRequest"> & {
    /**
     * @generated from field: string html = 1;
     */
    html: string;
};
/**
 * Describes the message tank.agentctl.v1.SetLandingRequest.
 * Use `create(SetLandingRequestSchema)` to create a new message.
 */
export declare const SetLandingRequestSchema: GenMessage<SetLandingRequest>;
/**
 * @generated from message tank.agentctl.v1.SetLandingResponse
 */
export type SetLandingResponse = Message<"tank.agentctl.v1.SetLandingResponse"> & {};
/**
 * Describes the message tank.agentctl.v1.SetLandingResponse.
 * Use `create(SetLandingResponseSchema)` to create a new message.
 */
export declare const SetLandingResponseSchema: GenMessage<SetLandingResponse>;
/**
 * RecordFinding writes one structured fact the agent learned about an existing tool
 * during research: what it costs, what people complain about, what it gets right, who
 * is leaving it. The board reads these across every product; prose cannot be counted.
 *
 * @generated from message tank.agentctl.v1.RecordFindingRequest
 */
export type RecordFindingRequest = Message<"tank.agentctl.v1.RecordFindingRequest"> & {
    /**
     * the tool's name as people say it: "Jobber", "QuickBooks"
     *
     * @generated from field: string tool = 1;
     */
    tool: string;
    /**
     * price | complaint | strength | gap | switching_cost | segment_leaving | evidence | other
     *
     * @generated from field: string kind = 2;
     */
    kind: string;
    /**
     * the fact in one sentence
     *
     * @generated from field: string value = 3;
     */
    value: string;
    /**
     * a number when the fact is one: a monthly price, a percentage
     *
     * @generated from field: double amount = 4;
     */
    amount: number;
    /**
     * usd_month | usd_year | percent | count | ""
     *
     * @generated from field: string unit = 5;
     */
    unit: string;
    /**
     * the words it rests on, when there are some
     *
     * @generated from field: string quote = 6;
     */
    quote: string;
    /**
     * where they were read, when there is one
     *
     * @generated from field: string url = 7;
     */
    url: string;
};
/**
 * Describes the message tank.agentctl.v1.RecordFindingRequest.
 * Use `create(RecordFindingRequestSchema)` to create a new message.
 */
export declare const RecordFindingRequestSchema: GenMessage<RecordFindingRequest>;
/**
 * @generated from message tank.agentctl.v1.RecordFindingResponse
 */
export type RecordFindingResponse = Message<"tank.agentctl.v1.RecordFindingResponse"> & {};
/**
 * Describes the message tank.agentctl.v1.RecordFindingResponse.
 * Use `create(RecordFindingResponseSchema)` to create a new message.
 */
export declare const RecordFindingResponseSchema: GenMessage<RecordFindingResponse>;
/**
 * Neuralbooks, from the thread. The run acts as the workspace's agent: the same
 * service a person uses from the page, with the same checks.
 *
 * @generated from message tank.agentctl.v1.BooksSummaryRequest
 */
export type BooksSummaryRequest = Message<"tank.agentctl.v1.BooksSummaryRequest"> & {};
/**
 * Describes the message tank.agentctl.v1.BooksSummaryRequest.
 * Use `create(BooksSummaryRequestSchema)` to create a new message.
 */
export declare const BooksSummaryRequestSchema: GenMessage<BooksSummaryRequest>;
/**
 * @generated from message tank.agentctl.v1.BooksSummaryResponse
 */
export type BooksSummaryResponse = Message<"tank.agentctl.v1.BooksSummaryResponse"> & {
    /**
     * false: say so and stop; nothing else is set
     *
     * @generated from field: bool enabled = 1;
     */
    enabled: boolean;
    /**
     * @generated from field: tank.books.v1.CashSummary summary = 2;
     */
    summary?: CashSummary;
    /**
     * @generated from field: repeated tank.books.v1.Invoice open_invoices = 3;
     */
    openInvoices: Invoice[];
    /**
     * @generated from field: repeated tank.books.v1.Customer customers = 4;
     */
    customers: Customer[];
};
/**
 * Describes the message tank.agentctl.v1.BooksSummaryResponse.
 * Use `create(BooksSummaryResponseSchema)` to create a new message.
 */
export declare const BooksSummaryResponseSchema: GenMessage<BooksSummaryResponse>;
/**
 * @generated from message tank.agentctl.v1.BooksCreateInvoiceRequest
 */
export type BooksCreateInvoiceRequest = Message<"tank.agentctl.v1.BooksCreateInvoiceRequest"> & {
    /**
     * found or created, case-insensitively
     *
     * @generated from field: string customer_name = 1;
     */
    customerName: string;
    /**
     * description, quantity, unit_cents
     *
     * @generated from field: repeated tank.books.v1.InvoiceLine lines = 2;
     */
    lines: InvoiceLine[];
    /**
     * @generated from field: int64 tax_cents = 3;
     */
    taxCents: bigint;
    /**
     * 0 = the workspace default
     *
     * @generated from field: int32 due_days = 4;
     */
    dueDays: number;
    /**
     * @generated from field: string notes = 5;
     */
    notes: string;
    /**
     * @generated from field: bool send = 6;
     */
    send: boolean;
};
/**
 * Describes the message tank.agentctl.v1.BooksCreateInvoiceRequest.
 * Use `create(BooksCreateInvoiceRequestSchema)` to create a new message.
 */
export declare const BooksCreateInvoiceRequestSchema: GenMessage<BooksCreateInvoiceRequest>;
/**
 * @generated from message tank.agentctl.v1.BooksCreateInvoiceResponse
 */
export type BooksCreateInvoiceResponse = Message<"tank.agentctl.v1.BooksCreateInvoiceResponse"> & {
    /**
     * @generated from field: tank.books.v1.Invoice invoice = 1;
     */
    invoice?: Invoice;
};
/**
 * Describes the message tank.agentctl.v1.BooksCreateInvoiceResponse.
 * Use `create(BooksCreateInvoiceResponseSchema)` to create a new message.
 */
export declare const BooksCreateInvoiceResponseSchema: GenMessage<BooksCreateInvoiceResponse>;
/**
 * @generated from message tank.agentctl.v1.BooksRecordExpenseRequest
 */
export type BooksRecordExpenseRequest = Message<"tank.agentctl.v1.BooksRecordExpenseRequest"> & {
    /**
     * @generated from field: string vendor = 1;
     */
    vendor: string;
    /**
     * @generated from field: string category = 2;
     */
    category: string;
    /**
     * @generated from field: int64 amount_cents = 3;
     */
    amountCents: bigint;
    /**
     * @generated from field: string notes = 4;
     */
    notes: string;
    /**
     * from list_attachments, when it came from a receipt
     *
     * @generated from field: string receipt_file_id = 5;
     */
    receiptFileId: string;
    /**
     * YYYY-MM-DD the money went out (a receipt)
     *
     * @generated from field: string date = 6;
     */
    date: string;
    /**
     * YYYY-MM-DD, first day a bill or usage figure covers
     *
     * @generated from field: string period_start = 7;
     */
    periodStart: string;
    /**
     * YYYY-MM-DD, last day it covers (inclusive)
     *
     * @generated from field: string period_end = 8;
     */
    periodEnd: string;
    /**
     * e.g. aws-cost-explorer; with period + category, the revise key
     *
     * @generated from field: string source = 9;
     */
    source: string;
};
/**
 * Describes the message tank.agentctl.v1.BooksRecordExpenseRequest.
 * Use `create(BooksRecordExpenseRequestSchema)` to create a new message.
 */
export declare const BooksRecordExpenseRequestSchema: GenMessage<BooksRecordExpenseRequest>;
/**
 * @generated from message tank.agentctl.v1.BooksRecordExpenseResponse
 */
export type BooksRecordExpenseResponse = Message<"tank.agentctl.v1.BooksRecordExpenseResponse"> & {
    /**
     * @generated from field: tank.books.v1.Expense expense = 1;
     */
    expense?: Expense;
    /**
     * booked | revised | unchanged
     *
     * @generated from field: string outcome = 2;
     */
    outcome: string;
};
/**
 * Describes the message tank.agentctl.v1.BooksRecordExpenseResponse.
 * Use `create(BooksRecordExpenseResponseSchema)` to create a new message.
 */
export declare const BooksRecordExpenseResponseSchema: GenMessage<BooksRecordExpenseResponse>;
/**
 * @generated from message tank.agentctl.v1.BooksListExpensesRequest
 */
export type BooksListExpensesRequest = Message<"tank.agentctl.v1.BooksListExpensesRequest"> & {
    /**
     * 0 = 90
     *
     * @generated from field: int32 days = 1;
     */
    days: number;
};
/**
 * Describes the message tank.agentctl.v1.BooksListExpensesRequest.
 * Use `create(BooksListExpensesRequestSchema)` to create a new message.
 */
export declare const BooksListExpensesRequestSchema: GenMessage<BooksListExpensesRequest>;
/**
 * @generated from message tank.agentctl.v1.BooksListExpensesResponse
 */
export type BooksListExpensesResponse = Message<"tank.agentctl.v1.BooksListExpensesResponse"> & {
    /**
     * @generated from field: repeated tank.books.v1.Expense expenses = 1;
     */
    expenses: Expense[];
};
/**
 * Describes the message tank.agentctl.v1.BooksListExpensesResponse.
 * Use `create(BooksListExpensesResponseSchema)` to create a new message.
 */
export declare const BooksListExpensesResponseSchema: GenMessage<BooksListExpensesResponse>;
/**
 * @generated from message tank.agentctl.v1.BooksListRecurringRequest
 */
export type BooksListRecurringRequest = Message<"tank.agentctl.v1.BooksListRecurringRequest"> & {};
/**
 * Describes the message tank.agentctl.v1.BooksListRecurringRequest.
 * Use `create(BooksListRecurringRequestSchema)` to create a new message.
 */
export declare const BooksListRecurringRequestSchema: GenMessage<BooksListRecurringRequest>;
/**
 * @generated from message tank.agentctl.v1.BooksListRecurringResponse
 */
export type BooksListRecurringResponse = Message<"tank.agentctl.v1.BooksListRecurringResponse"> & {
    /**
     * accepted: in the forecast (active) or paused
     *
     * @generated from field: repeated tank.books.v1.Recurring rules = 1;
     */
    rules: Recurring[];
    /**
     * waiting for a person, including this agent's own
     *
     * @generated from field: repeated tank.books.v1.Recurring proposals = 2;
     */
    proposals: Recurring[];
    /**
     * what TANK itself charges, read-only
     *
     * @generated from field: repeated tank.books.v1.Recurring tank = 3;
     */
    tank: Recurring[];
};
/**
 * Describes the message tank.agentctl.v1.BooksListRecurringResponse.
 * Use `create(BooksListRecurringResponseSchema)` to create a new message.
 */
export declare const BooksListRecurringResponseSchema: GenMessage<BooksListRecurringResponse>;
/**
 * A forecast rule an agent proposes. A person accepts it in Books; until then it is not in
 * the forecast. Nothing here is booked.
 *
 * @generated from message tank.agentctl.v1.BooksProposeRecurringRequest
 */
export type BooksProposeRecurringRequest = Message<"tank.agentctl.v1.BooksProposeRecurringRequest"> & {
    /**
     * income | expense
     *
     * @generated from field: string kind = 1;
     */
    kind: string;
    /**
     * what people call it: "Cache7 refill #1"
     *
     * @generated from field: string name = 2;
     */
    name: string;
    /**
     * expense: who is paid
     *
     * @generated from field: string vendor = 3;
     */
    vendor: string;
    /**
     * income: who pays; found by name, never created
     *
     * @generated from field: string customer_name = 4;
     */
    customerName: string;
    /**
     * a category's name or key; empty = the side's default
     *
     * @generated from field: string category = 5;
     */
    category: string;
    /**
     * each occurrence
     *
     * @generated from field: int64 amount_cents = 6;
     */
    amountCents: bigint;
    /**
     * weekly | monthly | quarterly | yearly
     *
     * @generated from field: string cadence = 7;
     */
    cadence: string;
    /**
     * 0 = the day of starts_on
     *
     * @generated from field: int32 anchor_day = 8;
     */
    anchorDay: number;
    /**
     * YYYY-MM-DD of the first occurrence
     *
     * @generated from field: string starts_on = 9;
     */
    startsOn: string;
    /**
     * YYYY-MM-DD, inclusive; equal to starts_on for a one-off
     *
     * @generated from field: string ends_on = 10;
     */
    endsOn: string;
    /**
     * days after it is earned that the cash moves
     *
     * @generated from field: int32 basis_offset_days = 11;
     */
    basisOffsetDays: number;
};
/**
 * Describes the message tank.agentctl.v1.BooksProposeRecurringRequest.
 * Use `create(BooksProposeRecurringRequestSchema)` to create a new message.
 */
export declare const BooksProposeRecurringRequestSchema: GenMessage<BooksProposeRecurringRequest>;
/**
 * @generated from message tank.agentctl.v1.BooksProposeRecurringResponse
 */
export type BooksProposeRecurringResponse = Message<"tank.agentctl.v1.BooksProposeRecurringResponse"> & {
    /**
     * @generated from field: tank.books.v1.Recurring rule = 1;
     */
    rule?: Recurring;
    /**
     * proposed | already_there
     *
     * @generated from field: string outcome = 2;
     */
    outcome: string;
};
/**
 * Describes the message tank.agentctl.v1.BooksProposeRecurringResponse.
 * Use `create(BooksProposeRecurringResponseSchema)` to create a new message.
 */
export declare const BooksProposeRecurringResponseSchema: GenMessage<BooksProposeRecurringResponse>;
/**
 * Forecast goals: a target Books tracks actual cash against. A goal is never a forecast rule
 * and never changes the forecast.
 *
 * @generated from message tank.agentctl.v1.BooksListGoalsRequest
 */
export type BooksListGoalsRequest = Message<"tank.agentctl.v1.BooksListGoalsRequest"> & {};
/**
 * Describes the message tank.agentctl.v1.BooksListGoalsRequest.
 * Use `create(BooksListGoalsRequestSchema)` to create a new message.
 */
export declare const BooksListGoalsRequestSchema: GenMessage<BooksListGoalsRequest>;
/**
 * @generated from message tank.agentctl.v1.BooksListGoalsResponse
 */
export type BooksListGoalsResponse = Message<"tank.agentctl.v1.BooksListGoalsResponse"> & {
    /**
     * active and paused, with progress
     *
     * @generated from field: repeated tank.books.v1.Goal goals = 1;
     */
    goals: Goal[];
    /**
     * @generated from field: repeated tank.books.v1.Goal archived = 2;
     */
    archived: Goal[];
};
/**
 * Describes the message tank.agentctl.v1.BooksListGoalsResponse.
 * Use `create(BooksListGoalsResponseSchema)` to create a new message.
 */
export declare const BooksListGoalsResponseSchema: GenMessage<BooksListGoalsResponse>;
/**
 * @generated from message tank.agentctl.v1.BooksSetGoalRequest
 */
export type BooksSetGoalRequest = Message<"tank.agentctl.v1.BooksSetGoalRequest"> & {
    /**
     * "Cache7 at 2x November"
     *
     * @generated from field: string name = 1;
     */
    name: string;
    /**
     * net_cash | cash_in | cash_out | customer_cash_in
     *
     * @generated from field: string metric = 2;
     */
    metric: string;
    /**
     * net_cash may be zero (break even) or negative
     *
     * @generated from field: int64 target_cents = 3;
     */
    targetCents: bigint;
    /**
     * YYYY-MM-DD; empty = today
     *
     * @generated from field: string starts_on = 4;
     */
    startsOn: string;
    /**
     * YYYY-MM-DD, inclusive
     *
     * @generated from field: string ends_on = 5;
     */
    endsOn: string;
    /**
     * customer_cash_in: found by name, never created
     *
     * @generated from field: string customer_name = 6;
     */
    customerName: string;
    /**
     * @generated from field: string note = 7;
     */
    note: string;
};
/**
 * Describes the message tank.agentctl.v1.BooksSetGoalRequest.
 * Use `create(BooksSetGoalRequestSchema)` to create a new message.
 */
export declare const BooksSetGoalRequestSchema: GenMessage<BooksSetGoalRequest>;
/**
 * @generated from message tank.agentctl.v1.BooksSetGoalResponse
 */
export type BooksSetGoalResponse = Message<"tank.agentctl.v1.BooksSetGoalResponse"> & {
    /**
     * @generated from field: tank.books.v1.Goal goal = 1;
     */
    goal?: Goal;
    /**
     * set | already_there
     *
     * @generated from field: string outcome = 2;
     */
    outcome: string;
};
/**
 * Describes the message tank.agentctl.v1.BooksSetGoalResponse.
 * Use `create(BooksSetGoalResponseSchema)` to create a new message.
 */
export declare const BooksSetGoalResponseSchema: GenMessage<BooksSetGoalResponse>;
/**
 * @generated from message tank.agentctl.v1.BooksRecordPaymentRequest
 */
export type BooksRecordPaymentRequest = Message<"tank.agentctl.v1.BooksRecordPaymentRequest"> & {
    /**
     * e.g. INV-0007
     *
     * @generated from field: string invoice_number = 1;
     */
    invoiceNumber: string;
    /**
     * 0 = what is still due
     *
     * @generated from field: int64 amount_cents = 2;
     */
    amountCents: bigint;
    /**
     * @generated from field: string method = 3;
     */
    method: string;
    /**
     * @generated from field: string reference = 4;
     */
    reference: string;
    /**
     * the thread message where a person said the money arrived
     *
     * @generated from field: string evidence_message_id = 5;
     */
    evidenceMessageId: string;
};
/**
 * Describes the message tank.agentctl.v1.BooksRecordPaymentRequest.
 * Use `create(BooksRecordPaymentRequestSchema)` to create a new message.
 */
export declare const BooksRecordPaymentRequestSchema: GenMessage<BooksRecordPaymentRequest>;
/**
 * @generated from message tank.agentctl.v1.BooksRecordPaymentResponse
 */
export type BooksRecordPaymentResponse = Message<"tank.agentctl.v1.BooksRecordPaymentResponse"> & {
    /**
     * @generated from field: tank.books.v1.Invoice invoice = 1;
     */
    invoice?: Invoice;
};
/**
 * Describes the message tank.agentctl.v1.BooksRecordPaymentResponse.
 * Use `create(BooksRecordPaymentResponseSchema)` to create a new message.
 */
export declare const BooksRecordPaymentResponseSchema: GenMessage<BooksRecordPaymentResponse>;
/**
 * @generated from message tank.agentctl.v1.BooksReportRequest
 */
export type BooksReportRequest = Message<"tank.agentctl.v1.BooksReportRequest"> & {
    /**
     * this_month | last_month | this_quarter | this_year | last_30_days
     *
     * @generated from field: string period = 1;
     */
    period: string;
};
/**
 * Describes the message tank.agentctl.v1.BooksReportRequest.
 * Use `create(BooksReportRequestSchema)` to create a new message.
 */
export declare const BooksReportRequestSchema: GenMessage<BooksReportRequest>;
/**
 * Flare from the thread. The run posts as the workspace: the same service a
 * person uses from the settings page, with the same checks.
 *
 * @generated from message tank.agentctl.v1.SocialAccountsRequest
 */
export type SocialAccountsRequest = Message<"tank.agentctl.v1.SocialAccountsRequest"> & {};
/**
 * Describes the message tank.agentctl.v1.SocialAccountsRequest.
 * Use `create(SocialAccountsRequestSchema)` to create a new message.
 */
export declare const SocialAccountsRequestSchema: GenMessage<SocialAccountsRequest>;
/**
 * @generated from message tank.agentctl.v1.SocialAccountsResponse
 */
export type SocialAccountsResponse = Message<"tank.agentctl.v1.SocialAccountsResponse"> & {
    /**
     * false: say so and stop; nothing else is set
     *
     * @generated from field: bool enabled = 1;
     */
    enabled: boolean;
    /**
     * true: the post is a draft; ask for a go, then social_publish
     *
     * @generated from field: bool review_required = 2;
     */
    reviewRequired: boolean;
    /**
     * @generated from field: repeated tank.social.v1.Account accounts = 3;
     */
    accounts: Account[];
    /**
     * @generated from field: string voice = 4;
     */
    voice: string;
};
/**
 * Describes the message tank.agentctl.v1.SocialAccountsResponse.
 * Use `create(SocialAccountsResponseSchema)` to create a new message.
 */
export declare const SocialAccountsResponseSchema: GenMessage<SocialAccountsResponse>;
/**
 * @generated from message tank.agentctl.v1.SocialCreatePostRequest
 */
export type SocialCreatePostRequest = Message<"tank.agentctl.v1.SocialCreatePostRequest"> & {
    /**
     * @generated from field: tank.social.v1.Platform platform = 1;
     */
    platform: Platform;
    /**
     * @generated from field: string text = 2;
     */
    text: string;
    /**
     * from list_attachments; Instagram needs one
     *
     * @generated from field: repeated string file_ids = 3;
     */
    fileIds: string[];
};
/**
 * Describes the message tank.agentctl.v1.SocialCreatePostRequest.
 * Use `create(SocialCreatePostRequestSchema)` to create a new message.
 */
export declare const SocialCreatePostRequestSchema: GenMessage<SocialCreatePostRequest>;
/**
 * @generated from message tank.agentctl.v1.SocialCreatePostResponse
 */
export type SocialCreatePostResponse = Message<"tank.agentctl.v1.SocialCreatePostResponse"> & {
    /**
     * @generated from field: tank.social.v1.Post post = 1;
     */
    post?: Post;
    /**
     * the post is a draft until social_publish
     *
     * @generated from field: bool needs_review = 2;
     */
    needsReview: boolean;
};
/**
 * Describes the message tank.agentctl.v1.SocialCreatePostResponse.
 * Use `create(SocialCreatePostResponseSchema)` to create a new message.
 */
export declare const SocialCreatePostResponseSchema: GenMessage<SocialCreatePostResponse>;
/**
 * @generated from message tank.agentctl.v1.SocialPublishPostRequest
 */
export type SocialPublishPostRequest = Message<"tank.agentctl.v1.SocialPublishPostRequest"> & {
    /**
     * @generated from field: string post_id = 1;
     */
    postId: string;
};
/**
 * Describes the message tank.agentctl.v1.SocialPublishPostRequest.
 * Use `create(SocialPublishPostRequestSchema)` to create a new message.
 */
export declare const SocialPublishPostRequestSchema: GenMessage<SocialPublishPostRequest>;
/**
 * @generated from message tank.agentctl.v1.SocialPublishPostResponse
 */
export type SocialPublishPostResponse = Message<"tank.agentctl.v1.SocialPublishPostResponse"> & {
    /**
     * @generated from field: tank.social.v1.Post post = 1;
     */
    post?: Post;
};
/**
 * Describes the message tank.agentctl.v1.SocialPublishPostResponse.
 * Use `create(SocialPublishPostResponseSchema)` to create a new message.
 */
export declare const SocialPublishPostResponseSchema: GenMessage<SocialPublishPostResponse>;
/**
 * Neuralcanvas from the thread: write the page up, read one, ask the pages.
 *
 * @generated from message tank.agentctl.v1.WriteUpThreadRequest
 */
export type WriteUpThreadRequest = Message<"tank.agentctl.v1.WriteUpThreadRequest"> & {
    /**
     * empty lets the server name it from the thread
     *
     * @generated from field: string title = 1;
     */
    title: string;
};
/**
 * Describes the message tank.agentctl.v1.WriteUpThreadRequest.
 * Use `create(WriteUpThreadRequestSchema)` to create a new message.
 */
export declare const WriteUpThreadRequestSchema: GenMessage<WriteUpThreadRequest>;
/**
 * @generated from message tank.agentctl.v1.WriteUpThreadResponse
 */
export type WriteUpThreadResponse = Message<"tank.agentctl.v1.WriteUpThreadResponse"> & {
    /**
     * @generated from field: string canvas_id = 1;
     */
    canvasId: string;
    /**
     * @generated from field: string title = 2;
     */
    title: string;
    /**
     * @generated from field: int32 blocks = 3;
     */
    blocks: number;
    /**
     * @generated from field: int32 decisions = 4;
     */
    decisions: number;
};
/**
 * Describes the message tank.agentctl.v1.WriteUpThreadResponse.
 * Use `create(WriteUpThreadResponseSchema)` to create a new message.
 */
export declare const WriteUpThreadResponseSchema: GenMessage<WriteUpThreadResponse>;
/**
 * @generated from message tank.agentctl.v1.ReadCanvasRequest
 */
export type ReadCanvasRequest = Message<"tank.agentctl.v1.ReadCanvasRequest"> & {
    /**
     * @generated from field: string canvas_id = 1;
     */
    canvasId: string;
};
/**
 * Describes the message tank.agentctl.v1.ReadCanvasRequest.
 * Use `create(ReadCanvasRequestSchema)` to create a new message.
 */
export declare const ReadCanvasRequestSchema: GenMessage<ReadCanvasRequest>;
/**
 * The workspace's Neural API keys, for a run whose requester is an owner or admin (checked
 * at every call). Nothing here ever carries a key's secret: a key the run makes is copied by
 * the person who asked from a card the control plane posts, once.
 *
 * @generated from message tank.agentctl.v1.ListApiKeysRequest
 */
export type ListApiKeysRequest = Message<"tank.agentctl.v1.ListApiKeysRequest"> & {};
/**
 * Describes the message tank.agentctl.v1.ListApiKeysRequest.
 * Use `create(ListApiKeysRequestSchema)` to create a new message.
 */
export declare const ListApiKeysRequestSchema: GenMessage<ListApiKeysRequest>;
/**
 * @generated from message tank.agentctl.v1.ListApiKeysResponse
 */
export type ListApiKeysResponse = Message<"tank.agentctl.v1.ListApiKeysResponse"> & {
    /**
     * @generated from field: repeated tank.neural.v1.ApiKey keys = 1;
     */
    keys: ApiKey[];
};
/**
 * Describes the message tank.agentctl.v1.ListApiKeysResponse.
 * Use `create(ListApiKeysResponseSchema)` to create a new message.
 */
export declare const ListApiKeysResponseSchema: GenMessage<ListApiKeysResponse>;
/**
 * @generated from message tank.agentctl.v1.CreateApiKeyRequest
 */
export type CreateApiKeyRequest = Message<"tank.agentctl.v1.CreateApiKeyRequest"> & {
    /**
     * @generated from field: string name = 1;
     */
    name: string;
};
/**
 * Describes the message tank.agentctl.v1.CreateApiKeyRequest.
 * Use `create(CreateApiKeyRequestSchema)` to create a new message.
 */
export declare const CreateApiKeyRequestSchema: GenMessage<CreateApiKeyRequest>;
/**
 * @generated from message tank.agentctl.v1.CreateApiKeyResponse
 */
export type CreateApiKeyResponse = Message<"tank.agentctl.v1.CreateApiKeyResponse"> & {
    /**
     * @generated from field: tank.neural.v1.ApiKey created = 1;
     */
    created?: ApiKey;
};
/**
 * Describes the message tank.agentctl.v1.CreateApiKeyResponse.
 * Use `create(CreateApiKeyResponseSchema)` to create a new message.
 */
export declare const CreateApiKeyResponseSchema: GenMessage<CreateApiKeyResponse>;
/**
 * Revoking asks the requester first, on an approval card; the key is revoked when they press
 * Revoke, and the decision reaches the run on its inbox.
 *
 * @generated from message tank.agentctl.v1.RevokeApiKeyRequest
 */
export type RevokeApiKeyRequest = Message<"tank.agentctl.v1.RevokeApiKeyRequest"> & {
    /**
     * @generated from field: string key_id = 1;
     */
    keyId: string;
    /**
     * when key_id is empty: the one live key with this name
     *
     * @generated from field: string name = 2;
     */
    name: string;
};
/**
 * Describes the message tank.agentctl.v1.RevokeApiKeyRequest.
 * Use `create(RevokeApiKeyRequestSchema)` to create a new message.
 */
export declare const RevokeApiKeyRequestSchema: GenMessage<RevokeApiKeyRequest>;
/**
 * @generated from message tank.agentctl.v1.RevokeApiKeyResponse
 */
export type RevokeApiKeyResponse = Message<"tank.agentctl.v1.RevokeApiKeyResponse"> & {
    /**
     * @generated from field: string gate_id = 1;
     */
    gateId: string;
    /**
     * @generated from field: tank.neural.v1.ApiKey revoking = 2;
     */
    revoking?: ApiKey;
};
/**
 * Describes the message tank.agentctl.v1.RevokeApiKeyResponse.
 * Use `create(RevokeApiKeyResponseSchema)` to create a new message.
 */
export declare const RevokeApiKeyResponseSchema: GenMessage<RevokeApiKeyResponse>;
/**
 * @generated from message tank.agentctl.v1.ApiUsageRequest
 */
export type ApiUsageRequest = Message<"tank.agentctl.v1.ApiUsageRequest"> & {};
/**
 * Describes the message tank.agentctl.v1.ApiUsageRequest.
 * Use `create(ApiUsageRequestSchema)` to create a new message.
 */
export declare const ApiUsageRequestSchema: GenMessage<ApiUsageRequest>;
/**
 * @generated from message tank.agentctl.v1.ApiUsageResponse
 */
export type ApiUsageResponse = Message<"tank.agentctl.v1.ApiUsageResponse"> & {
    /**
     * @generated from field: tank.neural.v1.GetApiUsageResponse usage = 1;
     */
    usage?: GetApiUsageResponse;
    /**
     * names for usage's key ids
     *
     * @generated from field: repeated tank.neural.v1.ApiKey keys = 2;
     */
    keys: ApiKey[];
};
/**
 * Describes the message tank.agentctl.v1.ApiUsageResponse.
 * Use `create(ApiUsageResponseSchema)` to create a new message.
 */
export declare const ApiUsageResponseSchema: GenMessage<ApiUsageResponse>;
/**
 * Write on an Atlas page: markdown becomes blocks, placed after after_block_id or at
 * the end. How a run answers an ask made on the page itself.
 *
 * @generated from message tank.agentctl.v1.WriteOnCanvasRequest
 */
export type WriteOnCanvasRequest = Message<"tank.agentctl.v1.WriteOnCanvasRequest"> & {
    /**
     * @generated from field: string canvas_id = 1;
     */
    canvasId: string;
    /**
     * @generated from field: string markdown = 2;
     */
    markdown: string;
    /**
     * @generated from field: string after_block_id = 3;
     */
    afterBlockId: string;
};
/**
 * Describes the message tank.agentctl.v1.WriteOnCanvasRequest.
 * Use `create(WriteOnCanvasRequestSchema)` to create a new message.
 */
export declare const WriteOnCanvasRequestSchema: GenMessage<WriteOnCanvasRequest>;
/**
 * @generated from message tank.agentctl.v1.WriteOnCanvasResponse
 */
export type WriteOnCanvasResponse = Message<"tank.agentctl.v1.WriteOnCanvasResponse"> & {
    /**
     * @generated from field: string title = 1;
     */
    title: string;
    /**
     * @generated from field: int32 blocks = 2;
     */
    blocks: number;
};
/**
 * Describes the message tank.agentctl.v1.WriteOnCanvasResponse.
 * Use `create(WriteOnCanvasResponseSchema)` to create a new message.
 */
export declare const WriteOnCanvasResponseSchema: GenMessage<WriteOnCanvasResponse>;
/**
 * @generated from message tank.agentctl.v1.ReadCanvasResponse
 */
export type ReadCanvasResponse = Message<"tank.agentctl.v1.ReadCanvasResponse"> & {
    /**
     * @generated from field: tank.canvas.v1.Canvas canvas = 1;
     */
    canvas?: Canvas;
};
/**
 * Describes the message tank.agentctl.v1.ReadCanvasResponse.
 * Use `create(ReadCanvasResponseSchema)` to create a new message.
 */
export declare const ReadCanvasResponseSchema: GenMessage<ReadCanvasResponse>;
/**
 * A new Atlas page in the run's Tread, written from markdown: how a run hands over a
 * report, forecast, summary or any document meant to be read, instead of uploading a
 * .txt or .md file. The api's Atlas add-on gate applies as it does to a person.
 *
 * @generated from message tank.agentctl.v1.CreatePageRequest
 */
export type CreatePageRequest = Message<"tank.agentctl.v1.CreatePageRequest"> & {
    /**
     * empty takes the markdown's first heading
     *
     * @generated from field: string title = 1;
     */
    title: string;
    /**
     * @generated from field: string markdown = 2;
     */
    markdown: string;
};
/**
 * Describes the message tank.agentctl.v1.CreatePageRequest.
 * Use `create(CreatePageRequestSchema)` to create a new message.
 */
export declare const CreatePageRequestSchema: GenMessage<CreatePageRequest>;
/**
 * @generated from message tank.agentctl.v1.CreatePageResponse
 */
export type CreatePageResponse = Message<"tank.agentctl.v1.CreatePageResponse"> & {
    /**
     * @generated from field: string canvas_id = 1;
     */
    canvasId: string;
    /**
     * @generated from field: string title = 2;
     */
    title: string;
    /**
     * @generated from field: int32 blocks = 3;
     */
    blocks: number;
    /**
     * the page inside TANK, for the run to link in the thread
     *
     * @generated from field: string url = 4;
     */
    url: string;
};
/**
 * Describes the message tank.agentctl.v1.CreatePageResponse.
 * Use `create(CreatePageResponseSchema)` to create a new message.
 */
export declare const CreatePageResponseSchema: GenMessage<CreatePageResponse>;
/**
 * @generated from message tank.agentctl.v1.AskCanvasRequest
 */
export type AskCanvasRequest = Message<"tank.agentctl.v1.AskCanvasRequest"> & {
    /**
     * @generated from field: string question = 1;
     */
    question: string;
    /**
     * @generated from field: int32 limit = 2;
     */
    limit: number;
};
/**
 * Describes the message tank.agentctl.v1.AskCanvasRequest.
 * Use `create(AskCanvasRequestSchema)` to create a new message.
 */
export declare const AskCanvasRequestSchema: GenMessage<AskCanvasRequest>;
/**
 * @generated from message tank.agentctl.v1.AskCanvasResponse
 */
export type AskCanvasResponse = Message<"tank.agentctl.v1.AskCanvasResponse"> & {
    /**
     * @generated from field: string summary = 1;
     */
    summary: string;
    /**
     * @generated from field: repeated tank.canvas.v1.Answer answers = 2;
     */
    answers: Answer[];
};
/**
 * Describes the message tank.agentctl.v1.AskCanvasResponse.
 * Use `create(AskCanvasResponseSchema)` to create a new message.
 */
export declare const AskCanvasResponseSchema: GenMessage<AskCanvasResponse>;
/**
 * @generated from message tank.agentctl.v1.BooksReportResponse
 */
export type BooksReportResponse = Message<"tank.agentctl.v1.BooksReportResponse"> & {
    /**
     * @generated from field: bool enabled = 1;
     */
    enabled: boolean;
    /**
     * @generated from field: tank.books.v1.Report report = 2;
     */
    report?: Report;
};
/**
 * Describes the message tank.agentctl.v1.BooksReportResponse.
 * Use `create(BooksReportResponseSchema)` to create a new message.
 */
export declare const BooksReportResponseSchema: GenMessage<BooksReportResponse>;
/**
 * @generated from message tank.agentctl.v1.ListBoardsRequest
 */
export type ListBoardsRequest = Message<"tank.agentctl.v1.ListBoardsRequest"> & {
    /**
     * 0 takes the server's default
     *
     * @generated from field: int32 limit = 1;
     */
    limit: number;
    /**
     * Another workspace the person who asked is a member of; empty is the run's own.
     *
     * @generated from field: string workspace_id = 2;
     */
    workspaceId: string;
};
/**
 * Describes the message tank.agentctl.v1.ListBoardsRequest.
 * Use `create(ListBoardsRequestSchema)` to create a new message.
 */
export declare const ListBoardsRequestSchema: GenMessage<ListBoardsRequest>;
/**
 * @generated from message tank.agentctl.v1.BoardListing
 */
export type BoardListing = Message<"tank.agentctl.v1.BoardListing"> & {
    /**
     * @generated from field: string board_id = 1;
     */
    boardId: string;
    /**
     * @generated from field: string title = 2;
     */
    title: string;
    /**
     * @generated from field: int32 objects = 3;
     */
    objects: number;
    /**
     * frames holding a running application
     *
     * @generated from field: int32 app_frames = 4;
     */
    appFrames: number;
    /**
     * @generated from field: string channel_id = 5;
     */
    channelId: string;
};
/**
 * Describes the message tank.agentctl.v1.BoardListing.
 * Use `create(BoardListingSchema)` to create a new message.
 */
export declare const BoardListingSchema: GenMessage<BoardListing>;
/**
 * @generated from message tank.agentctl.v1.ListBoardsResponse
 */
export type ListBoardsResponse = Message<"tank.agentctl.v1.ListBoardsResponse"> & {
    /**
     * @generated from field: repeated tank.agentctl.v1.BoardListing boards = 1;
     */
    boards: BoardListing[];
};
/**
 * Describes the message tank.agentctl.v1.ListBoardsResponse.
 * Use `create(ListBoardsResponseSchema)` to create a new message.
 */
export declare const ListBoardsResponseSchema: GenMessage<ListBoardsResponse>;
/**
 * Design knowledge for board work: cited passages, approved design rules, and a
 * critique of a board against those rules. Read-only; runs as the run's principal.
 *
 * @generated from message tank.agentctl.v1.DesignSearchRequest
 */
export type DesignSearchRequest = Message<"tank.agentctl.v1.DesignSearchRequest"> & {
    /**
     * @generated from field: string query = 1;
     */
    query: string;
    /**
     * @generated from field: int32 limit = 2;
     */
    limit: number;
    /**
     * @generated from field: bool images = 3;
     */
    images: boolean;
};
/**
 * Describes the message tank.agentctl.v1.DesignSearchRequest.
 * Use `create(DesignSearchRequestSchema)` to create a new message.
 */
export declare const DesignSearchRequestSchema: GenMessage<DesignSearchRequest>;
/**
 * @generated from message tank.agentctl.v1.DesignSearchResponse
 */
export type DesignSearchResponse = Message<"tank.agentctl.v1.DesignSearchResponse"> & {
    /**
     * @generated from field: tank.gallery.v1.SearchResponse result = 1;
     */
    result?: SearchResponse;
};
/**
 * Describes the message tank.agentctl.v1.DesignSearchResponse.
 * Use `create(DesignSearchResponseSchema)` to create a new message.
 */
export declare const DesignSearchResponseSchema: GenMessage<DesignSearchResponse>;
/**
 * @generated from message tank.agentctl.v1.DesignRulesRequest
 */
export type DesignRulesRequest = Message<"tank.agentctl.v1.DesignRulesRequest"> & {
    /**
     * @generated from field: string category = 1;
     */
    category: string;
    /**
     * @generated from field: string query = 2;
     */
    query: string;
};
/**
 * Describes the message tank.agentctl.v1.DesignRulesRequest.
 * Use `create(DesignRulesRequestSchema)` to create a new message.
 */
export declare const DesignRulesRequestSchema: GenMessage<DesignRulesRequest>;
/**
 * @generated from message tank.agentctl.v1.DesignRulesResponse
 */
export type DesignRulesResponse = Message<"tank.agentctl.v1.DesignRulesResponse"> & {
    /**
     * @generated from field: repeated tank.gallery.v1.Rule rules = 1;
     */
    rules: Rule[];
};
/**
 * Describes the message tank.agentctl.v1.DesignRulesResponse.
 * Use `create(DesignRulesResponseSchema)` to create a new message.
 */
export declare const DesignRulesResponseSchema: GenMessage<DesignRulesResponse>;
/**
 * @generated from message tank.agentctl.v1.DesignCritiqueRequest
 */
export type DesignCritiqueRequest = Message<"tank.agentctl.v1.DesignCritiqueRequest"> & {
    /**
     * @generated from field: string board_id = 1;
     */
    boardId: string;
    /**
     * @generated from field: string frame_id = 2;
     */
    frameId: string;
    /**
     * as ListBoardsRequest.workspace_id
     *
     * @generated from field: string workspace_id = 3;
     */
    workspaceId: string;
};
/**
 * Describes the message tank.agentctl.v1.DesignCritiqueRequest.
 * Use `create(DesignCritiqueRequestSchema)` to create a new message.
 */
export declare const DesignCritiqueRequestSchema: GenMessage<DesignCritiqueRequest>;
/**
 * @generated from message tank.agentctl.v1.DesignCritiqueResponse
 */
export type DesignCritiqueResponse = Message<"tank.agentctl.v1.DesignCritiqueResponse"> & {
    /**
     * @generated from field: tank.gallery.v1.CritiqueResponse result = 1;
     */
    result?: CritiqueResponse;
};
/**
 * Describes the message tank.agentctl.v1.DesignCritiqueResponse.
 * Use `create(DesignCritiqueResponseSchema)` to create a new message.
 */
export declare const DesignCritiqueResponseSchema: GenMessage<DesignCritiqueResponse>;
/**
 * @generated from message tank.agentctl.v1.ReadBoardRequest
 */
export type ReadBoardRequest = Message<"tank.agentctl.v1.ReadBoardRequest"> & {
    /**
     * @generated from field: string board_id = 1;
     */
    boardId: string;
    /**
     * as ListBoardsRequest.workspace_id
     *
     * @generated from field: string workspace_id = 2;
     */
    workspaceId: string;
};
/**
 * Describes the message tank.agentctl.v1.ReadBoardRequest.
 * Use `create(ReadBoardRequestSchema)` to create a new message.
 */
export declare const ReadBoardRequestSchema: GenMessage<ReadBoardRequest>;
/**
 * @generated from message tank.agentctl.v1.ReadBoardResponse
 */
export type ReadBoardResponse = Message<"tank.agentctl.v1.ReadBoardResponse"> & {
    /**
     * @generated from field: tank.board.v1.Board board = 1;
     */
    board?: Board;
};
/**
 * Describes the message tank.agentctl.v1.ReadBoardResponse.
 * Use `create(ReadBoardResponseSchema)` to create a new message.
 */
export declare const ReadBoardResponseSchema: GenMessage<ReadBoardResponse>;
/**
 * One thing to draw. Compact on purpose: the model says what and where, and the
 * control plane fills in the rest of the object — paint order, revision, the style a
 * sticky note is expected to have.
 *
 * @generated from message tank.agentctl.v1.BoardShape
 */
export type BoardShape = Message<"tank.agentctl.v1.BoardShape"> & {
    /**
     * empty draws a new one; an id from read_board changes that one
     *
     * @generated from field: string id = 1;
     */
    id: string;
    /**
     * frame | rect | ellipse | line | arrow | text | sticky | connector | image | draw
     *
     * @generated from field: string kind = 2;
     */
    kind: string;
    /**
     * @generated from field: double x = 3;
     */
    x: number;
    /**
     * @generated from field: double y = 4;
     */
    y: number;
    /**
     * @generated from field: double w = 5;
     */
    w: number;
    /**
     * @generated from field: double h = 6;
     */
    h: number;
    /**
     * @generated from field: string text = 7;
     */
    text: string;
    /**
     * #rrggbb; empty takes the kind's default
     *
     * @generated from field: string fill = 8;
     */
    fill: string;
    /**
     * the frame it sits inside
     *
     * @generated from field: string parent_id = 9;
     */
    parentId: string;
    /**
     * connector: what it comes from
     *
     * @generated from field: string from_id = 10;
     */
    fromId: string;
    /**
     * connector: what it goes to
     *
     * @generated from field: string to_id = 11;
     */
    toId: string;
    /**
     * kind "image": one of this run's own artifacts (attach_preview returns the id).
     *
     * @generated from field: string file_id = 12;
     */
    fileId: string;
    /**
     * Step frames on a Workbench: pending | running | done | failed; the fill follows.
     *
     * @generated from field: string status = 13;
     */
    status: string;
    /**
     * kind "frame": the frame shows a running app; the server resolves where it is served.
     *
     * @generated from field: tank.agentctl.v1.AppFrameSpec app = 14;
     */
    app?: AppFrameSpec;
    /**
     * The rest of the style the board's editor has. Zero and empty leave what is there, or
     * take the kind's default on a new shape.
     *
     * #rrggbb, or "none"
     *
     * @generated from field: string stroke = 15;
     */
    stroke: string;
    /**
     * @generated from field: double stroke_width = 16;
     */
    strokeWidth: number;
    /**
     * 0..1; 0 leaves it alone
     *
     * @generated from field: double opacity = 17;
     */
    opacity: number;
    /**
     * @generated from field: double corner_radius = 18;
     */
    cornerRadius: number;
    /**
     * "" solid | "dash" | "dot"
     *
     * @generated from field: string dash = 19;
     */
    dash: string;
    /**
     * @generated from field: int32 font_size = 20;
     */
    fontSize: number;
    /**
     * "normal" | "bold" | "500" ...
     *
     * @generated from field: string font_weight = 21;
     */
    fontWeight: string;
    /**
     * left | center | right
     *
     * @generated from field: string align = 22;
     */
    align: string;
    /**
     * as the inspector writes it, e.g. "0 8 24 #00000066"
     *
     * @generated from field: string shadow = 23;
     */
    shadow: string;
    /**
     * @generated from field: double blur = 24;
     */
    blur: number;
    /**
     * degrees, clockwise
     *
     * @generated from field: double rotation = 25;
     */
    rotation: number;
    /**
     * paint order; 0 leaves it to the server
     *
     * @generated from field: int32 z = 26;
     */
    z: number;
    /**
     * kind "draw" (a freehand or vector path), "line" and "arrow": x,y pairs in board
     * coordinates.
     *
     * @generated from field: repeated double points = 27;
     */
    points: number[];
    /**
     * A gradient fill, as the editor's gradient tool writes it (meta "gr"). The plain fill
     * stays as the colour a renderer that knows no gradients draws.
     *
     * @generated from field: tank.agentctl.v1.BoardGradient gradient = 28;
     */
    gradient?: BoardGradient;
    /**
     * take the gradient off
     *
     * @generated from field: bool clear_gradient = 29;
     */
    clearGradient: boolean;
    /**
     * a Photoshop blend mode: multiply, screen, overlay ...
     *
     * @generated from field: string blend = 30;
     */
    blend: string;
    /**
     * How the asset browser files it (meta "tg", "crd", "cap").
     *
     * @generated from field: repeated string tags = 31;
     */
    tags: string[];
    /**
     * @generated from field: string credit = 32;
     */
    credit: string;
    /**
     * @generated from field: string caption = 33;
     */
    caption: string;
};
/**
 * Describes the message tank.agentctl.v1.BoardShape.
 * Use `create(BoardShapeSchema)` to create a new message.
 */
export declare const BoardShapeSchema: GenMessage<BoardShape>;
/**
 * Coordinates are fractions of the shape's own box, so the gradient moves and stretches
 * with it.
 *
 * @generated from message tank.agentctl.v1.BoardGradient
 */
export type BoardGradient = Message<"tank.agentctl.v1.BoardGradient"> & {
    /**
     * linear | radial | freeform
     *
     * @generated from field: string kind = 1;
     */
    kind: string;
    /**
     * linear: degrees, 0 left to right, 90 top to bottom
     *
     * @generated from field: double angle = 2;
     */
    angle: number;
    /**
     * radial: the centre
     *
     * @generated from field: double cx = 3;
     */
    cx: number;
    /**
     * @generated from field: double cy = 4;
     */
    cy: number;
    /**
     * radial: a fraction of the box's longer side
     *
     * @generated from field: double r = 5;
     */
    r: number;
    /**
     * linear and radial: at least two
     *
     * @generated from field: repeated tank.agentctl.v1.GradientStop stops = 6;
     */
    stops: GradientStop[];
    /**
     * freeform: at least one
     *
     * @generated from field: repeated tank.agentctl.v1.GradientPoint points = 7;
     */
    points: GradientPoint[];
};
/**
 * Describes the message tank.agentctl.v1.BoardGradient.
 * Use `create(BoardGradientSchema)` to create a new message.
 */
export declare const BoardGradientSchema: GenMessage<BoardGradient>;
/**
 * @generated from message tank.agentctl.v1.GradientStop
 */
export type GradientStop = Message<"tank.agentctl.v1.GradientStop"> & {
    /**
     * 0..1 along the gradient
     *
     * @generated from field: double at = 1;
     */
    at: number;
    /**
     * @generated from field: string color = 2;
     */
    color: string;
};
/**
 * Describes the message tank.agentctl.v1.GradientStop.
 * Use `create(GradientStopSchema)` to create a new message.
 */
export declare const GradientStopSchema: GenMessage<GradientStop>;
/**
 * @generated from message tank.agentctl.v1.GradientPoint
 */
export type GradientPoint = Message<"tank.agentctl.v1.GradientPoint"> & {
    /**
     * @generated from field: double x = 1;
     */
    x: number;
    /**
     * @generated from field: double y = 2;
     */
    y: number;
    /**
     * @generated from field: string color = 3;
     */
    color: string;
};
/**
 * Describes the message tank.agentctl.v1.GradientPoint.
 * Use `create(GradientPointSchema)` to create a new message.
 */
export declare const GradientPointSchema: GenMessage<GradientPoint>;
/**
 * @generated from message tank.agentctl.v1.AppFrameSpec
 */
export type AppFrameSpec = Message<"tank.agentctl.v1.AppFrameSpec"> & {
    /**
     * owner/name
     *
     * @generated from field: string repo = 1;
     */
    repo: string;
    /**
     * branch or sha
     *
     * @generated from field: string ref = 2;
     */
    ref: string;
    /**
     * route inside the app
     *
     * @generated from field: string path = 3;
     */
    path: string;
    /**
     * 0 takes 1280
     *
     * @generated from field: int32 viewport_width = 4;
     */
    viewportWidth: number;
    /**
     * 0 takes 800
     *
     * @generated from field: int32 viewport_height = 5;
     */
    viewportHeight: number;
};
/**
 * Describes the message tank.agentctl.v1.AppFrameSpec.
 * Use `create(AppFrameSpecSchema)` to create a new message.
 */
export declare const AppFrameSpecSchema: GenMessage<AppFrameSpec>;
/**
 * The Workbench: the process row across the top of the thread's board, and the stage
 * below it. The control plane does the layout so the model never computes coordinates.
 *
 * @generated from message tank.agentctl.v1.WorkbenchStep
 */
export type WorkbenchStep = Message<"tank.agentctl.v1.WorkbenchStep"> & {
    /**
     * stable across calls, e.g. "plan", "tests", "deploy"
     *
     * @generated from field: string id = 1;
     */
    id: string;
    /**
     * @generated from field: string title = 2;
     */
    title: string;
    /**
     * pending | running | done | failed
     *
     * @generated from field: string status = 3;
     */
    status: string;
    /**
     * Who is doing the step when several agents work at once ("implementer", "tests",
     * "review"). Steps that share a lane are laid on one row under its name; empty keeps
     * the single row.
     *
     * @generated from field: string lane = 4;
     */
    lane: string;
};
/**
 * Describes the message tank.agentctl.v1.WorkbenchStep.
 * Use `create(WorkbenchStepSchema)` to create a new message.
 */
export declare const WorkbenchStepSchema: GenMessage<WorkbenchStep>;
/**
 * @generated from message tank.agentctl.v1.WorkbenchStepsRequest
 */
export type WorkbenchStepsRequest = Message<"tank.agentctl.v1.WorkbenchStepsRequest"> & {
    /**
     * the whole row, in order; a step left out is removed
     *
     * @generated from field: repeated tank.agentctl.v1.WorkbenchStep steps = 1;
     */
    steps: WorkbenchStep[];
};
/**
 * Describes the message tank.agentctl.v1.WorkbenchStepsRequest.
 * Use `create(WorkbenchStepsRequestSchema)` to create a new message.
 */
export declare const WorkbenchStepsRequestSchema: GenMessage<WorkbenchStepsRequest>;
/**
 * @generated from message tank.agentctl.v1.WorkbenchStepsResponse
 */
export type WorkbenchStepsResponse = Message<"tank.agentctl.v1.WorkbenchStepsResponse"> & {
    /**
     * @generated from field: string board_id = 1;
     */
    boardId: string;
};
/**
 * Describes the message tank.agentctl.v1.WorkbenchStepsResponse.
 * Use `create(WorkbenchStepsResponseSchema)` to create a new message.
 */
export declare const WorkbenchStepsResponseSchema: GenMessage<WorkbenchStepsResponse>;
/**
 * @generated from message tank.agentctl.v1.WorkbenchShowRequest
 */
export type WorkbenchShowRequest = Message<"tank.agentctl.v1.WorkbenchShowRequest"> & {
    /**
     * slides | screen | diagram | note | image
     *
     * @generated from field: string kind = 1;
     */
    kind: string;
    /**
     * slides, image, screen (a screenshot): this run's artifacts, in order
     *
     * @generated from field: repeated string file_ids = 2;
     */
    fileIds: string[];
    /**
     * screen: a running build the platform serves
     *
     * @generated from field: tank.agentctl.v1.AppFrameSpec app = 3;
     */
    app?: AppFrameSpec;
    /**
     * note: what the sticky says; also the caption under a stage
     *
     * @generated from field: string text = 4;
     */
    text: string;
    /**
     * diagram: erd | architecture, drawn by the server from the repository
     *
     * @generated from field: string diagram = 5;
     */
    diagram: string;
    /**
     * the stage's heading
     *
     * @generated from field: string title = 6;
     */
    title: string;
    /**
     * kind "explain": a change to an API or a database, shown rather than described. The
     * facts come from the run; the narration is written by TANK's own model from them.
     *
     * @generated from field: tank.agentctl.v1.Explanation explain = 7;
     */
    explain?: Explanation;
};
/**
 * Describes the message tank.agentctl.v1.WorkbenchShowRequest.
 * Use `create(WorkbenchShowRequestSchema)` to create a new message.
 */
export declare const WorkbenchShowRequestSchema: GenMessage<WorkbenchShowRequest>;
/**
 * What changed behind the screen, as data a client can animate: the path a request takes,
 * the tables before and after, and one real request answered by the old code and the new.
 *
 * @generated from message tank.agentctl.v1.Explanation
 */
export type Explanation = Message<"tank.agentctl.v1.Explanation"> & {
    /**
     * in the order the request travels
     *
     * @generated from field: repeated tank.agentctl.v1.ExplainHop flow = 1;
     */
    flow: ExplainHop[];
    /**
     * only tables the change touches
     *
     * @generated from field: repeated tank.agentctl.v1.ExplainTable tables = 2;
     */
    tables: ExplainTable[];
    /**
     * @generated from field: tank.agentctl.v1.ExplainReplay replay = 3;
     */
    replay?: ExplainReplay;
    /**
     * Server-filled: the change in plain words, from TANK's own model. Never the run's claim.
     *
     * @generated from field: string narration = 4;
     */
    narration: string;
};
/**
 * Describes the message tank.agentctl.v1.Explanation.
 * Use `create(ExplanationSchema)` to create a new message.
 */
export declare const ExplanationSchema: GenMessage<Explanation>;
/**
 * @generated from message tank.agentctl.v1.ExplainHop
 */
export type ExplainHop = Message<"tank.agentctl.v1.ExplainHop"> & {
    /**
     * @generated from field: string id = 1;
     */
    id: string;
    /**
     * "POST /orders", "orders service", "orders table"
     *
     * @generated from field: string label = 2;
     */
    label: string;
    /**
     * client | service | database | queue | external
     *
     * @generated from field: string kind = 3;
     */
    kind: string;
    /**
     * one line: what happens here
     *
     * @generated from field: string detail = 4;
     */
    detail: string;
    /**
     * this hop behaves differently after the change
     *
     * @generated from field: bool changed = 5;
     */
    changed: boolean;
};
/**
 * Describes the message tank.agentctl.v1.ExplainHop.
 * Use `create(ExplainHopSchema)` to create a new message.
 */
export declare const ExplainHopSchema: GenMessage<ExplainHop>;
/**
 * @generated from message tank.agentctl.v1.ExplainTable
 */
export type ExplainTable = Message<"tank.agentctl.v1.ExplainTable"> & {
    /**
     * @generated from field: string name = 1;
     */
    name: string;
    /**
     * added | removed | changed
     *
     * @generated from field: string change = 2;
     */
    change: string;
    /**
     * @generated from field: repeated tank.agentctl.v1.ExplainColumn columns = 3;
     */
    columns: ExplainColumn[];
};
/**
 * Describes the message tank.agentctl.v1.ExplainTable.
 * Use `create(ExplainTableSchema)` to create a new message.
 */
export declare const ExplainTableSchema: GenMessage<ExplainTable>;
/**
 * @generated from message tank.agentctl.v1.ExplainColumn
 */
export type ExplainColumn = Message<"tank.agentctl.v1.ExplainColumn"> & {
    /**
     * @generated from field: string name = 1;
     */
    name: string;
    /**
     * @generated from field: string type = 2;
     */
    type: string;
    /**
     * added | removed | changed | "" for untouched
     *
     * @generated from field: string change = 3;
     */
    change: string;
    /**
     * changed: the type before
     *
     * @generated from field: string was = 4;
     */
    was: string;
};
/**
 * Describes the message tank.agentctl.v1.ExplainColumn.
 * Use `create(ExplainColumnSchema)` to create a new message.
 */
export declare const ExplainColumnSchema: GenMessage<ExplainColumn>;
/**
 * @generated from message tank.agentctl.v1.ExplainReplay
 */
export type ExplainReplay = Message<"tank.agentctl.v1.ExplainReplay"> & {
    /**
     * @generated from field: string method = 1;
     */
    method: string;
    /**
     * @generated from field: string path = 2;
     */
    path: string;
    /**
     * @generated from field: string request_body = 3;
     */
    requestBody: string;
    /**
     * @generated from field: int32 old_status = 4;
     */
    oldStatus: number;
    /**
     * @generated from field: string old_body = 5;
     */
    oldBody: string;
    /**
     * @generated from field: int32 new_status = 6;
     */
    newStatus: number;
    /**
     * @generated from field: string new_body = 7;
     */
    newBody: string;
};
/**
 * Describes the message tank.agentctl.v1.ExplainReplay.
 * Use `create(ExplainReplaySchema)` to create a new message.
 */
export declare const ExplainReplaySchema: GenMessage<ExplainReplay>;
/**
 * @generated from message tank.agentctl.v1.WorkbenchShowResponse
 */
export type WorkbenchShowResponse = Message<"tank.agentctl.v1.WorkbenchShowResponse"> & {
    /**
     * @generated from field: string board_id = 1;
     */
    boardId: string;
    /**
     * @generated from field: repeated string object_ids = 2;
     */
    objectIds: string[];
};
/**
 * Describes the message tank.agentctl.v1.WorkbenchShowResponse.
 * Use `create(WorkbenchShowResponseSchema)` to create a new message.
 */
export declare const WorkbenchShowResponseSchema: GenMessage<WorkbenchShowResponse>;
/**
 * @generated from message tank.agentctl.v1.DrawOnBoardRequest
 */
export type DrawOnBoardRequest = Message<"tank.agentctl.v1.DrawOnBoardRequest"> & {
    /**
     * @generated from field: string board_id = 1;
     */
    boardId: string;
    /**
     * @generated from field: repeated tank.agentctl.v1.BoardShape shapes = 2;
     */
    shapes: BoardShape[];
    /**
     * @generated from field: repeated string delete_ids = 3;
     */
    deleteIds: string[];
    /**
     * The revisions the agent last read, keyed by object id, so a shape a person moved
     * since is reported rather than overwritten.
     *
     * @generated from field: map<string, int32> base_revs = 4;
     */
    baseRevs: {
        [key: string]: number;
    };
    /**
     * as ListBoardsRequest.workspace_id
     *
     * @generated from field: string workspace_id = 5;
     */
    workspaceId: string;
};
/**
 * Describes the message tank.agentctl.v1.DrawOnBoardRequest.
 * Use `create(DrawOnBoardRequestSchema)` to create a new message.
 */
export declare const DrawOnBoardRequestSchema: GenMessage<DrawOnBoardRequest>;
/**
 * @generated from message tank.agentctl.v1.DrawOnBoardResponse
 */
export type DrawOnBoardResponse = Message<"tank.agentctl.v1.DrawOnBoardResponse"> & {
    /**
     * what was written, in the order asked
     *
     * @generated from field: repeated string object_ids = 1;
     */
    objectIds: string[];
    /**
     * how many are on the board now
     *
     * @generated from field: int32 objects = 2;
     */
    objects: number;
    /**
     * left alone because somebody else had moved them
     *
     * @generated from field: repeated string conflict_ids = 3;
     */
    conflictIds: string[];
    /**
     * @generated from field: string conflict_note = 4;
     */
    conflictNote: string;
};
/**
 * Describes the message tank.agentctl.v1.DrawOnBoardResponse.
 * Use `create(DrawOnBoardResponseSchema)` to create a new message.
 */
export declare const DrawOnBoardResponseSchema: GenMessage<DrawOnBoardResponse>;
/**
 * Media the board's editors open: a 3D model, a motion composition, a video sequence, an
 * audio session, a PDF, a laid-out document. The agent writes the same document the editor
 * saves; the control plane checks it, stores it, and places the object the editor would
 * have placed, so the person opens it in that editor and the board plays it.
 *
 * @generated from message tank.agentctl.v1.PlaceMediaRequest
 */
export type PlaceMediaRequest = Message<"tank.agentctl.v1.PlaceMediaRequest"> & {
    /**
     * @generated from field: string board_id = 1;
     */
    boardId: string;
    /**
     * model | motion | video | audio | pdf | layout
     *
     * @generated from field: string kind = 2;
     */
    kind: string;
    /**
     * @generated from field: double x = 3;
     */
    x: number;
    /**
     * @generated from field: double y = 4;
     */
    y: number;
    /**
     * 0 takes the size the editor would have used
     *
     * @generated from field: double w = 5;
     */
    w: number;
    /**
     * @generated from field: double h = 6;
     */
    h: number;
    /**
     * @generated from field: string parent_id = 7;
     */
    parentId: string;
    /**
     * @generated from field: string name = 8;
     */
    name: string;
    /**
     * model: the glTF/GLB/OBJ/FBX file; pdf: the PDF. One of this run's own files
     * (upload_board_file returns the id).
     *
     * @generated from field: string file_id = 9;
     */
    fileId: string;
    /**
     * model: {materials, textures}; motion: the Animation; video: the Sequence; audio: the
     * AudioSession; layout: the LayoutDoc. JSON, in the editor's own shape.
     *
     * @generated from field: string document_json = 10;
     */
    documentJson: string;
    /**
     * model: a rendered view of it, placed beside it as a picture.
     *
     * @generated from field: string render_file_id = 11;
     */
    renderFileId: string;
    /**
     * An object already on the board to put this media on instead of placing a new one.
     *
     * @generated from field: string target_id = 12;
     */
    targetId: string;
};
/**
 * Describes the message tank.agentctl.v1.PlaceMediaRequest.
 * Use `create(PlaceMediaRequestSchema)` to create a new message.
 */
export declare const PlaceMediaRequestSchema: GenMessage<PlaceMediaRequest>;
/**
 * @generated from message tank.agentctl.v1.PlaceMediaResponse
 */
export type PlaceMediaResponse = Message<"tank.agentctl.v1.PlaceMediaResponse"> & {
    /**
     * @generated from field: repeated string object_ids = 1;
     */
    objectIds: string[];
    /**
     * where the document is stored
     *
     * @generated from field: string document_file_id = 2;
     */
    documentFileId: string;
    /**
     * what was placed, in a sentence
     *
     * @generated from field: string note = 3;
     */
    note: string;
};
/**
 * Describes the message tank.agentctl.v1.PlaceMediaResponse.
 * Use `create(PlaceMediaResponseSchema)` to create a new message.
 */
export declare const PlaceMediaResponseSchema: GenMessage<PlaceMediaResponse>;
/**
 * A frame turned into a web page, the way the editor's "Export as web page" does.
 *
 * @generated from message tank.agentctl.v1.ExportFrameWebRequest
 */
export type ExportFrameWebRequest = Message<"tank.agentctl.v1.ExportFrameWebRequest"> & {
    /**
     * @generated from field: string board_id = 1;
     */
    boardId: string;
    /**
     * @generated from field: string frame_id = 2;
     */
    frameId: string;
    /**
     * the page's <title>; empty takes the frame's name
     *
     * @generated from field: string title = 3;
     */
    title: string;
};
/**
 * Describes the message tank.agentctl.v1.ExportFrameWebRequest.
 * Use `create(ExportFrameWebRequestSchema)` to create a new message.
 */
export declare const ExportFrameWebRequestSchema: GenMessage<ExportFrameWebRequest>;
/**
 * @generated from message tank.agentctl.v1.ExportFrameWebResponse
 */
export type ExportFrameWebResponse = Message<"tank.agentctl.v1.ExportFrameWebResponse"> & {
    /**
     * the body markup, linking styles.css
     *
     * @generated from field: string html = 1;
     */
    html: string;
    /**
     * @generated from field: string css = 2;
     */
    css: string;
    /**
     * one file with the styles inlined
     *
     * @generated from field: string standalone_html = 3;
     */
    standaloneHtml: string;
    /**
     * pictures the page uses
     *
     * @generated from field: repeated tank.agentctl.v1.WebExportAsset assets = 4;
     */
    assets: WebExportAsset[];
};
/**
 * Describes the message tank.agentctl.v1.ExportFrameWebResponse.
 * Use `create(ExportFrameWebResponseSchema)` to create a new message.
 */
export declare const ExportFrameWebResponseSchema: GenMessage<ExportFrameWebResponse>;
/**
 * @generated from message tank.agentctl.v1.WebExportAsset
 */
export type WebExportAsset = Message<"tank.agentctl.v1.WebExportAsset"> & {
    /**
     * as the html refers to it
     *
     * @generated from field: string path = 1;
     */
    path: string;
    /**
     * @generated from field: string file_id = 2;
     */
    fileId: string;
    /**
     * @generated from field: string url = 3;
     */
    url: string;
};
/**
 * Describes the message tank.agentctl.v1.WebExportAsset.
 * Use `create(WebExportAssetSchema)` to create a new message.
 */
export declare const WebExportAssetSchema: GenMessage<WebExportAsset>;
/**
 * The content library (tank.assets.v1) for an agent: the workspace's footage and files with
 * their tags, fields, transcripts and frame captions, so an agent finds and organises them.
 * Answered as the person who asked: they see the assets of the channels they may read.
 *
 * @generated from message tank.agentctl.v1.SearchLibraryRequest
 */
export type SearchLibraryRequest = Message<"tank.agentctl.v1.SearchLibraryRequest"> & {
    /**
     * @generated from field: tank.assets.v1.AssetFilter filter = 1;
     */
    filter?: AssetFilter;
    /**
     * 30 when 0, at most 100
     *
     * @generated from field: int32 limit = 2;
     */
    limit: number;
    /**
     * @generated from field: string cursor = 3;
     */
    cursor: string;
};
/**
 * Describes the message tank.agentctl.v1.SearchLibraryRequest.
 * Use `create(SearchLibraryRequestSchema)` to create a new message.
 */
export declare const SearchLibraryRequestSchema: GenMessage<SearchLibraryRequest>;
/**
 * @generated from message tank.agentctl.v1.SearchLibraryResponse
 */
export type SearchLibraryResponse = Message<"tank.agentctl.v1.SearchLibraryResponse"> & {
    /**
     * @generated from field: repeated tank.assets.v1.Asset assets = 1;
     */
    assets: Asset[];
    /**
     * @generated from field: string next_cursor = 2;
     */
    nextCursor: string;
    /**
     * @generated from field: int32 total = 3;
     */
    total: number;
    /**
     * @generated from field: map<string, int32> tag_counts = 4;
     */
    tagCounts: {
        [key: string]: number;
    };
};
/**
 * Describes the message tank.agentctl.v1.SearchLibraryResponse.
 * Use `create(SearchLibraryResponseSchema)` to create a new message.
 */
export declare const SearchLibraryResponseSchema: GenMessage<SearchLibraryResponse>;
/**
 * Add and remove tags on library assets; accepting a Neural suggestion is adding it.
 *
 * @generated from message tank.agentctl.v1.TagLibraryAssetsRequest
 */
export type TagLibraryAssetsRequest = Message<"tank.agentctl.v1.TagLibraryAssetsRequest"> & {
    /**
     * @generated from field: repeated string asset_ids = 1;
     */
    assetIds: string[];
    /**
     * @generated from field: repeated string add = 2;
     */
    add: string[];
    /**
     * @generated from field: repeated string remove = 3;
     */
    remove: string[];
    /**
     * @generated from field: repeated string dismiss_suggested = 4;
     */
    dismissSuggested: string[];
};
/**
 * Describes the message tank.agentctl.v1.TagLibraryAssetsRequest.
 * Use `create(TagLibraryAssetsRequestSchema)` to create a new message.
 */
export declare const TagLibraryAssetsRequestSchema: GenMessage<TagLibraryAssetsRequest>;
/**
 * @generated from message tank.agentctl.v1.TagLibraryAssetsResponse
 */
export type TagLibraryAssetsResponse = Message<"tank.agentctl.v1.TagLibraryAssetsResponse"> & {
    /**
     * @generated from field: repeated tank.assets.v1.Asset assets = 1;
     */
    assets: Asset[];
};
/**
 * Describes the message tank.agentctl.v1.TagLibraryAssetsResponse.
 * Use `create(TagLibraryAssetsResponseSchema)` to create a new message.
 */
export declare const TagLibraryAssetsResponseSchema: GenMessage<TagLibraryAssetsResponse>;
/**
 * Camera to 3D for an agent (the reconstruct_3d tool): the run's own pictures or clip
 * (upload_board_file ids) go to the api's ReconstructService in the run's workspace, with
 * the run's own token; the sandbox never holds an api credential.
 *
 * @generated from message tank.agentctl.v1.RunReconstruct3DRequest
 */
export type RunReconstruct3DRequest = Message<"tank.agentctl.v1.RunReconstruct3DRequest"> & {
    /**
     * One of this run's own files per picture, or one clip.
     *
     * @generated from field: repeated string file_ids = 1;
     */
    fileIds: string[];
    /**
     * @generated from field: tank.vision.v1.ReconstructMode mode = 2;
     */
    mode: ReconstructMode;
    /**
     * What to keep ("just the bike").
     *
     * @generated from field: string hint = 3;
     */
    hint: string;
    /**
     * A workspace the run made (create_workspace); empty is the run's own.
     *
     * @generated from field: string workspace_id = 4;
     */
    workspaceId: string;
};
/**
 * Describes the message tank.agentctl.v1.RunReconstruct3DRequest.
 * Use `create(RunReconstruct3DRequestSchema)` to create a new message.
 */
export declare const RunReconstruct3DRequestSchema: GenMessage<RunReconstruct3DRequest>;
/**
 * @generated from message tank.agentctl.v1.RunReconstruct3DResponse
 */
export type RunReconstruct3DResponse = Message<"tank.agentctl.v1.RunReconstruct3DResponse"> & {
    /**
     * @generated from field: tank.vision.v1.Reconstruction reconstruction = 1;
     */
    reconstruction?: Reconstruction;
};
/**
 * Describes the message tank.agentctl.v1.RunReconstruct3DResponse.
 * Use `create(RunReconstruct3DResponseSchema)` to create a new message.
 */
export declare const RunReconstruct3DResponseSchema: GenMessage<RunReconstruct3DResponse>;
/**
 * Where a build stands. With board_id and the build done, it is placed on that board
 * (a frame holding the model, its turntable and Neural's label) once; asking again
 * answers where it went.
 *
 * @generated from message tank.agentctl.v1.RunGetReconstructionRequest
 */
export type RunGetReconstructionRequest = Message<"tank.agentctl.v1.RunGetReconstructionRequest"> & {
    /**
     * @generated from field: string id = 1;
     */
    id: string;
    /**
     * @generated from field: string board_id = 2;
     */
    boardId: string;
    /**
     * @generated from field: double x = 3;
     */
    x: number;
    /**
     * @generated from field: double y = 4;
     */
    y: number;
    /**
     * @generated from field: string workspace_id = 5;
     */
    workspaceId: string;
};
/**
 * Describes the message tank.agentctl.v1.RunGetReconstructionRequest.
 * Use `create(RunGetReconstructionRequestSchema)` to create a new message.
 */
export declare const RunGetReconstructionRequestSchema: GenMessage<RunGetReconstructionRequest>;
/**
 * @generated from message tank.agentctl.v1.RunGetReconstructionResponse
 */
export type RunGetReconstructionResponse = Message<"tank.agentctl.v1.RunGetReconstructionResponse"> & {
    /**
     * @generated from field: tank.vision.v1.Reconstruction reconstruction = 1;
     */
    reconstruction?: Reconstruction;
    /**
     * Set once it is on the board.
     *
     * @generated from field: string frame_id = 2;
     */
    frameId: string;
    /**
     * @generated from field: string object_id = 3;
     */
    objectId: string;
};
/**
 * Describes the message tank.agentctl.v1.RunGetReconstructionResponse.
 * Use `create(RunGetReconstructionResponseSchema)` to create a new message.
 */
export declare const RunGetReconstructionResponseSchema: GenMessage<RunGetReconstructionResponse>;
/**
 * The asset browser: everything on the workspace's boards worth reusing.
 *
 * @generated from message tank.agentctl.v1.SearchAssetsRequest
 */
export type SearchAssetsRequest = Message<"tank.agentctl.v1.SearchAssetsRequest"> & {
    /**
     * matches the name, tags, credit and caption
     *
     * @generated from field: string query = 1;
     */
    query: string;
    /**
     * image | video | audio | model | pdf | component | "" for any
     *
     * @generated from field: string kind = 2;
     */
    kind: string;
    /**
     * 30 when 0, at most 100
     *
     * @generated from field: int32 limit = 3;
     */
    limit: number;
};
/**
 * Describes the message tank.agentctl.v1.SearchAssetsRequest.
 * Use `create(SearchAssetsRequestSchema)` to create a new message.
 */
export declare const SearchAssetsRequestSchema: GenMessage<SearchAssetsRequest>;
/**
 * @generated from message tank.agentctl.v1.SearchAssetsResponse
 */
export type SearchAssetsResponse = Message<"tank.agentctl.v1.SearchAssetsResponse"> & {
    /**
     * @generated from field: repeated tank.agentctl.v1.BoardAsset assets = 1;
     */
    assets: BoardAsset[];
};
/**
 * Describes the message tank.agentctl.v1.SearchAssetsResponse.
 * Use `create(SearchAssetsResponseSchema)` to create a new message.
 */
export declare const SearchAssetsResponseSchema: GenMessage<SearchAssetsResponse>;
/**
 * @generated from message tank.agentctl.v1.BoardAsset
 */
export type BoardAsset = Message<"tank.agentctl.v1.BoardAsset"> & {
    /**
     * @generated from field: string board_id = 1;
     */
    boardId: string;
    /**
     * @generated from field: string board_name = 2;
     */
    boardName: string;
    /**
     * @generated from field: string object_id = 3;
     */
    objectId: string;
    /**
     * @generated from field: string kind = 4;
     */
    kind: string;
    /**
     * @generated from field: string name = 5;
     */
    name: string;
    /**
     * @generated from field: string file_id = 6;
     */
    fileId: string;
    /**
     * @generated from field: repeated string tags = 7;
     */
    tags: string[];
    /**
     * @generated from field: string credit = 8;
     */
    credit: string;
    /**
     * @generated from field: string caption = 9;
     */
    caption: string;
    /**
     * @generated from field: double w = 10;
     */
    w: number;
    /**
     * @generated from field: double h = 11;
     */
    h: number;
};
/**
 * Describes the message tank.agentctl.v1.BoardAsset.
 * Use `create(BoardAssetSchema)` to create a new message.
 */
export declare const BoardAssetSchema: GenMessage<BoardAsset>;
/**
 * The shared library: components and styles published for anybody to place.
 *
 * @generated from message tank.agentctl.v1.AgentListLibraryItemsRequest
 */
export type AgentListLibraryItemsRequest = Message<"tank.agentctl.v1.AgentListLibraryItemsRequest"> & {
    /**
     * @generated from field: string query = 1;
     */
    query: string;
    /**
     * @generated from field: string tag = 2;
     */
    tag: string;
    /**
     * @generated from field: int32 limit = 3;
     */
    limit: number;
};
/**
 * Describes the message tank.agentctl.v1.AgentListLibraryItemsRequest.
 * Use `create(AgentListLibraryItemsRequestSchema)` to create a new message.
 */
export declare const AgentListLibraryItemsRequestSchema: GenMessage<AgentListLibraryItemsRequest>;
/**
 * @generated from message tank.agentctl.v1.AgentListLibraryItemsResponse
 */
export type AgentListLibraryItemsResponse = Message<"tank.agentctl.v1.AgentListLibraryItemsResponse"> & {
    /**
     * @generated from field: repeated tank.agentctl.v1.AgentLibraryItem items = 1;
     */
    items: AgentLibraryItem[];
};
/**
 * Describes the message tank.agentctl.v1.AgentListLibraryItemsResponse.
 * Use `create(AgentListLibraryItemsResponseSchema)` to create a new message.
 */
export declare const AgentListLibraryItemsResponseSchema: GenMessage<AgentListLibraryItemsResponse>;
/**
 * @generated from message tank.agentctl.v1.AgentLibraryItem
 */
export type AgentLibraryItem = Message<"tank.agentctl.v1.AgentLibraryItem"> & {
    /**
     * @generated from field: string id = 1;
     */
    id: string;
    /**
     * @generated from field: string name = 2;
     */
    name: string;
    /**
     * @generated from field: string about = 3;
     */
    about: string;
    /**
     * @generated from field: string credit = 4;
     */
    credit: string;
    /**
     * @generated from field: repeated string tags = 5;
     */
    tags: string[];
    /**
     * @generated from field: double w = 6;
     */
    w: number;
    /**
     * @generated from field: double h = 7;
     */
    h: number;
    /**
     * @generated from field: int32 objects = 8;
     */
    objects: number;
    /**
     * @generated from field: int32 uses = 9;
     */
    uses: number;
};
/**
 * Describes the message tank.agentctl.v1.AgentLibraryItem.
 * Use `create(AgentLibraryItemSchema)` to create a new message.
 */
export declare const AgentLibraryItemSchema: GenMessage<AgentLibraryItem>;
/**
 * @generated from message tank.agentctl.v1.AgentUseLibraryItemRequest
 */
export type AgentUseLibraryItemRequest = Message<"tank.agentctl.v1.AgentUseLibraryItemRequest"> & {
    /**
     * @generated from field: string board_id = 1;
     */
    boardId: string;
    /**
     * @generated from field: string id = 2;
     */
    id: string;
    /**
     * @generated from field: double x = 3;
     */
    x: number;
    /**
     * @generated from field: double y = 4;
     */
    y: number;
    /**
     * @generated from field: string parent_id = 5;
     */
    parentId: string;
};
/**
 * Describes the message tank.agentctl.v1.AgentUseLibraryItemRequest.
 * Use `create(AgentUseLibraryItemRequestSchema)` to create a new message.
 */
export declare const AgentUseLibraryItemRequestSchema: GenMessage<AgentUseLibraryItemRequest>;
/**
 * @generated from message tank.agentctl.v1.AgentUseLibraryItemResponse
 */
export type AgentUseLibraryItemResponse = Message<"tank.agentctl.v1.AgentUseLibraryItemResponse"> & {
    /**
     * @generated from field: repeated string object_ids = 1;
     */
    objectIds: string[];
    /**
     * @generated from field: string note = 2;
     */
    note: string;
};
/**
 * Describes the message tank.agentctl.v1.AgentUseLibraryItemResponse.
 * Use `create(AgentUseLibraryItemResponseSchema)` to create a new message.
 */
export declare const AgentUseLibraryItemResponseSchema: GenMessage<AgentUseLibraryItemResponse>;
/**
 * @generated from message tank.agentctl.v1.ArrangeBoardRequest
 */
export type ArrangeBoardRequest = Message<"tank.agentctl.v1.ArrangeBoardRequest"> & {
    /**
     * @generated from field: string board_id = 1;
     */
    boardId: string;
    /**
     * @generated from field: repeated string object_ids = 2;
     */
    objectIds: string[];
    /**
     * row | column | grid
     *
     * @generated from field: string layout = 3;
     */
    layout: string;
    /**
     * 0 takes the default
     *
     * @generated from field: double gap = 4;
     */
    gap: number;
    /**
     * grid only; 0 picks a near-square
     *
     * @generated from field: int32 columns = 5;
     */
    columns: number;
    /**
     * @generated from field: map<string, int32> base_revs = 6;
     */
    baseRevs: {
        [key: string]: number;
    };
    /**
     * as ListBoardsRequest.workspace_id
     *
     * @generated from field: string workspace_id = 7;
     */
    workspaceId: string;
};
/**
 * Describes the message tank.agentctl.v1.ArrangeBoardRequest.
 * Use `create(ArrangeBoardRequestSchema)` to create a new message.
 */
export declare const ArrangeBoardRequestSchema: GenMessage<ArrangeBoardRequest>;
/**
 * A workspace and its Channels, made by the run for the person who asked, who owns it.
 *
 * @generated from message tank.agentctl.v1.RunCreateWorkspaceRequest
 */
export type RunCreateWorkspaceRequest = Message<"tank.agentctl.v1.RunCreateWorkspaceRequest"> & {
    /**
     * @generated from field: string name = 1;
     */
    name: string;
    /**
     * empty is made from the name
     *
     * @generated from field: string slug = 2;
     */
    slug: string;
};
/**
 * Describes the message tank.agentctl.v1.RunCreateWorkspaceRequest.
 * Use `create(RunCreateWorkspaceRequestSchema)` to create a new message.
 */
export declare const RunCreateWorkspaceRequestSchema: GenMessage<RunCreateWorkspaceRequest>;
/**
 * @generated from message tank.agentctl.v1.RunCreateWorkspaceResponse
 */
export type RunCreateWorkspaceResponse = Message<"tank.agentctl.v1.RunCreateWorkspaceResponse"> & {
    /**
     * @generated from field: string workspace_id = 1;
     */
    workspaceId: string;
    /**
     * @generated from field: string slug = 2;
     */
    slug: string;
    /**
     * @generated from field: string general_channel_id = 3;
     */
    generalChannelId: string;
    /**
     * @generated from field: bool created = 4;
     */
    created: boolean;
    /**
     * what was made, in a sentence
     *
     * @generated from field: string note = 5;
     */
    note: string;
};
/**
 * Describes the message tank.agentctl.v1.RunCreateWorkspaceResponse.
 * Use `create(RunCreateWorkspaceResponseSchema)` to create a new message.
 */
export declare const RunCreateWorkspaceResponseSchema: GenMessage<RunCreateWorkspaceResponse>;
/**
 * @generated from message tank.agentctl.v1.RunCreateChannelRequest
 */
export type RunCreateChannelRequest = Message<"tank.agentctl.v1.RunCreateChannelRequest"> & {
    /**
     * empty is the run's own
     *
     * @generated from field: string workspace_id = 1;
     */
    workspaceId: string;
    /**
     * @generated from field: string name = 2;
     */
    name: string;
    /**
     * @generated from field: string purpose = 3;
     */
    purpose: string;
    /**
     * also a Blueprint board in the Channel
     *
     * @generated from field: bool with_board = 4;
     */
    withBoard: boolean;
    /**
     * empty is the Channel's name
     *
     * @generated from field: string board_title = 5;
     */
    boardTitle: string;
};
/**
 * Describes the message tank.agentctl.v1.RunCreateChannelRequest.
 * Use `create(RunCreateChannelRequestSchema)` to create a new message.
 */
export declare const RunCreateChannelRequestSchema: GenMessage<RunCreateChannelRequest>;
/**
 * @generated from message tank.agentctl.v1.RunCreateChannelResponse
 */
export type RunCreateChannelResponse = Message<"tank.agentctl.v1.RunCreateChannelResponse"> & {
    /**
     * @generated from field: string channel_id = 1;
     */
    channelId: string;
    /**
     * @generated from field: bool created = 2;
     */
    created: boolean;
    /**
     * set when with_board
     *
     * @generated from field: string board_id = 3;
     */
    boardId: string;
    /**
     * @generated from field: string note = 4;
     */
    note: string;
};
/**
 * Describes the message tank.agentctl.v1.RunCreateChannelResponse.
 * Use `create(RunCreateChannelResponseSchema)` to create a new message.
 */
export declare const RunCreateChannelResponseSchema: GenMessage<RunCreateChannelResponse>;
/**
 * @generated from message tank.agentctl.v1.ArrangeBoardResponse
 */
export type ArrangeBoardResponse = Message<"tank.agentctl.v1.ArrangeBoardResponse"> & {
    /**
     * @generated from field: int32 moved = 1;
     */
    moved: number;
    /**
     * what the result looks like, in a sentence
     *
     * @generated from field: string note = 2;
     */
    note: string;
    /**
     * @generated from field: repeated string conflict_ids = 3;
     */
    conflictIds: string[];
    /**
     * @generated from field: string conflict_note = 4;
     */
    conflictNote: string;
};
/**
 * Describes the message tank.agentctl.v1.ArrangeBoardResponse.
 * Use `create(ArrangeBoardResponseSchema)` to create a new message.
 */
export declare const ArrangeBoardResponseSchema: GenMessage<ArrangeBoardResponse>;
/**
 * @generated from message tank.agentctl.v1.OpenPullRequestRequest
 */
export type OpenPullRequestRequest = Message<"tank.agentctl.v1.OpenPullRequestRequest"> & {
    /**
     * @generated from field: string title = 1;
     */
    title: string;
    /**
     * @generated from field: string body = 2;
     */
    body: string;
    /**
     * @generated from field: string head_sha = 3;
     */
    headSha: string;
    /**
     * @generated from field: bool draft = 4;
     */
    draft: boolean;
    /**
     * A Tread works in more than one repository (Robby, 2026-10-31): the pull request
     * may be opened in any repository the run may write to. Empty: the run's primary
     * repository and branch. base_branch empty: that repository's default branch.
     *
     * owner/name
     *
     * @generated from field: string repo = 5;
     */
    repo: string;
    /**
     * the head branch the runner pushed there
     *
     * @generated from field: string branch = 6;
     */
    branch: string;
    /**
     * @generated from field: string base_branch = 7;
     */
    baseBranch: string;
};
/**
 * Describes the message tank.agentctl.v1.OpenPullRequestRequest.
 * Use `create(OpenPullRequestRequestSchema)` to create a new message.
 */
export declare const OpenPullRequestRequestSchema: GenMessage<OpenPullRequestRequest>;
/**
 * @generated from message tank.agentctl.v1.OpenPullRequestResponse
 */
export type OpenPullRequestResponse = Message<"tank.agentctl.v1.OpenPullRequestResponse"> & {
    /**
     * @generated from field: string pr_url = 1;
     */
    prUrl: string;
    /**
     * @generated from field: int32 pr_number = 2;
     */
    prNumber: number;
    /**
     * Set when no pull request was opened because a guardrail refused it: the run stops
     * and asks with ask_for_approval(kind: GUARDRAIL), never tries another way.
     *
     * @generated from field: tank.agentctl.v1.GuardrailRefusal refused = 3;
     */
    refused?: GuardrailRefusal;
};
/**
 * Describes the message tank.agentctl.v1.OpenPullRequestResponse.
 * Use `create(OpenPullRequestResponseSchema)` to create a new message.
 */
export declare const OpenPullRequestResponseSchema: GenMessage<OpenPullRequestResponse>;
/**
 * ClosePullRequest closes an open pull request without merging it, for a pull request
 * that has been superseded (Robby, 2026-11-27). The control plane closes it with the
 * App's own token, so the sandbox never holds one. Only a repository the run may write
 * to is allowed; closing an already closed pull request is not an error.
 *
 * @generated from message tank.agentctl.v1.ClosePullRequestRequest
 */
export type ClosePullRequestRequest = Message<"tank.agentctl.v1.ClosePullRequestRequest"> & {
    /**
     * owner/name; empty: the run's primary repository
     *
     * @generated from field: string repo = 1;
     */
    repo: string;
    /**
     * @generated from field: int32 pr_number = 2;
     */
    prNumber: number;
    /**
     * Posted on the pull request before it is closed, e.g. which one supersedes it.
     *
     * @generated from field: string comment = 3;
     */
    comment: string;
};
/**
 * Describes the message tank.agentctl.v1.ClosePullRequestRequest.
 * Use `create(ClosePullRequestRequestSchema)` to create a new message.
 */
export declare const ClosePullRequestRequestSchema: GenMessage<ClosePullRequestRequest>;
/**
 * @generated from message tank.agentctl.v1.ClosePullRequestResponse
 */
export type ClosePullRequestResponse = Message<"tank.agentctl.v1.ClosePullRequestResponse"> & {
    /**
     * @generated from field: string pr_url = 1;
     */
    prUrl: string;
    /**
     * GitHub's state after the call: "closed", or "merged" when it had already merged
     * (nothing is changed then).
     *
     * @generated from field: string state = 2;
     */
    state: string;
    /**
     * @generated from field: tank.agentctl.v1.GuardrailRefusal refused = 3;
     */
    refused?: GuardrailRefusal;
};
/**
 * Describes the message tank.agentctl.v1.ClosePullRequestResponse.
 * Use `create(ClosePullRequestResponseSchema)` to create a new message.
 */
export declare const ClosePullRequestResponseSchema: GenMessage<ClosePullRequestResponse>;
/**
 * Why an action was not performed: the guardrail and the exact blocker.
 *
 * @generated from message tank.agentctl.v1.GuardrailRefusal
 */
export type GuardrailRefusal = Message<"tank.agentctl.v1.GuardrailRefusal"> & {
    /**
     * @generated from field: string guardrail_id = 1;
     */
    guardrailId: string;
    /**
     * @generated from field: string text = 2;
     */
    text: string;
    /**
     * @generated from field: string reason = 3;
     */
    reason: string;
};
/**
 * Describes the message tank.agentctl.v1.GuardrailRefusal.
 * Use `create(GuardrailRefusalSchema)` to create a new message.
 */
export declare const GuardrailRefusalSchema: GenMessage<GuardrailRefusal>;
/**
 * @generated from message tank.agentctl.v1.RequestCiWatchRequest
 */
export type RequestCiWatchRequest = Message<"tank.agentctl.v1.RequestCiWatchRequest"> & {
    /**
     * @generated from field: string head_sha = 1;
     */
    headSha: string;
    /**
     * empty = binding's watched workflows
     *
     * @generated from field: repeated string workflows = 2;
     */
    workflows: string[];
};
/**
 * Describes the message tank.agentctl.v1.RequestCiWatchRequest.
 * Use `create(RequestCiWatchRequestSchema)` to create a new message.
 */
export declare const RequestCiWatchRequestSchema: GenMessage<RequestCiWatchRequest>;
/**
 * @generated from message tank.agentctl.v1.RequestCiWatchResponse
 */
export type RequestCiWatchResponse = Message<"tank.agentctl.v1.RequestCiWatchResponse"> & {
    /**
     * @generated from field: string watch_id = 1;
     */
    watchId: string;
};
/**
 * Describes the message tank.agentctl.v1.RequestCiWatchResponse.
 * Use `create(RequestCiWatchResponseSchema)` to create a new message.
 */
export declare const RequestCiWatchResponseSchema: GenMessage<RequestCiWatchResponse>;
/**
 * @generated from message tank.agentctl.v1.GetCiFailureRequest
 */
export type GetCiFailureRequest = Message<"tank.agentctl.v1.GetCiFailureRequest"> & {
    /**
     * @generated from field: string head_sha = 1;
     */
    headSha: string;
};
/**
 * Describes the message tank.agentctl.v1.GetCiFailureRequest.
 * Use `create(GetCiFailureRequestSchema)` to create a new message.
 */
export declare const GetCiFailureRequestSchema: GenMessage<GetCiFailureRequest>;
/**
 * @generated from message tank.agentctl.v1.GetCiFailureResponse
 */
export type GetCiFailureResponse = Message<"tank.agentctl.v1.GetCiFailureResponse"> & {
    /**
     * all watched workflows finished
     *
     * @generated from field: bool complete = 1;
     */
    complete: boolean;
    /**
     * @generated from field: bool green = 2;
     */
    green: boolean;
    /**
     * @generated from field: repeated tank.blocks.v1.Check checks = 3;
     */
    checks: Check[];
    /**
     * @generated from field: string failed_log_excerpt = 4;
     */
    failedLogExcerpt: string;
};
/**
 * Describes the message tank.agentctl.v1.GetCiFailureResponse.
 * Use `create(GetCiFailureResponseSchema)` to create a new message.
 */
export declare const GetCiFailureResponseSchema: GenMessage<GetCiFailureResponse>;
/**
 * ReleaseStatus is how a merged change went out, read live by the control plane: the
 * workflow runs and job logs on its merge commit through TANK's App, TANK's own release
 * records, and for an Expo app what the update server serves right now. A sandbox has no
 * GitHub Actions access of its own; this is how a run answers "did it ship?" or "is there a
 * TestFlight build?" from what happened, never from how the pipeline is meant to work
 * (tank-team, 2026-11-28: mobile #449 had shipped as an update to build 429 at 09:51, and
 * the run said it could not see whether anything ran). Only a repository the run may read.
 *
 * @generated from message tank.agentctl.v1.ReleaseStatusRequest
 */
export type ReleaseStatusRequest = Message<"tank.agentctl.v1.ReleaseStatusRequest"> & {
    /**
     * owner/name; empty: the run's primary repository
     *
     * @generated from field: string repo = 1;
     */
    repo: string;
    /**
     * a merged pull request, or
     *
     * @generated from field: int32 pr_number = 2;
     */
    prNumber: number;
    /**
     * a commit; one of the two is required
     *
     * @generated from field: string sha = 3;
     */
    sha: string;
};
/**
 * Describes the message tank.agentctl.v1.ReleaseStatusRequest.
 * Use `create(ReleaseStatusRequestSchema)` to create a new message.
 */
export declare const ReleaseStatusRequestSchema: GenMessage<ReleaseStatusRequest>;
/**
 * @generated from message tank.agentctl.v1.ReleaseStatusResponse
 */
export type ReleaseStatusResponse = Message<"tank.agentctl.v1.ReleaseStatusResponse"> & {
    /**
     * @generated from field: string repo = 1;
     */
    repo: string;
    /**
     * @generated from field: int32 pr_number = 2;
     */
    prNumber: number;
    /**
     * the merge commit read
     *
     * @generated from field: string sha = 3;
     */
    sha: string;
    /**
     * @generated from field: bool merged = 4;
     */
    merged: boolean;
    /**
     * @generated from field: google.protobuf.Timestamp merged_at = 5;
     */
    mergedAt?: Timestamp;
    /**
     * One plain sentence for a person, in UTC, e.g. "#449 shipped as an over-the-air update
     * at 09:51 UTC to iOS build 429; no new TestFlight build was needed."
     *
     * @generated from field: string summary = 6;
     */
    summary: string;
    /**
     * @generated from field: repeated tank.agentctl.v1.ReleaseWorkflow workflows = 7;
     */
    workflows: ReleaseWorkflow[];
    /**
     * An Expo app's delivery per platform, from the build and update logs.
     *
     * @generated from field: repeated tank.agentctl.v1.ReleasePlatform platforms = 8;
     */
    platforms: ReleasePlatform[];
    /**
     * Each fact read, one per line, naming where it was read.
     *
     * @generated from field: repeated string facts = 9;
     */
    facts: string[];
    /**
     * What could not be read and why. Say so; never guess past it.
     *
     * @generated from field: repeated string unread = 10;
     */
    unread: string[];
};
/**
 * Describes the message tank.agentctl.v1.ReleaseStatusResponse.
 * Use `create(ReleaseStatusResponseSchema)` to create a new message.
 */
export declare const ReleaseStatusResponseSchema: GenMessage<ReleaseStatusResponse>;
/**
 * @generated from message tank.agentctl.v1.ReleaseWorkflow
 */
export type ReleaseWorkflow = Message<"tank.agentctl.v1.ReleaseWorkflow"> & {
    /**
     * @generated from field: string name = 1;
     */
    name: string;
    /**
     * queued | in_progress | completed
     *
     * @generated from field: string status = 2;
     */
    status: string;
    /**
     * success | failure | skipped | ...
     *
     * @generated from field: string conclusion = 3;
     */
    conclusion: string;
    /**
     * @generated from field: string url = 4;
     */
    url: string;
    /**
     * @generated from field: google.protobuf.Timestamp started_at = 5;
     */
    startedAt?: Timestamp;
    /**
     * @generated from field: google.protobuf.Timestamp completed_at = 6;
     */
    completedAt?: Timestamp;
    /**
     * @generated from field: repeated tank.agentctl.v1.ReleaseJob jobs = 7;
     */
    jobs: ReleaseJob[];
};
/**
 * Describes the message tank.agentctl.v1.ReleaseWorkflow.
 * Use `create(ReleaseWorkflowSchema)` to create a new message.
 */
export declare const ReleaseWorkflowSchema: GenMessage<ReleaseWorkflow>;
/**
 * @generated from message tank.agentctl.v1.ReleaseJob
 */
export type ReleaseJob = Message<"tank.agentctl.v1.ReleaseJob"> & {
    /**
     * @generated from field: string name = 1;
     */
    name: string;
    /**
     * @generated from field: string conclusion = 2;
     */
    conclusion: string;
    /**
     * @generated from field: google.protobuf.Timestamp completed_at = 3;
     */
    completedAt?: Timestamp;
};
/**
 * Describes the message tank.agentctl.v1.ReleaseJob.
 * Use `create(ReleaseJobSchema)` to create a new message.
 */
export declare const ReleaseJobSchema: GenMessage<ReleaseJob>;
/**
 * @generated from message tank.agentctl.v1.ReleasePlatform
 */
export type ReleasePlatform = Message<"tank.agentctl.v1.ReleasePlatform"> & {
    /**
     * ios | android
     *
     * @generated from field: string platform = 1;
     */
    platform: string;
    /**
     * update: published over the air to an installed build; build: a new native build;
     * skipped: neither, note says why; unknown: the logs did not say.
     *
     * @generated from field: string delivery = 2;
     */
    delivery: string;
    /**
     * the store build that runs it (update) or was made (build)
     *
     * @generated from field: string build_number = 3;
     */
    buildNumber: string;
    /**
     * @generated from field: string runtime_version = 4;
     */
    runtimeVersion: string;
    /**
     * @generated from field: string update_id = 5;
     */
    updateId: string;
    /**
     * @generated from field: string update_group_id = 6;
     */
    updateGroupId: string;
    /**
     * @generated from field: google.protobuf.Timestamp published_at = 7;
     */
    publishedAt?: Timestamp;
    /**
     * @generated from field: string note = 8;
     */
    note: string;
    /**
     * What the update server hands this platform's production phones right now, asked as a
     * phone would; empty when it was not asked. newer_serving: it is a later update than this.
     *
     * @generated from field: string serving_update_id = 9;
     */
    servingUpdateId: string;
    /**
     * @generated from field: bool newer_serving = 10;
     */
    newerServing: boolean;
};
/**
 * Describes the message tank.agentctl.v1.ReleasePlatform.
 * Use `create(ReleasePlatformSchema)` to create a new message.
 */
export declare const ReleasePlatformSchema: GenMessage<ReleasePlatform>;
/**
 * @generated from message tank.agentctl.v1.RecordDecisionRequest
 */
export type RecordDecisionRequest = Message<"tank.agentctl.v1.RecordDecisionRequest"> & {
    /**
     * @generated from field: string title = 1;
     */
    title: string;
    /**
     * @generated from field: string body = 2;
     */
    body: string;
    /**
     * @generated from field: repeated string tags = 3;
     */
    tags: string[];
};
/**
 * Describes the message tank.agentctl.v1.RecordDecisionRequest.
 * Use `create(RecordDecisionRequestSchema)` to create a new message.
 */
export declare const RecordDecisionRequestSchema: GenMessage<RecordDecisionRequest>;
/**
 * @generated from message tank.agentctl.v1.RecordDecisionResponse
 */
export type RecordDecisionResponse = Message<"tank.agentctl.v1.RecordDecisionResponse"> & {
    /**
     * @generated from field: string decision_id = 1;
     */
    decisionId: string;
};
/**
 * Describes the message tank.agentctl.v1.RecordDecisionResponse.
 * Use `create(RecordDecisionResponseSchema)` to create a new message.
 */
export declare const RecordDecisionResponseSchema: GenMessage<RecordDecisionResponse>;
/**
 * @generated from message tank.agentctl.v1.RememberRequest
 */
export type RememberRequest = Message<"tank.agentctl.v1.RememberRequest"> & {
    /**
     * @generated from field: string key = 1;
     */
    key: string;
    /**
     * @generated from field: string value = 2;
     */
    value: string;
};
/**
 * Describes the message tank.agentctl.v1.RememberRequest.
 * Use `create(RememberRequestSchema)` to create a new message.
 */
export declare const RememberRequestSchema: GenMessage<RememberRequest>;
/**
 * @generated from message tank.agentctl.v1.RememberResponse
 */
export type RememberResponse = Message<"tank.agentctl.v1.RememberResponse"> & {};
/**
 * Describes the message tank.agentctl.v1.RememberResponse.
 * Use `create(RememberResponseSchema)` to create a new message.
 */
export declare const RememberResponseSchema: GenMessage<RememberResponse>;
/**
 * @generated from message tank.agentctl.v1.ReportMigrationProofRequest
 */
export type ReportMigrationProofRequest = Message<"tank.agentctl.v1.ReportMigrationProofRequest"> & {
    /**
     * structure | questions | clone
     *
     * @generated from field: string tier = 1;
     */
    tier: string;
    /**
     * the migrations applied without an error
     *
     * @generated from field: bool ok = 2;
     */
    ok: boolean;
    /**
     * how long applying them took
     *
     * @generated from field: int32 duration_ms = 3;
     */
    durationMs: number;
    /**
     * what applied them (goose, prisma, alembic, a command), for the record
     *
     * @generated from field: string tool = 4;
     */
    tool: string;
    /**
     * the last lines of the output when it failed
     *
     * @generated from field: string detail = 5;
     */
    detail: string;
};
/**
 * Describes the message tank.agentctl.v1.ReportMigrationProofRequest.
 * Use `create(ReportMigrationProofRequestSchema)` to create a new message.
 */
export declare const ReportMigrationProofRequestSchema: GenMessage<ReportMigrationProofRequest>;
/**
 * @generated from message tank.agentctl.v1.ReportMigrationProofResponse
 */
export type ReportMigrationProofResponse = Message<"tank.agentctl.v1.ReportMigrationProofResponse"> & {};
/**
 * Describes the message tank.agentctl.v1.ReportMigrationProofResponse.
 * Use `create(ReportMigrationProofResponseSchema)` to create a new message.
 */
export declare const ReportMigrationProofResponseSchema: GenMessage<ReportMigrationProofResponse>;
/**
 * One SELECT (or WITH … SELECT), run in a read-only transaction as a read-only role, with a
 * statement timeout and a row cap. The answer is a summary: how many rows, and per column
 * how many were null, how many distinct values, and the range of a numeric column. No row
 * and no text value is returned.
 *
 * @generated from message tank.agentctl.v1.AskProductDatabaseRequest
 */
export type AskProductDatabaseRequest = Message<"tank.agentctl.v1.AskProductDatabaseRequest"> & {
    /**
     * @generated from field: string query = 1;
     */
    query: string;
    /**
     * the product's database name from tank.yaml; empty = its first
     *
     * @generated from field: string database = 2;
     */
    database: string;
};
/**
 * Describes the message tank.agentctl.v1.AskProductDatabaseRequest.
 * Use `create(AskProductDatabaseRequestSchema)` to create a new message.
 */
export declare const AskProductDatabaseRequestSchema: GenMessage<AskProductDatabaseRequest>;
/**
 * @generated from message tank.agentctl.v1.ColumnSummary
 */
export type ColumnSummary = Message<"tank.agentctl.v1.ColumnSummary"> & {
    /**
     * @generated from field: string name = 1;
     */
    name: string;
    /**
     * @generated from field: int32 nulls = 2;
     */
    nulls: number;
    /**
     * @generated from field: int32 distinct = 3;
     */
    distinct: number;
    /**
     * Only for a numeric column; empty otherwise.
     *
     * @generated from field: string min = 4;
     */
    min: string;
    /**
     * @generated from field: string max = 5;
     */
    max: string;
};
/**
 * Describes the message tank.agentctl.v1.ColumnSummary.
 * Use `create(ColumnSummarySchema)` to create a new message.
 */
export declare const ColumnSummarySchema: GenMessage<ColumnSummary>;
/**
 * @generated from message tank.agentctl.v1.AskProductDatabaseResponse
 */
export type AskProductDatabaseResponse = Message<"tank.agentctl.v1.AskProductDatabaseResponse"> & {
    /**
     * rows the query returned, up to the cap
     *
     * @generated from field: int32 rows = 1;
     */
    rows: number;
    /**
     * the cap was reached: there may be more
     *
     * @generated from field: bool capped = 2;
     */
    capped: boolean;
    /**
     * @generated from field: repeated tank.agentctl.v1.ColumnSummary columns = 3;
     */
    columns: ColumnSummary[];
    /**
     * @generated from field: int32 duration_ms = 4;
     */
    durationMs: number;
    /**
     * the database's own message when the query failed
     *
     * @generated from field: string error = 5;
     */
    error: string;
};
/**
 * Describes the message tank.agentctl.v1.AskProductDatabaseResponse.
 * Use `create(AskProductDatabaseResponseSchema)` to create a new message.
 */
export declare const AskProductDatabaseResponseSchema: GenMessage<AskProductDatabaseResponse>;
/**
 * The run's new migrations (only the up part of each, in order), applied to a copy of the
 * product's database made for this call and deleted right after.
 *
 * @generated from message tank.agentctl.v1.MigrationFile
 */
export type MigrationFile = Message<"tank.agentctl.v1.MigrationFile"> & {
    /**
     * @generated from field: string name = 1;
     */
    name: string;
    /**
     * @generated from field: string sql = 2;
     */
    sql: string;
};
/**
 * Describes the message tank.agentctl.v1.MigrationFile.
 * Use `create(MigrationFileSchema)` to create a new message.
 */
export declare const MigrationFileSchema: GenMessage<MigrationFile>;
/**
 * @generated from message tank.agentctl.v1.ProveMigrationOnCloneRequest
 */
export type ProveMigrationOnCloneRequest = Message<"tank.agentctl.v1.ProveMigrationOnCloneRequest"> & {
    /**
     * @generated from field: repeated tank.agentctl.v1.MigrationFile files = 1;
     */
    files: MigrationFile[];
    /**
     * @generated from field: string database = 2;
     */
    database: string;
};
/**
 * Describes the message tank.agentctl.v1.ProveMigrationOnCloneRequest.
 * Use `create(ProveMigrationOnCloneRequestSchema)` to create a new message.
 */
export declare const ProveMigrationOnCloneRequestSchema: GenMessage<ProveMigrationOnCloneRequest>;
/**
 * @generated from message tank.agentctl.v1.ProveMigrationOnCloneResponse
 */
export type ProveMigrationOnCloneResponse = Message<"tank.agentctl.v1.ProveMigrationOnCloneResponse"> & {
    /**
     * @generated from field: bool ok = 1;
     */
    ok: boolean;
    /**
     * applying the migrations on the copy
     *
     * @generated from field: int32 duration_ms = 2;
     */
    durationMs: number;
    /**
     * making the copy
     *
     * @generated from field: int32 clone_ms = 3;
     */
    cloneMs: number;
    /**
     * the last lines of the output when it failed
     *
     * @generated from field: string detail = 4;
     */
    detail: string;
    /**
     * what the copy cost, recorded on the run's ledger
     *
     * @generated from field: double cost_usd = 5;
     */
    costUsd: number;
};
/**
 * Describes the message tank.agentctl.v1.ProveMigrationOnCloneResponse.
 * Use `create(ProveMigrationOnCloneResponseSchema)` to create a new message.
 */
export declare const ProveMigrationOnCloneResponseSchema: GenMessage<ProveMigrationOnCloneResponse>;
/**
 * @generated from message tank.agentctl.v1.Usage
 */
export type Usage = Message<"tank.agentctl.v1.Usage"> & {
    /**
     * @generated from field: int64 input_tokens = 1;
     */
    inputTokens: bigint;
    /**
     * @generated from field: int64 output_tokens = 2;
     */
    outputTokens: bigint;
    /**
     * @generated from field: int64 cache_read_input_tokens = 3;
     */
    cacheReadInputTokens: bigint;
    /**
     * @generated from field: int64 cache_creation_input_tokens = 4;
     */
    cacheCreationInputTokens: bigint;
    /**
     * @generated from field: double cost_usd = 5;
     */
    costUsd: number;
    /**
     * @generated from field: string model = 6;
     */
    model: string;
};
/**
 * Describes the message tank.agentctl.v1.Usage.
 * Use `create(UsageSchema)` to create a new message.
 */
export declare const UsageSchema: GenMessage<Usage>;
/**
 * @generated from message tank.agentctl.v1.RunEvent
 */
export type RunEvent = Message<"tank.agentctl.v1.RunEvent"> & {
    /**
     * runner-assigned, monotonic per run
     *
     * @generated from field: int64 seq = 1;
     */
    seq: bigint;
    /**
     * @generated from field: google.protobuf.Timestamp at = 2;
     */
    at?: Timestamp;
    /**
     * @generated from field: tank.agentctl.v1.RunEventKind kind = 3;
     */
    kind: RunEventKind;
    /**
     * @generated from field: string sdk_session_id = 4;
     */
    sdkSessionId: string;
    /**
     * assistant_delta chunk (appended, not cumulative), status, log line
     *
     * @generated from field: string text = 5;
     */
    text: string;
    /**
     * tool_call / tool_result / permission_request
     *
     * @generated from field: string tool_name = 6;
     */
    toolName: string;
    /**
     * @generated from field: string tool_use_id = 7;
     */
    toolUseId: string;
    /**
     * @generated from field: google.protobuf.Struct tool_input = 8;
     */
    toolInput?: JsonObject;
    /**
     * truncated
     *
     * @generated from field: string tool_output = 9;
     */
    toolOutput: string;
    /**
     * @generated from field: string tool_output_sha256 = 10;
     */
    toolOutputSha256: string;
    /**
     * @generated from field: bool is_error = 11;
     */
    isError: boolean;
    /**
     * result / usage
     *
     * @generated from field: tank.agentctl.v1.Usage usage = 12;
     */
    usage?: Usage;
    /**
     * success | error_max_turns | ...
     *
     * @generated from field: string result_subtype = 13;
     */
    resultSubtype: string;
    /**
     * @generated from field: int32 num_turns = 14;
     */
    numTurns: number;
    /**
     * @generated from field: int64 duration_ms = 15;
     */
    durationMs: bigint;
};
/**
 * Describes the message tank.agentctl.v1.RunEvent.
 * Use `create(RunEventSchema)` to create a new message.
 */
export declare const RunEventSchema: GenMessage<RunEvent>;
/**
 * @generated from message tank.agentctl.v1.StreamEventsRequest
 */
export type StreamEventsRequest = Message<"tank.agentctl.v1.StreamEventsRequest"> & {
    /**
     * @generated from field: tank.agentctl.v1.RunEvent event = 1;
     */
    event?: RunEvent;
};
/**
 * Describes the message tank.agentctl.v1.StreamEventsRequest.
 * Use `create(StreamEventsRequestSchema)` to create a new message.
 */
export declare const StreamEventsRequestSchema: GenMessage<StreamEventsRequest>;
/**
 * @generated from message tank.agentctl.v1.StreamEventsResponse
 */
export type StreamEventsResponse = Message<"tank.agentctl.v1.StreamEventsResponse"> & {
    /**
     * @generated from field: int64 accepted = 1;
     */
    accepted: bigint;
};
/**
 * Describes the message tank.agentctl.v1.StreamEventsResponse.
 * Use `create(StreamEventsResponseSchema)` to create a new message.
 */
export declare const StreamEventsResponseSchema: GenMessage<StreamEventsResponse>;
/**
 * Mirrors the Claude Agent SDK SessionStore contract (append/load keyed by
 * projectKey + sessionId + optional subpath for subagent transcripts, plus a
 * per-session summary), so a new pod can resume the session.
 *
 * @generated from message tank.agentctl.v1.SessionEntry
 */
export type SessionEntry = Message<"tank.agentctl.v1.SessionEntry"> & {
    /**
     * @generated from field: string session_id = 1;
     */
    sessionId: string;
    /**
     * @generated from field: string project_key = 2;
     */
    projectKey: string;
    /**
     * "" for the main transcript
     *
     * @generated from field: string subpath = 3;
     */
    subpath: string;
    /**
     * server-assigned append order
     *
     * @generated from field: int64 seq = 4;
     */
    seq: bigint;
    /**
     * SDK entry uuid, used for de-duplication
     *
     * @generated from field: string entry_uuid = 5;
     */
    entryUuid: string;
    /**
     * the SDK entry, JSON-encoded
     *
     * @generated from field: bytes payload = 6;
     */
    payload: Uint8Array;
    /**
     * @generated from field: google.protobuf.Timestamp created_at = 7;
     */
    createdAt?: Timestamp;
};
/**
 * Describes the message tank.agentctl.v1.SessionEntry.
 * Use `create(SessionEntrySchema)` to create a new message.
 */
export declare const SessionEntrySchema: GenMessage<SessionEntry>;
/**
 * @generated from message tank.agentctl.v1.SessionSummary
 */
export type SessionSummary = Message<"tank.agentctl.v1.SessionSummary"> & {
    /**
     * @generated from field: string session_id = 1;
     */
    sessionId: string;
    /**
     * @generated from field: int64 mtime_ms = 2;
     */
    mtimeMs: bigint;
    /**
     * SDK-owned, persisted verbatim
     *
     * @generated from field: google.protobuf.Struct data = 3;
     */
    data?: JsonObject;
};
/**
 * Describes the message tank.agentctl.v1.SessionSummary.
 * Use `create(SessionSummarySchema)` to create a new message.
 */
export declare const SessionSummarySchema: GenMessage<SessionSummary>;
/**
 * @generated from message tank.agentctl.v1.SessionStorePutRequest
 */
export type SessionStorePutRequest = Message<"tank.agentctl.v1.SessionStorePutRequest"> & {
    /**
     * @generated from field: repeated tank.agentctl.v1.SessionEntry entries = 1;
     */
    entries: SessionEntry[];
    /**
     * optional: replaces the session's summary
     *
     * @generated from field: tank.agentctl.v1.SessionSummary summary = 2;
     */
    summary?: SessionSummary;
};
/**
 * Describes the message tank.agentctl.v1.SessionStorePutRequest.
 * Use `create(SessionStorePutRequestSchema)` to create a new message.
 */
export declare const SessionStorePutRequestSchema: GenMessage<SessionStorePutRequest>;
/**
 * @generated from message tank.agentctl.v1.SessionStorePutResponse
 */
export type SessionStorePutResponse = Message<"tank.agentctl.v1.SessionStorePutResponse"> & {
    /**
     * @generated from field: int32 written = 1;
     */
    written: number;
};
/**
 * Describes the message tank.agentctl.v1.SessionStorePutResponse.
 * Use `create(SessionStorePutResponseSchema)` to create a new message.
 */
export declare const SessionStorePutResponseSchema: GenMessage<SessionStorePutResponse>;
/**
 * @generated from message tank.agentctl.v1.SessionStoreListRequest
 */
export type SessionStoreListRequest = Message<"tank.agentctl.v1.SessionStoreListRequest"> & {
    /**
     * @generated from field: string session_id = 1;
     */
    sessionId: string;
    /**
     * @generated from field: string project_key = 2;
     */
    projectKey: string;
    /**
     * @generated from field: string subpath = 3;
     */
    subpath: string;
    /**
     * @generated from field: int64 after_seq = 4;
     */
    afterSeq: bigint;
    /**
     * @generated from field: int32 limit = 5;
     */
    limit: number;
};
/**
 * Describes the message tank.agentctl.v1.SessionStoreListRequest.
 * Use `create(SessionStoreListRequestSchema)` to create a new message.
 */
export declare const SessionStoreListRequestSchema: GenMessage<SessionStoreListRequest>;
/**
 * @generated from message tank.agentctl.v1.SessionStoreListResponse
 */
export type SessionStoreListResponse = Message<"tank.agentctl.v1.SessionStoreListResponse"> & {
    /**
     * @generated from field: repeated tank.agentctl.v1.SessionEntry entries = 1;
     */
    entries: SessionEntry[];
    /**
     * @generated from field: bool has_more = 2;
     */
    hasMore: boolean;
    /**
     * false when no entries exist for the key at all
     *
     * @generated from field: bool found = 3;
     */
    found: boolean;
};
/**
 * Describes the message tank.agentctl.v1.SessionStoreListResponse.
 * Use `create(SessionStoreListResponseSchema)` to create a new message.
 */
export declare const SessionStoreListResponseSchema: GenMessage<SessionStoreListResponse>;
/**
 * @generated from message tank.agentctl.v1.SessionStoreListSessionsRequest
 */
export type SessionStoreListSessionsRequest = Message<"tank.agentctl.v1.SessionStoreListSessionsRequest"> & {
    /**
     * @generated from field: string project_key = 1;
     */
    projectKey: string;
};
/**
 * Describes the message tank.agentctl.v1.SessionStoreListSessionsRequest.
 * Use `create(SessionStoreListSessionsRequestSchema)` to create a new message.
 */
export declare const SessionStoreListSessionsRequestSchema: GenMessage<SessionStoreListSessionsRequest>;
/**
 * @generated from message tank.agentctl.v1.SessionStoreListSessionsResponse
 */
export type SessionStoreListSessionsResponse = Message<"tank.agentctl.v1.SessionStoreListSessionsResponse"> & {
    /**
     * @generated from field: repeated tank.agentctl.v1.SessionSummary sessions = 1;
     */
    sessions: SessionSummary[];
};
/**
 * Describes the message tank.agentctl.v1.SessionStoreListSessionsResponse.
 * Use `create(SessionStoreListSessionsResponseSchema)` to create a new message.
 */
export declare const SessionStoreListSessionsResponseSchema: GenMessage<SessionStoreListSessionsResponse>;
/**
 * @generated from message tank.agentctl.v1.SessionStoreListSubkeysRequest
 */
export type SessionStoreListSubkeysRequest = Message<"tank.agentctl.v1.SessionStoreListSubkeysRequest"> & {
    /**
     * @generated from field: string session_id = 1;
     */
    sessionId: string;
    /**
     * @generated from field: string project_key = 2;
     */
    projectKey: string;
};
/**
 * Describes the message tank.agentctl.v1.SessionStoreListSubkeysRequest.
 * Use `create(SessionStoreListSubkeysRequestSchema)` to create a new message.
 */
export declare const SessionStoreListSubkeysRequestSchema: GenMessage<SessionStoreListSubkeysRequest>;
/**
 * @generated from message tank.agentctl.v1.SessionStoreListSubkeysResponse
 */
export type SessionStoreListSubkeysResponse = Message<"tank.agentctl.v1.SessionStoreListSubkeysResponse"> & {
    /**
     * @generated from field: repeated string subpaths = 1;
     */
    subpaths: string[];
};
/**
 * Describes the message tank.agentctl.v1.SessionStoreListSubkeysResponse.
 * Use `create(SessionStoreListSubkeysResponseSchema)` to create a new message.
 */
export declare const SessionStoreListSubkeysResponseSchema: GenMessage<SessionStoreListSubkeysResponse>;
/**
 * @generated from message tank.agentctl.v1.SessionStoreDeleteRequest
 */
export type SessionStoreDeleteRequest = Message<"tank.agentctl.v1.SessionStoreDeleteRequest"> & {
    /**
     * @generated from field: string session_id = 1;
     */
    sessionId: string;
    /**
     * @generated from field: string project_key = 2;
     */
    projectKey: string;
    /**
     * @generated from field: string subpath = 3;
     */
    subpath: string;
};
/**
 * Describes the message tank.agentctl.v1.SessionStoreDeleteRequest.
 * Use `create(SessionStoreDeleteRequestSchema)` to create a new message.
 */
export declare const SessionStoreDeleteRequestSchema: GenMessage<SessionStoreDeleteRequest>;
/**
 * @generated from message tank.agentctl.v1.SessionStoreDeleteResponse
 */
export type SessionStoreDeleteResponse = Message<"tank.agentctl.v1.SessionStoreDeleteResponse"> & {};
/**
 * Describes the message tank.agentctl.v1.SessionStoreDeleteResponse.
 * Use `create(SessionStoreDeleteResponseSchema)` to create a new message.
 */
export declare const SessionStoreDeleteResponseSchema: GenMessage<SessionStoreDeleteResponse>;
/**
 * @generated from message tank.agentctl.v1.InboxItem
 */
export type InboxItem = Message<"tank.agentctl.v1.InboxItem"> & {
    /**
     * @generated from field: int64 seq = 1;
     */
    seq: bigint;
    /**
     * @generated from field: tank.agentctl.v1.InboxKind kind = 2;
     */
    kind: InboxKind;
    /**
     * @generated from field: string user_id = 3;
     */
    userId: string;
    /**
     * @generated from field: string user_name = 4;
     */
    userName: string;
    /**
     * steer text, answer, feedback
     *
     * @generated from field: string text = 5;
     */
    text: string;
    /**
     * approval
     *
     * @generated from field: string gate_id = 6;
     */
    gateId: string;
    /**
     * approved | rejected
     *
     * @generated from field: string decision = 7;
     */
    decision: string;
    /**
     * answer
     *
     * @generated from field: string card_id = 8;
     */
    cardId: string;
    /**
     * @generated from field: google.protobuf.Timestamp at = 9;
     */
    at?: Timestamp;
    /**
     * INBOX_KIND_HANDOFF
     *
     * @generated from field: tank.agentctl.v1.HandoffStatus handoff = 10;
     */
    handoff?: HandoffStatus;
};
/**
 * Describes the message tank.agentctl.v1.InboxItem.
 * Use `create(InboxItemSchema)` to create a new message.
 */
export declare const InboxItemSchema: GenMessage<InboxItem>;
/**
 * Long-poll: returns as soon as an item with seq > after_seq exists, or after
 * wait_ms with an empty list.
 *
 * @generated from message tank.agentctl.v1.PollInboxRequest
 */
export type PollInboxRequest = Message<"tank.agentctl.v1.PollInboxRequest"> & {
    /**
     * @generated from field: int64 after_seq = 1;
     */
    afterSeq: bigint;
    /**
     * @generated from field: int32 wait_ms = 2;
     */
    waitMs: number;
};
/**
 * Describes the message tank.agentctl.v1.PollInboxRequest.
 * Use `create(PollInboxRequestSchema)` to create a new message.
 */
export declare const PollInboxRequestSchema: GenMessage<PollInboxRequest>;
/**
 * @generated from message tank.agentctl.v1.PollInboxResponse
 */
export type PollInboxResponse = Message<"tank.agentctl.v1.PollInboxResponse"> & {
    /**
     * @generated from field: repeated tank.agentctl.v1.InboxItem items = 1;
     */
    items: InboxItem[];
};
/**
 * Describes the message tank.agentctl.v1.PollInboxResponse.
 * Use `create(PollInboxResponseSchema)` to create a new message.
 */
export declare const PollInboxResponseSchema: GenMessage<PollInboxResponse>;
/**
 * Long-poll for a standby run (RunContext.standby): returns when the run is adopted by
 * StartRun, cancelled or expired, or after wait_ms with state still PREPARING so the
 * runner asks again. When adopted, `context` is the run's full RunContext with
 * `instructions` filled in and `standby` false, and the runner carries on exactly as if
 * it had started with it.
 *
 * @generated from message tank.agentctl.v1.AwaitStartRequest
 */
export type AwaitStartRequest = Message<"tank.agentctl.v1.AwaitStartRequest"> & {
    /**
     * @generated from field: int32 wait_ms = 1;
     */
    waitMs: number;
};
/**
 * Describes the message tank.agentctl.v1.AwaitStartRequest.
 * Use `create(AwaitStartRequestSchema)` to create a new message.
 */
export declare const AwaitStartRequestSchema: GenMessage<AwaitStartRequest>;
/**
 * @generated from message tank.agentctl.v1.AwaitStartResponse
 */
export type AwaitStartResponse = Message<"tank.agentctl.v1.AwaitStartResponse"> & {
    /**
     * PREPARING: nothing yet, ask again. READY: adopted, `context` is set. EXPIRED or any
     * CANCELLED_* value: the run is over and the runner exits cleanly.
     *
     * @generated from field: tank.workspace.v1.PreparationState state = 1;
     */
    state: PreparationState;
    /**
     * @generated from field: tank.agentctl.v1.RunContext context = 2;
     */
    context?: RunContext;
};
/**
 * Describes the message tank.agentctl.v1.AwaitStartResponse.
 * Use `create(AwaitStartResponseSchema)` to create a new message.
 */
export declare const AwaitStartResponseSchema: GenMessage<AwaitStartResponse>;
/**
 * @generated from message tank.agentctl.v1.StartRunRequest
 */
export type StartRunRequest = Message<"tank.agentctl.v1.StartRunRequest"> & {
    /**
     * @generated from field: string workspace_id = 1;
     */
    workspaceId: string;
    /**
     * @generated from field: string channel_id = 2;
     */
    channelId: string;
    /**
     * @generated from field: string thread_root_id = 3;
     */
    threadRootId: string;
    /**
     * @generated from field: string agent_id = 4;
     */
    agentId: string;
    /**
     * @generated from field: string requested_by = 5;
     */
    requestedBy: string;
    /**
     * @generated from field: string instructions = 6;
     */
    instructions: string;
    /**
     * "" for an ordinary run; "neural" for a Neural Knowledge refresh, which
     * skips planning and works in `repo` regardless of the Tread's binding.
     *
     * @generated from field: string mode = 7;
     */
    mode: string;
    /**
     * owner/name; required for mode "neural"
     *
     * @generated from field: string repo = 8;
     */
    repo: string;
    /**
     * Run without reading or writing the repository's Neural Knowledge. For measuring
     * the layer: the same task with and without it.
     *
     * @generated from field: bool skip_neural_knowledge = 9;
     */
    skipNeuralKnowledge: boolean;
    /**
     * For a run the platform starts on a team's behalf (a shift): the envelope in dollars.
     *
     * @generated from field: double envelope_usd = 10;
     */
    envelopeUsd: number;
    /**
     * The task this run works on (tank.task.v1), so the run moves it.
     *
     * @generated from field: string task_id = 11;
     */
    taskId: string;
    /**
     * Carry on from this run (the core's run id): Try again on a stuck task, or Not yet
     * after the run ended. The new run starts from its branch and checkpoints.
     *
     * @generated from field: string continue_run_id = 12;
     */
    continueRunId: string;
    /**
     * What a person said when sending the work back, verbatim.
     *
     * @generated from field: string note = 13;
     */
    note: string;
    /**
     * The preparation (PrepareRun) whose standby run this message takes over. The control
     * plane adopts that run instead of creating one: the run keeps its id and its warm
     * sandbox, `instructions` and the rest of this request fill in what was unknown while
     * the person was still typing, and Run.prepared is true. If the preparation has expired,
     * been cancelled or belongs to a different agent or thread, it is ignored and the run
     * starts cold; a stale preparation_id is never an error.
     *
     * @generated from field: string preparation_id = 14;
     */
    preparationId: string;
};
/**
 * Describes the message tank.agentctl.v1.StartRunRequest.
 * Use `create(StartRunRequestSchema)` to create a new message.
 */
export declare const StartRunRequestSchema: GenMessage<StartRunRequest>;
/**
 * @generated from message tank.agentctl.v1.StartRunResponse
 */
export type StartRunResponse = Message<"tank.agentctl.v1.StartRunResponse"> & {
    /**
     * @generated from field: tank.agent.v1.Run run = 1;
     */
    run?: Run;
    /**
     * The thread message posted the moment the run row exists, before the talker or planning.
     * Empty when the run did not post one (a Neural Knowledge refresh, a team shift).
     *
     * @generated from field: string ack_message_id = 2;
     */
    ackMessageId: string;
};
/**
 * Describes the message tank.agentctl.v1.StartRunResponse.
 * Use `create(StartRunResponseSchema)` to create a new message.
 */
export declare const StartRunResponseSchema: GenMessage<StartRunResponse>;
/**
 * PrepareRun starts a standby run for a draft that tags an agent: the real run row, its
 * sandbox provisioned and set up, doing nothing until StartRun adopts it. Called by the
 * api from PutDraft, never by a client. Idempotent per (workspace, channel, thread, agent,
 * requested_by): a second call while one is live returns it and extends its expiry.
 * Refused with no preparation when the run could not start anyway (free plan for a
 * premium-only agent, out of funds, no repository bound): the draft then shows no
 * preparation and the person's send takes the ordinary path with its ordinary refusal.
 *
 * @generated from message tank.agentctl.v1.PrepareRunRequest
 */
export type PrepareRunRequest = Message<"tank.agentctl.v1.PrepareRunRequest"> & {
    /**
     * @generated from field: string workspace_id = 1;
     */
    workspaceId: string;
    /**
     * @generated from field: string channel_id = 2;
     */
    channelId: string;
    /**
     * empty for a draft that starts a new thread
     *
     * @generated from field: string thread_root_id = 3;
     */
    threadRootId: string;
    /**
     * @generated from field: string agent_id = 4;
     */
    agentId: string;
    /**
     * @generated from field: string requested_by = 5;
     */
    requestedBy: string;
    /**
     * How long an unused preparation lives; 0 takes the server default (a few minutes).
     * The control plane caps it.
     *
     * @generated from field: int32 ttl_seconds = 6;
     */
    ttlSeconds: number;
};
/**
 * Describes the message tank.agentctl.v1.PrepareRunRequest.
 * Use `create(PrepareRunRequestSchema)` to create a new message.
 */
export declare const PrepareRunRequestSchema: GenMessage<PrepareRunRequest>;
/**
 * @generated from message tank.agentctl.v1.PrepareRunResponse
 */
export type PrepareRunResponse = Message<"tank.agentctl.v1.PrepareRunResponse"> & {
    /**
     * @generated from field: string preparation_id = 1;
     */
    preparationId: string;
    /**
     * @generated from field: tank.workspace.v1.PreparationState state = 2;
     */
    state: PreparationState;
    /**
     * @generated from field: google.protobuf.Timestamp expires_at = 3;
     */
    expiresAt?: Timestamp;
};
/**
 * Describes the message tank.agentctl.v1.PrepareRunResponse.
 * Use `create(PrepareRunResponseSchema)` to create a new message.
 */
export declare const PrepareRunResponseSchema: GenMessage<PrepareRunResponse>;
/**
 * CancelPreparation gives a standby run's sandbox back. `reason` is one of the
 * CANCELLED_* states (CANCELLED when unsure). Idempotent: an unknown, finished or already
 * adopted preparation answers with its current state and changes nothing.
 *
 * @generated from message tank.agentctl.v1.CancelPreparationRequest
 */
export type CancelPreparationRequest = Message<"tank.agentctl.v1.CancelPreparationRequest"> & {
    /**
     * @generated from field: string preparation_id = 1;
     */
    preparationId: string;
    /**
     * @generated from field: tank.workspace.v1.PreparationState reason = 2;
     */
    reason: PreparationState;
};
/**
 * Describes the message tank.agentctl.v1.CancelPreparationRequest.
 * Use `create(CancelPreparationRequestSchema)` to create a new message.
 */
export declare const CancelPreparationRequestSchema: GenMessage<CancelPreparationRequest>;
/**
 * @generated from message tank.agentctl.v1.CancelPreparationResponse
 */
export type CancelPreparationResponse = Message<"tank.agentctl.v1.CancelPreparationResponse"> & {
    /**
     * @generated from field: tank.workspace.v1.PreparationState state = 1;
     */
    state: PreparationState;
};
/**
 * Describes the message tank.agentctl.v1.CancelPreparationResponse.
 * Use `create(CancelPreparationResponseSchema)` to create a new message.
 */
export declare const CancelPreparationResponseSchema: GenMessage<CancelPreparationResponse>;
/**
 * @generated from message tank.agentctl.v1.StageReplyRequest
 */
export type StageReplyRequest = Message<"tank.agentctl.v1.StageReplyRequest"> & {
    /**
     * @generated from field: string workspace_id = 1;
     */
    workspaceId: string;
    /**
     * @generated from field: string channel_id = 2;
     */
    channelId: string;
    /**
     * empty for a draft that starts a new thread
     *
     * @generated from field: string thread_root_id = 3;
     */
    threadRootId: string;
    /**
     * @generated from field: string agent_id = 4;
     */
    agentId: string;
    /**
     * @generated from field: string requested_by = 5;
     */
    requestedBy: string;
    /**
     * The draft as it stands.
     *
     * @generated from field: string text = 6;
     */
    text: string;
};
/**
 * Describes the message tank.agentctl.v1.StageReplyRequest.
 * Use `create(StageReplyRequestSchema)` to create a new message.
 */
export declare const StageReplyRequestSchema: GenMessage<StageReplyRequest>;
/**
 * @generated from message tank.agentctl.v1.StageReplyResponse
 */
export type StageReplyResponse = Message<"tank.agentctl.v1.StageReplyResponse"> & {
    /**
     * A reply is being written ahead for this draft.
     *
     * @generated from field: bool staged = 1;
     */
    staged: boolean;
};
/**
 * Describes the message tank.agentctl.v1.StageReplyResponse.
 * Use `create(StageReplyResponseSchema)` to create a new message.
 */
export declare const StageReplyResponseSchema: GenMessage<StageReplyResponse>;
/**
 * @generated from message tank.agentctl.v1.GetRunRequest
 */
export type GetRunRequest = Message<"tank.agentctl.v1.GetRunRequest"> & {
    /**
     * @generated from field: string run_id = 1;
     */
    runId: string;
};
/**
 * Describes the message tank.agentctl.v1.GetRunRequest.
 * Use `create(GetRunRequestSchema)` to create a new message.
 */
export declare const GetRunRequestSchema: GenMessage<GetRunRequest>;
/**
 * @generated from message tank.agentctl.v1.GetRunReplayRequest
 */
export type GetRunReplayRequest = Message<"tank.agentctl.v1.GetRunReplayRequest"> & {
    /**
     * @generated from field: string workspace_id = 1;
     */
    workspaceId: string;
    /**
     * @generated from field: string board_id = 2;
     */
    boardId: string;
    /**
     * empty: the latest run on the bench
     *
     * @generated from field: string run_id = 3;
     */
    runId: string;
};
/**
 * Describes the message tank.agentctl.v1.GetRunReplayRequest.
 * Use `create(GetRunReplayRequestSchema)` to create a new message.
 */
export declare const GetRunReplayRequestSchema: GenMessage<GetRunReplayRequest>;
/**
 * @generated from message tank.agentctl.v1.GetRunReplayResponse
 */
export type GetRunReplayResponse = Message<"tank.agentctl.v1.GetRunReplayResponse"> & {
    /**
     * @generated from field: tank.board.v1.RunReplay replay = 1;
     */
    replay?: RunReplay;
};
/**
 * Describes the message tank.agentctl.v1.GetRunReplayResponse.
 * Use `create(GetRunReplayResponseSchema)` to create a new message.
 */
export declare const GetRunReplayResponseSchema: GenMessage<GetRunReplayResponse>;
/**
 * @generated from message tank.agentctl.v1.GetRunResponse
 */
export type GetRunResponse = Message<"tank.agentctl.v1.GetRunResponse"> & {
    /**
     * @generated from field: tank.agent.v1.Run run = 1;
     */
    run?: Run;
    /**
     * @generated from field: string sdk_session_id = 2;
     */
    sdkSessionId: string;
    /**
     * @generated from field: string head_sha = 3;
     */
    headSha: string;
    /**
     * @generated from field: repeated tank.agentctl.v1.Gate gates = 4;
     */
    gates: Gate[];
};
/**
 * Describes the message tank.agentctl.v1.GetRunResponse.
 * Use `create(GetRunResponseSchema)` to create a new message.
 */
export declare const GetRunResponseSchema: GenMessage<GetRunResponse>;
/**
 * @generated from message tank.agentctl.v1.Gate
 */
export type Gate = Message<"tank.agentctl.v1.Gate"> & {
    /**
     * @generated from field: string id = 1;
     */
    id: string;
    /**
     * @generated from field: tank.blocks.v1.GateKind kind = 2;
     */
    kind: GateKind;
    /**
     * @generated from field: string subject_hash = 3;
     */
    subjectHash: string;
    /**
     * @generated from field: repeated string required_approvers = 4;
     */
    requiredApprovers: string[];
    /**
     * @generated from field: int32 min_approvals = 5;
     */
    minApprovals: number;
    /**
     * @generated from field: google.protobuf.Timestamp expires_at = 6;
     */
    expiresAt?: Timestamp;
    /**
     * pending | approved | rejected | expired
     *
     * @generated from field: string decision = 7;
     */
    decision: string;
    /**
     * @generated from field: repeated tank.agentctl.v1.GateDecision decisions = 8;
     */
    decisions: GateDecision[];
};
/**
 * Describes the message tank.agentctl.v1.Gate.
 * Use `create(GateSchema)` to create a new message.
 */
export declare const GateSchema: GenMessage<Gate>;
/**
 * @generated from message tank.agentctl.v1.GateDecision
 */
export type GateDecision = Message<"tank.agentctl.v1.GateDecision"> & {
    /**
     * @generated from field: string user_id = 1;
     */
    userId: string;
    /**
     * @generated from field: string decision = 2;
     */
    decision: string;
    /**
     * @generated from field: string feedback = 3;
     */
    feedback: string;
    /**
     * @generated from field: google.protobuf.Timestamp at = 4;
     */
    at?: Timestamp;
};
/**
 * Describes the message tank.agentctl.v1.GateDecision.
 * Use `create(GateDecisionSchema)` to create a new message.
 */
export declare const GateDecisionSchema: GenMessage<GateDecision>;
/**
 * @generated from message tank.agentctl.v1.ListRunsRequest
 */
export type ListRunsRequest = Message<"tank.agentctl.v1.ListRunsRequest"> & {
    /**
     * @generated from field: string workspace_id = 1;
     */
    workspaceId: string;
    /**
     * @generated from field: string channel_id = 2;
     */
    channelId: string;
    /**
     * @generated from field: string thread_root_id = 3;
     */
    threadRootId: string;
    /**
     * @generated from field: int32 limit = 4;
     */
    limit: number;
};
/**
 * Describes the message tank.agentctl.v1.ListRunsRequest.
 * Use `create(ListRunsRequestSchema)` to create a new message.
 */
export declare const ListRunsRequestSchema: GenMessage<ListRunsRequest>;
/**
 * @generated from message tank.agentctl.v1.ListRunsResponse
 */
export type ListRunsResponse = Message<"tank.agentctl.v1.ListRunsResponse"> & {
    /**
     * @generated from field: repeated tank.agent.v1.Run runs = 1;
     */
    runs: Run[];
};
/**
 * Describes the message tank.agentctl.v1.ListRunsResponse.
 * Use `create(ListRunsResponseSchema)` to create a new message.
 */
export declare const ListRunsResponseSchema: GenMessage<ListRunsResponse>;
/**
 * @generated from message tank.agentctl.v1.DecideGateRequest
 */
export type DecideGateRequest = Message<"tank.agentctl.v1.DecideGateRequest"> & {
    /**
     * @generated from field: string run_id = 1;
     */
    runId: string;
    /**
     * @generated from field: string gate_id = 2;
     */
    gateId: string;
    /**
     * @generated from field: string user_id = 3;
     */
    userId: string;
    /**
     * approved | rejected
     *
     * @generated from field: string decision = 4;
     */
    decision: string;
    /**
     * @generated from field: string feedback = 5;
     */
    feedback: string;
};
/**
 * Describes the message tank.agentctl.v1.DecideGateRequest.
 * Use `create(DecideGateRequestSchema)` to create a new message.
 */
export declare const DecideGateRequestSchema: GenMessage<DecideGateRequest>;
/**
 * @generated from message tank.agentctl.v1.DecideGateResponse
 */
export type DecideGateResponse = Message<"tank.agentctl.v1.DecideGateResponse"> & {
    /**
     * @generated from field: tank.agentctl.v1.Gate gate = 1;
     */
    gate?: Gate;
};
/**
 * Describes the message tank.agentctl.v1.DecideGateResponse.
 * Use `create(DecideGateResponseSchema)` to create a new message.
 */
export declare const DecideGateResponseSchema: GenMessage<DecideGateResponse>;
/**
 * @generated from message tank.agentctl.v1.SteerRunRequest
 */
export type SteerRunRequest = Message<"tank.agentctl.v1.SteerRunRequest"> & {
    /**
     * @generated from field: string run_id = 1;
     */
    runId: string;
    /**
     * @generated from field: string user_id = 2;
     */
    userId: string;
    /**
     * @generated from field: string text = 3;
     */
    text: string;
};
/**
 * Describes the message tank.agentctl.v1.SteerRunRequest.
 * Use `create(SteerRunRequestSchema)` to create a new message.
 */
export declare const SteerRunRequestSchema: GenMessage<SteerRunRequest>;
/**
 * @generated from message tank.agentctl.v1.SteerRunResponse
 */
export type SteerRunResponse = Message<"tank.agentctl.v1.SteerRunResponse"> & {};
/**
 * Describes the message tank.agentctl.v1.SteerRunResponse.
 * Use `create(SteerRunResponseSchema)` to create a new message.
 */
export declare const SteerRunResponseSchema: GenMessage<SteerRunResponse>;
/**
 * @generated from message tank.agentctl.v1.CancelRunRequest
 */
export type CancelRunRequest = Message<"tank.agentctl.v1.CancelRunRequest"> & {
    /**
     * @generated from field: string run_id = 1;
     */
    runId: string;
    /**
     * @generated from field: string user_id = 2;
     */
    userId: string;
    /**
     * @generated from field: string reason = 3;
     */
    reason: string;
};
/**
 * Describes the message tank.agentctl.v1.CancelRunRequest.
 * Use `create(CancelRunRequestSchema)` to create a new message.
 */
export declare const CancelRunRequestSchema: GenMessage<CancelRunRequest>;
/**
 * @generated from message tank.agentctl.v1.CancelRunResponse
 */
export type CancelRunResponse = Message<"tank.agentctl.v1.CancelRunResponse"> & {};
/**
 * Describes the message tank.agentctl.v1.CancelRunResponse.
 * Use `create(CancelRunResponseSchema)` to create a new message.
 */
export declare const CancelRunResponseSchema: GenMessage<CancelRunResponse>;
/**
 * @generated from message tank.agentctl.v1.ListRunEventsRequest
 */
export type ListRunEventsRequest = Message<"tank.agentctl.v1.ListRunEventsRequest"> & {
    /**
     * @generated from field: string run_id = 1;
     */
    runId: string;
    /**
     * @generated from field: int64 after_seq = 2;
     */
    afterSeq: bigint;
    /**
     * @generated from field: int32 limit = 3;
     */
    limit: number;
};
/**
 * Describes the message tank.agentctl.v1.ListRunEventsRequest.
 * Use `create(ListRunEventsRequestSchema)` to create a new message.
 */
export declare const ListRunEventsRequestSchema: GenMessage<ListRunEventsRequest>;
/**
 * @generated from message tank.agentctl.v1.ListRunEventsResponse
 */
export type ListRunEventsResponse = Message<"tank.agentctl.v1.ListRunEventsResponse"> & {
    /**
     * @generated from field: repeated tank.agentctl.v1.RunEvent events = 1;
     */
    events: RunEvent[];
    /**
     * @generated from field: bool has_more = 2;
     */
    hasMore: boolean;
};
/**
 * Describes the message tank.agentctl.v1.ListRunEventsResponse.
 * Use `create(ListRunEventsResponseSchema)` to create a new message.
 */
export declare const ListRunEventsResponseSchema: GenMessage<ListRunEventsResponse>;
/**
 * Refresh a repository's Neural Knowledge: the control plane finds a Tread in the
 * workspace with access to the repository, keeps one standing thread per repository
 * for the refreshes, and starts a neural run there. Idempotent while one is active.
 *
 * @generated from message tank.agentctl.v1.RefreshNeuralKnowledgeRequest
 */
export type RefreshNeuralKnowledgeRequest = Message<"tank.agentctl.v1.RefreshNeuralKnowledgeRequest"> & {
    /**
     * @generated from field: string workspace_id = 1;
     */
    workspaceId: string;
    /**
     * owner/name
     *
     * @generated from field: string repo = 2;
     */
    repo: string;
    /**
     * user id; empty means the platform (a push)
     *
     * @generated from field: string requested_by = 3;
     */
    requestedBy: string;
};
/**
 * Describes the message tank.agentctl.v1.RefreshNeuralKnowledgeRequest.
 * Use `create(RefreshNeuralKnowledgeRequestSchema)` to create a new message.
 */
export declare const RefreshNeuralKnowledgeRequestSchema: GenMessage<RefreshNeuralKnowledgeRequest>;
/**
 * @generated from message tank.agentctl.v1.RefreshNeuralKnowledgeResponse
 */
export type RefreshNeuralKnowledgeResponse = Message<"tank.agentctl.v1.RefreshNeuralKnowledgeResponse"> & {
    /**
     * @generated from field: string channel_id = 1;
     */
    channelId: string;
    /**
     * @generated from field: string thread_root_id = 2;
     */
    threadRootId: string;
    /**
     * false when a refresh was already running for this repository
     *
     * @generated from field: bool started = 3;
     */
    started: boolean;
};
/**
 * Describes the message tank.agentctl.v1.RefreshNeuralKnowledgeResponse.
 * Use `create(RefreshNeuralKnowledgeResponseSchema)` to create a new message.
 */
export declare const RefreshNeuralKnowledgeResponseSchema: GenMessage<RefreshNeuralKnowledgeResponse>;
/**
 * Opens a thread in a Tread as the workspace's agent and returns its root. Used by
 * the platform when it needs a thread of its own: a measurement run, a refresh.
 *
 * @generated from message tank.agentctl.v1.OpenThreadRequest
 */
export type OpenThreadRequest = Message<"tank.agentctl.v1.OpenThreadRequest"> & {
    /**
     * @generated from field: string workspace_id = 1;
     */
    workspaceId: string;
    /**
     * @generated from field: string channel_id = 2;
     */
    channelId: string;
    /**
     * @generated from field: string text = 3;
     */
    text: string;
};
/**
 * Describes the message tank.agentctl.v1.OpenThreadRequest.
 * Use `create(OpenThreadRequestSchema)` to create a new message.
 */
export declare const OpenThreadRequestSchema: GenMessage<OpenThreadRequest>;
/**
 * @generated from message tank.agentctl.v1.OpenThreadResponse
 */
export type OpenThreadResponse = Message<"tank.agentctl.v1.OpenThreadResponse"> & {
    /**
     * @generated from field: string thread_root_id = 1;
     */
    threadRootId: string;
};
/**
 * Describes the message tank.agentctl.v1.OpenThreadResponse.
 * Use `create(OpenThreadResponseSchema)` to create a new message.
 */
export declare const OpenThreadResponseSchema: GenMessage<OpenThreadResponse>;
/**
 * The control plane composes the workflow file itself: only it can see the repository,
 * so only it knows which workflows the file should run after and what the default
 * branch is called. api passes the things only api knows — where TANK answers, which
 * workspace is reporting, and the name of the secret holding the token.
 *
 * @generated from message tank.agentctl.v1.SetUpPreviewWorkflowRequest
 */
export type SetUpPreviewWorkflowRequest = Message<"tank.agentctl.v1.SetUpPreviewWorkflowRequest"> & {
    /**
     * @generated from field: string workspace_id = 1;
     */
    workspaceId: string;
    /**
     * owner/name each
     *
     * @generated from field: repeated string repos = 2;
     */
    repos: string[];
    /**
     * empty = each repository's own default branch
     *
     * @generated from field: string base_branch = 3;
     */
    baseBranch: string;
    /**
     * the TANK origin their CI posts to, e.g. https://api.tank.chat
     *
     * @generated from field: string api_url = 4;
     */
    apiUrl: string;
    /**
     * the repository secret holding the TANK token
     *
     * @generated from field: string secret_name = 5;
     */
    secretName: string;
    /**
     * head branch to push to; empty = tank/preview-reporting
     *
     * @generated from field: string branch = 6;
     */
    branch: string;
};
/**
 * Describes the message tank.agentctl.v1.SetUpPreviewWorkflowRequest.
 * Use `create(SetUpPreviewWorkflowRequestSchema)` to create a new message.
 */
export declare const SetUpPreviewWorkflowRequestSchema: GenMessage<SetUpPreviewWorkflowRequest>;
/**
 * @generated from message tank.agentctl.v1.PreviewWorkflowResult
 */
export type PreviewWorkflowResult = Message<"tank.agentctl.v1.PreviewWorkflowResult"> & {
    /**
     * @generated from field: string repo = 1;
     */
    repo: string;
    /**
     * opened | already_open | refused
     *
     * @generated from field: string status = 2;
     */
    status: string;
    /**
     * @generated from field: string pull_request_url = 3;
     */
    pullRequestUrl: string;
    /**
     * @generated from field: string branch = 4;
     */
    branch: string;
    /**
     * @generated from field: string base_branch = 5;
     */
    baseBranch: string;
    /**
     * @generated from field: string workflow_path = 6;
     */
    workflowPath: string;
    /**
     * why it was refused, in a sentence; empty otherwise
     *
     * @generated from field: string reason = 7;
     */
    reason: string;
};
/**
 * Describes the message tank.agentctl.v1.PreviewWorkflowResult.
 * Use `create(PreviewWorkflowResultSchema)` to create a new message.
 */
export declare const PreviewWorkflowResultSchema: GenMessage<PreviewWorkflowResult>;
/**
 * @generated from message tank.agentctl.v1.SetUpPreviewWorkflowResponse
 */
export type SetUpPreviewWorkflowResponse = Message<"tank.agentctl.v1.SetUpPreviewWorkflowResponse"> & {
    /**
     * @generated from field: repeated tank.agentctl.v1.PreviewWorkflowResult results = 1;
     */
    results: PreviewWorkflowResult[];
};
/**
 * Describes the message tank.agentctl.v1.SetUpPreviewWorkflowResponse.
 * Use `create(SetUpPreviewWorkflowResponseSchema)` to create a new message.
 */
export declare const SetUpPreviewWorkflowResponseSchema: GenMessage<SetUpPreviewWorkflowResponse>;
/**
 * @generated from message tank.agentctl.v1.RegisterDeploymentRequest
 */
export type RegisterDeploymentRequest = Message<"tank.agentctl.v1.RegisterDeploymentRequest"> & {
    /**
     * @generated from field: string workspace_id = 1;
     */
    workspaceId: string;
    /**
     * <slug>.tank.chat
     *
     * @generated from field: string slug = 2;
     */
    slug: string;
    /**
     * owner/name the images come from
     *
     * @generated from field: string repo = 3;
     */
    repo: string;
    /**
     * @generated from field: string description = 4;
     */
    description: string;
};
/**
 * Describes the message tank.agentctl.v1.RegisterDeploymentRequest.
 * Use `create(RegisterDeploymentRequestSchema)` to create a new message.
 */
export declare const RegisterDeploymentRequestSchema: GenMessage<RegisterDeploymentRequest>;
/**
 * @generated from message tank.agentctl.v1.RegisterDeploymentResponse
 */
export type RegisterDeploymentResponse = Message<"tank.agentctl.v1.RegisterDeploymentResponse"> & {
    /**
     * @generated from field: string url = 1;
     */
    url: string;
};
/**
 * Describes the message tank.agentctl.v1.RegisterDeploymentResponse.
 * Use `create(RegisterDeploymentResponseSchema)` to create a new message.
 */
export declare const RegisterDeploymentResponseSchema: GenMessage<RegisterDeploymentResponse>;
/**
 * @generated from message tank.agentctl.v1.GetDeploymentRequest
 */
export type GetDeploymentRequest = Message<"tank.agentctl.v1.GetDeploymentRequest"> & {
    /**
     * @generated from field: string slug = 1;
     */
    slug: string;
};
/**
 * Describes the message tank.agentctl.v1.GetDeploymentRequest.
 * Use `create(GetDeploymentRequestSchema)` to create a new message.
 */
export declare const GetDeploymentRequestSchema: GenMessage<GetDeploymentRequest>;
/**
 * One process of a product: a service, a worker, a schedule or a job.
 *
 * @generated from message tank.agentctl.v1.ProductProcess
 */
export type ProductProcess = Message<"tank.agentctl.v1.ProductProcess"> & {
    /**
     * @generated from field: string name = 1;
     */
    name: string;
    /**
     * service | worker | cron | job
     *
     * @generated from field: string kind = 2;
     */
    kind: string;
    /**
     * s | m | l | xl | 2xl
     *
     * @generated from field: string size = 3;
     */
    size: string;
    /**
     * @generated from field: string cpu = 4;
     */
    cpu: string;
    /**
     * @generated from field: string memory = 5;
     */
    memory: string;
    /**
     * @generated from field: int32 port = 6;
     */
    port: number;
    /**
     * served at <slug>.tank.chat (web)
     *
     * @generated from field: bool public = 7;
     */
    public: boolean;
    /**
     * @generated from field: int32 min = 8;
     */
    min: number;
    /**
     * @generated from field: int32 max = 9;
     */
    max: number;
    /**
     * @generated from field: string schedule = 10;
     */
    schedule: string;
    /**
     * @generated from field: int32 timeout_seconds = 11;
     */
    timeoutSeconds: number;
    /**
     * @generated from field: repeated string command = 12;
     */
    command: string[];
    /**
     * web's data volume, "20Gi"
     *
     * @generated from field: string volume = 13;
     */
    volume: string;
    /**
     * working disk at /scratch for a worker, schedule or job
     *
     * @generated from field: int32 scratch_gi = 14;
     */
    scratchGi: number;
};
/**
 * Describes the message tank.agentctl.v1.ProductProcess.
 * Use `create(ProductProcessSchema)` to create a new message.
 */
export declare const ProductProcessSchema: GenMessage<ProductProcess>;
/**
 * What else a product is made of besides its processes.
 *
 * @generated from message tank.agentctl.v1.ProductParts
 */
export type ProductParts = Message<"tank.agentctl.v1.ProductParts"> & {
    /**
     * @generated from field: repeated tank.agentctl.v1.ProductDatabase databases = 1;
     */
    databases: ProductDatabase[];
    /**
     * empty: no cache
     *
     * @generated from field: string cache_size = 2;
     */
    cacheSize: string;
    /**
     * @generated from field: repeated string buckets = 3;
     */
    buckets: string[];
    /**
     * @generated from field: repeated string datasets = 4;
     */
    datasets: string[];
    /**
     * every dataset TANK's library offers
     *
     * @generated from field: repeated string library = 5;
     */
    library: string[];
};
/**
 * Describes the message tank.agentctl.v1.ProductParts.
 * Use `create(ProductPartsSchema)` to create a new message.
 */
export declare const ProductPartsSchema: GenMessage<ProductParts>;
/**
 * @generated from message tank.agentctl.v1.ProductDatabase
 */
export type ProductDatabase = Message<"tank.agentctl.v1.ProductDatabase"> & {
    /**
     * @generated from field: string name = 1;
     */
    name: string;
    /**
     * @generated from field: string size = 2;
     */
    size: string;
    /**
     * "20Gi"
     *
     * @generated from field: string storage = 3;
     */
    storage: string;
    /**
     * @generated from field: repeated string extensions = 4;
     */
    extensions: string[];
};
/**
 * Describes the message tank.agentctl.v1.ProductDatabase.
 * Use `create(ProductDatabaseSchema)` to create a new message.
 */
export declare const ProductDatabaseSchema: GenMessage<ProductDatabase>;
/**
 * One change to tank.yaml from hosting settings. kind and name say what it is about.
 *
 * @generated from message tank.agentctl.v1.ProductSpecChange
 */
export type ProductSpecChange = Message<"tank.agentctl.v1.ProductSpecChange"> & {
    /**
     * service | worker | cron | job | database | cache | bucket | dataset | env
     *
     * @generated from field: string kind = 1;
     */
    kind: string;
    /**
     * empty for cache
     *
     * @generated from field: string name = 2;
     */
    name: string;
    /**
     * @generated from field: bool remove = 3;
     */
    remove: boolean;
    /**
     * empty leaves it
     *
     * @generated from field: string size = 4;
     */
    size: string;
    /**
     * 0 leaves it
     *
     * @generated from field: int32 min = 5;
     */
    min: number;
    /**
     * @generated from field: int32 max = 6;
     */
    max: number;
    /**
     * @generated from field: string schedule = 7;
     */
    schedule: string;
    /**
     * a database's storage, or web's /data volume: "40Gi"
     *
     * @generated from field: string storage = 8;
     */
    storage: string;
    /**
     * @generated from field: repeated string extensions = 9;
     */
    extensions: string[];
    /**
     * @generated from field: repeated string command = 10;
     */
    command: string[];
    /**
     * "50Gi"; "0" removes it
     *
     * @generated from field: string scratch = 11;
     */
    scratch: string;
    /**
     * @generated from field: string timeout = 12;
     */
    timeout: string;
    /**
     * env
     *
     * @generated from field: string value = 13;
     */
    value: string;
};
/**
 * Describes the message tank.agentctl.v1.ProductSpecChange.
 * Use `create(ProductSpecChangeSchema)` to create a new message.
 */
export declare const ProductSpecChangeSchema: GenMessage<ProductSpecChange>;
/**
 * @generated from message tank.agentctl.v1.PreviewProductSpecRequest
 */
export type PreviewProductSpecRequest = Message<"tank.agentctl.v1.PreviewProductSpecRequest"> & {
    /**
     * @generated from field: string slug = 1;
     */
    slug: string;
    /**
     * @generated from oneof tank.agentctl.v1.PreviewProductSpecRequest.edit
     */
    edit: {
        /**
         * @generated from field: tank.agentctl.v1.ProductSpecChange change = 2;
         */
        value: ProductSpecChange;
        case: "change";
    } | {
        /**
         * the whole tank.yaml
         *
         * @generated from field: string text = 3;
         */
        value: string;
        case: "text";
    } | {
        case: undefined;
        value?: undefined;
    };
};
/**
 * Describes the message tank.agentctl.v1.PreviewProductSpecRequest.
 * Use `create(PreviewProductSpecRequestSchema)` to create a new message.
 */
export declare const PreviewProductSpecRequestSchema: GenMessage<PreviewProductSpecRequest>;
/**
 * @generated from message tank.agentctl.v1.PreviewProductSpecResponse
 */
export type PreviewProductSpecResponse = Message<"tank.agentctl.v1.PreviewProductSpecResponse"> & {
    /**
     * tank.yaml as it would be
     *
     * @generated from field: string text = 1;
     */
    text: string;
    /**
     * what the running build costs
     *
     * @generated from field: tank.agentctl.v1.ProductCost before = 2;
     */
    before?: ProductCost;
    /**
     * @generated from field: tank.agentctl.v1.ProductCost after = 3;
     */
    after?: ProductCost;
    /**
     * non-empty: the change cannot be made as it is
     *
     * @generated from field: repeated string problems = 4;
     */
    problems: string[];
};
/**
 * Describes the message tank.agentctl.v1.PreviewProductSpecResponse.
 * Use `create(PreviewProductSpecResponseSchema)` to create a new message.
 */
export declare const PreviewProductSpecResponseSchema: GenMessage<PreviewProductSpecResponse>;
/**
 * @generated from message tank.agentctl.v1.ApplyProductSpecRequest
 */
export type ApplyProductSpecRequest = Message<"tank.agentctl.v1.ApplyProductSpecRequest"> & {
    /**
     * @generated from field: string slug = 1;
     */
    slug: string;
    /**
     * @generated from oneof tank.agentctl.v1.ApplyProductSpecRequest.edit
     */
    edit: {
        /**
         * @generated from field: tank.agentctl.v1.ProductSpecChange change = 2;
         */
        value: ProductSpecChange;
        case: "change";
    } | {
        /**
         * @generated from field: string text = 3;
         */
        value: string;
        case: "text";
    } | {
        case: undefined;
        value?: undefined;
    };
    /**
     * @generated from field: string author_name = 4;
     */
    authorName: string;
    /**
     * @generated from field: string author_email = 5;
     */
    authorEmail: string;
    /**
     * The monthly total an owner saw and accepted. A change that costs more lands at once
     * when this equals its estimate; otherwise it waits for an owner like any build.
     *
     * @generated from field: int64 accepted_total_cents = 6;
     */
    acceptedTotalCents: bigint;
    /**
     * @generated from field: string accepted_by = 7;
     */
    acceptedBy: string;
};
/**
 * Describes the message tank.agentctl.v1.ApplyProductSpecRequest.
 * Use `create(ApplyProductSpecRequestSchema)` to create a new message.
 */
export declare const ApplyProductSpecRequestSchema: GenMessage<ApplyProductSpecRequest>;
/**
 * @generated from message tank.agentctl.v1.ApplyProductSpecResponse
 */
export type ApplyProductSpecResponse = Message<"tank.agentctl.v1.ApplyProductSpecResponse"> & {
    /**
     * @generated from field: string commit_sha = 1;
     */
    commitSha: string;
    /**
     * @generated from field: tank.agentctl.v1.ProductCost estimate = 2;
     */
    estimate?: ProductCost;
    /**
     * false: held, see GetProductSpec's pending
     *
     * @generated from field: bool live = 3;
     */
    live: boolean;
};
/**
 * Describes the message tank.agentctl.v1.ApplyProductSpecResponse.
 * Use `create(ApplyProductSpecResponseSchema)` to create a new message.
 */
export declare const ApplyProductSpecResponseSchema: GenMessage<ApplyProductSpecResponse>;
/**
 * @generated from message tank.agentctl.v1.GetProductSpecTextRequest
 */
export type GetProductSpecTextRequest = Message<"tank.agentctl.v1.GetProductSpecTextRequest"> & {
    /**
     * @generated from field: string slug = 1;
     */
    slug: string;
};
/**
 * Describes the message tank.agentctl.v1.GetProductSpecTextRequest.
 * Use `create(GetProductSpecTextRequestSchema)` to create a new message.
 */
export declare const GetProductSpecTextRequestSchema: GenMessage<GetProductSpecTextRequest>;
/**
 * @generated from message tank.agentctl.v1.GetProductSpecTextResponse
 */
export type GetProductSpecTextResponse = Message<"tank.agentctl.v1.GetProductSpecTextResponse"> & {
    /**
     * empty: the product has no tank.yaml yet
     *
     * @generated from field: string text = 1;
     */
    text: string;
};
/**
 * Describes the message tank.agentctl.v1.GetProductSpecTextResponse.
 * Use `create(GetProductSpecTextResponseSchema)` to create a new message.
 */
export declare const GetProductSpecTextResponseSchema: GenMessage<GetProductSpecTextResponse>;
/**
 * @generated from message tank.agentctl.v1.ProductCost
 */
export type ProductCost = Message<"tank.agentctl.v1.ProductCost"> & {
    /**
     * @generated from field: int64 base_cents = 1;
     */
    baseCents: bigint;
    /**
     * @generated from field: int64 overage_cents = 2;
     */
    overageCents: bigint;
    /**
     * @generated from field: repeated string lines = 3;
     */
    lines: string[];
};
/**
 * Describes the message tank.agentctl.v1.ProductCost.
 * Use `create(ProductCostSchema)` to create a new message.
 */
export declare const ProductCostSchema: GenMessage<ProductCost>;
/**
 * @generated from message tank.agentctl.v1.PendingBuild
 */
export type PendingBuild = Message<"tank.agentctl.v1.PendingBuild"> & {
    /**
     * @generated from field: string sha = 1;
     */
    sha: string;
    /**
     * spec | cost
     *
     * @generated from field: string reason = 2;
     */
    reason: string;
    /**
     * @generated from field: repeated string problems = 3;
     */
    problems: string[];
    /**
     * @generated from field: tank.agentctl.v1.ProductCost estimate = 4;
     */
    estimate?: ProductCost;
    /**
     * RFC 3339
     *
     * @generated from field: string at = 5;
     */
    at: string;
    /**
     * @generated from field: repeated tank.agentctl.v1.ProductProcess processes = 6;
     */
    processes: ProductProcess[];
};
/**
 * Describes the message tank.agentctl.v1.PendingBuild.
 * Use `create(PendingBuildSchema)` to create a new message.
 */
export declare const PendingBuildSchema: GenMessage<PendingBuild>;
/**
 * @generated from message tank.agentctl.v1.ProcessState
 */
export type ProcessState = Message<"tank.agentctl.v1.ProcessState"> & {
    /**
     * @generated from field: string name = 1;
     */
    name: string;
    /**
     * @generated from field: string kind = 2;
     */
    kind: string;
    /**
     * @generated from field: int32 desired = 3;
     */
    desired: number;
    /**
     * @generated from field: int32 ready = 4;
     */
    ready: number;
    /**
     * a paused schedule
     *
     * @generated from field: bool suspended = 5;
     */
    suspended: boolean;
    /**
     * RFC 3339, schedules and jobs
     *
     * @generated from field: string last_run_at = 6;
     */
    lastRunAt: string;
    /**
     * succeeded | failed | running
     *
     * @generated from field: string last_run_result = 7;
     */
    lastRunResult: string;
};
/**
 * Describes the message tank.agentctl.v1.ProcessState.
 * Use `create(ProcessStateSchema)` to create a new message.
 */
export declare const ProcessStateSchema: GenMessage<ProcessState>;
/**
 * @generated from message tank.agentctl.v1.JobRun
 */
export type JobRun = Message<"tank.agentctl.v1.JobRun"> & {
    /**
     * @generated from field: string job = 1;
     */
    job: string;
    /**
     * @generated from field: string id = 2;
     */
    id: string;
};
/**
 * Describes the message tank.agentctl.v1.JobRun.
 * Use `create(JobRunSchema)` to create a new message.
 */
export declare const JobRunSchema: GenMessage<JobRun>;
/**
 * @generated from message tank.agentctl.v1.ProductChange
 */
export type ProductChange = Message<"tank.agentctl.v1.ProductChange"> & {
    /**
     * the GitOps commit
     *
     * @generated from field: string sha = 1;
     */
    sha: string;
    /**
     * @generated from field: string message = 2;
     */
    message: string;
    /**
     * RFC 3339
     *
     * @generated from field: string at = 3;
     */
    at: string;
    /**
     * the build the product ran after it, when it changed
     *
     * @generated from field: string image_tag = 4;
     */
    imageTag: string;
};
/**
 * Describes the message tank.agentctl.v1.ProductChange.
 * Use `create(ProductChangeSchema)` to create a new message.
 */
export declare const ProductChangeSchema: GenMessage<ProductChange>;
/**
 * @generated from message tank.agentctl.v1.ValidateSpecRequest
 */
export type ValidateSpecRequest = Message<"tank.agentctl.v1.ValidateSpecRequest"> & {
    /**
     * @generated from field: string tank_yaml = 1;
     */
    tankYaml: string;
};
/**
 * Describes the message tank.agentctl.v1.ValidateSpecRequest.
 * Use `create(ValidateSpecRequestSchema)` to create a new message.
 */
export declare const ValidateSpecRequestSchema: GenMessage<ValidateSpecRequest>;
/**
 * @generated from message tank.agentctl.v1.ValidateSpecResponse
 */
export type ValidateSpecResponse = Message<"tank.agentctl.v1.ValidateSpecResponse"> & {
    /**
     * @generated from field: bool ok = 1;
     */
    ok: boolean;
    /**
     * @generated from field: repeated string problems = 2;
     */
    problems: string[];
    /**
     * @generated from field: tank.agentctl.v1.ProductCost estimate = 3;
     */
    estimate?: ProductCost;
    /**
     * @generated from field: repeated tank.agentctl.v1.ProductProcess processes = 4;
     */
    processes: ProductProcess[];
};
/**
 * Describes the message tank.agentctl.v1.ValidateSpecResponse.
 * Use `create(ValidateSpecResponseSchema)` to create a new message.
 */
export declare const ValidateSpecResponseSchema: GenMessage<ValidateSpecResponse>;
/**
 * @generated from message tank.agentctl.v1.GetProductSpecRequest
 */
export type GetProductSpecRequest = Message<"tank.agentctl.v1.GetProductSpecRequest"> & {
    /**
     * @generated from field: string slug = 1;
     */
    slug: string;
};
/**
 * Describes the message tank.agentctl.v1.GetProductSpecRequest.
 * Use `create(GetProductSpecRequestSchema)` to create a new message.
 */
export declare const GetProductSpecRequestSchema: GenMessage<GetProductSpecRequest>;
/**
 * @generated from message tank.agentctl.v1.GetProductSpecResponse
 */
export type GetProductSpecResponse = Message<"tank.agentctl.v1.GetProductSpecResponse"> & {
    /**
     * empty: the single web process of a product with no tank.yaml
     *
     * @generated from field: repeated tank.agentctl.v1.ProductProcess processes = 1;
     */
    processes: ProductProcess[];
    /**
     * @generated from field: tank.agentctl.v1.ProductCost estimate = 2;
     */
    estimate?: ProductCost;
    /**
     * @generated from field: tank.agentctl.v1.PendingBuild pending = 3;
     */
    pending?: PendingBuild;
    /**
     * @generated from field: string restarted_at = 4;
     */
    restartedAt: string;
    /**
     * @generated from field: repeated string paused = 5;
     */
    paused: string[];
    /**
     * @generated from field: repeated tank.agentctl.v1.JobRun runs = 6;
     */
    runs: JobRun[];
    /**
     * @generated from field: repeated string env_keys = 7;
     */
    envKeys: string[];
    /**
     * @generated from field: repeated string secrets = 8;
     */
    secrets: string[];
    /**
     * open pull requests' previews
     *
     * @generated from field: repeated tank.agentctl.v1.ProductPreview previews = 9;
     */
    previews: ProductPreview[];
    /**
     * the declared secrets that have a value
     *
     * @generated from field: repeated string secrets_set = 10;
     */
    secretsSet: string[];
    /**
     * @generated from field: tank.agentctl.v1.ProductParts parts = 11;
     */
    parts?: ProductParts;
};
/**
 * Describes the message tank.agentctl.v1.GetProductSpecResponse.
 * Use `create(GetProductSpecResponseSchema)` to create a new message.
 */
export declare const GetProductSpecResponseSchema: GenMessage<GetProductSpecResponse>;
/**
 * @generated from message tank.agentctl.v1.ProductPreview
 */
export type ProductPreview = Message<"tank.agentctl.v1.ProductPreview"> & {
    /**
     * @generated from field: int32 pull_request = 1;
     */
    pullRequest: number;
    /**
     * @generated from field: string url = 2;
     */
    url: string;
    /**
     * @generated from field: string image_tag = 3;
     */
    imageTag: string;
    /**
     * RFC 3339
     *
     * @generated from field: string expires_at = 4;
     */
    expiresAt: string;
};
/**
 * Describes the message tank.agentctl.v1.ProductPreview.
 * Use `create(ProductPreviewSchema)` to create a new message.
 */
export declare const ProductPreviewSchema: GenMessage<ProductPreview>;
/**
 * @generated from message tank.agentctl.v1.ApproveProductBuildRequest
 */
export type ApproveProductBuildRequest = Message<"tank.agentctl.v1.ApproveProductBuildRequest"> & {
    /**
     * @generated from field: string slug = 1;
     */
    slug: string;
    /**
     * @generated from field: string sha = 2;
     */
    sha: string;
    /**
     * who, for the commit message
     *
     * @generated from field: string by = 3;
     */
    by: string;
};
/**
 * Describes the message tank.agentctl.v1.ApproveProductBuildRequest.
 * Use `create(ApproveProductBuildRequestSchema)` to create a new message.
 */
export declare const ApproveProductBuildRequestSchema: GenMessage<ApproveProductBuildRequest>;
/**
 * @generated from message tank.agentctl.v1.ApproveProductBuildResponse
 */
export type ApproveProductBuildResponse = Message<"tank.agentctl.v1.ApproveProductBuildResponse"> & {};
/**
 * Describes the message tank.agentctl.v1.ApproveProductBuildResponse.
 * Use `create(ApproveProductBuildResponseSchema)` to create a new message.
 */
export declare const ApproveProductBuildResponseSchema: GenMessage<ApproveProductBuildResponse>;
/**
 * @generated from message tank.agentctl.v1.OperateProductRequest
 */
export type OperateProductRequest = Message<"tank.agentctl.v1.OperateProductRequest"> & {
    /**
     * @generated from field: string slug = 1;
     */
    slug: string;
    /**
     * restart | pause | resume | run
     *
     * @generated from field: string action = 2;
     */
    action: string;
    /**
     * the schedule or job; empty for restart
     *
     * @generated from field: string process = 3;
     */
    process: string;
    /**
     * @generated from field: string by = 4;
     */
    by: string;
};
/**
 * Describes the message tank.agentctl.v1.OperateProductRequest.
 * Use `create(OperateProductRequestSchema)` to create a new message.
 */
export declare const OperateProductRequestSchema: GenMessage<OperateProductRequest>;
/**
 * @generated from message tank.agentctl.v1.OperateProductResponse
 */
export type OperateProductResponse = Message<"tank.agentctl.v1.OperateProductResponse"> & {
    /**
     * @generated from field: string run_id = 1;
     */
    runId: string;
};
/**
 * Describes the message tank.agentctl.v1.OperateProductResponse.
 * Use `create(OperateProductResponseSchema)` to create a new message.
 */
export declare const OperateProductResponseSchema: GenMessage<OperateProductResponse>;
/**
 * @generated from message tank.agentctl.v1.ListProductChangesRequest
 */
export type ListProductChangesRequest = Message<"tank.agentctl.v1.ListProductChangesRequest"> & {
    /**
     * @generated from field: string slug = 1;
     */
    slug: string;
    /**
     * 0 = 30, at most 100
     *
     * @generated from field: int32 limit = 2;
     */
    limit: number;
};
/**
 * Describes the message tank.agentctl.v1.ListProductChangesRequest.
 * Use `create(ListProductChangesRequestSchema)` to create a new message.
 */
export declare const ListProductChangesRequestSchema: GenMessage<ListProductChangesRequest>;
/**
 * @generated from message tank.agentctl.v1.ListProductChangesResponse
 */
export type ListProductChangesResponse = Message<"tank.agentctl.v1.ListProductChangesResponse"> & {
    /**
     * @generated from field: repeated tank.agentctl.v1.ProductChange changes = 1;
     */
    changes: ProductChange[];
};
/**
 * Describes the message tank.agentctl.v1.ListProductChangesResponse.
 * Use `create(ListProductChangesResponseSchema)` to create a new message.
 */
export declare const ListProductChangesResponseSchema: GenMessage<ListProductChangesResponse>;
/**
 * @generated from message tank.agentctl.v1.RollbackProductRequest
 */
export type RollbackProductRequest = Message<"tank.agentctl.v1.RollbackProductRequest"> & {
    /**
     * @generated from field: string slug = 1;
     */
    slug: string;
    /**
     * the build (product repository commit) to put back
     *
     * @generated from field: string sha = 2;
     */
    sha: string;
    /**
     * @generated from field: string by = 3;
     */
    by: string;
};
/**
 * Describes the message tank.agentctl.v1.RollbackProductRequest.
 * Use `create(RollbackProductRequestSchema)` to create a new message.
 */
export declare const RollbackProductRequestSchema: GenMessage<RollbackProductRequest>;
/**
 * @generated from message tank.agentctl.v1.RollbackProductResponse
 */
export type RollbackProductResponse = Message<"tank.agentctl.v1.RollbackProductResponse"> & {
    /**
     * @generated from field: bool applied = 1;
     */
    applied: boolean;
    /**
     * spec | cost when it waits instead
     *
     * @generated from field: string reason = 2;
     */
    reason: string;
    /**
     * @generated from field: repeated string problems = 3;
     */
    problems: string[];
    /**
     * @generated from field: tank.agentctl.v1.ProductCost estimate = 4;
     */
    estimate?: ProductCost;
};
/**
 * Describes the message tank.agentctl.v1.RollbackProductResponse.
 * Use `create(RollbackProductResponseSchema)` to create a new message.
 */
export declare const RollbackProductResponseSchema: GenMessage<RollbackProductResponse>;
/**
 * @generated from message tank.agentctl.v1.SetProductSecretRequest
 */
export type SetProductSecretRequest = Message<"tank.agentctl.v1.SetProductSecretRequest"> & {
    /**
     * @generated from field: string slug = 1;
     */
    slug: string;
    /**
     * one of the names its tank.yaml declares
     *
     * @generated from field: string name = 2;
     */
    name: string;
    /**
     * empty clears it
     *
     * @generated from field: string value = 3;
     */
    value: string;
};
/**
 * Describes the message tank.agentctl.v1.SetProductSecretRequest.
 * Use `create(SetProductSecretRequestSchema)` to create a new message.
 */
export declare const SetProductSecretRequestSchema: GenMessage<SetProductSecretRequest>;
/**
 * @generated from message tank.agentctl.v1.SetProductSecretResponse
 */
export type SetProductSecretResponse = Message<"tank.agentctl.v1.SetProductSecretResponse"> & {};
/**
 * Describes the message tank.agentctl.v1.SetProductSecretResponse.
 * Use `create(SetProductSecretResponseSchema)` to create a new message.
 */
export declare const SetProductSecretResponseSchema: GenMessage<SetProductSecretResponse>;
/**
 * @generated from message tank.agentctl.v1.ExportProductRequest
 */
export type ExportProductRequest = Message<"tank.agentctl.v1.ExportProductRequest"> & {
    /**
     * @generated from field: string slug = 1;
     */
    slug: string;
};
/**
 * Describes the message tank.agentctl.v1.ExportProductRequest.
 * Use `create(ExportProductRequestSchema)` to create a new message.
 */
export declare const ExportProductRequestSchema: GenMessage<ExportProductRequest>;
/**
 * @generated from message tank.agentctl.v1.ExportProductResponse
 */
export type ExportProductResponse = Message<"tank.agentctl.v1.ExportProductResponse"> & {
    /**
     * @generated from field: string compose_yaml = 1;
     */
    composeYaml: string;
    /**
     * the image it names, for the buyer to pull or rebuild
     *
     * @generated from field: string image = 2;
     */
    image: string;
};
/**
 * Describes the message tank.agentctl.v1.ExportProductResponse.
 * Use `create(ExportProductResponseSchema)` to create a new message.
 */
export declare const ExportProductResponseSchema: GenMessage<ExportProductResponse>;
/**
 * @generated from message tank.agentctl.v1.UpdateProductSpecRequest
 */
export type UpdateProductSpecRequest = Message<"tank.agentctl.v1.UpdateProductSpecRequest"> & {
    /**
     * @generated from field: string slug = 1;
     */
    slug: string;
    /**
     * @generated from field: string process = 2;
     */
    process: string;
    /**
     * empty leaves it
     *
     * @generated from field: string size = 3;
     */
    size: string;
    /**
     * 0 leaves it
     *
     * @generated from field: int32 min = 4;
     */
    min: number;
    /**
     * @generated from field: int32 max = 5;
     */
    max: number;
    /**
     * empty leaves it
     *
     * @generated from field: string schedule = 6;
     */
    schedule: string;
    /**
     * @generated from field: string author_name = 7;
     */
    authorName: string;
    /**
     * @generated from field: string author_email = 8;
     */
    authorEmail: string;
};
/**
 * Describes the message tank.agentctl.v1.UpdateProductSpecRequest.
 * Use `create(UpdateProductSpecRequestSchema)` to create a new message.
 */
export declare const UpdateProductSpecRequestSchema: GenMessage<UpdateProductSpecRequest>;
/**
 * @generated from message tank.agentctl.v1.UpdateProductSpecResponse
 */
export type UpdateProductSpecResponse = Message<"tank.agentctl.v1.UpdateProductSpecResponse"> & {
    /**
     * @generated from field: string commit_sha = 1;
     */
    commitSha: string;
    /**
     * what the product will cost once the build lands
     *
     * @generated from field: tank.agentctl.v1.ProductCost estimate = 2;
     */
    estimate?: ProductCost;
};
/**
 * Describes the message tank.agentctl.v1.UpdateProductSpecResponse.
 * Use `create(UpdateProductSpecResponseSchema)` to create a new message.
 */
export declare const UpdateProductSpecResponseSchema: GenMessage<UpdateProductSpecResponse>;
/**
 * What the cluster says about a running product.
 *
 * @generated from message tank.agentctl.v1.ProductState
 */
export type ProductState = Message<"tank.agentctl.v1.ProductState"> & {
    /**
     * not_deployed | asleep | starting | running | failing
     *
     * @generated from field: string phase = 1;
     */
    phase: string;
    /**
     * what the workload runs
     *
     * @generated from field: string image_tag = 2;
     */
    imageTag: string;
    /**
     * wanted
     *
     * @generated from field: int32 replicas = 3;
     */
    replicas: number;
    /**
     * serving
     *
     * @generated from field: int32 ready = 4;
     */
    ready: number;
    /**
     * since the pod started
     *
     * @generated from field: int32 restarts = 5;
     */
    restarts: number;
    /**
     * "Error", "OOMKilled", … of the last crash
     *
     * @generated from field: string last_exit_reason = 6;
     */
    lastExitReason: string;
    /**
     * @generated from field: int32 last_exit_code = 7;
     */
    lastExitCode: number;
    /**
     * RFC 3339, when the current pod started
     *
     * @generated from field: string started_at = 8;
     */
    startedAt: string;
    /**
     * capacity of the product's data volume
     *
     * @generated from field: int64 disk_bytes = 9;
     */
    diskBytes: bigint;
    /**
     * "1"
     *
     * @generated from field: string cpu_limit = 10;
     */
    cpuLimit: string;
    /**
     * "2Gi"
     *
     * @generated from field: string memory_limit = 11;
     */
    memoryLimit: string;
    /**
     * @generated from field: repeated tank.agentctl.v1.ProductEvent events = 12;
     */
    events: ProductEvent[];
    /**
     * @generated from field: repeated tank.agentctl.v1.ProcessState processes = 13;
     */
    processes: ProcessState[];
};
/**
 * Describes the message tank.agentctl.v1.ProductState.
 * Use `create(ProductStateSchema)` to create a new message.
 */
export declare const ProductStateSchema: GenMessage<ProductState>;
/**
 * @generated from message tank.agentctl.v1.ProductEvent
 */
export type ProductEvent = Message<"tank.agentctl.v1.ProductEvent"> & {
    /**
     * RFC 3339
     *
     * @generated from field: string at = 1;
     */
    at: string;
    /**
     * Normal | Warning
     *
     * @generated from field: string type = 2;
     */
    type: string;
    /**
     * @generated from field: string reason = 3;
     */
    reason: string;
    /**
     * @generated from field: string message = 4;
     */
    message: string;
};
/**
 * Describes the message tank.agentctl.v1.ProductEvent.
 * Use `create(ProductEventSchema)` to create a new message.
 */
export declare const ProductEventSchema: GenMessage<ProductEvent>;
/**
 * @generated from message tank.agentctl.v1.CheckProductPageRequest
 */
export type CheckProductPageRequest = Message<"tank.agentctl.v1.CheckProductPageRequest"> & {
    /**
     * @generated from field: string slug = 1;
     */
    slug: string;
    /**
     * "/" when empty
     *
     * @generated from field: string path = 2;
     */
    path: string;
};
/**
 * Describes the message tank.agentctl.v1.CheckProductPageRequest.
 * Use `create(CheckProductPageRequestSchema)` to create a new message.
 */
export declare const CheckProductPageRequestSchema: GenMessage<CheckProductPageRequest>;
/**
 * @generated from message tank.agentctl.v1.CheckProductPageResponse
 */
export type CheckProductPageResponse = Message<"tank.agentctl.v1.CheckProductPageResponse"> & {
    /**
     * @generated from field: tank.agentctl.v1.CheckLiveResponse check = 1;
     */
    check?: CheckLiveResponse;
};
/**
 * Describes the message tank.agentctl.v1.CheckProductPageResponse.
 * Use `create(CheckProductPageResponseSchema)` to create a new message.
 */
export declare const CheckProductPageResponseSchema: GenMessage<CheckProductPageResponse>;
/**
 * @generated from message tank.agentctl.v1.GetProductStateRequest
 */
export type GetProductStateRequest = Message<"tank.agentctl.v1.GetProductStateRequest"> & {
    /**
     * @generated from field: string slug = 1;
     */
    slug: string;
    /**
     * 0 = 200, at most 2000
     *
     * @generated from field: int32 tail_lines = 2;
     */
    tailLines: number;
};
/**
 * Describes the message tank.agentctl.v1.GetProductStateRequest.
 * Use `create(GetProductStateRequestSchema)` to create a new message.
 */
export declare const GetProductStateRequestSchema: GenMessage<GetProductStateRequest>;
/**
 * @generated from message tank.agentctl.v1.GetProductStateResponse
 */
export type GetProductStateResponse = Message<"tank.agentctl.v1.GetProductStateResponse"> & {
    /**
     * @generated from field: tank.agentctl.v1.ProductState state = 1;
     */
    state?: ProductState;
    /**
     * the app's log tail; the previous container's when it crashed
     *
     * @generated from field: string logs = 2;
     */
    logs: string;
};
/**
 * Describes the message tank.agentctl.v1.GetProductStateResponse.
 * Use `create(GetProductStateResponseSchema)` to create a new message.
 */
export declare const GetProductStateResponseSchema: GenMessage<GetProductStateResponse>;
/**
 * @generated from message tank.agentctl.v1.GetDeploymentResponse
 */
export type GetDeploymentResponse = Message<"tank.agentctl.v1.GetDeploymentResponse"> & {
    /**
     * owner/name recorded for the slug
     *
     * @generated from field: string repo = 1;
     */
    repo: string;
    /**
     * @generated from field: string url = 2;
     */
    url: string;
    /**
     * empty until a build on main has landed
     *
     * @generated from field: string image_tag = 3;
     */
    imageTag: string;
    /**
     * @generated from field: int32 replicas = 4;
     */
    replicas: number;
    /**
     * .github/workflows/tank.yml exists on the repository's default branch
     *
     * @generated from field: bool workflow_present = 5;
     */
    workflowPresent: boolean;
    /**
     * TANK generated the repository (agenture-<slug> in TANK's org)
     *
     * @generated from field: bool managed = 6;
     */
    managed: boolean;
};
/**
 * Describes the message tank.agentctl.v1.GetDeploymentResponse.
 * Use `create(GetDeploymentResponseSchema)` to create a new message.
 */
export declare const GetDeploymentResponseSchema: GenMessage<GetDeploymentResponse>;
/**
 * @generated from message tank.agentctl.v1.SetProductReplicasRequest
 */
export type SetProductReplicasRequest = Message<"tank.agentctl.v1.SetProductReplicasRequest"> & {
    /**
     * @generated from field: string slug = 1;
     */
    slug: string;
    /**
     * 0 or 1; the database lives in the pod, so never more
     *
     * @generated from field: int32 replicas = 2;
     */
    replicas: number;
    /**
     * "preview", "sale", "idle" — goes in the commit message
     *
     * @generated from field: string reason = 3;
     */
    reason: string;
};
/**
 * Describes the message tank.agentctl.v1.SetProductReplicasRequest.
 * Use `create(SetProductReplicasRequestSchema)` to create a new message.
 */
export declare const SetProductReplicasRequestSchema: GenMessage<SetProductReplicasRequest>;
/**
 * @generated from message tank.agentctl.v1.SetProductReplicasResponse
 */
export type SetProductReplicasResponse = Message<"tank.agentctl.v1.SetProductReplicasResponse"> & {
    /**
     * https://<slug>.tank.chat
     *
     * @generated from field: string url = 1;
     */
    url: string;
};
/**
 * Describes the message tank.agentctl.v1.SetProductReplicasResponse.
 * Use `create(SetProductReplicasResponseSchema)` to create a new message.
 */
export declare const SetProductReplicasResponseSchema: GenMessage<SetProductReplicasResponse>;
/**
 * @generated from message tank.agentctl.v1.CreateProductRepoRequest
 */
export type CreateProductRepoRequest = Message<"tank.agentctl.v1.CreateProductRepoRequest"> & {
    /**
     * the product
     *
     * @generated from field: string workspace_id = 1;
     */
    workspaceId: string;
    /**
     * becomes agenture-<slug>
     *
     * @generated from field: string slug = 2;
     */
    slug: string;
    /**
     * the repo's description on GitHub: name and one line
     *
     * @generated from field: string description = 3;
     */
    description: string;
};
/**
 * Describes the message tank.agentctl.v1.CreateProductRepoRequest.
 * Use `create(CreateProductRepoRequestSchema)` to create a new message.
 */
export declare const CreateProductRepoRequestSchema: GenMessage<CreateProductRepoRequest>;
/**
 * @generated from message tank.agentctl.v1.CreateProductRepoResponse
 */
export type CreateProductRepoResponse = Message<"tank.agentctl.v1.CreateProductRepoResponse"> & {
    /**
     * owner/name
     *
     * @generated from field: string repo = 1;
     */
    repo: string;
};
/**
 * Describes the message tank.agentctl.v1.CreateProductRepoResponse.
 * Use `create(CreateProductRepoResponseSchema)` to create a new message.
 */
export declare const CreateProductRepoResponseSchema: GenMessage<CreateProductRepoResponse>;
/**
 * CommitProductFiles writes files to a product's repository as the App, for the board's
 * own writing — a stage done without a sandbox still leaves its document behind.
 *
 * @generated from message tank.agentctl.v1.CommitProductFilesRequest
 */
export type CommitProductFilesRequest = Message<"tank.agentctl.v1.CommitProductFilesRequest"> & {
    /**
     * @generated from field: string slug = 1;
     */
    slug: string;
    /**
     * @generated from field: repeated tank.agentctl.v1.RepoFile files = 2;
     */
    files: RepoFile[];
    /**
     * @generated from field: string message = 3;
     */
    message: string;
    /**
     * @generated from field: bool build = 4;
     */
    build: boolean;
};
/**
 * Describes the message tank.agentctl.v1.CommitProductFilesRequest.
 * Use `create(CommitProductFilesRequestSchema)` to create a new message.
 */
export declare const CommitProductFilesRequestSchema: GenMessage<CommitProductFilesRequest>;
/**
 * @generated from message tank.agentctl.v1.CommitProductFilesResponse
 */
export type CommitProductFilesResponse = Message<"tank.agentctl.v1.CommitProductFilesResponse"> & {
    /**
     * @generated from field: int32 committed = 1;
     */
    committed: number;
};
/**
 * Describes the message tank.agentctl.v1.CommitProductFilesResponse.
 * Use `create(CommitProductFilesResponseSchema)` to create a new message.
 */
export declare const CommitProductFilesResponseSchema: GenMessage<CommitProductFilesResponse>;
/**
 * @generated from message tank.agentctl.v1.BindChannelRepoRequest
 */
export type BindChannelRepoRequest = Message<"tank.agentctl.v1.BindChannelRepoRequest"> & {
    /**
     * @generated from field: string workspace_id = 1;
     */
    workspaceId: string;
    /**
     * @generated from field: string channel_id = 2;
     */
    channelId: string;
    /**
     * owner/name
     *
     * @generated from field: string repo = 3;
     */
    repo: string;
    /**
     * empty = main
     *
     * @generated from field: string base_branch = 4;
     */
    baseBranch: string;
    /**
     * node | go | python | expo; empty = node
     *
     * @generated from field: string toolchain = 5;
     */
    toolchain: string;
    /**
     * Set when the repository is one TANK generated for this workspace's hosting.
     * Such a repository lives under TANK's own installation rather than the
     * workspace's, so the reachability check is a different one.
     *
     * @generated from field: bool hosted = 6;
     */
    hosted: boolean;
    /**
     * user id, for the record
     *
     * @generated from field: string requested_by = 7;
     */
    requestedBy: string;
};
/**
 * Describes the message tank.agentctl.v1.BindChannelRepoRequest.
 * Use `create(BindChannelRepoRequestSchema)` to create a new message.
 */
export declare const BindChannelRepoRequestSchema: GenMessage<BindChannelRepoRequest>;
/**
 * @generated from message tank.agentctl.v1.BindChannelRepoResponse
 */
export type BindChannelRepoResponse = Message<"tank.agentctl.v1.BindChannelRepoResponse"> & {
    /**
     * @generated from field: string repo = 1;
     */
    repo: string;
    /**
     * @generated from field: string base_branch = 2;
     */
    baseBranch: string;
    /**
     * @generated from field: string toolchain = 3;
     */
    toolchain: string;
    /**
     * What was bound before, so the caller can offer a catch-up only when the
     * binding actually changed.
     *
     * @generated from field: string previous_repo = 4;
     */
    previousRepo: string;
};
/**
 * Describes the message tank.agentctl.v1.BindChannelRepoResponse.
 * Use `create(BindChannelRepoResponseSchema)` to create a new message.
 */
export declare const BindChannelRepoResponseSchema: GenMessage<BindChannelRepoResponse>;
/**
 * @generated from message tank.agentctl.v1.UnbindChannelRepoRequest
 */
export type UnbindChannelRepoRequest = Message<"tank.agentctl.v1.UnbindChannelRepoRequest"> & {
    /**
     * @generated from field: string workspace_id = 1;
     */
    workspaceId: string;
    /**
     * @generated from field: string channel_id = 2;
     */
    channelId: string;
    /**
     * @generated from field: string requested_by = 3;
     */
    requestedBy: string;
};
/**
 * Describes the message tank.agentctl.v1.UnbindChannelRepoRequest.
 * Use `create(UnbindChannelRepoRequestSchema)` to create a new message.
 */
export declare const UnbindChannelRepoRequestSchema: GenMessage<UnbindChannelRepoRequest>;
/**
 * @generated from message tank.agentctl.v1.UnbindChannelRepoResponse
 */
export type UnbindChannelRepoResponse = Message<"tank.agentctl.v1.UnbindChannelRepoResponse"> & {
    /**
     * @generated from field: bool removed = 1;
     */
    removed: boolean;
};
/**
 * Describes the message tank.agentctl.v1.UnbindChannelRepoResponse.
 * Use `create(UnbindChannelRepoResponseSchema)` to create a new message.
 */
export declare const UnbindChannelRepoResponseSchema: GenMessage<UnbindChannelRepoResponse>;
/**
 * @generated from message tank.agentctl.v1.RepoAccessEntry
 */
export type RepoAccessEntry = Message<"tank.agentctl.v1.RepoAccessEntry"> & {
    /**
     * owner/name, or "*" for every repository the installation covers
     *
     * @generated from field: string repo = 1;
     */
    repo: string;
    /**
     * read | write
     *
     * @generated from field: string access = 2;
     */
    access: string;
};
/**
 * Describes the message tank.agentctl.v1.RepoAccessEntry.
 * Use `create(RepoAccessEntrySchema)` to create a new message.
 */
export declare const RepoAccessEntrySchema: GenMessage<RepoAccessEntry>;
/**
 * Replaces a Tread's whole access list in one call. Replacing rather than
 * patching is deliberate: a diff applied by two callers at once leaves a set
 * nobody asked for, and the set is small enough to send whole.
 *
 * @generated from message tank.agentctl.v1.SetChannelRepoAccessRequest
 */
export type SetChannelRepoAccessRequest = Message<"tank.agentctl.v1.SetChannelRepoAccessRequest"> & {
    /**
     * @generated from field: string workspace_id = 1;
     */
    workspaceId: string;
    /**
     * @generated from field: string channel_id = 2;
     */
    channelId: string;
    /**
     * @generated from field: repeated tank.agentctl.v1.RepoAccessEntry entries = 3;
     */
    entries: RepoAccessEntry[];
    /**
     * @generated from field: string requested_by = 4;
     */
    requestedBy: string;
};
/**
 * Describes the message tank.agentctl.v1.SetChannelRepoAccessRequest.
 * Use `create(SetChannelRepoAccessRequestSchema)` to create a new message.
 */
export declare const SetChannelRepoAccessRequestSchema: GenMessage<SetChannelRepoAccessRequest>;
/**
 * @generated from message tank.agentctl.v1.SetChannelRepoAccessResponse
 */
export type SetChannelRepoAccessResponse = Message<"tank.agentctl.v1.SetChannelRepoAccessResponse"> & {
    /**
     * @generated from field: repeated tank.agentctl.v1.RepoAccessEntry entries = 1;
     */
    entries: RepoAccessEntry[];
    /**
     * Repositories that were not in the list before, so the caller can offer a
     * catch-up for exactly those.
     *
     * @generated from field: repeated string added = 2;
     */
    added: string[];
};
/**
 * Describes the message tank.agentctl.v1.SetChannelRepoAccessResponse.
 * Use `create(SetChannelRepoAccessResponseSchema)` to create a new message.
 */
export declare const SetChannelRepoAccessResponseSchema: GenMessage<SetChannelRepoAccessResponse>;
/**
 * The one-time state GitHub carries through an installation, which is what ties
 * the installation it reports back to the workspace that asked.
 *
 * @generated from message tank.agentctl.v1.CreateGitHubConnectStateRequest
 */
export type CreateGitHubConnectStateRequest = Message<"tank.agentctl.v1.CreateGitHubConnectStateRequest"> & {
    /**
     * @generated from field: string workspace_id = 1;
     */
    workspaceId: string;
    /**
     * @generated from field: string created_by = 2;
     */
    createdBy: string;
    /**
     * empty = the control plane's own default
     *
     * @generated from field: int32 ttl_seconds = 3;
     */
    ttlSeconds: number;
};
/**
 * Describes the message tank.agentctl.v1.CreateGitHubConnectStateRequest.
 * Use `create(CreateGitHubConnectStateRequestSchema)` to create a new message.
 */
export declare const CreateGitHubConnectStateRequestSchema: GenMessage<CreateGitHubConnectStateRequest>;
/**
 * @generated from message tank.agentctl.v1.CreateGitHubConnectStateResponse
 */
export type CreateGitHubConnectStateResponse = Message<"tank.agentctl.v1.CreateGitHubConnectStateResponse"> & {
    /**
     * @generated from field: string state_token = 1;
     */
    stateToken: string;
    /**
     * @generated from field: google.protobuf.Timestamp expires_at = 2;
     */
    expiresAt?: Timestamp;
};
/**
 * Describes the message tank.agentctl.v1.CreateGitHubConnectStateResponse.
 * Use `create(CreateGitHubConnectStateResponseSchema)` to create a new message.
 */
export declare const CreateGitHubConnectStateResponseSchema: GenMessage<CreateGitHubConnectStateResponse>;
/**
 * A Tread's agent settings, as the switchboard screen sets them. Typed rather
 * than a policy document on purpose: the messaging core does not author policy,
 * it asks for five things to be true, and the control plane decides whether its
 * own document can say that.
 *
 * @generated from message tank.agentctl.v1.SetChannelAgentSettingsRequest
 */
export type SetChannelAgentSettingsRequest = Message<"tank.agentctl.v1.SetChannelAgentSettingsRequest"> & {
    /**
     * @generated from field: string workspace_id = 1;
     */
    workspaceId: string;
    /**
     * @generated from field: string channel_id = 2;
     */
    channelId: string;
    /**
     * @generated from field: tank.agent.v1.TreadSettings settings = 3;
     */
    settings?: TreadSettings;
    /**
     * @generated from field: string requested_by = 4;
     */
    requestedBy: string;
};
/**
 * Describes the message tank.agentctl.v1.SetChannelAgentSettingsRequest.
 * Use `create(SetChannelAgentSettingsRequestSchema)` to create a new message.
 */
export declare const SetChannelAgentSettingsRequestSchema: GenMessage<SetChannelAgentSettingsRequest>;
/**
 * @generated from message tank.agentctl.v1.SetChannelAgentSettingsResponse
 */
export type SetChannelAgentSettingsResponse = Message<"tank.agentctl.v1.SetChannelAgentSettingsResponse"> & {
    /**
     * @generated from field: tank.agent.v1.TreadSettings settings = 1;
     */
    settings?: TreadSettings;
};
/**
 * Describes the message tank.agentctl.v1.SetChannelAgentSettingsResponse.
 * Use `create(SetChannelAgentSettingsResponseSchema)` to create a new message.
 */
export declare const SetChannelAgentSettingsResponseSchema: GenMessage<SetChannelAgentSettingsResponse>;
/**
 * A whole policy.v1 document at workspace scope, for the one caller that has
 * one: the board, which narrows every product it stands up to the same figures.
 * The control plane parses it and refuses a document that widens the default
 * rather than narrowing it, so this is not a back door to the typed call above.
 *
 * @generated from message tank.agentctl.v1.SetWorkspaceAgentPolicyRequest
 */
export type SetWorkspaceAgentPolicyRequest = Message<"tank.agentctl.v1.SetWorkspaceAgentPolicyRequest"> & {
    /**
     * @generated from field: string workspace_id = 1;
     */
    workspaceId: string;
    /**
     * policy.v1 JSON
     *
     * @generated from field: bytes policy = 2;
     */
    policy: Uint8Array;
    /**
     * @generated from field: string requested_by = 3;
     */
    requestedBy: string;
};
/**
 * Describes the message tank.agentctl.v1.SetWorkspaceAgentPolicyRequest.
 * Use `create(SetWorkspaceAgentPolicyRequestSchema)` to create a new message.
 */
export declare const SetWorkspaceAgentPolicyRequestSchema: GenMessage<SetWorkspaceAgentPolicyRequest>;
/**
 * @generated from message tank.agentctl.v1.SetWorkspaceAgentPolicyResponse
 */
export type SetWorkspaceAgentPolicyResponse = Message<"tank.agentctl.v1.SetWorkspaceAgentPolicyResponse"> & {
    /**
     * what was stored, after narrowing
     *
     * @generated from field: bytes policy = 1;
     */
    policy: Uint8Array;
};
/**
 * Describes the message tank.agentctl.v1.SetWorkspaceAgentPolicyResponse.
 * Use `create(SetWorkspaceAgentPolicyResponseSchema)` to create a new message.
 */
export declare const SetWorkspaceAgentPolicyResponseSchema: GenMessage<SetWorkspaceAgentPolicyResponse>;
/**
 * @generated from message tank.agentctl.v1.ListGuardrailsRequest
 */
export type ListGuardrailsRequest = Message<"tank.agentctl.v1.ListGuardrailsRequest"> & {
    /**
     * @generated from field: string workspace_id = 1;
     */
    workspaceId: string;
    /**
     * with it: the workspace's plus that Tread's own
     *
     * @generated from field: string channel_id = 2;
     */
    channelId: string;
};
/**
 * Describes the message tank.agentctl.v1.ListGuardrailsRequest.
 * Use `create(ListGuardrailsRequestSchema)` to create a new message.
 */
export declare const ListGuardrailsRequestSchema: GenMessage<ListGuardrailsRequest>;
/**
 * @generated from message tank.agentctl.v1.ListGuardrailsResponse
 */
export type ListGuardrailsResponse = Message<"tank.agentctl.v1.ListGuardrailsResponse"> & {
    /**
     * @generated from field: repeated tank.guardrails.v1.Guardrail guardrails = 1;
     */
    guardrails: Guardrail[];
};
/**
 * Describes the message tank.agentctl.v1.ListGuardrailsResponse.
 * Use `create(ListGuardrailsResponseSchema)` to create a new message.
 */
export declare const ListGuardrailsResponseSchema: GenMessage<ListGuardrailsResponse>;
/**
 * @generated from message tank.agentctl.v1.PutGuardrailRequest
 */
export type PutGuardrailRequest = Message<"tank.agentctl.v1.PutGuardrailRequest"> & {
    /**
     * @generated from field: string workspace_id = 1;
     */
    workspaceId: string;
    /**
     * @generated from field: tank.guardrails.v1.Guardrail guardrail = 2;
     */
    guardrail?: Guardrail;
    /**
     * user id, for the audit record
     *
     * @generated from field: string requested_by = 3;
     */
    requestedBy: string;
};
/**
 * Describes the message tank.agentctl.v1.PutGuardrailRequest.
 * Use `create(PutGuardrailRequestSchema)` to create a new message.
 */
export declare const PutGuardrailRequestSchema: GenMessage<PutGuardrailRequest>;
/**
 * @generated from message tank.agentctl.v1.PutGuardrailResponse
 */
export type PutGuardrailResponse = Message<"tank.agentctl.v1.PutGuardrailResponse"> & {
    /**
     * @generated from field: tank.guardrails.v1.Guardrail guardrail = 1;
     */
    guardrail?: Guardrail;
};
/**
 * Describes the message tank.agentctl.v1.PutGuardrailResponse.
 * Use `create(PutGuardrailResponseSchema)` to create a new message.
 */
export declare const PutGuardrailResponseSchema: GenMessage<PutGuardrailResponse>;
/**
 * @generated from message tank.agentctl.v1.DeleteGuardrailRequest
 */
export type DeleteGuardrailRequest = Message<"tank.agentctl.v1.DeleteGuardrailRequest"> & {
    /**
     * @generated from field: string workspace_id = 1;
     */
    workspaceId: string;
    /**
     * @generated from field: string id = 2;
     */
    id: string;
    /**
     * @generated from field: string requested_by = 3;
     */
    requestedBy: string;
};
/**
 * Describes the message tank.agentctl.v1.DeleteGuardrailRequest.
 * Use `create(DeleteGuardrailRequestSchema)` to create a new message.
 */
export declare const DeleteGuardrailRequestSchema: GenMessage<DeleteGuardrailRequest>;
/**
 * @generated from message tank.agentctl.v1.DeleteGuardrailResponse
 */
export type DeleteGuardrailResponse = Message<"tank.agentctl.v1.DeleteGuardrailResponse"> & {};
/**
 * Describes the message tank.agentctl.v1.DeleteGuardrailResponse.
 * Use `create(DeleteGuardrailResponseSchema)` to create a new message.
 */
export declare const DeleteGuardrailResponseSchema: GenMessage<DeleteGuardrailResponse>;
/**
 * @generated from message tank.agentctl.v1.RateGuardrailRequest
 */
export type RateGuardrailRequest = Message<"tank.agentctl.v1.RateGuardrailRequest"> & {
    /**
     * @generated from field: string workspace_id = 1;
     */
    workspaceId: string;
    /**
     * @generated from field: tank.guardrails.v1.GuardrailScope scope = 2;
     */
    scope: GuardrailScope;
    /**
     * @generated from field: tank.guardrails.v1.GuardrailKind kind = 3;
     */
    kind: GuardrailKind;
    /**
     * @generated from field: string text = 4;
     */
    text: string;
    /**
     * @generated from field: google.protobuf.Struct params = 5;
     */
    params?: JsonObject;
};
/**
 * Describes the message tank.agentctl.v1.RateGuardrailRequest.
 * Use `create(RateGuardrailRequestSchema)` to create a new message.
 */
export declare const RateGuardrailRequestSchema: GenMessage<RateGuardrailRequest>;
/**
 * @generated from message tank.agentctl.v1.RateGuardrailResponse
 */
export type RateGuardrailResponse = Message<"tank.agentctl.v1.RateGuardrailResponse"> & {
    /**
     * @generated from field: tank.guardrails.v1.Rating rating = 1;
     */
    rating?: Rating;
};
/**
 * Describes the message tank.agentctl.v1.RateGuardrailResponse.
 * Use `create(RateGuardrailResponseSchema)` to create a new message.
 */
export declare const RateGuardrailResponseSchema: GenMessage<RateGuardrailResponse>;
/**
 * @generated from message tank.agentctl.v1.ListGuardrailVerdictsRequest
 */
export type ListGuardrailVerdictsRequest = Message<"tank.agentctl.v1.ListGuardrailVerdictsRequest"> & {
    /**
     * @generated from field: string workspace_id = 1;
     */
    workspaceId: string;
    /**
     * @generated from field: string run_id = 2;
     */
    runId: string;
    /**
     * @generated from field: string guardrail_id = 3;
     */
    guardrailId: string;
    /**
     * @generated from field: int32 limit = 4;
     */
    limit: number;
};
/**
 * Describes the message tank.agentctl.v1.ListGuardrailVerdictsRequest.
 * Use `create(ListGuardrailVerdictsRequestSchema)` to create a new message.
 */
export declare const ListGuardrailVerdictsRequestSchema: GenMessage<ListGuardrailVerdictsRequest>;
/**
 * @generated from message tank.agentctl.v1.ListGuardrailVerdictsResponse
 */
export type ListGuardrailVerdictsResponse = Message<"tank.agentctl.v1.ListGuardrailVerdictsResponse"> & {
    /**
     * @generated from field: repeated tank.guardrails.v1.Verdict verdicts = 1;
     */
    verdicts: Verdict[];
};
/**
 * Describes the message tank.agentctl.v1.ListGuardrailVerdictsResponse.
 * Use `create(ListGuardrailVerdictsResponseSchema)` to create a new message.
 */
export declare const ListGuardrailVerdictsResponseSchema: GenMessage<ListGuardrailVerdictsResponse>;
/**
 * @generated from message tank.agentctl.v1.ExtractGuardrailsRequest
 */
export type ExtractGuardrailsRequest = Message<"tank.agentctl.v1.ExtractGuardrailsRequest"> & {
    /**
     * @generated from field: string workspace_id = 1;
     */
    workspaceId: string;
    /**
     * @generated from field: string text = 2;
     */
    text: string;
    /**
     * @generated from field: string channel_id = 3;
     */
    channelId: string;
};
/**
 * Describes the message tank.agentctl.v1.ExtractGuardrailsRequest.
 * Use `create(ExtractGuardrailsRequestSchema)` to create a new message.
 */
export declare const ExtractGuardrailsRequestSchema: GenMessage<ExtractGuardrailsRequest>;
/**
 * @generated from message tank.agentctl.v1.ExtractGuardrailsResponse
 */
export type ExtractGuardrailsResponse = Message<"tank.agentctl.v1.ExtractGuardrailsResponse"> & {
    /**
     * @generated from field: repeated tank.guardrails.v1.Guardrail proposals = 1;
     */
    proposals: Guardrail[];
    /**
     * @generated from field: repeated string sources = 2;
     */
    sources: string[];
};
/**
 * Describes the message tank.agentctl.v1.ExtractGuardrailsResponse.
 * Use `create(ExtractGuardrailsResponseSchema)` to create a new message.
 */
export declare const ExtractGuardrailsResponseSchema: GenMessage<ExtractGuardrailsResponse>;
/**
 * @generated from message tank.agentctl.v1.ArenaTurnRequest
 */
export type ArenaTurnRequest = Message<"tank.agentctl.v1.ArenaTurnRequest"> & {
    /**
     * @generated from field: string environment_id = 1;
     */
    environmentId: string;
    /**
     * @generated from field: string round_id = 2;
     */
    roundId: string;
    /**
     * @generated from field: string product_workspace_id = 3;
     */
    productWorkspaceId: string;
    /**
     * @generated from field: string system = 4;
     */
    system: string;
    /**
     * @generated from field: string user = 5;
     */
    user: string;
    /**
     * 0 = the control plane's default
     *
     * @generated from field: int32 max_tokens = 6;
     */
    maxTokens: number;
};
/**
 * Describes the message tank.agentctl.v1.ArenaTurnRequest.
 * Use `create(ArenaTurnRequestSchema)` to create a new message.
 */
export declare const ArenaTurnRequestSchema: GenMessage<ArenaTurnRequest>;
/**
 * @generated from message tank.agentctl.v1.ArenaTurnResponse
 */
export type ArenaTurnResponse = Message<"tank.agentctl.v1.ArenaTurnResponse"> & {
    /**
     * @generated from field: string text = 1;
     */
    text: string;
    /**
     * the model that answered, resolved, never the alias
     *
     * @generated from field: string model = 2;
     */
    model: string;
    /**
     * sha256 of system + user
     *
     * @generated from field: string prompt_hash = 3;
     */
    promptHash: string;
    /**
     * @generated from field: int32 input_tokens = 4;
     */
    inputTokens: number;
    /**
     * @generated from field: int32 output_tokens = 5;
     */
    outputTokens: number;
};
/**
 * Describes the message tank.agentctl.v1.ArenaTurnResponse.
 * Use `create(ArenaTurnResponseSchema)` to create a new message.
 */
export declare const ArenaTurnResponseSchema: GenMessage<ArenaTurnResponse>;
/**
 * @generated from message tank.agentctl.v1.ReadRepoRequest
 */
export type ReadRepoRequest = Message<"tank.agentctl.v1.ReadRepoRequest"> & {
    /**
     * @generated from field: string workspace_id = 1;
     */
    workspaceId: string;
    /**
     * owner/name
     *
     * @generated from field: string repo = 2;
     */
    repo: string;
    /**
     * branch or commit; empty = the default branch
     *
     * @generated from field: string ref = 3;
     */
    ref: string;
    /**
     * a file; empty with tree = the whole repository
     *
     * @generated from field: string path = 4;
     */
    path: string;
    /**
     * list file paths under path instead of reading one
     *
     * @generated from field: bool tree = 5;
     */
    tree: boolean;
    /**
     * cap on content; 0 = 256 KiB
     *
     * @generated from field: int32 max_bytes = 6;
     */
    maxBytes: number;
};
/**
 * Describes the message tank.agentctl.v1.ReadRepoRequest.
 * Use `create(ReadRepoRequestSchema)` to create a new message.
 */
export declare const ReadRepoRequestSchema: GenMessage<ReadRepoRequest>;
/**
 * @generated from message tank.agentctl.v1.ReadRepoResponse
 */
export type ReadRepoResponse = Message<"tank.agentctl.v1.ReadRepoResponse"> & {
    /**
     * the commit read
     *
     * @generated from field: string sha = 1;
     */
    sha: string;
    /**
     * @generated from field: bytes content = 2;
     */
    content: Uint8Array;
    /**
     * with tree: file paths, capped
     *
     * @generated from field: repeated string paths = 3;
     */
    paths: string[];
    /**
     * "ok" | "missing" | "denied" | "too_large"
     *
     * @generated from field: string status = 4;
     */
    status: string;
    /**
     * @generated from field: string reason = 5;
     */
    reason: string;
    /**
     * @generated from field: bool truncated = 6;
     */
    truncated: boolean;
};
/**
 * Describes the message tank.agentctl.v1.ReadRepoResponse.
 * Use `create(ReadRepoResponseSchema)` to create a new message.
 */
export declare const ReadRepoResponseSchema: GenMessage<ReadRepoResponse>;
/**
 * @generated from message tank.agentctl.v1.ListRepoBranchesRequest
 */
export type ListRepoBranchesRequest = Message<"tank.agentctl.v1.ListRepoBranchesRequest"> & {
    /**
     * @generated from field: string workspace_id = 1;
     */
    workspaceId: string;
    /**
     * @generated from field: string repo = 2;
     */
    repo: string;
};
/**
 * Describes the message tank.agentctl.v1.ListRepoBranchesRequest.
 * Use `create(ListRepoBranchesRequestSchema)` to create a new message.
 */
export declare const ListRepoBranchesRequestSchema: GenMessage<ListRepoBranchesRequest>;
/**
 * @generated from message tank.agentctl.v1.RepoBranch
 */
export type RepoBranch = Message<"tank.agentctl.v1.RepoBranch"> & {
    /**
     * @generated from field: string name = 1;
     */
    name: string;
    /**
     * @generated from field: string sha = 2;
     */
    sha: string;
    /**
     * @generated from field: bool is_default = 3;
     */
    isDefault: boolean;
};
/**
 * Describes the message tank.agentctl.v1.RepoBranch.
 * Use `create(RepoBranchSchema)` to create a new message.
 */
export declare const RepoBranchSchema: GenMessage<RepoBranch>;
/**
 * @generated from message tank.agentctl.v1.ListRepoBranchesResponse
 */
export type ListRepoBranchesResponse = Message<"tank.agentctl.v1.ListRepoBranchesResponse"> & {
    /**
     * @generated from field: repeated tank.agentctl.v1.RepoBranch branches = 1;
     */
    branches: RepoBranch[];
    /**
     * @generated from field: string default_branch = 2;
     */
    defaultBranch: string;
    /**
     * "ok" | "missing" | "denied"
     *
     * @generated from field: string status = 3;
     */
    status: string;
    /**
     * @generated from field: string reason = 4;
     */
    reason: string;
};
/**
 * Describes the message tank.agentctl.v1.ListRepoBranchesResponse.
 * Use `create(ListRepoBranchesResponseSchema)` to create a new message.
 */
export declare const ListRepoBranchesResponseSchema: GenMessage<ListRepoBranchesResponse>;
/**
 * @generated from message tank.agentctl.v1.SearchRepoCodeRequest
 */
export type SearchRepoCodeRequest = Message<"tank.agentctl.v1.SearchRepoCodeRequest"> & {
    /**
     * @generated from field: string workspace_id = 1;
     */
    workspaceId: string;
    /**
     * @generated from field: string repo = 2;
     */
    repo: string;
    /**
     * @generated from field: string query = 3;
     */
    query: string;
};
/**
 * Describes the message tank.agentctl.v1.SearchRepoCodeRequest.
 * Use `create(SearchRepoCodeRequestSchema)` to create a new message.
 */
export declare const SearchRepoCodeRequestSchema: GenMessage<SearchRepoCodeRequest>;
/**
 * @generated from message tank.agentctl.v1.RepoSearchHit
 */
export type RepoSearchHit = Message<"tank.agentctl.v1.RepoSearchHit"> & {
    /**
     * @generated from field: string path = 1;
     */
    path: string;
    /**
     * @generated from field: repeated string fragments = 2;
     */
    fragments: string[];
};
/**
 * Describes the message tank.agentctl.v1.RepoSearchHit.
 * Use `create(RepoSearchHitSchema)` to create a new message.
 */
export declare const RepoSearchHitSchema: GenMessage<RepoSearchHit>;
/**
 * @generated from message tank.agentctl.v1.SearchRepoCodeResponse
 */
export type SearchRepoCodeResponse = Message<"tank.agentctl.v1.SearchRepoCodeResponse"> & {
    /**
     * @generated from field: repeated tank.agentctl.v1.RepoSearchHit hits = 1;
     */
    hits: RepoSearchHit[];
    /**
     * @generated from field: int32 total = 2;
     */
    total: number;
    /**
     * @generated from field: string status = 3;
     */
    status: string;
    /**
     * @generated from field: string reason = 4;
     */
    reason: string;
};
/**
 * Describes the message tank.agentctl.v1.SearchRepoCodeResponse.
 * Use `create(SearchRepoCodeResponseSchema)` to create a new message.
 */
export declare const SearchRepoCodeResponseSchema: GenMessage<SearchRepoCodeResponse>;
/**
 * @generated from message tank.agentctl.v1.RepoFileChange
 */
export type RepoFileChange = Message<"tank.agentctl.v1.RepoFileChange"> & {
    /**
     * @generated from field: string path = 1;
     */
    path: string;
    /**
     * @generated from field: bytes content = 2;
     */
    content: Uint8Array;
    /**
     * @generated from field: bool delete = 3;
     */
    delete: boolean;
};
/**
 * Describes the message tank.agentctl.v1.RepoFileChange.
 * Use `create(RepoFileChangeSchema)` to create a new message.
 */
export declare const RepoFileChangeSchema: GenMessage<RepoFileChange>;
/**
 * @generated from message tank.agentctl.v1.WriteRepoFilesRequest
 */
export type WriteRepoFilesRequest = Message<"tank.agentctl.v1.WriteRepoFilesRequest"> & {
    /**
     * @generated from field: string workspace_id = 1;
     */
    workspaceId: string;
    /**
     * @generated from field: string repo = 2;
     */
    repo: string;
    /**
     * @generated from field: string branch = 3;
     */
    branch: string;
    /**
     * @generated from field: string message = 4;
     */
    message: string;
    /**
     * @generated from field: repeated tank.agentctl.v1.RepoFileChange files = 5;
     */
    files: RepoFileChange[];
    /**
     * refused when the branch head is not this; empty = no check
     *
     * @generated from field: string expected_sha = 6;
     */
    expectedSha: string;
    /**
     * the person who made the edit, recorded on the commit
     *
     * @generated from field: string author_name = 7;
     */
    authorName: string;
    /**
     * @generated from field: string author_id = 8;
     */
    authorId: string;
};
/**
 * Describes the message tank.agentctl.v1.WriteRepoFilesRequest.
 * Use `create(WriteRepoFilesRequestSchema)` to create a new message.
 */
export declare const WriteRepoFilesRequestSchema: GenMessage<WriteRepoFilesRequest>;
/**
 * @generated from message tank.agentctl.v1.WriteRepoFilesResponse
 */
export type WriteRepoFilesResponse = Message<"tank.agentctl.v1.WriteRepoFilesResponse"> & {
    /**
     * @generated from field: string sha = 1;
     */
    sha: string;
    /**
     * @generated from field: string base_branch = 2;
     */
    baseBranch: string;
    /**
     * "ok" | "denied" | "moved"
     *
     * @generated from field: string status = 3;
     */
    status: string;
    /**
     * @generated from field: string reason = 4;
     */
    reason: string;
};
/**
 * Describes the message tank.agentctl.v1.WriteRepoFilesResponse.
 * Use `create(WriteRepoFilesResponseSchema)` to create a new message.
 */
export declare const WriteRepoFilesResponseSchema: GenMessage<WriteRepoFilesResponse>;
/**
 * @generated from message tank.agentctl.v1.CompareRepoRequest
 */
export type CompareRepoRequest = Message<"tank.agentctl.v1.CompareRepoRequest"> & {
    /**
     * @generated from field: string workspace_id = 1;
     */
    workspaceId: string;
    /**
     * @generated from field: string repo = 2;
     */
    repo: string;
    /**
     * empty = the default branch
     *
     * @generated from field: string base = 3;
     */
    base: string;
    /**
     * @generated from field: string head = 4;
     */
    head: string;
};
/**
 * Describes the message tank.agentctl.v1.CompareRepoRequest.
 * Use `create(CompareRepoRequestSchema)` to create a new message.
 */
export declare const CompareRepoRequestSchema: GenMessage<CompareRepoRequest>;
/**
 * @generated from message tank.agentctl.v1.RepoChangedFile
 */
export type RepoChangedFile = Message<"tank.agentctl.v1.RepoChangedFile"> & {
    /**
     * @generated from field: string path = 1;
     */
    path: string;
    /**
     * @generated from field: string status = 2;
     */
    status: string;
    /**
     * @generated from field: int32 additions = 3;
     */
    additions: number;
    /**
     * @generated from field: int32 deletions = 4;
     */
    deletions: number;
    /**
     * @generated from field: string patch = 5;
     */
    patch: string;
    /**
     * @generated from field: string previous_path = 6;
     */
    previousPath: string;
};
/**
 * Describes the message tank.agentctl.v1.RepoChangedFile.
 * Use `create(RepoChangedFileSchema)` to create a new message.
 */
export declare const RepoChangedFileSchema: GenMessage<RepoChangedFile>;
/**
 * @generated from message tank.agentctl.v1.CompareRepoResponse
 */
export type CompareRepoResponse = Message<"tank.agentctl.v1.CompareRepoResponse"> & {
    /**
     * @generated from field: repeated tank.agentctl.v1.RepoChangedFile files = 1;
     */
    files: RepoChangedFile[];
    /**
     * @generated from field: int32 ahead_by = 2;
     */
    aheadBy: number;
    /**
     * @generated from field: int32 behind_by = 3;
     */
    behindBy: number;
    /**
     * @generated from field: string status = 4;
     */
    status: string;
    /**
     * @generated from field: string reason = 5;
     */
    reason: string;
};
/**
 * Describes the message tank.agentctl.v1.CompareRepoResponse.
 * Use `create(CompareRepoResponseSchema)` to create a new message.
 */
export declare const CompareRepoResponseSchema: GenMessage<CompareRepoResponse>;
/**
 * @generated from message tank.agentctl.v1.ListRepoCommitsRequest
 */
export type ListRepoCommitsRequest = Message<"tank.agentctl.v1.ListRepoCommitsRequest"> & {
    /**
     * @generated from field: string workspace_id = 1;
     */
    workspaceId: string;
    /**
     * @generated from field: string repo = 2;
     */
    repo: string;
    /**
     * @generated from field: string ref = 3;
     */
    ref: string;
    /**
     * @generated from field: string path = 4;
     */
    path: string;
    /**
     * @generated from field: int32 limit = 5;
     */
    limit: number;
};
/**
 * Describes the message tank.agentctl.v1.ListRepoCommitsRequest.
 * Use `create(ListRepoCommitsRequestSchema)` to create a new message.
 */
export declare const ListRepoCommitsRequestSchema: GenMessage<ListRepoCommitsRequest>;
/**
 * @generated from message tank.agentctl.v1.RepoCommit
 */
export type RepoCommit = Message<"tank.agentctl.v1.RepoCommit"> & {
    /**
     * @generated from field: string sha = 1;
     */
    sha: string;
    /**
     * @generated from field: string message = 2;
     */
    message: string;
    /**
     * @generated from field: string author = 3;
     */
    author: string;
    /**
     * @generated from field: google.protobuf.Timestamp at = 4;
     */
    at?: Timestamp;
};
/**
 * Describes the message tank.agentctl.v1.RepoCommit.
 * Use `create(RepoCommitSchema)` to create a new message.
 */
export declare const RepoCommitSchema: GenMessage<RepoCommit>;
/**
 * @generated from message tank.agentctl.v1.ListRepoCommitsResponse
 */
export type ListRepoCommitsResponse = Message<"tank.agentctl.v1.ListRepoCommitsResponse"> & {
    /**
     * @generated from field: repeated tank.agentctl.v1.RepoCommit commits = 1;
     */
    commits: RepoCommit[];
    /**
     * @generated from field: string status = 2;
     */
    status: string;
    /**
     * @generated from field: string reason = 3;
     */
    reason: string;
};
/**
 * Describes the message tank.agentctl.v1.ListRepoCommitsResponse.
 * Use `create(ListRepoCommitsResponseSchema)` to create a new message.
 */
export declare const ListRepoCommitsResponseSchema: GenMessage<ListRepoCommitsResponse>;
/**
 * @generated from message tank.agentctl.v1.BlameRepoFileRequest
 */
export type BlameRepoFileRequest = Message<"tank.agentctl.v1.BlameRepoFileRequest"> & {
    /**
     * @generated from field: string workspace_id = 1;
     */
    workspaceId: string;
    /**
     * @generated from field: string repo = 2;
     */
    repo: string;
    /**
     * empty = the default branch
     *
     * @generated from field: string ref = 3;
     */
    ref: string;
    /**
     * @generated from field: string path = 4;
     */
    path: string;
};
/**
 * Describes the message tank.agentctl.v1.BlameRepoFileRequest.
 * Use `create(BlameRepoFileRequestSchema)` to create a new message.
 */
export declare const BlameRepoFileRequestSchema: GenMessage<BlameRepoFileRequest>;
/**
 * @generated from message tank.agentctl.v1.RepoBlameRange
 */
export type RepoBlameRange = Message<"tank.agentctl.v1.RepoBlameRange"> & {
    /**
     * 1-based, inclusive
     *
     * @generated from field: int32 start_line = 1;
     */
    startLine: number;
    /**
     * @generated from field: int32 end_line = 2;
     */
    endLine: number;
    /**
     * @generated from field: tank.agentctl.v1.RepoCommit commit = 3;
     */
    commit?: RepoCommit;
    /**
     * 1 newest .. 10 oldest, as the host ranks it
     *
     * @generated from field: int32 age = 4;
     */
    age: number;
};
/**
 * Describes the message tank.agentctl.v1.RepoBlameRange.
 * Use `create(RepoBlameRangeSchema)` to create a new message.
 */
export declare const RepoBlameRangeSchema: GenMessage<RepoBlameRange>;
/**
 * @generated from message tank.agentctl.v1.BlameRepoFileResponse
 */
export type BlameRepoFileResponse = Message<"tank.agentctl.v1.BlameRepoFileResponse"> & {
    /**
     * @generated from field: repeated tank.agentctl.v1.RepoBlameRange ranges = 1;
     */
    ranges: RepoBlameRange[];
    /**
     * "ok" | "missing" | "denied"
     *
     * @generated from field: string status = 2;
     */
    status: string;
    /**
     * @generated from field: string reason = 3;
     */
    reason: string;
};
/**
 * Describes the message tank.agentctl.v1.BlameRepoFileResponse.
 * Use `create(BlameRepoFileResponseSchema)` to create a new message.
 */
export declare const BlameRepoFileResponseSchema: GenMessage<BlameRepoFileResponse>;
/**
 * @generated from message tank.agentctl.v1.EditorSandbox
 */
export type EditorSandbox = Message<"tank.agentctl.v1.EditorSandbox"> & {
    /**
     * @generated from field: string id = 1;
     */
    id: string;
    /**
     * @generated from field: string workspace_id = 2;
     */
    workspaceId: string;
    /**
     * @generated from field: string channel_id = 3;
     */
    channelId: string;
    /**
     * @generated from field: string thread_root_id = 4;
     */
    threadRootId: string;
    /**
     * @generated from field: string person_id = 5;
     */
    personId: string;
    /**
     * @generated from field: string repo = 6;
     */
    repo: string;
    /**
     * @generated from field: string branch = 7;
     */
    branch: string;
    /**
     * "starting" | "installing" | "ready" | "stopped" | "failed"
     *
     * @generated from field: string state = 8;
     */
    state: string;
    /**
     * @generated from field: string reason = 9;
     */
    reason: string;
    /**
     * @generated from field: string preview_url = 10;
     */
    previewUrl: string;
    /**
     * @generated from field: string setup = 11;
     */
    setup: string;
    /**
     * @generated from field: google.protobuf.Timestamp started_at = 12;
     */
    startedAt?: Timestamp;
    /**
     * @generated from field: google.protobuf.Timestamp last_used_at = 13;
     */
    lastUsedAt?: Timestamp;
};
/**
 * Describes the message tank.agentctl.v1.EditorSandbox.
 * Use `create(EditorSandboxSchema)` to create a new message.
 */
export declare const EditorSandboxSchema: GenMessage<EditorSandbox>;
/**
 * @generated from message tank.agentctl.v1.StartEditorSandboxRequest
 */
export type StartEditorSandboxRequest = Message<"tank.agentctl.v1.StartEditorSandboxRequest"> & {
    /**
     * @generated from field: string workspace_id = 1;
     */
    workspaceId: string;
    /**
     * @generated from field: string channel_id = 2;
     */
    channelId: string;
    /**
     * @generated from field: string thread_root_id = 3;
     */
    threadRootId: string;
    /**
     * @generated from field: string person_id = 4;
     */
    personId: string;
    /**
     * @generated from field: string repo = 5;
     */
    repo: string;
    /**
     * empty = the default branch
     *
     * @generated from field: string branch = 6;
     */
    branch: string;
};
/**
 * Describes the message tank.agentctl.v1.StartEditorSandboxRequest.
 * Use `create(StartEditorSandboxRequestSchema)` to create a new message.
 */
export declare const StartEditorSandboxRequestSchema: GenMessage<StartEditorSandboxRequest>;
/**
 * @generated from message tank.agentctl.v1.StartEditorSandboxResponse
 */
export type StartEditorSandboxResponse = Message<"tank.agentctl.v1.StartEditorSandboxResponse"> & {
    /**
     * @generated from field: tank.agentctl.v1.EditorSandbox sandbox = 1;
     */
    sandbox?: EditorSandbox;
    /**
     * "ok" | "denied" | "busy"
     *
     * @generated from field: string status = 2;
     */
    status: string;
    /**
     * @generated from field: string reason = 3;
     */
    reason: string;
};
/**
 * Describes the message tank.agentctl.v1.StartEditorSandboxResponse.
 * Use `create(StartEditorSandboxResponseSchema)` to create a new message.
 */
export declare const StartEditorSandboxResponseSchema: GenMessage<StartEditorSandboxResponse>;
/**
 * @generated from message tank.agentctl.v1.GetEditorSandboxRequest
 */
export type GetEditorSandboxRequest = Message<"tank.agentctl.v1.GetEditorSandboxRequest"> & {
    /**
     * @generated from field: string workspace_id = 1;
     */
    workspaceId: string;
    /**
     * @generated from field: string sandbox_id = 2;
     */
    sandboxId: string;
    /**
     * a sandbox answers only the person it was started for
     *
     * @generated from field: string person_id = 3;
     */
    personId: string;
};
/**
 * Describes the message tank.agentctl.v1.GetEditorSandboxRequest.
 * Use `create(GetEditorSandboxRequestSchema)` to create a new message.
 */
export declare const GetEditorSandboxRequestSchema: GenMessage<GetEditorSandboxRequest>;
/**
 * @generated from message tank.agentctl.v1.GetEditorSandboxResponse
 */
export type GetEditorSandboxResponse = Message<"tank.agentctl.v1.GetEditorSandboxResponse"> & {
    /**
     * @generated from field: tank.agentctl.v1.EditorSandbox sandbox = 1;
     */
    sandbox?: EditorSandbox;
    /**
     * "ok" | "missing"
     *
     * @generated from field: string status = 2;
     */
    status: string;
    /**
     * @generated from field: string reason = 3;
     */
    reason: string;
};
/**
 * Describes the message tank.agentctl.v1.GetEditorSandboxResponse.
 * Use `create(GetEditorSandboxResponseSchema)` to create a new message.
 */
export declare const GetEditorSandboxResponseSchema: GenMessage<GetEditorSandboxResponse>;
/**
 * @generated from message tank.agentctl.v1.StopEditorSandboxRequest
 */
export type StopEditorSandboxRequest = Message<"tank.agentctl.v1.StopEditorSandboxRequest"> & {
    /**
     * @generated from field: string workspace_id = 1;
     */
    workspaceId: string;
    /**
     * @generated from field: string sandbox_id = 2;
     */
    sandboxId: string;
    /**
     * @generated from field: string person_id = 3;
     */
    personId: string;
};
/**
 * Describes the message tank.agentctl.v1.StopEditorSandboxRequest.
 * Use `create(StopEditorSandboxRequestSchema)` to create a new message.
 */
export declare const StopEditorSandboxRequestSchema: GenMessage<StopEditorSandboxRequest>;
/**
 * @generated from message tank.agentctl.v1.StopEditorSandboxResponse
 */
export type StopEditorSandboxResponse = Message<"tank.agentctl.v1.StopEditorSandboxResponse"> & {};
/**
 * Describes the message tank.agentctl.v1.StopEditorSandboxResponse.
 * Use `create(StopEditorSandboxResponseSchema)` to create a new message.
 */
export declare const StopEditorSandboxResponseSchema: GenMessage<StopEditorSandboxResponse>;
/**
 * @generated from message tank.agentctl.v1.OpenEditorTerminalRequest
 */
export type OpenEditorTerminalRequest = Message<"tank.agentctl.v1.OpenEditorTerminalRequest"> & {
    /**
     * @generated from field: string workspace_id = 1;
     */
    workspaceId: string;
    /**
     * @generated from field: string sandbox_id = 2;
     */
    sandboxId: string;
    /**
     * @generated from field: string person_id = 3;
     */
    personId: string;
    /**
     * @generated from field: uint32 cols = 4;
     */
    cols: number;
    /**
     * @generated from field: uint32 rows = 5;
     */
    rows: number;
    /**
     * @generated from field: string terminal_id = 6;
     */
    terminalId: string;
};
/**
 * Describes the message tank.agentctl.v1.OpenEditorTerminalRequest.
 * Use `create(OpenEditorTerminalRequestSchema)` to create a new message.
 */
export declare const OpenEditorTerminalRequestSchema: GenMessage<OpenEditorTerminalRequest>;
/**
 * @generated from message tank.agentctl.v1.OpenEditorTerminalResponse
 */
export type OpenEditorTerminalResponse = Message<"tank.agentctl.v1.OpenEditorTerminalResponse"> & {
    /**
     * @generated from field: string terminal_id = 1;
     */
    terminalId: string;
    /**
     * @generated from field: bytes data = 2;
     */
    data: Uint8Array;
    /**
     * @generated from field: bool exited = 3;
     */
    exited: boolean;
    /**
     * @generated from field: int32 exit_code = 4;
     */
    exitCode: number;
};
/**
 * Describes the message tank.agentctl.v1.OpenEditorTerminalResponse.
 * Use `create(OpenEditorTerminalResponseSchema)` to create a new message.
 */
export declare const OpenEditorTerminalResponseSchema: GenMessage<OpenEditorTerminalResponse>;
/**
 * @generated from message tank.agentctl.v1.WriteEditorTerminalRequest
 */
export type WriteEditorTerminalRequest = Message<"tank.agentctl.v1.WriteEditorTerminalRequest"> & {
    /**
     * @generated from field: string workspace_id = 1;
     */
    workspaceId: string;
    /**
     * @generated from field: string sandbox_id = 2;
     */
    sandboxId: string;
    /**
     * @generated from field: string person_id = 3;
     */
    personId: string;
    /**
     * @generated from field: string terminal_id = 4;
     */
    terminalId: string;
    /**
     * @generated from field: bytes data = 5;
     */
    data: Uint8Array;
    /**
     * @generated from field: uint32 cols = 6;
     */
    cols: number;
    /**
     * @generated from field: uint32 rows = 7;
     */
    rows: number;
};
/**
 * Describes the message tank.agentctl.v1.WriteEditorTerminalRequest.
 * Use `create(WriteEditorTerminalRequestSchema)` to create a new message.
 */
export declare const WriteEditorTerminalRequestSchema: GenMessage<WriteEditorTerminalRequest>;
/**
 * @generated from message tank.agentctl.v1.WriteEditorTerminalResponse
 */
export type WriteEditorTerminalResponse = Message<"tank.agentctl.v1.WriteEditorTerminalResponse"> & {};
/**
 * Describes the message tank.agentctl.v1.WriteEditorTerminalResponse.
 * Use `create(WriteEditorTerminalResponseSchema)` to create a new message.
 */
export declare const WriteEditorTerminalResponseSchema: GenMessage<WriteEditorTerminalResponse>;
/**
 * @generated from message tank.agentctl.v1.EditorSandboxTool
 */
export type EditorSandboxTool = Message<"tank.agentctl.v1.EditorSandboxTool"> & {
    /**
     * "lsp" | "dap"
     *
     * @generated from field: string protocol = 1;
     */
    protocol: string;
    /**
     * @generated from field: string language = 2;
     */
    language: string;
    /**
     * @generated from field: string command = 3;
     */
    command: string;
    /**
     * @generated from field: repeated string languages = 4;
     */
    languages: string[];
};
/**
 * Describes the message tank.agentctl.v1.EditorSandboxTool.
 * Use `create(EditorSandboxToolSchema)` to create a new message.
 */
export declare const EditorSandboxToolSchema: GenMessage<EditorSandboxTool>;
/**
 * @generated from message tank.agentctl.v1.ListEditorSandboxToolsRequest
 */
export type ListEditorSandboxToolsRequest = Message<"tank.agentctl.v1.ListEditorSandboxToolsRequest"> & {
    /**
     * @generated from field: string workspace_id = 1;
     */
    workspaceId: string;
    /**
     * @generated from field: string sandbox_id = 2;
     */
    sandboxId: string;
    /**
     * @generated from field: string person_id = 3;
     */
    personId: string;
};
/**
 * Describes the message tank.agentctl.v1.ListEditorSandboxToolsRequest.
 * Use `create(ListEditorSandboxToolsRequestSchema)` to create a new message.
 */
export declare const ListEditorSandboxToolsRequestSchema: GenMessage<ListEditorSandboxToolsRequest>;
/**
 * @generated from message tank.agentctl.v1.ListEditorSandboxToolsResponse
 */
export type ListEditorSandboxToolsResponse = Message<"tank.agentctl.v1.ListEditorSandboxToolsResponse"> & {
    /**
     * @generated from field: repeated tank.agentctl.v1.EditorSandboxTool tools = 1;
     */
    tools: EditorSandboxTool[];
    /**
     * @generated from field: string root_uri = 2;
     */
    rootUri: string;
};
/**
 * Describes the message tank.agentctl.v1.ListEditorSandboxToolsResponse.
 * Use `create(ListEditorSandboxToolsResponseSchema)` to create a new message.
 */
export declare const ListEditorSandboxToolsResponseSchema: GenMessage<ListEditorSandboxToolsResponse>;
/**
 * @generated from message tank.agentctl.v1.OpenEditorToolSessionRequest
 */
export type OpenEditorToolSessionRequest = Message<"tank.agentctl.v1.OpenEditorToolSessionRequest"> & {
    /**
     * @generated from field: string workspace_id = 1;
     */
    workspaceId: string;
    /**
     * @generated from field: string sandbox_id = 2;
     */
    sandboxId: string;
    /**
     * @generated from field: string person_id = 3;
     */
    personId: string;
    /**
     * @generated from field: string protocol = 4;
     */
    protocol: string;
    /**
     * @generated from field: string language = 5;
     */
    language: string;
    /**
     * @generated from field: string session_id = 6;
     */
    sessionId: string;
};
/**
 * Describes the message tank.agentctl.v1.OpenEditorToolSessionRequest.
 * Use `create(OpenEditorToolSessionRequestSchema)` to create a new message.
 */
export declare const OpenEditorToolSessionRequestSchema: GenMessage<OpenEditorToolSessionRequest>;
/**
 * @generated from message tank.agentctl.v1.OpenEditorToolSessionResponse
 */
export type OpenEditorToolSessionResponse = Message<"tank.agentctl.v1.OpenEditorToolSessionResponse"> & {
    /**
     * @generated from field: string session_id = 1;
     */
    sessionId: string;
    /**
     * @generated from field: string message = 2;
     */
    message: string;
    /**
     * "ok" | "unavailable" | "exited"
     *
     * @generated from field: string status = 3;
     */
    status: string;
    /**
     * @generated from field: string reason = 4;
     */
    reason: string;
    /**
     * @generated from field: string root_uri = 5;
     */
    rootUri: string;
};
/**
 * Describes the message tank.agentctl.v1.OpenEditorToolSessionResponse.
 * Use `create(OpenEditorToolSessionResponseSchema)` to create a new message.
 */
export declare const OpenEditorToolSessionResponseSchema: GenMessage<OpenEditorToolSessionResponse>;
/**
 * @generated from message tank.agentctl.v1.SendEditorToolMessageRequest
 */
export type SendEditorToolMessageRequest = Message<"tank.agentctl.v1.SendEditorToolMessageRequest"> & {
    /**
     * @generated from field: string workspace_id = 1;
     */
    workspaceId: string;
    /**
     * @generated from field: string sandbox_id = 2;
     */
    sandboxId: string;
    /**
     * @generated from field: string person_id = 3;
     */
    personId: string;
    /**
     * @generated from field: string session_id = 4;
     */
    sessionId: string;
    /**
     * @generated from field: string message = 5;
     */
    message: string;
};
/**
 * Describes the message tank.agentctl.v1.SendEditorToolMessageRequest.
 * Use `create(SendEditorToolMessageRequestSchema)` to create a new message.
 */
export declare const SendEditorToolMessageRequestSchema: GenMessage<SendEditorToolMessageRequest>;
/**
 * @generated from message tank.agentctl.v1.SendEditorToolMessageResponse
 */
export type SendEditorToolMessageResponse = Message<"tank.agentctl.v1.SendEditorToolMessageResponse"> & {};
/**
 * Describes the message tank.agentctl.v1.SendEditorToolMessageResponse.
 * Use `create(SendEditorToolMessageResponseSchema)` to create a new message.
 */
export declare const SendEditorToolMessageResponseSchema: GenMessage<SendEditorToolMessageResponse>;
/**
 * @generated from message tank.agentctl.v1.ListEditorExecutionsRequest
 */
export type ListEditorExecutionsRequest = Message<"tank.agentctl.v1.ListEditorExecutionsRequest"> & {
    /**
     * @generated from field: string workspace_id = 1;
     */
    workspaceId: string;
    /**
     * @generated from field: string channel_id = 2;
     */
    channelId: string;
    /**
     * @generated from field: string repo = 3;
     */
    repo: string;
    /**
     * repository-relative
     *
     * @generated from field: string path = 4;
     */
    path: string;
    /**
     * the frame's function name; empty = every stop in the file
     *
     * @generated from field: string symbol = 5;
     */
    symbol: string;
    /**
     * newest first; 0 = 50
     *
     * @generated from field: int32 limit = 6;
     */
    limit: number;
};
/**
 * Describes the message tank.agentctl.v1.ListEditorExecutionsRequest.
 * Use `create(ListEditorExecutionsRequestSchema)` to create a new message.
 */
export declare const ListEditorExecutionsRequestSchema: GenMessage<ListEditorExecutionsRequest>;
/**
 * @generated from message tank.agentctl.v1.EditorExecution
 */
export type EditorExecution = Message<"tank.agentctl.v1.EditorExecution"> & {
    /**
     * the debug session the stop was seen in
     *
     * @generated from field: string session_id = 1;
     */
    sessionId: string;
    /**
     * @generated from field: string sandbox_id = 2;
     */
    sandboxId: string;
    /**
     * @generated from field: string person_id = 3;
     */
    personId: string;
    /**
     * @generated from field: string branch = 4;
     */
    branch: string;
    /**
     * @generated from field: string commit_sha = 5;
     */
    commitSha: string;
    /**
     * @generated from field: google.protobuf.Timestamp at = 6;
     */
    at?: Timestamp;
    /**
     * @generated from field: string symbol = 7;
     */
    symbol: string;
    /**
     * @generated from field: int32 line = 8;
     */
    line: number;
    /**
     * The frame's arguments scope as a JSON object, when the adapter names one.
     *
     * @generated from field: string args_json = 9;
     */
    argsJson: string;
    /**
     * Values of locals at each line the session stopped on in this frame: line -> JSON object.
     *
     * @generated from field: map<int32, string> locals = 10;
     */
    locals: {
        [key: number]: string;
    };
    /**
     * the exception text when the stop was an exception
     *
     * @generated from field: string error = 11;
     */
    error: string;
};
/**
 * Describes the message tank.agentctl.v1.EditorExecution.
 * Use `create(EditorExecutionSchema)` to create a new message.
 */
export declare const EditorExecutionSchema: GenMessage<EditorExecution>;
/**
 * @generated from message tank.agentctl.v1.ListEditorExecutionsResponse
 */
export type ListEditorExecutionsResponse = Message<"tank.agentctl.v1.ListEditorExecutionsResponse"> & {
    /**
     * @generated from field: repeated tank.agentctl.v1.EditorExecution executions = 1;
     */
    executions: EditorExecution[];
    /**
     * "ok" | "empty" | "denied"
     *
     * @generated from field: string status = 2;
     */
    status: string;
    /**
     * @generated from field: string reason = 3;
     */
    reason: string;
};
/**
 * Describes the message tank.agentctl.v1.ListEditorExecutionsResponse.
 * Use `create(ListEditorExecutionsResponseSchema)` to create a new message.
 */
export declare const ListEditorExecutionsResponseSchema: GenMessage<ListEditorExecutionsResponse>;
/**
 * @generated from message tank.agentctl.v1.NotifyGitPushRequest
 */
export type NotifyGitPushRequest = Message<"tank.agentctl.v1.NotifyGitPushRequest"> & {
    /**
     * @generated from field: string workspace_id = 1;
     */
    workspaceId: string;
    /**
     * owner/name, as the workspace names it
     *
     * @generated from field: string repository = 2;
     */
    repository: string;
    /**
     * refs/heads/...
     *
     * @generated from field: string ref = 3;
     */
    ref: string;
    /**
     * the branch's head before the push; all zeros for a new branch
     *
     * @generated from field: string before = 4;
     */
    before: string;
    /**
     * @generated from field: string after = 5;
     */
    after: string;
    /**
     * the person or agent the push is attributed to
     *
     * @generated from field: string pusher = 6;
     */
    pusher: string;
    /**
     * the agent run that pushed, when one did
     *
     * @generated from field: string run_id = 7;
     */
    runId: string;
};
/**
 * Describes the message tank.agentctl.v1.NotifyGitPushRequest.
 * Use `create(NotifyGitPushRequestSchema)` to create a new message.
 */
export declare const NotifyGitPushRequestSchema: GenMessage<NotifyGitPushRequest>;
/**
 * @generated from message tank.agentctl.v1.NotifyGitPushResponse
 */
export type NotifyGitPushResponse = Message<"tank.agentctl.v1.NotifyGitPushResponse"> & {
    /**
     * @generated from field: bool queued = 1;
     */
    queued: boolean;
    /**
     * why nothing was queued
     *
     * @generated from field: string reason = 2;
     */
    reason: string;
};
/**
 * Describes the message tank.agentctl.v1.NotifyGitPushResponse.
 * Use `create(NotifyGitPushResponseSchema)` to create a new message.
 */
export declare const NotifyGitPushResponseSchema: GenMessage<NotifyGitPushResponse>;
/**
 * @generated from message tank.agentctl.v1.OpenRepoPullRequestRequest
 */
export type OpenRepoPullRequestRequest = Message<"tank.agentctl.v1.OpenRepoPullRequestRequest"> & {
    /**
     * @generated from field: string workspace_id = 1;
     */
    workspaceId: string;
    /**
     * @generated from field: string repo = 2;
     */
    repo: string;
    /**
     * @generated from field: string branch = 3;
     */
    branch: string;
    /**
     * @generated from field: string title = 4;
     */
    title: string;
    /**
     * @generated from field: string body = 5;
     */
    body: string;
};
/**
 * Describes the message tank.agentctl.v1.OpenRepoPullRequestRequest.
 * Use `create(OpenRepoPullRequestRequestSchema)` to create a new message.
 */
export declare const OpenRepoPullRequestRequestSchema: GenMessage<OpenRepoPullRequestRequest>;
/**
 * @generated from message tank.agentctl.v1.OpenRepoPullRequestResponse
 */
export type OpenRepoPullRequestResponse = Message<"tank.agentctl.v1.OpenRepoPullRequestResponse"> & {
    /**
     * @generated from field: int32 number = 1;
     */
    number: number;
    /**
     * @generated from field: string url = 2;
     */
    url: string;
    /**
     * @generated from field: bool existed = 3;
     */
    existed: boolean;
    /**
     * "ok" | "denied"
     *
     * @generated from field: string status = 4;
     */
    status: string;
    /**
     * @generated from field: string reason = 5;
     */
    reason: string;
};
/**
 * Describes the message tank.agentctl.v1.OpenRepoPullRequestResponse.
 * Use `create(OpenRepoPullRequestResponseSchema)` to create a new message.
 */
export declare const OpenRepoPullRequestResponseSchema: GenMessage<OpenRepoPullRequestResponse>;
/**
 * @generated from message tank.agentctl.v1.GetRepoPullRequestRequest
 */
export type GetRepoPullRequestRequest = Message<"tank.agentctl.v1.GetRepoPullRequestRequest"> & {
    /**
     * @generated from field: string workspace_id = 1;
     */
    workspaceId: string;
    /**
     * owner/name
     *
     * @generated from field: string repo = 2;
     */
    repo: string;
    /**
     * @generated from field: int32 number = 3;
     */
    number: number;
};
/**
 * Describes the message tank.agentctl.v1.GetRepoPullRequestRequest.
 * Use `create(GetRepoPullRequestRequestSchema)` to create a new message.
 */
export declare const GetRepoPullRequestRequestSchema: GenMessage<GetRepoPullRequestRequest>;
/**
 * @generated from message tank.agentctl.v1.GetRepoPullRequestResponse
 */
export type GetRepoPullRequestResponse = Message<"tank.agentctl.v1.GetRepoPullRequestResponse"> & {
    /**
     * @generated from field: string title = 1;
     */
    title: string;
    /**
     * base branch
     *
     * @generated from field: string base = 2;
     */
    base: string;
    /**
     * head branch
     *
     * @generated from field: string head = 3;
     */
    head: string;
    /**
     * @generated from field: string head_sha = 4;
     */
    headSha: string;
    /**
     * "open" | "closed" | "merged"
     *
     * @generated from field: string state = 5;
     */
    state: string;
    /**
     * @generated from field: string url = 6;
     */
    url: string;
    /**
     * "ok" | "denied" | "not_found"
     *
     * @generated from field: string status = 7;
     */
    status: string;
    /**
     * @generated from field: string reason = 8;
     */
    reason: string;
};
/**
 * Describes the message tank.agentctl.v1.GetRepoPullRequestResponse.
 * Use `create(GetRepoPullRequestResponseSchema)` to create a new message.
 */
export declare const GetRepoPullRequestResponseSchema: GenMessage<GetRepoPullRequestResponse>;
/**
 * @generated from message tank.agentctl.v1.RepoReviewLine
 */
export type RepoReviewLine = Message<"tank.agentctl.v1.RepoReviewLine"> & {
    /**
     * @generated from field: string path = 1;
     */
    path: string;
    /**
     * @generated from field: int32 line = 2;
     */
    line: number;
    /**
     * the line is on the base side of the diff
     *
     * @generated from field: bool old = 3;
     */
    old: boolean;
    /**
     * @generated from field: string body = 4;
     */
    body: string;
};
/**
 * Describes the message tank.agentctl.v1.RepoReviewLine.
 * Use `create(RepoReviewLineSchema)` to create a new message.
 */
export declare const RepoReviewLineSchema: GenMessage<RepoReviewLine>;
/**
 * @generated from message tank.agentctl.v1.SubmitRepoPullRequestReviewRequest
 */
export type SubmitRepoPullRequestReviewRequest = Message<"tank.agentctl.v1.SubmitRepoPullRequestReviewRequest"> & {
    /**
     * @generated from field: string workspace_id = 1;
     */
    workspaceId: string;
    /**
     * @generated from field: string repo = 2;
     */
    repo: string;
    /**
     * @generated from field: int32 number = 3;
     */
    number: number;
    /**
     * "COMMENT" | "APPROVE" | "REQUEST_CHANGES"
     *
     * @generated from field: string event = 4;
     */
    event: string;
    /**
     * @generated from field: string body = 5;
     */
    body: string;
    /**
     * @generated from field: repeated tank.agentctl.v1.RepoReviewLine comments = 6;
     */
    comments: RepoReviewLine[];
    /**
     * the head the person reviewed; refused when it moved
     *
     * @generated from field: string commit_sha = 7;
     */
    commitSha: string;
};
/**
 * Describes the message tank.agentctl.v1.SubmitRepoPullRequestReviewRequest.
 * Use `create(SubmitRepoPullRequestReviewRequestSchema)` to create a new message.
 */
export declare const SubmitRepoPullRequestReviewRequestSchema: GenMessage<SubmitRepoPullRequestReviewRequest>;
/**
 * @generated from message tank.agentctl.v1.SubmitRepoPullRequestReviewResponse
 */
export type SubmitRepoPullRequestReviewResponse = Message<"tank.agentctl.v1.SubmitRepoPullRequestReviewResponse"> & {
    /**
     * @generated from field: string url = 1;
     */
    url: string;
    /**
     * "ok" | "denied" | "stale"
     *
     * @generated from field: string status = 2;
     */
    status: string;
    /**
     * @generated from field: string reason = 3;
     */
    reason: string;
};
/**
 * Describes the message tank.agentctl.v1.SubmitRepoPullRequestReviewResponse.
 * Use `create(SubmitRepoPullRequestReviewResponseSchema)` to create a new message.
 */
export declare const SubmitRepoPullRequestReviewResponseSchema: GenMessage<SubmitRepoPullRequestReviewResponse>;
/**
 * @generated from message tank.agentctl.v1.BuildPreviewRequest
 */
export type BuildPreviewRequest = Message<"tank.agentctl.v1.BuildPreviewRequest"> & {
    /**
     * @generated from field: string workspace_id = 1;
     */
    workspaceId: string;
    /**
     * owner/name
     *
     * @generated from field: string repo = 2;
     */
    repo: string;
    /**
     * branch; empty = the default branch
     *
     * @generated from field: string ref = 3;
     */
    ref: string;
};
/**
 * Describes the message tank.agentctl.v1.BuildPreviewRequest.
 * Use `create(BuildPreviewRequestSchema)` to create a new message.
 */
export declare const BuildPreviewRequestSchema: GenMessage<BuildPreviewRequest>;
/**
 * @generated from message tank.agentctl.v1.BuildPreviewResponse
 */
export type BuildPreviewResponse = Message<"tank.agentctl.v1.BuildPreviewResponse"> & {
    /**
     * "queued" | "building" | "done" | "failed" | "refused"
     *
     * @generated from field: string state = 1;
     */
    state: string;
    /**
     * when done
     *
     * @generated from field: string url = 2;
     */
    url: string;
    /**
     * the commit being or been built
     *
     * @generated from field: string sha = 3;
     */
    sha: string;
    /**
     * when failed or refused, in a sentence
     *
     * @generated from field: string reason = 4;
     */
    reason: string;
    /**
     * @generated from field: string framework = 5;
     */
    framework: string;
};
/**
 * Describes the message tank.agentctl.v1.BuildPreviewResponse.
 * Use `create(BuildPreviewResponseSchema)` to create a new message.
 */
export declare const BuildPreviewResponseSchema: GenMessage<BuildPreviewResponse>;
/**
 * @generated from message tank.agentctl.v1.OpenSetupPullRequestRequest
 */
export type OpenSetupPullRequestRequest = Message<"tank.agentctl.v1.OpenSetupPullRequestRequest"> & {
    /**
     * @generated from field: string workspace_id = 1;
     */
    workspaceId: string;
    /**
     * owner/name, granted to the workspace
     *
     * @generated from field: string repo = 2;
     */
    repo: string;
    /**
     * "tank-verify=…", written to .well-known/tank-verify.txt
     *
     * @generated from field: string verify_token = 3;
     */
    verifyToken: string;
    /**
     * the exact <script> tag, pinned by its hash
     *
     * @generated from field: string bridge_tag = 4;
     */
    bridgeTag: string;
};
/**
 * Describes the message tank.agentctl.v1.OpenSetupPullRequestRequest.
 * Use `create(OpenSetupPullRequestRequestSchema)` to create a new message.
 */
export declare const OpenSetupPullRequestRequestSchema: GenMessage<OpenSetupPullRequestRequest>;
/**
 * @generated from message tank.agentctl.v1.OpenSetupPullRequestResponse
 */
export type OpenSetupPullRequestResponse = Message<"tank.agentctl.v1.OpenSetupPullRequestResponse"> & {
    /**
     * @generated from field: string url = 1;
     */
    url: string;
    /**
     * "open" | "merged" | "closed"
     *
     * @generated from field: string state = 2;
     */
    state: string;
    /**
     * @generated from field: string framework = 3;
     */
    framework: string;
    /**
     * Files the pull request changes, and what it could not place (then the person adds the
     * tag by hand; the note says where).
     *
     * @generated from field: repeated string files = 4;
     */
    files: string[];
    /**
     * @generated from field: string note = 5;
     */
    note: string;
};
/**
 * Describes the message tank.agentctl.v1.OpenSetupPullRequestResponse.
 * Use `create(OpenSetupPullRequestResponseSchema)` to create a new message.
 */
export declare const OpenSetupPullRequestResponseSchema: GenMessage<OpenSetupPullRequestResponse>;
/**
 * @generated from message tank.agentctl.v1.ReadElementAtRequest
 */
export type ReadElementAtRequest = Message<"tank.agentctl.v1.ReadElementAtRequest"> & {
    /**
     * https, public; checked again on TANK's side
     *
     * @generated from field: string url = 1;
     */
    url: string;
    /**
     * @generated from field: int32 viewport_width = 2;
     */
    viewportWidth: number;
    /**
     * @generated from field: int32 viewport_height = 3;
     */
    viewportHeight: number;
    /**
     * @generated from field: double x = 4;
     */
    x: number;
    /**
     * @generated from field: double y = 5;
     */
    y: number;
};
/**
 * Describes the message tank.agentctl.v1.ReadElementAtRequest.
 * Use `create(ReadElementAtRequestSchema)` to create a new message.
 */
export declare const ReadElementAtRequestSchema: GenMessage<ReadElementAtRequest>;
/**
 * @generated from message tank.agentctl.v1.ReadElementAtResponse
 */
export type ReadElementAtResponse = Message<"tank.agentctl.v1.ReadElementAtResponse"> & {
    /**
     * @generated from field: string tag = 1;
     */
    tag: string;
    /**
     * @generated from field: string text = 2;
     */
    text: string;
    /**
     * @generated from field: string test_id = 3;
     */
    testId: string;
    /**
     * @generated from field: repeated string classes = 4;
     */
    classes: string[];
    /**
     * @generated from field: string selector = 5;
     */
    selector: string;
    /**
     * @generated from field: double x = 6;
     */
    x: number;
    /**
     * @generated from field: double y = 7;
     */
    y: number;
    /**
     * @generated from field: double w = 8;
     */
    w: number;
    /**
     * @generated from field: double h = 9;
     */
    h: number;
    /**
     * why nothing was read
     *
     * @generated from field: string note = 10;
     */
    note: string;
};
/**
 * Describes the message tank.agentctl.v1.ReadElementAtResponse.
 * Use `create(ReadElementAtResponseSchema)` to create a new message.
 */
export declare const ReadElementAtResponseSchema: GenMessage<ReadElementAtResponse>;
/**
 * @generated from message tank.agentctl.v1.MergeChangeRequest
 */
export type MergeChangeRequest = Message<"tank.agentctl.v1.MergeChangeRequest"> & {
    /**
     * @generated from field: string workspace_id = 1;
     */
    workspaceId: string;
    /**
     * @generated from field: string thread_root_id = 2;
     */
    threadRootId: string;
    /**
     * @generated from field: string sha = 3;
     */
    sha: string;
};
/**
 * Describes the message tank.agentctl.v1.MergeChangeRequest.
 * Use `create(MergeChangeRequestSchema)` to create a new message.
 */
export declare const MergeChangeRequestSchema: GenMessage<MergeChangeRequest>;
/**
 * @generated from message tank.agentctl.v1.MergeChangeResponse
 */
export type MergeChangeResponse = Message<"tank.agentctl.v1.MergeChangeResponse"> & {
    /**
     * @generated from field: bool merged = 1;
     */
    merged: boolean;
    /**
     * @generated from field: string pull_request_url = 2;
     */
    pullRequestUrl: string;
    /**
     * @generated from field: string note = 3;
     */
    note: string;
};
/**
 * Describes the message tank.agentctl.v1.MergeChangeResponse.
 * Use `create(MergeChangeResponseSchema)` to create a new message.
 */
export declare const MergeChangeResponseSchema: GenMessage<MergeChangeResponse>;
/**
 * What a run is told about one infrastructure connection: enough to choose it and write
 * a command, never a credential.
 *
 * @generated from message tank.agentctl.v1.InfraConnectionBrief
 */
export type InfraConnectionBrief = Message<"tank.agentctl.v1.InfraConnectionBrief"> & {
    /**
     * @generated from field: string name = 1;
     */
    name: string;
    /**
     * @generated from field: tank.infra.v1.Provider provider = 2;
     */
    provider: Provider;
    /**
     * @generated from field: string description = 3;
     */
    description: string;
    /**
     * @generated from field: repeated string regions = 4;
     */
    regions: string[];
    /**
     * Clusters kubectl can reach through it (EKS, GKE, AKS or the cluster itself).
     *
     * @generated from field: repeated string clusters = 5;
     */
    clusters: string[];
    /**
     * The tools it answers: aws, kubectl, gcloud, bq, az, http.
     *
     * @generated from field: repeated string tools = 6;
     */
    tools: string[];
    /**
     * For an API connection, where its paths are relative to.
     *
     * @generated from field: string base_url = 7;
     */
    baseUrl: string;
};
/**
 * Describes the message tank.agentctl.v1.InfraConnectionBrief.
 * Use `create(InfraConnectionBriefSchema)` to create a new message.
 */
export declare const InfraConnectionBriefSchema: GenMessage<InfraConnectionBrief>;
/**
 * What a run is told about one test login: enough to choose it, never its password.
 *
 * @generated from message tank.agentctl.v1.TestLoginBrief
 */
export type TestLoginBrief = Message<"tank.agentctl.v1.TestLoginBrief"> & {
    /**
     * @generated from field: string name = 1;
     */
    name: string;
    /**
     * @generated from field: string login_url = 2;
     */
    loginUrl: string;
    /**
     * The hosts TANK's browser opens with it; anything else is refused.
     *
     * @generated from field: repeated string app_hosts = 3;
     */
    appHosts: string[];
    /**
     * @generated from field: string username = 4;
     */
    username: string;
    /**
     * What it is for, in the admin's words ("a guide account on staging").
     *
     * @generated from field: string description = 5;
     */
    description: string;
    /**
     * @generated from field: bool has_totp = 6;
     */
    hasTotp: boolean;
};
/**
 * Describes the message tank.agentctl.v1.TestLoginBrief.
 * Use `create(TestLoginBriefSchema)` to create a new message.
 */
export declare const TestLoginBriefSchema: GenMessage<TestLoginBrief>;
/**
 * One look at a test-login page, after a step. Nothing in it is a credential: every value of
 * the login is masked out of the text before it leaves TANK's browser and again here.
 *
 * @generated from message tank.agentctl.v1.TestLoginPage
 */
export type TestLoginPage = Message<"tank.agentctl.v1.TestLoginPage"> & {
    /**
     * @generated from field: string session_id = 1;
     */
    sessionId: string;
    /**
     * @generated from field: string url = 2;
     */
    url: string;
    /**
     * @generated from field: string title = 3;
     */
    title: string;
    /**
     * The page as it looks now (JPEG).
     *
     * @generated from field: bytes screenshot = 4;
     */
    screenshot: Uint8Array;
    /**
     * The page's main text.
     *
     * @generated from field: string text = 5;
     */
    text: string;
    /**
     * What can be used on the page, one per line ("12 button \"Save\""): the numbers are what
     * click and fill take.
     *
     * @generated from field: string elements = 6;
     */
    elements: string;
    /**
     * A sentence when the step did not work.
     *
     * @generated from field: string error = 7;
     */
    error: string;
    /**
     * Why TANK would not do it (an undeclared host, a session that is not this run's).
     *
     * @generated from field: string refused = 8;
     */
    refused: string;
    /**
     * With attach: the screenshot as one of this run's files, for a card or report_completion.
     *
     * @generated from field: string file_id = 9;
     */
    fileId: string;
    /**
     * Open only: no sign-in form is left on the page, so TANK believes the sign-in worked.
     *
     * @generated from field: bool signed_in = 10;
     */
    signedIn: boolean;
};
/**
 * Describes the message tank.agentctl.v1.TestLoginPage.
 * Use `create(TestLoginPageSchema)` to create a new message.
 */
export declare const TestLoginPageSchema: GenMessage<TestLoginPage>;
/**
 * @generated from message tank.agentctl.v1.TestLoginOpenRequest
 */
export type TestLoginOpenRequest = Message<"tank.agentctl.v1.TestLoginOpenRequest"> & {
    /**
     * The test login's name. Empty opens url as a public page with no login (any public site;
     * private addresses are refused as everywhere in TANK's browser).
     *
     * @generated from field: string login = 1;
     */
    login: string;
    /**
     * Where to go once signed in: an https address on one of the login's hosts. Empty stays
     * wherever signing in lands. Required when login is empty.
     *
     * @generated from field: string url = 2;
     */
    url: string;
    /**
     * The browser's size in CSS pixels; 1280x800 when zero (393x852 is a phone).
     *
     * @generated from field: int32 width = 3;
     */
    width: number;
    /**
     * @generated from field: int32 height = 4;
     */
    height: number;
    /**
     * One line: why, recorded with the use.
     *
     * @generated from field: string reason = 5;
     */
    reason: string;
    /**
     * @generated from field: bool attach = 6;
     */
    attach: boolean;
    /**
     * @generated from field: string caption = 7;
     */
    caption: string;
};
/**
 * Describes the message tank.agentctl.v1.TestLoginOpenRequest.
 * Use `create(TestLoginOpenRequestSchema)` to create a new message.
 */
export declare const TestLoginOpenRequestSchema: GenMessage<TestLoginOpenRequest>;
/**
 * @generated from message tank.agentctl.v1.TestLoginOpenResponse
 */
export type TestLoginOpenResponse = Message<"tank.agentctl.v1.TestLoginOpenResponse"> & {
    /**
     * @generated from field: tank.agentctl.v1.TestLoginPage page = 1;
     */
    page?: TestLoginPage;
};
/**
 * Describes the message tank.agentctl.v1.TestLoginOpenResponse.
 * Use `create(TestLoginOpenResponseSchema)` to create a new message.
 */
export declare const TestLoginOpenResponseSchema: GenMessage<TestLoginOpenResponse>;
/**
 * @generated from message tank.agentctl.v1.TestLoginActRequest
 */
export type TestLoginActRequest = Message<"tank.agentctl.v1.TestLoginActRequest"> & {
    /**
     * @generated from field: string session_id = 1;
     */
    sessionId: string;
    /**
     * navigate (url) | click (element) | fill (element, text, enter) | type (text) | key (key:
     * Enter, Tab, Escape, Backspace) | scroll (dy) | back | forward | reload | look (a fresh
     * screenshot and the page's text).
     *
     * @generated from field: string action = 2;
     */
    action: string;
    /**
     * @generated from field: string url = 3;
     */
    url: string;
    /**
     * @generated from field: int32 element = 4;
     */
    element: number;
    /**
     * @generated from field: string text = 5;
     */
    text: string;
    /**
     * @generated from field: string key = 6;
     */
    key: string;
    /**
     * @generated from field: int32 dy = 7;
     */
    dy: number;
    /**
     * @generated from field: bool enter = 8;
     */
    enter: boolean;
    /**
     * Keep this step's screenshot as one of the run's files (TestLoginPage.file_id), as proof.
     *
     * @generated from field: bool attach = 9;
     */
    attach: boolean;
    /**
     * @generated from field: string caption = 10;
     */
    caption: string;
};
/**
 * Describes the message tank.agentctl.v1.TestLoginActRequest.
 * Use `create(TestLoginActRequestSchema)` to create a new message.
 */
export declare const TestLoginActRequestSchema: GenMessage<TestLoginActRequest>;
/**
 * @generated from message tank.agentctl.v1.TestLoginActResponse
 */
export type TestLoginActResponse = Message<"tank.agentctl.v1.TestLoginActResponse"> & {
    /**
     * @generated from field: tank.agentctl.v1.TestLoginPage page = 1;
     */
    page?: TestLoginPage;
};
/**
 * Describes the message tank.agentctl.v1.TestLoginActResponse.
 * Use `create(TestLoginActResponseSchema)` to create a new message.
 */
export declare const TestLoginActResponseSchema: GenMessage<TestLoginActResponse>;
/**
 * @generated from message tank.agentctl.v1.TestLoginCloseRequest
 */
export type TestLoginCloseRequest = Message<"tank.agentctl.v1.TestLoginCloseRequest"> & {
    /**
     * @generated from field: string session_id = 1;
     */
    sessionId: string;
};
/**
 * Describes the message tank.agentctl.v1.TestLoginCloseRequest.
 * Use `create(TestLoginCloseRequestSchema)` to create a new message.
 */
export declare const TestLoginCloseRequestSchema: GenMessage<TestLoginCloseRequest>;
/**
 * @generated from message tank.agentctl.v1.TestLoginCloseResponse
 */
export type TestLoginCloseResponse = Message<"tank.agentctl.v1.TestLoginCloseResponse"> & {};
/**
 * Describes the message tank.agentctl.v1.TestLoginCloseResponse.
 * Use `create(TestLoginCloseResponseSchema)` to create a new message.
 */
export declare const TestLoginCloseResponseSchema: GenMessage<TestLoginCloseResponse>;
/**
 * @generated from message tank.agentctl.v1.BrowserRecordStartRequest
 */
export type BrowserRecordStartRequest = Message<"tank.agentctl.v1.BrowserRecordStartRequest"> & {
    /**
     * @generated from field: string session_id = 1;
     */
    sessionId: string;
};
/**
 * Describes the message tank.agentctl.v1.BrowserRecordStartRequest.
 * Use `create(BrowserRecordStartRequestSchema)` to create a new message.
 */
export declare const BrowserRecordStartRequestSchema: GenMessage<BrowserRecordStartRequest>;
/**
 * @generated from message tank.agentctl.v1.BrowserRecordStartResponse
 */
export type BrowserRecordStartResponse = Message<"tank.agentctl.v1.BrowserRecordStartResponse"> & {
    /**
     * Why it did not start (another recording running, a sign-in still going, no such page).
     *
     * @generated from field: string refused = 1;
     */
    refused: string;
    /**
     * How long it may run before it stops by itself, in seconds.
     *
     * @generated from field: int32 max_seconds = 2;
     */
    maxSeconds: number;
};
/**
 * Describes the message tank.agentctl.v1.BrowserRecordStartResponse.
 * Use `create(BrowserRecordStartResponseSchema)` to create a new message.
 */
export declare const BrowserRecordStartResponseSchema: GenMessage<BrowserRecordStartResponse>;
/**
 * @generated from message tank.agentctl.v1.BrowserRecordStopRequest
 */
export type BrowserRecordStopRequest = Message<"tank.agentctl.v1.BrowserRecordStopRequest"> & {
    /**
     * @generated from field: string session_id = 1;
     */
    sessionId: string;
    /**
     * Said with the clip in the thread: what it shows.
     *
     * @generated from field: string caption = 2;
     */
    caption: string;
};
/**
 * Describes the message tank.agentctl.v1.BrowserRecordStopRequest.
 * Use `create(BrowserRecordStopRequestSchema)` to create a new message.
 */
export declare const BrowserRecordStopRequestSchema: GenMessage<BrowserRecordStopRequest>;
/**
 * @generated from message tank.agentctl.v1.BrowserRecordStopResponse
 */
export type BrowserRecordStopResponse = Message<"tank.agentctl.v1.BrowserRecordStopResponse"> & {
    /**
     * The clip (video/mp4), posted in the thread; the task's proof shows it.
     *
     * @generated from field: string file_id = 1;
     */
    fileId: string;
    /**
     * @generated from field: int64 duration_ms = 2;
     */
    durationMs: bigint;
    /**
     * @generated from field: int32 frames = 3;
     */
    frames: number;
    /**
     * @generated from field: string refused = 4;
     */
    refused: string;
    /**
     * @generated from field: string error = 5;
     */
    error: string;
};
/**
 * Describes the message tank.agentctl.v1.BrowserRecordStopResponse.
 * Use `create(BrowserRecordStopResponseSchema)` to create a new message.
 */
export declare const BrowserRecordStopResponseSchema: GenMessage<BrowserRecordStopResponse>;
/**
 * @generated from message tank.agentctl.v1.InfraRunRequest
 */
export type InfraRunRequest = Message<"tank.agentctl.v1.InfraRunRequest"> & {
    /**
     * its name (or id)
     *
     * @generated from field: string connection = 1;
     */
    connection: string;
    /**
     * One command, e.g. "aws logs tail /ecs/api --since 1h" or "kubectl -n prod get pods".
     * For kubectl, cluster picks one of the connection's clusters (default: the first).
     *
     * @generated from field: string command = 2;
     */
    command: string;
    /**
     * @generated from field: string cluster = 3;
     */
    cluster: string;
    /**
     * one line, recorded with the use
     *
     * @generated from field: string reason = 4;
     */
    reason: string;
};
/**
 * Describes the message tank.agentctl.v1.InfraRunRequest.
 * Use `create(InfraRunRequestSchema)` to create a new message.
 */
export declare const InfraRunRequestSchema: GenMessage<InfraRunRequest>;
/**
 * @generated from message tank.agentctl.v1.InfraRunResponse
 */
export type InfraRunResponse = Message<"tank.agentctl.v1.InfraRunResponse"> & {
    /**
     * @generated from field: string output = 1;
     */
    output: string;
    /**
     * @generated from field: int32 exit_code = 2;
     */
    exitCode: number;
    /**
     * Why it did not run: not a read, not this Tread's connection, not connected.
     *
     * @generated from field: string refused = 3;
     */
    refused: string;
    /**
     * @generated from field: bool truncated = 4;
     */
    truncated: boolean;
    /**
     * @generated from field: int64 duration_ms = 5;
     */
    durationMs: bigint;
};
/**
 * Describes the message tank.agentctl.v1.InfraRunResponse.
 * Use `create(InfraRunResponseSchema)` to create a new message.
 */
export declare const InfraRunResponseSchema: GenMessage<InfraRunResponse>;
/**
 * @generated from message tank.agentctl.v1.InfraHttpRequest
 */
export type InfraHttpRequest = Message<"tank.agentctl.v1.InfraHttpRequest"> & {
    /**
     * @generated from field: string connection = 1;
     */
    connection: string;
    /**
     * relative to the connection's base URL, e.g. /api/v2/logs/events
     *
     * @generated from field: string path = 2;
     */
    path: string;
    /**
     * @generated from field: map<string, string> query = 3;
     */
    query: {
        [key: string]: string;
    };
    /**
     * @generated from field: string reason = 4;
     */
    reason: string;
};
/**
 * Describes the message tank.agentctl.v1.InfraHttpRequest.
 * Use `create(InfraHttpRequestSchema)` to create a new message.
 */
export declare const InfraHttpRequestSchema: GenMessage<InfraHttpRequest>;
/**
 * @generated from message tank.agentctl.v1.InfraHttpResponse
 */
export type InfraHttpResponse = Message<"tank.agentctl.v1.InfraHttpResponse"> & {
    /**
     * @generated from field: int32 status = 1;
     */
    status: number;
    /**
     * @generated from field: string body = 2;
     */
    body: string;
    /**
     * @generated from field: string content_type = 3;
     */
    contentType: string;
    /**
     * @generated from field: string refused = 4;
     */
    refused: string;
    /**
     * @generated from field: bool truncated = 5;
     */
    truncated: boolean;
};
/**
 * Describes the message tank.agentctl.v1.InfraHttpResponse.
 * Use `create(InfraHttpResponseSchema)` to create a new message.
 */
export declare const InfraHttpResponseSchema: GenMessage<InfraHttpResponse>;
/**
 * @generated from message tank.agentctl.v1.InfraCostsRequest
 */
export type InfraCostsRequest = Message<"tank.agentctl.v1.InfraCostsRequest"> & {
    /**
     * @generated from field: string connection = 1;
     */
    connection: string;
    /**
     * YYYY-MM-DD, inclusive; the first of this month when empty
     *
     * @generated from field: string start = 2;
     */
    start: string;
    /**
     * YYYY-MM-DD, exclusive; today when empty
     *
     * @generated from field: string end = 3;
     */
    end: string;
};
/**
 * Describes the message tank.agentctl.v1.InfraCostsRequest.
 * Use `create(InfraCostsRequestSchema)` to create a new message.
 */
export declare const InfraCostsRequestSchema: GenMessage<InfraCostsRequest>;
/**
 * @generated from message tank.agentctl.v1.InfraCostLine
 */
export type InfraCostLine = Message<"tank.agentctl.v1.InfraCostLine"> & {
    /**
     * @generated from field: string service = 1;
     */
    service: string;
    /**
     * @generated from field: double amount = 2;
     */
    amount: number;
    /**
     * @generated from field: string currency = 3;
     */
    currency: string;
};
/**
 * Describes the message tank.agentctl.v1.InfraCostLine.
 * Use `create(InfraCostLineSchema)` to create a new message.
 */
export declare const InfraCostLineSchema: GenMessage<InfraCostLine>;
/**
 * @generated from message tank.agentctl.v1.InfraCostsResponse
 */
export type InfraCostsResponse = Message<"tank.agentctl.v1.InfraCostsResponse"> & {
    /**
     * @generated from field: repeated tank.agentctl.v1.InfraCostLine lines = 1;
     */
    lines: InfraCostLine[];
    /**
     * @generated from field: double total = 2;
     */
    total: number;
    /**
     * @generated from field: string currency = 3;
     */
    currency: string;
    /**
     * @generated from field: string note = 4;
     */
    note: string;
    /**
     * @generated from field: string refused = 5;
     */
    refused: string;
};
/**
 * Describes the message tank.agentctl.v1.InfraCostsResponse.
 * Use `create(InfraCostsResponseSchema)` to create a new message.
 */
export declare const InfraCostsResponseSchema: GenMessage<InfraCostsResponse>;
/**
 * @generated from message tank.agentctl.v1.ListRunbooksRequest
 */
export type ListRunbooksRequest = Message<"tank.agentctl.v1.ListRunbooksRequest"> & {};
/**
 * Describes the message tank.agentctl.v1.ListRunbooksRequest.
 * Use `create(ListRunbooksRequestSchema)` to create a new message.
 */
export declare const ListRunbooksRequestSchema: GenMessage<ListRunbooksRequest>;
/**
 * @generated from message tank.agentctl.v1.ListRunbooksResponse
 */
export type ListRunbooksResponse = Message<"tank.agentctl.v1.ListRunbooksResponse"> & {
    /**
     * @generated from field: repeated tank.infra.v1.Runbook runbooks = 1;
     */
    runbooks: Runbook[];
};
/**
 * Describes the message tank.agentctl.v1.ListRunbooksResponse.
 * Use `create(ListRunbooksResponseSchema)` to create a new message.
 */
export declare const ListRunbooksResponseSchema: GenMessage<ListRunbooksResponse>;
/**
 * @generated from message tank.agentctl.v1.RunRunbookRequest
 */
export type RunRunbookRequest = Message<"tank.agentctl.v1.RunRunbookRequest"> & {
    /**
     * its name (or id)
     *
     * @generated from field: string runbook = 1;
     */
    runbook: string;
    /**
     * @generated from field: map<string, string> inputs = 2;
     */
    inputs: {
        [key: string]: string;
    };
    /**
     * Why it should run, in a sentence the approver reads on the card.
     *
     * @generated from field: string reason = 3;
     */
    reason: string;
};
/**
 * Describes the message tank.agentctl.v1.RunRunbookRequest.
 * Use `create(RunRunbookRequestSchema)` to create a new message.
 */
export declare const RunRunbookRequestSchema: GenMessage<RunRunbookRequest>;
/**
 * @generated from message tank.agentctl.v1.RunRunbookResponse
 */
export type RunRunbookResponse = Message<"tank.agentctl.v1.RunRunbookResponse"> & {
    /**
     * @generated from field: string gate_id = 1;
     */
    gateId: string;
    /**
     * @generated from field: string refused = 2;
     */
    refused: string;
    /**
     * @generated from field: string note = 3;
     */
    note: string;
};
/**
 * Describes the message tank.agentctl.v1.RunRunbookResponse.
 * Use `create(RunRunbookResponseSchema)` to create a new message.
 */
export declare const RunRunbookResponseSchema: GenMessage<RunRunbookResponse>;
/**
 * ControlService wrappers for tank.infra.v1 (one request type per RPC).
 *
 * @generated from message tank.agentctl.v1.ListNeuralAppsRequest
 */
export type ListNeuralAppsRequest = Message<"tank.agentctl.v1.ListNeuralAppsRequest"> & {
    /**
     * @generated from field: tank.apps.v1.ListAppsRequest request = 1;
     */
    request?: ListAppsRequest;
};
/**
 * Describes the message tank.agentctl.v1.ListNeuralAppsRequest.
 * Use `create(ListNeuralAppsRequestSchema)` to create a new message.
 */
export declare const ListNeuralAppsRequestSchema: GenMessage<ListNeuralAppsRequest>;
/**
 * @generated from message tank.agentctl.v1.ListNeuralAppsResponse
 */
export type ListNeuralAppsResponse = Message<"tank.agentctl.v1.ListNeuralAppsResponse"> & {
    /**
     * @generated from field: tank.apps.v1.ListAppsResponse response = 1;
     */
    response?: ListAppsResponse;
};
/**
 * Describes the message tank.agentctl.v1.ListNeuralAppsResponse.
 * Use `create(ListNeuralAppsResponseSchema)` to create a new message.
 */
export declare const ListNeuralAppsResponseSchema: GenMessage<ListNeuralAppsResponse>;
/**
 * @generated from message tank.agentctl.v1.GetNeuralAppToolsRequest
 */
export type GetNeuralAppToolsRequest = Message<"tank.agentctl.v1.GetNeuralAppToolsRequest"> & {
    /**
     * @generated from field: tank.apps.v1.GetToolsRequest request = 1;
     */
    request?: GetToolsRequest;
};
/**
 * Describes the message tank.agentctl.v1.GetNeuralAppToolsRequest.
 * Use `create(GetNeuralAppToolsRequestSchema)` to create a new message.
 */
export declare const GetNeuralAppToolsRequestSchema: GenMessage<GetNeuralAppToolsRequest>;
/**
 * @generated from message tank.agentctl.v1.GetNeuralAppToolsResponse
 */
export type GetNeuralAppToolsResponse = Message<"tank.agentctl.v1.GetNeuralAppToolsResponse"> & {
    /**
     * @generated from field: tank.apps.v1.GetToolsResponse response = 1;
     */
    response?: GetToolsResponse;
};
/**
 * Describes the message tank.agentctl.v1.GetNeuralAppToolsResponse.
 * Use `create(GetNeuralAppToolsResponseSchema)` to create a new message.
 */
export declare const GetNeuralAppToolsResponseSchema: GenMessage<GetNeuralAppToolsResponse>;
/**
 * @generated from message tank.agentctl.v1.CallNeuralAppToolRequest
 */
export type CallNeuralAppToolRequest = Message<"tank.agentctl.v1.CallNeuralAppToolRequest"> & {
    /**
     * @generated from field: tank.apps.v1.CallToolRequest request = 1;
     */
    request?: CallToolRequest;
};
/**
 * Describes the message tank.agentctl.v1.CallNeuralAppToolRequest.
 * Use `create(CallNeuralAppToolRequestSchema)` to create a new message.
 */
export declare const CallNeuralAppToolRequestSchema: GenMessage<CallNeuralAppToolRequest>;
/**
 * @generated from message tank.agentctl.v1.CallNeuralAppToolResponse
 */
export type CallNeuralAppToolResponse = Message<"tank.agentctl.v1.CallNeuralAppToolResponse"> & {
    /**
     * @generated from field: tank.apps.v1.CallToolResponse response = 1;
     */
    response?: CallToolResponse;
};
/**
 * Describes the message tank.agentctl.v1.CallNeuralAppToolResponse.
 * Use `create(CallNeuralAppToolResponseSchema)` to create a new message.
 */
export declare const CallNeuralAppToolResponseSchema: GenMessage<CallNeuralAppToolResponse>;
/**
 * The person signing in (a TANK user id), the app (its slug) and where the browser goes once
 * sign-in finishes: https://app.tank.chat/..., tank://... or tank-neural://...; anything else
 * is refused. The control plane adds app_login=signed_in|cancelled|failed and app=<slug>.
 *
 * @generated from message tank.agentctl.v1.StartNeuralAppLoginRequest
 */
export type StartNeuralAppLoginRequest = Message<"tank.agentctl.v1.StartNeuralAppLoginRequest"> & {
    /**
     * @generated from field: string user_id = 1;
     */
    userId: string;
    /**
     * @generated from field: string app_id = 2;
     */
    appId: string;
    /**
     * @generated from field: string return_to = 3;
     */
    returnTo: string;
};
/**
 * Describes the message tank.agentctl.v1.StartNeuralAppLoginRequest.
 * Use `create(StartNeuralAppLoginRequestSchema)` to create a new message.
 */
export declare const StartNeuralAppLoginRequestSchema: GenMessage<StartNeuralAppLoginRequest>;
/**
 * The app's own sign-in page, for the person's browser. Valid for ten minutes, once.
 *
 * @generated from message tank.agentctl.v1.StartNeuralAppLoginResponse
 */
export type StartNeuralAppLoginResponse = Message<"tank.agentctl.v1.StartNeuralAppLoginResponse"> & {
    /**
     * @generated from field: string url = 1;
     */
    url: string;
};
/**
 * Describes the message tank.agentctl.v1.StartNeuralAppLoginResponse.
 * Use `create(StartNeuralAppLoginResponseSchema)` to create a new message.
 */
export declare const StartNeuralAppLoginResponseSchema: GenMessage<StartNeuralAppLoginResponse>;
/**
 * Every app the person has signed in to; an app they have not is absent.
 *
 * @generated from message tank.agentctl.v1.ListNeuralAppAccountsRequest
 */
export type ListNeuralAppAccountsRequest = Message<"tank.agentctl.v1.ListNeuralAppAccountsRequest"> & {
    /**
     * @generated from field: string user_id = 1;
     */
    userId: string;
};
/**
 * Describes the message tank.agentctl.v1.ListNeuralAppAccountsRequest.
 * Use `create(ListNeuralAppAccountsRequestSchema)` to create a new message.
 */
export declare const ListNeuralAppAccountsRequestSchema: GenMessage<ListNeuralAppAccountsRequest>;
/**
 * @generated from message tank.agentctl.v1.ListNeuralAppAccountsResponse
 */
export type ListNeuralAppAccountsResponse = Message<"tank.agentctl.v1.ListNeuralAppAccountsResponse"> & {
    /**
     * @generated from field: repeated tank.apps.v1.AppAccount accounts = 1;
     */
    accounts: AppAccount[];
};
/**
 * Describes the message tank.agentctl.v1.ListNeuralAppAccountsResponse.
 * Use `create(ListNeuralAppAccountsResponseSchema)` to create a new message.
 */
export declare const ListNeuralAppAccountsResponseSchema: GenMessage<ListNeuralAppAccountsResponse>;
/**
 * Revokes the person's token at the app and forgets it. Signing out of an app the person is
 * not signed in to succeeds.
 *
 * @generated from message tank.agentctl.v1.SignOutOfNeuralAppRequest
 */
export type SignOutOfNeuralAppRequest = Message<"tank.agentctl.v1.SignOutOfNeuralAppRequest"> & {
    /**
     * @generated from field: string user_id = 1;
     */
    userId: string;
    /**
     * @generated from field: string app_id = 2;
     */
    appId: string;
};
/**
 * Describes the message tank.agentctl.v1.SignOutOfNeuralAppRequest.
 * Use `create(SignOutOfNeuralAppRequestSchema)` to create a new message.
 */
export declare const SignOutOfNeuralAppRequestSchema: GenMessage<SignOutOfNeuralAppRequest>;
/**
 * @generated from message tank.agentctl.v1.SignOutOfNeuralAppResponse
 */
export type SignOutOfNeuralAppResponse = Message<"tank.agentctl.v1.SignOutOfNeuralAppResponse"> & {};
/**
 * Describes the message tank.agentctl.v1.SignOutOfNeuralAppResponse.
 * Use `create(SignOutOfNeuralAppResponseSchema)` to create a new message.
 */
export declare const SignOutOfNeuralAppResponseSchema: GenMessage<SignOutOfNeuralAppResponse>;
/**
 * @generated from message tank.agentctl.v1.ListInfraConnectionsRequest
 */
export type ListInfraConnectionsRequest = Message<"tank.agentctl.v1.ListInfraConnectionsRequest"> & {
    /**
     * @generated from field: tank.infra.v1.ListConnectionsRequest request = 1;
     */
    request?: ListConnectionsRequest;
};
/**
 * Describes the message tank.agentctl.v1.ListInfraConnectionsRequest.
 * Use `create(ListInfraConnectionsRequestSchema)` to create a new message.
 */
export declare const ListInfraConnectionsRequestSchema: GenMessage<ListInfraConnectionsRequest>;
/**
 * @generated from message tank.agentctl.v1.ReadInfraSignalsRequest
 */
export type ReadInfraSignalsRequest = Message<"tank.agentctl.v1.ReadInfraSignalsRequest"> & {
    /**
     * @generated from field: string workspace_id = 1;
     */
    workspaceId: string;
    /**
     * @generated from field: string channel_id = 2;
     */
    channelId: string;
    /**
     * its name (or id); one the Channel reads
     *
     * @generated from field: string connection = 3;
     */
    connection: string;
    /**
     * What the code maps to there: a log group, a route, a Kubernetes workload ("ns/deploy").
     *
     * @generated from field: string resource = 4;
     */
    resource: string;
    /**
     * 0 = 60, at most 1440
     *
     * @generated from field: int32 since_minutes = 5;
     */
    sinceMinutes: number;
    /**
     * 0 = 20, at most 50
     *
     * @generated from field: int32 log_lines = 6;
     */
    logLines: number;
};
/**
 * Describes the message tank.agentctl.v1.ReadInfraSignalsRequest.
 * Use `create(ReadInfraSignalsRequestSchema)` to create a new message.
 */
export declare const ReadInfraSignalsRequestSchema: GenMessage<ReadInfraSignalsRequest>;
/**
 * @generated from message tank.agentctl.v1.InfraSignalLog
 */
export type InfraSignalLog = Message<"tank.agentctl.v1.InfraSignalLog"> & {
    /**
     * RFC 3339
     *
     * @generated from field: string time = 1;
     */
    time: string;
    /**
     * @generated from field: string level = 2;
     */
    level: string;
    /**
     * @generated from field: string text = 3;
     */
    text: string;
};
/**
 * Describes the message tank.agentctl.v1.InfraSignalLog.
 * Use `create(InfraSignalLogSchema)` to create a new message.
 */
export declare const InfraSignalLogSchema: GenMessage<InfraSignalLog>;
/**
 * @generated from message tank.agentctl.v1.ReadInfraSignalsResponse
 */
export type ReadInfraSignalsResponse = Message<"tank.agentctl.v1.ReadInfraSignalsResponse"> & {
    /**
     * @generated from field: string connection = 1;
     */
    connection: string;
    /**
     * @generated from field: string resource = 2;
     */
    resource: string;
    /**
     * @generated from field: double requests_per_minute = 3;
     */
    requestsPerMinute: number;
    /**
     * 0..1 over the window
     *
     * @generated from field: double error_rate = 4;
     */
    errorRate: number;
    /**
     * the resource's service, from the connection's billing
     *
     * @generated from field: double cost_usd_per_day = 5;
     */
    costUsdPerDay: number;
    /**
     * @generated from field: repeated tank.agentctl.v1.InfraSignalLog logs = 6;
     */
    logs: InfraSignalLog[];
    /**
     * "ok" | "partial" (some figures could not be read; reason says which) | "unmapped" |
     * "refused" (not this Channel's connection, or not a read).
     *
     * @generated from field: string status = 7;
     */
    status: string;
    /**
     * @generated from field: string reason = 8;
     */
    reason: string;
    /**
     * Which figures were read; a figure not listed is unknown, never zero.
     *
     * @generated from field: bool has_requests = 9;
     */
    hasRequests: boolean;
    /**
     * @generated from field: bool has_errors = 10;
     */
    hasErrors: boolean;
    /**
     * @generated from field: bool has_cost = 11;
     */
    hasCost: boolean;
};
/**
 * Describes the message tank.agentctl.v1.ReadInfraSignalsResponse.
 * Use `create(ReadInfraSignalsResponseSchema)` to create a new message.
 */
export declare const ReadInfraSignalsResponseSchema: GenMessage<ReadInfraSignalsResponse>;
/**
 * @generated from message tank.agentctl.v1.ListRepoProductsRequest
 */
export type ListRepoProductsRequest = Message<"tank.agentctl.v1.ListRepoProductsRequest"> & {
    /**
     * @generated from field: string workspace_id = 1;
     */
    workspaceId: string;
    /**
     * owner/name
     *
     * @generated from field: string repo = 2;
     */
    repo: string;
};
/**
 * Describes the message tank.agentctl.v1.ListRepoProductsRequest.
 * Use `create(ListRepoProductsRequestSchema)` to create a new message.
 */
export declare const ListRepoProductsRequestSchema: GenMessage<ListRepoProductsRequest>;
/**
 * @generated from message tank.agentctl.v1.RepoProduct
 */
export type RepoProduct = Message<"tank.agentctl.v1.RepoProduct"> & {
    /**
     * @generated from field: string slug = 1;
     */
    slug: string;
    /**
     * where it is served
     *
     * @generated from field: string url = 2;
     */
    url: string;
    /**
     * running | asleep | crashing | ""
     *
     * @generated from field: string state = 3;
     */
    state: string;
    /**
     * @generated from field: string deployed_sha = 4;
     */
    deployedSha: string;
};
/**
 * Describes the message tank.agentctl.v1.RepoProduct.
 * Use `create(RepoProductSchema)` to create a new message.
 */
export declare const RepoProductSchema: GenMessage<RepoProduct>;
/**
 * @generated from message tank.agentctl.v1.ListRepoProductsResponse
 */
export type ListRepoProductsResponse = Message<"tank.agentctl.v1.ListRepoProductsResponse"> & {
    /**
     * @generated from field: repeated tank.agentctl.v1.RepoProduct products = 1;
     */
    products: RepoProduct[];
};
/**
 * Describes the message tank.agentctl.v1.ListRepoProductsResponse.
 * Use `create(ListRepoProductsResponseSchema)` to create a new message.
 */
export declare const ListRepoProductsResponseSchema: GenMessage<ListRepoProductsResponse>;
/**
 * @generated from message tank.agentctl.v1.ListInfraConnectionsResponse
 */
export type ListInfraConnectionsResponse = Message<"tank.agentctl.v1.ListInfraConnectionsResponse"> & {
    /**
     * @generated from field: tank.infra.v1.ListConnectionsResponse response = 1;
     */
    response?: ListConnectionsResponse;
};
/**
 * Describes the message tank.agentctl.v1.ListInfraConnectionsResponse.
 * Use `create(ListInfraConnectionsResponseSchema)` to create a new message.
 */
export declare const ListInfraConnectionsResponseSchema: GenMessage<ListInfraConnectionsResponse>;
/**
 * @generated from message tank.agentctl.v1.GetInfraConnectionRequest
 */
export type GetInfraConnectionRequest = Message<"tank.agentctl.v1.GetInfraConnectionRequest"> & {
    /**
     * @generated from field: tank.infra.v1.GetConnectionRequest request = 1;
     */
    request?: GetConnectionRequest;
};
/**
 * Describes the message tank.agentctl.v1.GetInfraConnectionRequest.
 * Use `create(GetInfraConnectionRequestSchema)` to create a new message.
 */
export declare const GetInfraConnectionRequestSchema: GenMessage<GetInfraConnectionRequest>;
/**
 * @generated from message tank.agentctl.v1.GetInfraConnectionResponse
 */
export type GetInfraConnectionResponse = Message<"tank.agentctl.v1.GetInfraConnectionResponse"> & {
    /**
     * @generated from field: tank.infra.v1.GetConnectionResponse response = 1;
     */
    response?: GetConnectionResponse;
};
/**
 * Describes the message tank.agentctl.v1.GetInfraConnectionResponse.
 * Use `create(GetInfraConnectionResponseSchema)` to create a new message.
 */
export declare const GetInfraConnectionResponseSchema: GenMessage<GetInfraConnectionResponse>;
/**
 * @generated from message tank.agentctl.v1.CreateInfraConnectionRequest
 */
export type CreateInfraConnectionRequest = Message<"tank.agentctl.v1.CreateInfraConnectionRequest"> & {
    /**
     * @generated from field: tank.infra.v1.CreateConnectionRequest request = 1;
     */
    request?: CreateConnectionRequest;
};
/**
 * Describes the message tank.agentctl.v1.CreateInfraConnectionRequest.
 * Use `create(CreateInfraConnectionRequestSchema)` to create a new message.
 */
export declare const CreateInfraConnectionRequestSchema: GenMessage<CreateInfraConnectionRequest>;
/**
 * @generated from message tank.agentctl.v1.CreateInfraConnectionResponse
 */
export type CreateInfraConnectionResponse = Message<"tank.agentctl.v1.CreateInfraConnectionResponse"> & {
    /**
     * @generated from field: tank.infra.v1.CreateConnectionResponse response = 1;
     */
    response?: CreateConnectionResponse;
};
/**
 * Describes the message tank.agentctl.v1.CreateInfraConnectionResponse.
 * Use `create(CreateInfraConnectionResponseSchema)` to create a new message.
 */
export declare const CreateInfraConnectionResponseSchema: GenMessage<CreateInfraConnectionResponse>;
/**
 * @generated from message tank.agentctl.v1.UpdateInfraConnectionRequest
 */
export type UpdateInfraConnectionRequest = Message<"tank.agentctl.v1.UpdateInfraConnectionRequest"> & {
    /**
     * @generated from field: tank.infra.v1.UpdateConnectionRequest request = 1;
     */
    request?: UpdateConnectionRequest;
};
/**
 * Describes the message tank.agentctl.v1.UpdateInfraConnectionRequest.
 * Use `create(UpdateInfraConnectionRequestSchema)` to create a new message.
 */
export declare const UpdateInfraConnectionRequestSchema: GenMessage<UpdateInfraConnectionRequest>;
/**
 * @generated from message tank.agentctl.v1.UpdateInfraConnectionResponse
 */
export type UpdateInfraConnectionResponse = Message<"tank.agentctl.v1.UpdateInfraConnectionResponse"> & {
    /**
     * @generated from field: tank.infra.v1.UpdateConnectionResponse response = 1;
     */
    response?: UpdateConnectionResponse;
};
/**
 * Describes the message tank.agentctl.v1.UpdateInfraConnectionResponse.
 * Use `create(UpdateInfraConnectionResponseSchema)` to create a new message.
 */
export declare const UpdateInfraConnectionResponseSchema: GenMessage<UpdateInfraConnectionResponse>;
/**
 * @generated from message tank.agentctl.v1.DeleteInfraConnectionRequest
 */
export type DeleteInfraConnectionRequest = Message<"tank.agentctl.v1.DeleteInfraConnectionRequest"> & {
    /**
     * @generated from field: tank.infra.v1.DeleteConnectionRequest request = 1;
     */
    request?: DeleteConnectionRequest;
};
/**
 * Describes the message tank.agentctl.v1.DeleteInfraConnectionRequest.
 * Use `create(DeleteInfraConnectionRequestSchema)` to create a new message.
 */
export declare const DeleteInfraConnectionRequestSchema: GenMessage<DeleteInfraConnectionRequest>;
/**
 * @generated from message tank.agentctl.v1.DeleteInfraConnectionResponse
 */
export type DeleteInfraConnectionResponse = Message<"tank.agentctl.v1.DeleteInfraConnectionResponse"> & {
    /**
     * @generated from field: tank.infra.v1.DeleteConnectionResponse response = 1;
     */
    response?: DeleteConnectionResponse;
};
/**
 * Describes the message tank.agentctl.v1.DeleteInfraConnectionResponse.
 * Use `create(DeleteInfraConnectionResponseSchema)` to create a new message.
 */
export declare const DeleteInfraConnectionResponseSchema: GenMessage<DeleteInfraConnectionResponse>;
/**
 * @generated from message tank.agentctl.v1.TestInfraConnectionRequest
 */
export type TestInfraConnectionRequest = Message<"tank.agentctl.v1.TestInfraConnectionRequest"> & {
    /**
     * @generated from field: tank.infra.v1.TestConnectionRequest request = 1;
     */
    request?: TestConnectionRequest;
};
/**
 * Describes the message tank.agentctl.v1.TestInfraConnectionRequest.
 * Use `create(TestInfraConnectionRequestSchema)` to create a new message.
 */
export declare const TestInfraConnectionRequestSchema: GenMessage<TestInfraConnectionRequest>;
/**
 * @generated from message tank.agentctl.v1.TestInfraConnectionResponse
 */
export type TestInfraConnectionResponse = Message<"tank.agentctl.v1.TestInfraConnectionResponse"> & {
    /**
     * @generated from field: tank.infra.v1.TestConnectionResponse response = 1;
     */
    response?: TestConnectionResponse;
};
/**
 * Describes the message tank.agentctl.v1.TestInfraConnectionResponse.
 * Use `create(TestInfraConnectionResponseSchema)` to create a new message.
 */
export declare const TestInfraConnectionResponseSchema: GenMessage<TestInfraConnectionResponse>;
/**
 * @generated from message tank.agentctl.v1.OpenTestLoginCredentialsRequest
 */
export type OpenTestLoginCredentialsRequest = Message<"tank.agentctl.v1.OpenTestLoginCredentialsRequest"> & {
    /**
     * @generated from field: tank.infra.v1.SignInTestLoginRequest request = 1;
     */
    request?: SignInTestLoginRequest;
};
/**
 * Describes the message tank.agentctl.v1.OpenTestLoginCredentialsRequest.
 * Use `create(OpenTestLoginCredentialsRequestSchema)` to create a new message.
 */
export declare const OpenTestLoginCredentialsRequestSchema: GenMessage<OpenTestLoginCredentialsRequest>;
/**
 * @generated from message tank.agentctl.v1.OpenTestLoginCredentialsResponse
 */
export type OpenTestLoginCredentialsResponse = Message<"tank.agentctl.v1.OpenTestLoginCredentialsResponse"> & {
    /**
     * Empty with refused set when the member may not use the login.
     *
     * @generated from field: string username = 1;
     */
    username: string;
    /**
     * @generated from field: string password = 2;
     */
    password: string;
    /**
     * The one-time codes for now and the next window; empty when the login has no seed.
     *
     * @generated from field: repeated string codes = 3;
     */
    codes: string[];
    /**
     * One sentence a person reads when the login cannot be used.
     *
     * @generated from field: string refused = 4;
     */
    refused: string;
};
/**
 * Describes the message tank.agentctl.v1.OpenTestLoginCredentialsResponse.
 * Use `create(OpenTestLoginCredentialsResponseSchema)` to create a new message.
 */
export declare const OpenTestLoginCredentialsResponseSchema: GenMessage<OpenTestLoginCredentialsResponse>;
/**
 * @generated from message tank.agentctl.v1.GetInfraSetupGuideRequest
 */
export type GetInfraSetupGuideRequest = Message<"tank.agentctl.v1.GetInfraSetupGuideRequest"> & {
    /**
     * @generated from field: tank.infra.v1.GetSetupGuideRequest request = 1;
     */
    request?: GetSetupGuideRequest;
};
/**
 * Describes the message tank.agentctl.v1.GetInfraSetupGuideRequest.
 * Use `create(GetInfraSetupGuideRequestSchema)` to create a new message.
 */
export declare const GetInfraSetupGuideRequestSchema: GenMessage<GetInfraSetupGuideRequest>;
/**
 * @generated from message tank.agentctl.v1.GetInfraSetupGuideResponse
 */
export type GetInfraSetupGuideResponse = Message<"tank.agentctl.v1.GetInfraSetupGuideResponse"> & {
    /**
     * @generated from field: tank.infra.v1.GetSetupGuideResponse response = 1;
     */
    response?: GetSetupGuideResponse;
};
/**
 * Describes the message tank.agentctl.v1.GetInfraSetupGuideResponse.
 * Use `create(GetInfraSetupGuideResponseSchema)` to create a new message.
 */
export declare const GetInfraSetupGuideResponseSchema: GenMessage<GetInfraSetupGuideResponse>;
/**
 * @generated from message tank.agentctl.v1.ListInfraUsesRequest
 */
export type ListInfraUsesRequest = Message<"tank.agentctl.v1.ListInfraUsesRequest"> & {
    /**
     * @generated from field: tank.infra.v1.ListUsesRequest request = 1;
     */
    request?: ListUsesRequest;
};
/**
 * Describes the message tank.agentctl.v1.ListInfraUsesRequest.
 * Use `create(ListInfraUsesRequestSchema)` to create a new message.
 */
export declare const ListInfraUsesRequestSchema: GenMessage<ListInfraUsesRequest>;
/**
 * @generated from message tank.agentctl.v1.ListInfraUsesResponse
 */
export type ListInfraUsesResponse = Message<"tank.agentctl.v1.ListInfraUsesResponse"> & {
    /**
     * @generated from field: tank.infra.v1.ListUsesResponse response = 1;
     */
    response?: ListUsesResponse;
};
/**
 * Describes the message tank.agentctl.v1.ListInfraUsesResponse.
 * Use `create(ListInfraUsesResponseSchema)` to create a new message.
 */
export declare const ListInfraUsesResponseSchema: GenMessage<ListInfraUsesResponse>;
/**
 * @generated from message tank.agentctl.v1.ListInfraRunbooksRequest
 */
export type ListInfraRunbooksRequest = Message<"tank.agentctl.v1.ListInfraRunbooksRequest"> & {
    /**
     * @generated from field: tank.infra.v1.ListRunbooksRequest request = 1;
     */
    request?: ListRunbooksRequest$1;
};
/**
 * Describes the message tank.agentctl.v1.ListInfraRunbooksRequest.
 * Use `create(ListInfraRunbooksRequestSchema)` to create a new message.
 */
export declare const ListInfraRunbooksRequestSchema: GenMessage<ListInfraRunbooksRequest>;
/**
 * @generated from message tank.agentctl.v1.ListInfraRunbooksResponse
 */
export type ListInfraRunbooksResponse = Message<"tank.agentctl.v1.ListInfraRunbooksResponse"> & {
    /**
     * @generated from field: tank.infra.v1.ListRunbooksResponse response = 1;
     */
    response?: ListRunbooksResponse$1;
};
/**
 * Describes the message tank.agentctl.v1.ListInfraRunbooksResponse.
 * Use `create(ListInfraRunbooksResponseSchema)` to create a new message.
 */
export declare const ListInfraRunbooksResponseSchema: GenMessage<ListInfraRunbooksResponse>;
/**
 * @generated from message tank.agentctl.v1.PutInfraRunbookRequest
 */
export type PutInfraRunbookRequest = Message<"tank.agentctl.v1.PutInfraRunbookRequest"> & {
    /**
     * @generated from field: tank.infra.v1.PutRunbookRequest request = 1;
     */
    request?: PutRunbookRequest;
};
/**
 * Describes the message tank.agentctl.v1.PutInfraRunbookRequest.
 * Use `create(PutInfraRunbookRequestSchema)` to create a new message.
 */
export declare const PutInfraRunbookRequestSchema: GenMessage<PutInfraRunbookRequest>;
/**
 * @generated from message tank.agentctl.v1.PutInfraRunbookResponse
 */
export type PutInfraRunbookResponse = Message<"tank.agentctl.v1.PutInfraRunbookResponse"> & {
    /**
     * @generated from field: tank.infra.v1.PutRunbookResponse response = 1;
     */
    response?: PutRunbookResponse;
};
/**
 * Describes the message tank.agentctl.v1.PutInfraRunbookResponse.
 * Use `create(PutInfraRunbookResponseSchema)` to create a new message.
 */
export declare const PutInfraRunbookResponseSchema: GenMessage<PutInfraRunbookResponse>;
/**
 * @generated from message tank.agentctl.v1.DeleteInfraRunbookRequest
 */
export type DeleteInfraRunbookRequest = Message<"tank.agentctl.v1.DeleteInfraRunbookRequest"> & {
    /**
     * @generated from field: tank.infra.v1.DeleteRunbookRequest request = 1;
     */
    request?: DeleteRunbookRequest;
};
/**
 * Describes the message tank.agentctl.v1.DeleteInfraRunbookRequest.
 * Use `create(DeleteInfraRunbookRequestSchema)` to create a new message.
 */
export declare const DeleteInfraRunbookRequestSchema: GenMessage<DeleteInfraRunbookRequest>;
/**
 * @generated from message tank.agentctl.v1.DeleteInfraRunbookResponse
 */
export type DeleteInfraRunbookResponse = Message<"tank.agentctl.v1.DeleteInfraRunbookResponse"> & {
    /**
     * @generated from field: tank.infra.v1.DeleteRunbookResponse response = 1;
     */
    response?: DeleteRunbookResponse;
};
/**
 * Describes the message tank.agentctl.v1.DeleteInfraRunbookResponse.
 * Use `create(DeleteInfraRunbookResponseSchema)` to create a new message.
 */
export declare const DeleteInfraRunbookResponseSchema: GenMessage<DeleteInfraRunbookResponse>;
/**
 * @generated from message tank.agentctl.v1.ListInfraWorkflowCandidatesRequest
 */
export type ListInfraWorkflowCandidatesRequest = Message<"tank.agentctl.v1.ListInfraWorkflowCandidatesRequest"> & {
    /**
     * @generated from field: tank.infra.v1.ListWorkflowCandidatesRequest request = 1;
     */
    request?: ListWorkflowCandidatesRequest;
};
/**
 * Describes the message tank.agentctl.v1.ListInfraWorkflowCandidatesRequest.
 * Use `create(ListInfraWorkflowCandidatesRequestSchema)` to create a new message.
 */
export declare const ListInfraWorkflowCandidatesRequestSchema: GenMessage<ListInfraWorkflowCandidatesRequest>;
/**
 * @generated from message tank.agentctl.v1.ListInfraWorkflowCandidatesResponse
 */
export type ListInfraWorkflowCandidatesResponse = Message<"tank.agentctl.v1.ListInfraWorkflowCandidatesResponse"> & {
    /**
     * @generated from field: tank.infra.v1.ListWorkflowCandidatesResponse response = 1;
     */
    response?: ListWorkflowCandidatesResponse;
};
/**
 * Describes the message tank.agentctl.v1.ListInfraWorkflowCandidatesResponse.
 * Use `create(ListInfraWorkflowCandidatesResponseSchema)` to create a new message.
 */
export declare const ListInfraWorkflowCandidatesResponseSchema: GenMessage<ListInfraWorkflowCandidatesResponse>;
/**
 * @generated from message tank.agentctl.v1.ListInfraRelaysRequest
 */
export type ListInfraRelaysRequest = Message<"tank.agentctl.v1.ListInfraRelaysRequest"> & {
    /**
     * @generated from field: tank.infra.v1.ListRelaysRequest request = 1;
     */
    request?: ListRelaysRequest;
};
/**
 * Describes the message tank.agentctl.v1.ListInfraRelaysRequest.
 * Use `create(ListInfraRelaysRequestSchema)` to create a new message.
 */
export declare const ListInfraRelaysRequestSchema: GenMessage<ListInfraRelaysRequest>;
/**
 * @generated from message tank.agentctl.v1.ListInfraRelaysResponse
 */
export type ListInfraRelaysResponse = Message<"tank.agentctl.v1.ListInfraRelaysResponse"> & {
    /**
     * @generated from field: tank.infra.v1.ListRelaysResponse response = 1;
     */
    response?: ListRelaysResponse;
};
/**
 * Describes the message tank.agentctl.v1.ListInfraRelaysResponse.
 * Use `create(ListInfraRelaysResponseSchema)` to create a new message.
 */
export declare const ListInfraRelaysResponseSchema: GenMessage<ListInfraRelaysResponse>;
/**
 * @generated from message tank.agentctl.v1.CreateInfraRelayRequest
 */
export type CreateInfraRelayRequest = Message<"tank.agentctl.v1.CreateInfraRelayRequest"> & {
    /**
     * @generated from field: tank.infra.v1.CreateRelayRequest request = 1;
     */
    request?: CreateRelayRequest;
};
/**
 * Describes the message tank.agentctl.v1.CreateInfraRelayRequest.
 * Use `create(CreateInfraRelayRequestSchema)` to create a new message.
 */
export declare const CreateInfraRelayRequestSchema: GenMessage<CreateInfraRelayRequest>;
/**
 * @generated from message tank.agentctl.v1.CreateInfraRelayResponse
 */
export type CreateInfraRelayResponse = Message<"tank.agentctl.v1.CreateInfraRelayResponse"> & {
    /**
     * @generated from field: tank.infra.v1.CreateRelayResponse response = 1;
     */
    response?: CreateRelayResponse;
};
/**
 * Describes the message tank.agentctl.v1.CreateInfraRelayResponse.
 * Use `create(CreateInfraRelayResponseSchema)` to create a new message.
 */
export declare const CreateInfraRelayResponseSchema: GenMessage<CreateInfraRelayResponse>;
/**
 * @generated from message tank.agentctl.v1.RevokeInfraRelayRequest
 */
export type RevokeInfraRelayRequest = Message<"tank.agentctl.v1.RevokeInfraRelayRequest"> & {
    /**
     * @generated from field: tank.infra.v1.RevokeRelayRequest request = 1;
     */
    request?: RevokeRelayRequest;
};
/**
 * Describes the message tank.agentctl.v1.RevokeInfraRelayRequest.
 * Use `create(RevokeInfraRelayRequestSchema)` to create a new message.
 */
export declare const RevokeInfraRelayRequestSchema: GenMessage<RevokeInfraRelayRequest>;
/**
 * @generated from message tank.agentctl.v1.RevokeInfraRelayResponse
 */
export type RevokeInfraRelayResponse = Message<"tank.agentctl.v1.RevokeInfraRelayResponse"> & {
    /**
     * @generated from field: tank.infra.v1.RevokeRelayResponse response = 1;
     */
    response?: RevokeRelayResponse;
};
/**
 * Describes the message tank.agentctl.v1.RevokeInfraRelayResponse.
 * Use `create(RevokeInfraRelayResponseSchema)` to create a new message.
 */
export declare const RevokeInfraRelayResponseSchema: GenMessage<RevokeInfraRelayResponse>;
/**
 * @generated from message tank.agentctl.v1.ListInfraReleaseSecretsRequest
 */
export type ListInfraReleaseSecretsRequest = Message<"tank.agentctl.v1.ListInfraReleaseSecretsRequest"> & {
    /**
     * @generated from field: tank.infra.v1.ListReleaseSecretsRequest request = 1;
     */
    request?: ListReleaseSecretsRequest;
};
/**
 * Describes the message tank.agentctl.v1.ListInfraReleaseSecretsRequest.
 * Use `create(ListInfraReleaseSecretsRequestSchema)` to create a new message.
 */
export declare const ListInfraReleaseSecretsRequestSchema: GenMessage<ListInfraReleaseSecretsRequest>;
/**
 * @generated from message tank.agentctl.v1.ListInfraReleaseSecretsResponse
 */
export type ListInfraReleaseSecretsResponse = Message<"tank.agentctl.v1.ListInfraReleaseSecretsResponse"> & {
    /**
     * @generated from field: tank.infra.v1.ListReleaseSecretsResponse response = 1;
     */
    response?: ListReleaseSecretsResponse;
};
/**
 * Describes the message tank.agentctl.v1.ListInfraReleaseSecretsResponse.
 * Use `create(ListInfraReleaseSecretsResponseSchema)` to create a new message.
 */
export declare const ListInfraReleaseSecretsResponseSchema: GenMessage<ListInfraReleaseSecretsResponse>;
/**
 * @generated from message tank.agentctl.v1.PutInfraReleaseSecretRequest
 */
export type PutInfraReleaseSecretRequest = Message<"tank.agentctl.v1.PutInfraReleaseSecretRequest"> & {
    /**
     * @generated from field: tank.infra.v1.PutReleaseSecretRequest request = 1;
     */
    request?: PutReleaseSecretRequest;
};
/**
 * Describes the message tank.agentctl.v1.PutInfraReleaseSecretRequest.
 * Use `create(PutInfraReleaseSecretRequestSchema)` to create a new message.
 */
export declare const PutInfraReleaseSecretRequestSchema: GenMessage<PutInfraReleaseSecretRequest>;
/**
 * @generated from message tank.agentctl.v1.PutInfraReleaseSecretResponse
 */
export type PutInfraReleaseSecretResponse = Message<"tank.agentctl.v1.PutInfraReleaseSecretResponse"> & {
    /**
     * @generated from field: tank.infra.v1.PutReleaseSecretResponse response = 1;
     */
    response?: PutReleaseSecretResponse;
};
/**
 * Describes the message tank.agentctl.v1.PutInfraReleaseSecretResponse.
 * Use `create(PutInfraReleaseSecretResponseSchema)` to create a new message.
 */
export declare const PutInfraReleaseSecretResponseSchema: GenMessage<PutInfraReleaseSecretResponse>;
/**
 * @generated from message tank.agentctl.v1.DeleteInfraReleaseSecretRequest
 */
export type DeleteInfraReleaseSecretRequest = Message<"tank.agentctl.v1.DeleteInfraReleaseSecretRequest"> & {
    /**
     * @generated from field: tank.infra.v1.DeleteReleaseSecretRequest request = 1;
     */
    request?: DeleteReleaseSecretRequest;
};
/**
 * Describes the message tank.agentctl.v1.DeleteInfraReleaseSecretRequest.
 * Use `create(DeleteInfraReleaseSecretRequestSchema)` to create a new message.
 */
export declare const DeleteInfraReleaseSecretRequestSchema: GenMessage<DeleteInfraReleaseSecretRequest>;
/**
 * @generated from message tank.agentctl.v1.DeleteInfraReleaseSecretResponse
 */
export type DeleteInfraReleaseSecretResponse = Message<"tank.agentctl.v1.DeleteInfraReleaseSecretResponse"> & {
    /**
     * @generated from field: tank.infra.v1.DeleteReleaseSecretResponse response = 1;
     */
    response?: DeleteReleaseSecretResponse;
};
/**
 * Describes the message tank.agentctl.v1.DeleteInfraReleaseSecretResponse.
 * Use `create(DeleteInfraReleaseSecretResponseSchema)` to create a new message.
 */
export declare const DeleteInfraReleaseSecretResponseSchema: GenMessage<DeleteInfraReleaseSecretResponse>;
/**
 * Overdrive. The api has already checked who is asking; actor_id is that person, for
 * the audit row. addon says whether the workspace has predicted work.
 *
 * @generated from message tank.agentctl.v1.ListWorkspaceRepoDeliveryRequest
 */
export type ListWorkspaceRepoDeliveryRequest = Message<"tank.agentctl.v1.ListWorkspaceRepoDeliveryRequest"> & {
    /**
     * @generated from field: tank.agent.v1.ListRepoDeliveryRequest request = 1;
     */
    request?: ListRepoDeliveryRequest;
};
/**
 * Describes the message tank.agentctl.v1.ListWorkspaceRepoDeliveryRequest.
 * Use `create(ListWorkspaceRepoDeliveryRequestSchema)` to create a new message.
 */
export declare const ListWorkspaceRepoDeliveryRequestSchema: GenMessage<ListWorkspaceRepoDeliveryRequest>;
/**
 * @generated from message tank.agentctl.v1.ListWorkspaceRepoDeliveryResponse
 */
export type ListWorkspaceRepoDeliveryResponse = Message<"tank.agentctl.v1.ListWorkspaceRepoDeliveryResponse"> & {
    /**
     * @generated from field: tank.agent.v1.ListRepoDeliveryResponse response = 1;
     */
    response?: ListRepoDeliveryResponse;
};
/**
 * Describes the message tank.agentctl.v1.ListWorkspaceRepoDeliveryResponse.
 * Use `create(ListWorkspaceRepoDeliveryResponseSchema)` to create a new message.
 */
export declare const ListWorkspaceRepoDeliveryResponseSchema: GenMessage<ListWorkspaceRepoDeliveryResponse>;
/**
 * @generated from message tank.agentctl.v1.SetWorkspaceRepoDeliveryRequest
 */
export type SetWorkspaceRepoDeliveryRequest = Message<"tank.agentctl.v1.SetWorkspaceRepoDeliveryRequest"> & {
    /**
     * @generated from field: tank.agent.v1.SetRepoDeliveryRequest request = 1;
     */
    request?: SetRepoDeliveryRequest;
    /**
     * @generated from field: string actor_id = 2;
     */
    actorId: string;
};
/**
 * Describes the message tank.agentctl.v1.SetWorkspaceRepoDeliveryRequest.
 * Use `create(SetWorkspaceRepoDeliveryRequestSchema)` to create a new message.
 */
export declare const SetWorkspaceRepoDeliveryRequestSchema: GenMessage<SetWorkspaceRepoDeliveryRequest>;
/**
 * @generated from message tank.agentctl.v1.SetWorkspaceRepoDeliveryResponse
 */
export type SetWorkspaceRepoDeliveryResponse = Message<"tank.agentctl.v1.SetWorkspaceRepoDeliveryResponse"> & {
    /**
     * @generated from field: tank.agent.v1.SetRepoDeliveryResponse response = 1;
     */
    response?: SetRepoDeliveryResponse;
};
/**
 * Describes the message tank.agentctl.v1.SetWorkspaceRepoDeliveryResponse.
 * Use `create(SetWorkspaceRepoDeliveryResponseSchema)` to create a new message.
 */
export declare const SetWorkspaceRepoDeliveryResponseSchema: GenMessage<SetWorkspaceRepoDeliveryResponse>;
/**
 * @generated from message tank.agentctl.v1.SetWorkspaceDeliveryDefaultRequest
 */
export type SetWorkspaceDeliveryDefaultRequest = Message<"tank.agentctl.v1.SetWorkspaceDeliveryDefaultRequest"> & {
    /**
     * @generated from field: tank.agent.v1.SetWorkspaceDeliveryRequest request = 1;
     */
    request?: SetWorkspaceDeliveryRequest;
    /**
     * @generated from field: string actor_id = 2;
     */
    actorId: string;
};
/**
 * Describes the message tank.agentctl.v1.SetWorkspaceDeliveryDefaultRequest.
 * Use `create(SetWorkspaceDeliveryDefaultRequestSchema)` to create a new message.
 */
export declare const SetWorkspaceDeliveryDefaultRequestSchema: GenMessage<SetWorkspaceDeliveryDefaultRequest>;
/**
 * @generated from message tank.agentctl.v1.SetWorkspaceDeliveryDefaultResponse
 */
export type SetWorkspaceDeliveryDefaultResponse = Message<"tank.agentctl.v1.SetWorkspaceDeliveryDefaultResponse"> & {
    /**
     * @generated from field: tank.agent.v1.SetWorkspaceDeliveryResponse response = 1;
     */
    response?: SetWorkspaceDeliveryResponse;
};
/**
 * Describes the message tank.agentctl.v1.SetWorkspaceDeliveryDefaultResponse.
 * Use `create(SetWorkspaceDeliveryDefaultResponseSchema)` to create a new message.
 */
export declare const SetWorkspaceDeliveryDefaultResponseSchema: GenMessage<SetWorkspaceDeliveryDefaultResponse>;
/**
 * @generated from message tank.agentctl.v1.SetWorkspaceAutoDefaultRequest
 */
export type SetWorkspaceAutoDefaultRequest = Message<"tank.agentctl.v1.SetWorkspaceAutoDefaultRequest"> & {
    /**
     * @generated from field: tank.agent.v1.SetWorkspaceAutoRequest request = 1;
     */
    request?: SetWorkspaceAutoRequest;
    /**
     * @generated from field: string actor_id = 2;
     */
    actorId: string;
};
/**
 * Describes the message tank.agentctl.v1.SetWorkspaceAutoDefaultRequest.
 * Use `create(SetWorkspaceAutoDefaultRequestSchema)` to create a new message.
 */
export declare const SetWorkspaceAutoDefaultRequestSchema: GenMessage<SetWorkspaceAutoDefaultRequest>;
/**
 * @generated from message tank.agentctl.v1.SetWorkspaceAutoDefaultResponse
 */
export type SetWorkspaceAutoDefaultResponse = Message<"tank.agentctl.v1.SetWorkspaceAutoDefaultResponse"> & {
    /**
     * @generated from field: tank.agent.v1.SetWorkspaceAutoResponse response = 1;
     */
    response?: SetWorkspaceAutoResponse;
};
/**
 * Describes the message tank.agentctl.v1.SetWorkspaceAutoDefaultResponse.
 * Use `create(SetWorkspaceAutoDefaultResponseSchema)` to create a new message.
 */
export declare const SetWorkspaceAutoDefaultResponseSchema: GenMessage<SetWorkspaceAutoDefaultResponse>;
/**
 * @generated from message tank.agentctl.v1.ListWorkspacePredictedWorkRequest
 */
export type ListWorkspacePredictedWorkRequest = Message<"tank.agentctl.v1.ListWorkspacePredictedWorkRequest"> & {
    /**
     * @generated from field: tank.agent.v1.ListPredictedWorkRequest request = 1;
     */
    request?: ListPredictedWorkRequest;
    /**
     * @generated from field: bool addon = 2;
     */
    addon: boolean;
};
/**
 * Describes the message tank.agentctl.v1.ListWorkspacePredictedWorkRequest.
 * Use `create(ListWorkspacePredictedWorkRequestSchema)` to create a new message.
 */
export declare const ListWorkspacePredictedWorkRequestSchema: GenMessage<ListWorkspacePredictedWorkRequest>;
/**
 * @generated from message tank.agentctl.v1.ListWorkspacePredictedWorkResponse
 */
export type ListWorkspacePredictedWorkResponse = Message<"tank.agentctl.v1.ListWorkspacePredictedWorkResponse"> & {
    /**
     * @generated from field: tank.agent.v1.ListPredictedWorkResponse response = 1;
     */
    response?: ListPredictedWorkResponse;
};
/**
 * Describes the message tank.agentctl.v1.ListWorkspacePredictedWorkResponse.
 * Use `create(ListWorkspacePredictedWorkResponseSchema)` to create a new message.
 */
export declare const ListWorkspacePredictedWorkResponseSchema: GenMessage<ListWorkspacePredictedWorkResponse>;
/**
 * @generated from message tank.agentctl.v1.DismissWorkspacePredictedWorkRequest
 */
export type DismissWorkspacePredictedWorkRequest = Message<"tank.agentctl.v1.DismissWorkspacePredictedWorkRequest"> & {
    /**
     * @generated from field: tank.agent.v1.DismissPredictedWorkRequest request = 1;
     */
    request?: DismissPredictedWorkRequest;
    /**
     * @generated from field: string actor_id = 2;
     */
    actorId: string;
};
/**
 * Describes the message tank.agentctl.v1.DismissWorkspacePredictedWorkRequest.
 * Use `create(DismissWorkspacePredictedWorkRequestSchema)` to create a new message.
 */
export declare const DismissWorkspacePredictedWorkRequestSchema: GenMessage<DismissWorkspacePredictedWorkRequest>;
/**
 * @generated from message tank.agentctl.v1.DismissWorkspacePredictedWorkResponse
 */
export type DismissWorkspacePredictedWorkResponse = Message<"tank.agentctl.v1.DismissWorkspacePredictedWorkResponse"> & {};
/**
 * Describes the message tank.agentctl.v1.DismissWorkspacePredictedWorkResponse.
 * Use `create(DismissWorkspacePredictedWorkResponseSchema)` to create a new message.
 */
export declare const DismissWorkspacePredictedWorkResponseSchema: GenMessage<DismissWorkspacePredictedWorkResponse>;
/**
 * addon says whether the workspace has the add-on: without it nothing was built to take.
 *
 * @generated from message tank.agentctl.v1.TakeWorkspacePredictedWorkRequest
 */
export type TakeWorkspacePredictedWorkRequest = Message<"tank.agentctl.v1.TakeWorkspacePredictedWorkRequest"> & {
    /**
     * @generated from field: tank.agent.v1.TakePredictedWorkRequest request = 1;
     */
    request?: TakePredictedWorkRequest;
    /**
     * @generated from field: string actor_id = 2;
     */
    actorId: string;
    /**
     * @generated from field: bool addon = 3;
     */
    addon: boolean;
};
/**
 * Describes the message tank.agentctl.v1.TakeWorkspacePredictedWorkRequest.
 * Use `create(TakeWorkspacePredictedWorkRequestSchema)` to create a new message.
 */
export declare const TakeWorkspacePredictedWorkRequestSchema: GenMessage<TakeWorkspacePredictedWorkRequest>;
/**
 * @generated from message tank.agentctl.v1.TakeWorkspacePredictedWorkResponse
 */
export type TakeWorkspacePredictedWorkResponse = Message<"tank.agentctl.v1.TakeWorkspacePredictedWorkResponse"> & {
    /**
     * @generated from field: tank.agent.v1.TakePredictedWorkResponse response = 1;
     */
    response?: TakePredictedWorkResponse;
};
/**
 * Describes the message tank.agentctl.v1.TakeWorkspacePredictedWorkResponse.
 * Use `create(TakeWorkspacePredictedWorkResponseSchema)` to create a new message.
 */
export declare const TakeWorkspacePredictedWorkResponseSchema: GenMessage<TakeWorkspacePredictedWorkResponse>;
/**
 * @generated from message tank.agentctl.v1.PublishPageRequest
 */
export type PublishPageRequest = Message<"tank.agentctl.v1.PublishPageRequest"> & {
    /**
     * The page that opens first, relative to the folder: "index.html", "guides-white.html".
     *
     * @generated from field: string entry = 1;
     */
    entry: string;
    /**
     * What it is, in a few words, for the thread.
     *
     * @generated from field: string title = 2;
     */
    title: string;
    /**
     * The page's files, sent with the request: the control plane writes them to the previews
     * bucket itself, so the sandbox keeps no storage credential and no storage egress (the
     * upload permit below is unused). With files, the response carries the page's url.
     *
     * @generated from field: repeated tank.agentctl.v1.PageFile files = 3;
     */
    files: PageFile[];
};
/**
 * Describes the message tank.agentctl.v1.PublishPageRequest.
 * Use `create(PublishPageRequestSchema)` to create a new message.
 */
export declare const PublishPageRequestSchema: GenMessage<PublishPageRequest>;
/**
 * @generated from message tank.agentctl.v1.PageFile
 */
export type PageFile = Message<"tank.agentctl.v1.PageFile"> & {
    /**
     * Its path in the folder: "guides-white.html", "img/hero.jpg".
     *
     * @generated from field: string path = 1;
     */
    path: string;
    /**
     * @generated from field: bytes content = 2;
     */
    content: Uint8Array;
};
/**
 * Describes the message tank.agentctl.v1.PageFile.
 * Use `create(PageFileSchema)` to create a new message.
 */
export declare const PageFileSchema: GenMessage<PageFile>;
/**
 * @generated from message tank.agentctl.v1.PublishPageResponse
 */
export type PublishPageResponse = Message<"tank.agentctl.v1.PublishPageResponse"> & {
    /**
     * @generated from field: string build_id = 1;
     */
    buildId: string;
    /**
     * Each file is POSTed to upload_url as multipart form data with upload_fields and its own
     * key, key_prefix + its path in the folder.
     *
     * @generated from field: string upload_url = 2;
     */
    uploadUrl: string;
    /**
     * @generated from field: map<string, string> upload_fields = 3;
     */
    uploadFields: {
        [key: string]: string;
    };
    /**
     * @generated from field: string key_prefix = 4;
     */
    keyPrefix: string;
    /**
     * Why there is no permit, in plain words; empty when there is one.
     *
     * @generated from field: string refused = 5;
     */
    refused: string;
    /**
     * The published page's address for people, when files came with the request.
     *
     * @generated from field: string url = 6;
     */
    url: string;
};
/**
 * Describes the message tank.agentctl.v1.PublishPageResponse.
 * Use `create(PublishPageResponseSchema)` to create a new message.
 */
export declare const PublishPageResponseSchema: GenMessage<PublishPageResponse>;
/**
 * @generated from message tank.agentctl.v1.PagePublishedRequest
 */
export type PagePublishedRequest = Message<"tank.agentctl.v1.PagePublishedRequest"> & {
    /**
     * @generated from field: string build_id = 1;
     */
    buildId: string;
    /**
     * @generated from field: string entry = 2;
     */
    entry: string;
    /**
     * @generated from field: int32 files = 3;
     */
    files: number;
};
/**
 * Describes the message tank.agentctl.v1.PagePublishedRequest.
 * Use `create(PagePublishedRequestSchema)` to create a new message.
 */
export declare const PagePublishedRequestSchema: GenMessage<PagePublishedRequest>;
/**
 * @generated from message tank.agentctl.v1.PagePublishedResponse
 */
export type PagePublishedResponse = Message<"tank.agentctl.v1.PagePublishedResponse"> & {
    /**
     * The page's address for people, ready to post.
     *
     * @generated from field: string url = 1;
     */
    url: string;
};
/**
 * Describes the message tank.agentctl.v1.PagePublishedResponse.
 * Use `create(PagePublishedResponseSchema)` to create a new message.
 */
export declare const PagePublishedResponseSchema: GenMessage<PagePublishedResponse>;
/**
 * Long-poll by a warm sandbox. Returns when a run claims it, when it is no longer wanted, or
 * after wait_ms with WAITING so the sandbox asks again. Carries
 * "Authorization: Bearer <WARM_TOKEN>".
 *
 * @generated from message tank.agentctl.v1.AwaitClaimRequest
 */
export type AwaitClaimRequest = Message<"tank.agentctl.v1.AwaitClaimRequest"> & {
    /**
     * @generated from field: int32 wait_ms = 1;
     */
    waitMs: number;
    /**
     * The sandbox's own X25519 public key (32 bytes), made when it started and kept in its
     * memory only. The run's tokens are sealed to it.
     *
     * @generated from field: bytes public_key = 2;
     */
    publicKey: Uint8Array;
    /**
     * True once the repositories are cloned and dependencies installed: only a ready
     * sandbox is claimed.
     *
     * @generated from field: bool ready = 3;
     */
    ready: boolean;
    /**
     * What the sandbox has done, for the run panel and the speed report (e.g. "cloned
     * owner/web at 1a2b3c4, dependencies installed in 41 s").
     *
     * @generated from field: string detail = 4;
     */
    detail: string;
};
/**
 * Describes the message tank.agentctl.v1.AwaitClaimRequest.
 * Use `create(AwaitClaimRequestSchema)` to create a new message.
 */
export declare const AwaitClaimRequestSchema: GenMessage<AwaitClaimRequest>;
/**
 * @generated from message tank.agentctl.v1.AwaitClaimResponse
 */
export type AwaitClaimResponse = Message<"tank.agentctl.v1.AwaitClaimResponse"> & {
    /**
     * @generated from field: tank.agentctl.v1.WarmState state = 1;
     */
    state: WarmState;
    /**
     * CLAIMED: the environment the run's own sandbox would have started with, without its
     * two tokens (RUN_ID, BRANCH, PHASE, MODEL, ...).
     *
     * @generated from field: map<string, string> env = 2;
     */
    env: {
        [key: string]: string;
    };
    /**
     * CLAIMED: the run token and the LLM token as JSON {"run_token":…,"llm_token":…},
     * sealed to public_key: the control plane's ephemeral X25519 public key (32 bytes), a
     * 12-byte nonce, then AES-256-GCM ciphertext under SHA-256(shared secret).
     *
     * @generated from field: bytes sealed_tokens = 3;
     */
    sealedTokens: Uint8Array;
};
/**
 * Describes the message tank.agentctl.v1.AwaitClaimResponse.
 * Use `create(AwaitClaimResponseSchema)` to create a new message.
 */
export declare const AwaitClaimResponseSchema: GenMessage<AwaitClaimResponse>;
/**
 * @generated from message tank.agentctl.v1.NoteActivityRequest
 */
export type NoteActivityRequest = Message<"tank.agentctl.v1.NoteActivityRequest"> & {
    /**
     * @generated from field: string workspace_id = 1;
     */
    workspaceId: string;
    /**
     * Empty for WORKSPACE_OPENED.
     *
     * @generated from field: string channel_id = 2;
     */
    channelId: string;
    /**
     * @generated from field: string user_id = 3;
     */
    userId: string;
    /**
     * @generated from field: tank.agentctl.v1.ActivityKind kind = 4;
     */
    kind: ActivityKind;
    /**
     * The thread, when the activity is in one.
     *
     * @generated from field: string thread_root_id = 5;
     */
    threadRootId: string;
};
/**
 * Describes the message tank.agentctl.v1.NoteActivityRequest.
 * Use `create(NoteActivityRequestSchema)` to create a new message.
 */
export declare const NoteActivityRequestSchema: GenMessage<NoteActivityRequest>;
/**
 * @generated from message tank.agentctl.v1.NoteActivityResponse
 */
export type NoteActivityResponse = Message<"tank.agentctl.v1.NoteActivityResponse"> & {
    /**
     * A sandbox is warm, or being warmed, for this Tread.
     *
     * @generated from field: bool warming = 1;
     */
    warming: boolean;
};
/**
 * Describes the message tank.agentctl.v1.NoteActivityResponse.
 * Use `create(NoteActivityResponseSchema)` to create a new message.
 */
export declare const NoteActivityResponseSchema: GenMessage<NoteActivityResponse>;
/**
 * @generated from message tank.agentctl.v1.ProveFixRequest
 */
export type ProveFixRequest = Message<"tank.agentctl.v1.ProveFixRequest"> & {
    /**
     * The repository the fix was pushed to; empty is the run's own.
     *
     * @generated from field: string repo = 1;
     */
    repo: string;
    /**
     * The branch the runner pushed there; empty is the run's own branch.
     *
     * @generated from field: string branch = 2;
     */
    branch: string;
    /**
     * The shell line that runs the test reproducing the reported behavior, from the
     * repository's root (e.g. "npx jest src/test/layout/neural.matrix.part1of4.test.tsx -t composer").
     *
     * @generated from field: string command = 3;
     */
    command: string;
    /**
     * A short name for what it proves.
     *
     * @generated from field: string name = 4;
     */
    name: string;
};
/**
 * Describes the message tank.agentctl.v1.ProveFixRequest.
 * Use `create(ProveFixRequestSchema)` to create a new message.
 */
export declare const ProveFixRequestSchema: GenMessage<ProveFixRequest>;
/**
 * @generated from message tank.agentctl.v1.ProveFixResponse
 */
export type ProveFixResponse = Message<"tank.agentctl.v1.ProveFixResponse"> & {
    /**
     * Both halves held: the test failed without the fix and passed with it.
     *
     * @generated from field: bool proven = 1;
     */
    proven: boolean;
    /**
     * @generated from field: string head_sha = 2;
     */
    headSha: string;
    /**
     * @generated from field: string base_sha = 3;
     */
    baseSha: string;
    /**
     * @generated from field: int32 red_exit = 4;
     */
    redExit: number;
    /**
     * @generated from field: int32 green_exit = 5;
     */
    greenExit: number;
    /**
     * @generated from field: string red_excerpt = 6;
     */
    redExcerpt: string;
    /**
     * @generated from field: string green_excerpt = 7;
     */
    greenExcerpt: string;
    /**
     * What happened, for the agent: why it is not proven and what to do.
     *
     * @generated from field: string message = 8;
     */
    message: string;
};
/**
 * Describes the message tank.agentctl.v1.ProveFixResponse.
 * Use `create(ProveFixResponseSchema)` to create a new message.
 */
export declare const ProveFixResponseSchema: GenMessage<ProveFixResponse>;
/**
 * One URL an acceptance check fetches: it must answer 200, and its body must hold marker
 * when one is given.
 *
 * @generated from message tank.agentctl.v1.AcceptanceUrl
 */
export type AcceptanceUrl = Message<"tank.agentctl.v1.AcceptanceUrl"> & {
    /**
     * @generated from field: string url = 1;
     */
    url: string;
    /**
     * @generated from field: string marker = 2;
     */
    marker: string;
};
/**
 * Describes the message tank.agentctl.v1.AcceptanceUrl.
 * Use `create(AcceptanceUrlSchema)` to create a new message.
 */
export declare const AcceptanceUrlSchema: GenMessage<AcceptanceUrl>;
/**
 * @generated from message tank.agentctl.v1.SetAcceptanceCheckRequest
 */
export type SetAcceptanceCheckRequest = Message<"tank.agentctl.v1.SetAcceptanceCheckRequest"> & {
    /**
     * A short name for what the check proves.
     *
     * @generated from field: string name = 1;
     */
    name: string;
    /**
     * Shell lines run from the repository's root on the pushed commit; each must exit 0.
     *
     * @generated from field: repeated string commands = 2;
     */
    commands: string[];
    /**
     * URLs that must answer 200 (with the marker) once the change is live.
     *
     * @generated from field: repeated tank.agentctl.v1.AcceptanceUrl urls = 3;
     */
    urls: AcceptanceUrl[];
    /**
     * The repository the commands run in; empty is the run's own.
     *
     * @generated from field: string repo = 4;
     */
    repo: string;
};
/**
 * Describes the message tank.agentctl.v1.SetAcceptanceCheckRequest.
 * Use `create(SetAcceptanceCheckRequestSchema)` to create a new message.
 */
export declare const SetAcceptanceCheckRequestSchema: GenMessage<SetAcceptanceCheckRequest>;
/**
 * @generated from message tank.agentctl.v1.SetAcceptanceCheckResponse
 */
export type SetAcceptanceCheckResponse = Message<"tank.agentctl.v1.SetAcceptanceCheckResponse"> & {
    /**
     * What TANK recorded and when it will run the check, for the agent.
     *
     * @generated from field: string message = 1;
     */
    message: string;
    /**
     * How many times this run has stated its check (1 the first time).
     *
     * @generated from field: int32 revision = 2;
     */
    revision: number;
};
/**
 * Describes the message tank.agentctl.v1.SetAcceptanceCheckResponse.
 * Use `create(SetAcceptanceCheckResponseSchema)` to create a new message.
 */
export declare const SetAcceptanceCheckResponseSchema: GenMessage<SetAcceptanceCheckResponse>;
/**
 * Phase the runner is being started for. The control plane decides; the runner
 * picks its permission mode from it (planning -> "plan", implementing ->
 * "acceptEdits").
 *
 * @generated from enum tank.agentctl.v1.RunPhase
 */
export declare enum RunPhase {
    /**
     * @generated from enum value: RUN_PHASE_UNSPECIFIED = 0;
     */
    UNSPECIFIED = 0,
    /**
     * @generated from enum value: RUN_PHASE_PLANNING = 1;
     */
    PLANNING = 1,
    /**
     * @generated from enum value: RUN_PHASE_IMPLEMENTING = 2;
     */
    IMPLEMENTING = 2
}
/**
 * Describes the enum tank.agentctl.v1.RunPhase.
 */
export declare const RunPhaseSchema: GenEnum<RunPhase>;
/**
 * What the control plane forwards to people from a runner's event stream: only
 * ASSISTANT_DELTA and STATUS (the planning phase included) become
 * tank.events.v1.AgentStreamDelta, and only to users whose live output setting for that
 * thread (channel_id plus thread_root_id) is on.
 * Tool input and output (TOOL_CALL, TOOL_RESULT, PERMISSION_REQUEST), usage, results and
 * log lines are never forwarded as stream deltas.
 *
 * @generated from enum tank.agentctl.v1.RunEventKind
 */
export declare enum RunEventKind {
    /**
     * @generated from enum value: RUN_EVENT_KIND_UNSPECIFIED = 0;
     */
    UNSPECIFIED = 0,
    /**
     * RunEvent.text is a chunk to append, not the text so far.
     *
     * @generated from enum value: RUN_EVENT_KIND_ASSISTANT_DELTA = 1;
     */
    ASSISTANT_DELTA = 1,
    /**
     * @generated from enum value: RUN_EVENT_KIND_TOOL_CALL = 2;
     */
    TOOL_CALL = 2,
    /**
     * @generated from enum value: RUN_EVENT_KIND_TOOL_RESULT = 3;
     */
    TOOL_RESULT = 3,
    /**
     * @generated from enum value: RUN_EVENT_KIND_PERMISSION_REQUEST = 4;
     */
    PERMISSION_REQUEST = 4,
    /**
     * @generated from enum value: RUN_EVENT_KIND_RESULT = 5;
     */
    RESULT = 5,
    /**
     * @generated from enum value: RUN_EVENT_KIND_USAGE = 6;
     */
    USAGE = 6,
    /**
     * @generated from enum value: RUN_EVENT_KIND_STATUS = 7;
     */
    STATUS = 7,
    /**
     * @generated from enum value: RUN_EVENT_KIND_LOG = 8;
     */
    LOG = 8
}
/**
 * Describes the enum tank.agentctl.v1.RunEventKind.
 */
export declare const RunEventKindSchema: GenEnum<RunEventKind>;
/**
 * Human -> agent traffic queued by the control plane for the runner: steer
 * messages, approval decisions, question answers, cancel.
 *
 * @generated from enum tank.agentctl.v1.InboxKind
 */
export declare enum InboxKind {
    /**
     * @generated from enum value: INBOX_KIND_UNSPECIFIED = 0;
     */
    UNSPECIFIED = 0,
    /**
     * @generated from enum value: INBOX_KIND_STEER = 1;
     */
    STEER = 1,
    /**
     * @generated from enum value: INBOX_KIND_APPROVAL = 2;
     */
    APPROVAL = 2,
    /**
     * @generated from enum value: INBOX_KIND_ANSWER = 3;
     */
    ANSWER = 3,
    /**
     * @generated from enum value: INBOX_KIND_CANCEL = 4;
     */
    CANCEL = 4,
    /**
     * A hand-off this run made has ended: text carries the child's result, handoff the rest.
     *
     * @generated from enum value: INBOX_KIND_HANDOFF = 5;
     */
    HANDOFF = 5
}
/**
 * Describes the enum tank.agentctl.v1.InboxKind.
 */
export declare const InboxKindSchema: GenEnum<InboxKind>;
/**
 * Warm sandboxes (Lightning, 2026-11-29: "depending on activity in a workspace, get ready").
 * A Tread with recent activity keeps a sandbox running with its repositories cloned at the
 * current head and dependencies installed, so a run there starts in it instead of in a new
 * pod. The warm sandbox belongs to no run and holds no run's credential: its own token opens
 * AwaitClaim, the read-only git proxy for the Tread's repositories and the egress proxy for
 * the Tread's hosts, and nothing else (no model, no thread, no secret). When a run in that
 * Tread and workspace starts, the control plane claims the sandbox for it and seals the run's
 * tokens to the public key the sandbox sent, so they exist in plaintext only inside the
 * claimed pod; the warm token stops working at the claim.
 *
 * @generated from enum tank.agentctl.v1.WarmState
 */
export declare enum WarmState {
    /**
     * @generated from enum value: WARM_STATE_UNSPECIFIED = 0;
     */
    UNSPECIFIED = 0,
    /**
     * Nothing yet; ask again.
     *
     * @generated from enum value: WARM_STATE_WAITING = 1;
     */
    WAITING = 1,
    /**
     * A run claimed this sandbox: `env` and `sealed_tokens` are set.
     *
     * @generated from enum value: WARM_STATE_CLAIMED = 2;
     */
    CLAIMED = 2,
    /**
     * The sandbox is no longer wanted (expired, its Tread went quiet, warming was turned
     * off): the runner exits cleanly.
     *
     * @generated from enum value: WARM_STATE_OVER = 3;
     */
    OVER = 3
}
/**
 * Describes the enum tank.agentctl.v1.WarmState.
 */
export declare const WarmStateSchema: GenEnum<WarmState>;
/**
 * What people are doing in a Tread, reported by the api so the control plane can warm a
 * sandbox ahead of an ask (Lightning). Never message text.
 *
 * @generated from enum tank.agentctl.v1.ActivityKind
 */
export declare enum ActivityKind {
    /**
     * @generated from enum value: ACTIVITY_KIND_UNSPECIFIED = 0;
     */
    UNSPECIFIED = 0,
    /**
     * Someone opened the workspace (the app came to the foreground in it).
     *
     * @generated from enum value: ACTIVITY_KIND_WORKSPACE_OPENED = 1;
     */
    WORKSPACE_OPENED = 1,
    /**
     * Someone opened the Tread, or a thread in it.
     *
     * @generated from enum value: ACTIVITY_KIND_TREAD_OPENED = 2;
     */
    TREAD_OPENED = 2,
    /**
     * Someone with the Tread open is online (a presence heartbeat).
     *
     * @generated from enum value: ACTIVITY_KIND_PRESENT = 3;
     */
    PRESENT = 3,
    /**
     * Someone is typing in the Tread's composer.
     *
     * @generated from enum value: ACTIVITY_KIND_TYPING = 4;
     */
    TYPING = 4,
    /**
     * A task was queued for the Tread's agent.
     *
     * @generated from enum value: ACTIVITY_KIND_TASK_QUEUED = 5;
     */
    TASK_QUEUED = 5
}
/**
 * Describes the enum tank.agentctl.v1.ActivityKind.
 */
export declare const ActivityKindSchema: GenEnum<ActivityKind>;
/**
 * RunnerService is the only network surface the sandbox may reach besides the
 * LLM gateway. Every call carries "Authorization: Bearer <RUN_TOKEN>".
 *
 * @generated from service tank.agentctl.v1.RunnerService
 */
export declare const RunnerService: GenService<{
    /**
     * @generated from rpc tank.agentctl.v1.RunnerService.GetRunContext
     */
    getRunContext: {
        methodKind: "unary";
        input: typeof GetRunContextRequestSchema;
        output: typeof GetRunContextResponseSchema;
    };
    /**
     * @generated from rpc tank.agentctl.v1.RunnerService.AwaitStart
     */
    awaitStart: {
        methodKind: "unary";
        input: typeof AwaitStartRequestSchema;
        output: typeof AwaitStartResponseSchema;
    };
    /**
     * @generated from rpc tank.agentctl.v1.RunnerService.GetGitCredential
     */
    getGitCredential: {
        methodKind: "unary";
        input: typeof GetGitCredentialRequestSchema;
        output: typeof GetGitCredentialResponseSchema;
    };
    /**
     * @generated from rpc tank.agentctl.v1.RunnerService.PushBranch
     */
    pushBranch: {
        methodKind: "client_streaming";
        input: typeof PushBranchRequestSchema;
        output: typeof PushBranchResponseSchema;
    };
    /**
     * @generated from rpc tank.agentctl.v1.RunnerService.PostToThread
     */
    postToThread: {
        methodKind: "unary";
        input: typeof PostToThreadRequestSchema;
        output: typeof PostToThreadResponseSchema;
    };
    /**
     * @generated from rpc tank.agentctl.v1.RunnerService.RequestAgentTask
     */
    requestAgentTask: {
        methodKind: "unary";
        input: typeof RequestAgentTaskRequestSchema;
        output: typeof RequestAgentTaskResponseSchema;
    };
    /**
     * @generated from rpc tank.agentctl.v1.RunnerService.AttachArtifact
     */
    attachArtifact: {
        methodKind: "unary";
        input: typeof AttachArtifactRequestSchema;
        output: typeof AttachArtifactResponseSchema;
    };
    /**
     * @generated from rpc tank.agentctl.v1.RunnerService.GetAttachment
     */
    getAttachment: {
        methodKind: "server_streaming";
        input: typeof GetAttachmentRequestSchema;
        output: typeof GetAttachmentResponseSchema;
    };
    /**
     * @generated from rpc tank.agentctl.v1.RunnerService.PostPlan
     */
    postPlan: {
        methodKind: "unary";
        input: typeof PostPlanRequestSchema;
        output: typeof PostPlanResponseSchema;
    };
    /**
     * @generated from rpc tank.agentctl.v1.RunnerService.UpdateCard
     */
    updateCard: {
        methodKind: "unary";
        input: typeof UpdateCardRequestSchema;
        output: typeof UpdateCardResponseSchema;
    };
    /**
     * @generated from rpc tank.agentctl.v1.RunnerService.AskForApproval
     */
    askForApproval: {
        methodKind: "unary";
        input: typeof AskForApprovalRequestSchema;
        output: typeof AskForApprovalResponseSchema;
    };
    /**
     * @generated from rpc tank.agentctl.v1.RunnerService.AskQuestion
     */
    askQuestion: {
        methodKind: "unary";
        input: typeof AskQuestionRequestSchema;
        output: typeof AskQuestionResponseSchema;
    };
    /**
     * @generated from rpc tank.agentctl.v1.RunnerService.ReportStatus
     */
    reportStatus: {
        methodKind: "unary";
        input: typeof ReportStatusRequestSchema;
        output: typeof ReportStatusResponseSchema;
    };
    /**
     * @generated from rpc tank.agentctl.v1.RunnerService.UpdatePlanSteps
     */
    updatePlanSteps: {
        methodKind: "unary";
        input: typeof UpdatePlanStepsRequestSchema;
        output: typeof UpdatePlanStepsResponseSchema;
    };
    /**
     * @generated from rpc tank.agentctl.v1.RunnerService.UpdateTreadPlan
     */
    updateTreadPlan: {
        methodKind: "unary";
        input: typeof UpdateTreadPlanRequestSchema;
        output: typeof UpdateTreadPlanResponseSchema;
    };
    /**
     * How far the run got against the whole ask (2026-10-23): what is done, what is left,
     * and what needs a person. Items left with nothing blocked start a continuation run.
     *
     * @generated from rpc tank.agentctl.v1.RunnerService.ReportCompletion
     */
    reportCompletion: {
        methodKind: "unary";
        input: typeof ReportCompletionRequestSchema;
        output: typeof ReportCompletionResponseSchema;
    };
    /**
     * Ops teams: hand work to a member as a child run, judge what came back, see where
     * every hand-off stands.
     *
     * @generated from rpc tank.agentctl.v1.RunnerService.Delegate
     */
    delegate: {
        methodKind: "unary";
        input: typeof DelegateRequestSchema;
        output: typeof DelegateResponseSchema;
    };
    /**
     * @generated from rpc tank.agentctl.v1.RunnerService.AcceptHandoff
     */
    acceptHandoff: {
        methodKind: "unary";
        input: typeof AcceptHandoffRequestSchema;
        output: typeof AcceptHandoffResponseSchema;
    };
    /**
     * @generated from rpc tank.agentctl.v1.RunnerService.ListHandoffs
     */
    listHandoffs: {
        methodKind: "unary";
        input: typeof ListHandoffsRequestSchema;
        output: typeof ListHandoffsResponseSchema;
    };
    /**
     * @generated from rpc tank.agentctl.v1.RunnerService.Claim
     */
    claim: {
        methodKind: "unary";
        input: typeof ClaimRequestSchema;
        output: typeof ClaimResponseSchema;
    };
    /**
     * @generated from rpc tank.agentctl.v1.RunnerService.ReleaseClaims
     */
    releaseClaims: {
        methodKind: "unary";
        input: typeof ReleaseClaimsRequestSchema;
        output: typeof ReleaseClaimsResponseSchema;
    };
    /**
     * @generated from rpc tank.agentctl.v1.RunnerService.CheckClaim
     */
    checkClaim: {
        methodKind: "unary";
        input: typeof CheckClaimRequestSchema;
        output: typeof CheckClaimResponseSchema;
    };
    /**
     * @generated from rpc tank.agentctl.v1.RunnerService.ListClaims
     */
    listClaims: {
        methodKind: "unary";
        input: typeof ListClaimsRequestSchema;
        output: typeof ListClaimsResponseSchema;
    };
    /**
     * Opens a page of the product TANK hosts for this run's repository, as a visitor would,
     * once it serves the expected build: status, errors, how much it shows, a screenshot.
     *
     * @generated from rpc tank.agentctl.v1.RunnerService.CheckLive
     */
    checkLive: {
        methodKind: "unary";
        input: typeof CheckLiveRequestSchema;
        output: typeof CheckLiveResponseSchema;
    };
    /**
     * Infrastructure connections (2026-11-07): read-only commands against the workspace's
     * own clouds and clusters, run in a job of the control plane's with 15-minute
     * credentials the sandbox never sees; the run gets the output, redacted.
     *
     * @generated from rpc tank.agentctl.v1.RunnerService.InfraRun
     */
    infraRun: {
        methodKind: "unary";
        input: typeof InfraRunRequestSchema;
        output: typeof InfraRunResponseSchema;
    };
    /**
     * @generated from rpc tank.agentctl.v1.RunnerService.InfraHttp
     */
    infraHttp: {
        methodKind: "unary";
        input: typeof InfraHttpRequestSchema;
        output: typeof InfraHttpResponseSchema;
    };
    /**
     * @generated from rpc tank.agentctl.v1.RunnerService.InfraCosts
     */
    infraCosts: {
        methodKind: "unary";
        input: typeof InfraCostsRequestSchema;
        output: typeof InfraCostsResponseSchema;
    };
    /**
     * @generated from rpc tank.agentctl.v1.RunnerService.ListRunbooks
     */
    listRunbooks: {
        methodKind: "unary";
        input: typeof ListRunbooksRequestSchema;
        output: typeof ListRunbooksResponseSchema;
    };
    /**
     * Asks to run a runbook: opens a gate a workspace admin decides; the outcome of the
     * workflow arrives on the inbox.
     *
     * @generated from rpc tank.agentctl.v1.RunnerService.RunRunbook
     */
    runRunbook: {
        methodKind: "unary";
        input: typeof RunRunbookRequestSchema;
        output: typeof RunRunbookResponseSchema;
    };
    /**
     * Test logins (2026-11-13): TANK's own browser signs in to one of the workspace's apps with
     * a login kept in the Lockbox Agent vault, and the run drives that page by steps. The
     * password and one-time code never reach the run: it gets screenshots and the page's text.
     *
     * @generated from rpc tank.agentctl.v1.RunnerService.TestLoginOpen
     */
    testLoginOpen: {
        methodKind: "unary";
        input: typeof TestLoginOpenRequestSchema;
        output: typeof TestLoginOpenResponseSchema;
    };
    /**
     * @generated from rpc tank.agentctl.v1.RunnerService.TestLoginAct
     */
    testLoginAct: {
        methodKind: "unary";
        input: typeof TestLoginActRequestSchema;
        output: typeof TestLoginActResponseSchema;
    };
    /**
     * @generated from rpc tank.agentctl.v1.RunnerService.TestLoginClose
     */
    testLoginClose: {
        methodKind: "unary";
        input: typeof TestLoginCloseRequestSchema;
        output: typeof TestLoginCloseResponseSchema;
    };
    /**
     * Recording (2026-11-13): what the run does on a page in TANK's browser (a test login's, or
     * a public page opened with TestLoginOpen and no login) as a video, posted in the thread as
     * proof. Starts only after any sign-in has finished; password fields are blanked while it
     * records. Capped at 60 seconds.
     *
     * @generated from rpc tank.agentctl.v1.RunnerService.BrowserRecordStart
     */
    browserRecordStart: {
        methodKind: "unary";
        input: typeof BrowserRecordStartRequestSchema;
        output: typeof BrowserRecordStartResponseSchema;
    };
    /**
     * @generated from rpc tank.agentctl.v1.RunnerService.BrowserRecordStop
     */
    browserRecordStop: {
        methodKind: "unary";
        input: typeof BrowserRecordStopRequestSchema;
        output: typeof BrowserRecordStopResponseSchema;
    };
    /**
     * The product TANK runs for this run's repository, as its operator sees it: whether it
     * is up, how often it has restarted and why, recent cluster events and its log. So an
     * agent can see the product it built fail instead of hearing about it from a person.
     *
     * @generated from rpc tank.agentctl.v1.RunnerService.ReadProduct
     */
    readProduct: {
        methodKind: "unary";
        input: typeof ReadProductRequestSchema;
        output: typeof ReadProductResponseSchema;
    };
    /**
     * Checks a tank.yaml the way a deploy will and prices it, before anything is built.
     *
     * @generated from rpc tank.agentctl.v1.RunnerService.ValidateSpec
     */
    validateSpec: {
        methodKind: "unary";
        input: typeof ValidateSpecRequestSchema;
        output: typeof ValidateSpecResponseSchema;
    };
    /**
     * @generated from rpc tank.agentctl.v1.RunnerService.ReadThread
     */
    readThread: {
        methodKind: "unary";
        input: typeof ReadThreadRequestSchema;
        output: typeof ReadThreadResponseSchema;
    };
    /**
     * @generated from rpc tank.agentctl.v1.RunnerService.BoardResearch
     */
    boardResearch: {
        methodKind: "unary";
        input: typeof BoardResearchRequestSchema;
        output: typeof BoardResearchResponseSchema;
    };
    /**
     * @generated from rpc tank.agentctl.v1.RunnerService.CommitFiles
     */
    commitFiles: {
        methodKind: "unary";
        input: typeof CommitFilesRequestSchema;
        output: typeof CommitFilesResponseSchema;
    };
    /**
     * @generated from rpc tank.agentctl.v1.RunnerService.SetBrand
     */
    setBrand: {
        methodKind: "unary";
        input: typeof SetBrandRequestSchema;
        output: typeof SetBrandResponseSchema;
    };
    /**
     * @generated from rpc tank.agentctl.v1.RunnerService.SetLanding
     */
    setLanding: {
        methodKind: "unary";
        input: typeof SetLandingRequestSchema;
        output: typeof SetLandingResponseSchema;
    };
    /**
     * @generated from rpc tank.agentctl.v1.RunnerService.RecordFinding
     */
    recordFinding: {
        methodKind: "unary";
        input: typeof RecordFindingRequestSchema;
        output: typeof RecordFindingResponseSchema;
    };
    /**
     * @generated from rpc tank.agentctl.v1.RunnerService.BooksSummary
     */
    booksSummary: {
        methodKind: "unary";
        input: typeof BooksSummaryRequestSchema;
        output: typeof BooksSummaryResponseSchema;
    };
    /**
     * @generated from rpc tank.agentctl.v1.RunnerService.BooksCreateInvoice
     */
    booksCreateInvoice: {
        methodKind: "unary";
        input: typeof BooksCreateInvoiceRequestSchema;
        output: typeof BooksCreateInvoiceResponseSchema;
    };
    /**
     * @generated from rpc tank.agentctl.v1.RunnerService.BooksRecordExpense
     */
    booksRecordExpense: {
        methodKind: "unary";
        input: typeof BooksRecordExpenseRequestSchema;
        output: typeof BooksRecordExpenseResponseSchema;
    };
    /**
     * @generated from rpc tank.agentctl.v1.RunnerService.BooksRecordPayment
     */
    booksRecordPayment: {
        methodKind: "unary";
        input: typeof BooksRecordPaymentRequestSchema;
        output: typeof BooksRecordPaymentResponseSchema;
    };
    /**
     * @generated from rpc tank.agentctl.v1.RunnerService.BooksListExpenses
     */
    booksListExpenses: {
        methodKind: "unary";
        input: typeof BooksListExpensesRequestSchema;
        output: typeof BooksListExpensesResponseSchema;
    };
    /**
     * @generated from rpc tank.agentctl.v1.RunnerService.BooksReport
     */
    booksReport: {
        methodKind: "unary";
        input: typeof BooksReportRequestSchema;
        output: typeof BooksReportResponseSchema;
    };
    /**
     * @generated from rpc tank.agentctl.v1.RunnerService.BooksListRecurring
     */
    booksListRecurring: {
        methodKind: "unary";
        input: typeof BooksListRecurringRequestSchema;
        output: typeof BooksListRecurringResponseSchema;
    };
    /**
     * @generated from rpc tank.agentctl.v1.RunnerService.BooksProposeRecurring
     */
    booksProposeRecurring: {
        methodKind: "unary";
        input: typeof BooksProposeRecurringRequestSchema;
        output: typeof BooksProposeRecurringResponseSchema;
    };
    /**
     * @generated from rpc tank.agentctl.v1.RunnerService.BooksListGoals
     */
    booksListGoals: {
        methodKind: "unary";
        input: typeof BooksListGoalsRequestSchema;
        output: typeof BooksListGoalsResponseSchema;
    };
    /**
     * @generated from rpc tank.agentctl.v1.RunnerService.BooksSetGoal
     */
    booksSetGoal: {
        methodKind: "unary";
        input: typeof BooksSetGoalRequestSchema;
        output: typeof BooksSetGoalResponseSchema;
    };
    /**
     * @generated from rpc tank.agentctl.v1.RunnerService.SocialAccounts
     */
    socialAccounts: {
        methodKind: "unary";
        input: typeof SocialAccountsRequestSchema;
        output: typeof SocialAccountsResponseSchema;
    };
    /**
     * @generated from rpc tank.agentctl.v1.RunnerService.SocialCreatePost
     */
    socialCreatePost: {
        methodKind: "unary";
        input: typeof SocialCreatePostRequestSchema;
        output: typeof SocialCreatePostResponseSchema;
    };
    /**
     * @generated from rpc tank.agentctl.v1.RunnerService.SocialPublishPost
     */
    socialPublishPost: {
        methodKind: "unary";
        input: typeof SocialPublishPostRequestSchema;
        output: typeof SocialPublishPostResponseSchema;
    };
    /**
     * @generated from rpc tank.agentctl.v1.RunnerService.WriteUpThread
     */
    writeUpThread: {
        methodKind: "unary";
        input: typeof WriteUpThreadRequestSchema;
        output: typeof WriteUpThreadResponseSchema;
    };
    /**
     * @generated from rpc tank.agentctl.v1.RunnerService.ReadCanvas
     */
    readCanvas: {
        methodKind: "unary";
        input: typeof ReadCanvasRequestSchema;
        output: typeof ReadCanvasResponseSchema;
    };
    /**
     * @generated from rpc tank.agentctl.v1.RunnerService.WriteOnCanvas
     */
    writeOnCanvas: {
        methodKind: "unary";
        input: typeof WriteOnCanvasRequestSchema;
        output: typeof WriteOnCanvasResponseSchema;
    };
    /**
     * @generated from rpc tank.agentctl.v1.RunnerService.AskCanvas
     */
    askCanvas: {
        methodKind: "unary";
        input: typeof AskCanvasRequestSchema;
        output: typeof AskCanvasResponseSchema;
    };
    /**
     * @generated from rpc tank.agentctl.v1.RunnerService.CreatePage
     */
    createPage: {
        methodKind: "unary";
        input: typeof CreatePageRequestSchema;
        output: typeof CreatePageResponseSchema;
    };
    /**
     * @generated from rpc tank.agentctl.v1.RunnerService.ListApiKeys
     */
    listApiKeys: {
        methodKind: "unary";
        input: typeof ListApiKeysRequestSchema;
        output: typeof ListApiKeysResponseSchema;
    };
    /**
     * @generated from rpc tank.agentctl.v1.RunnerService.CreateApiKey
     */
    createApiKey: {
        methodKind: "unary";
        input: typeof CreateApiKeyRequestSchema;
        output: typeof CreateApiKeyResponseSchema;
    };
    /**
     * @generated from rpc tank.agentctl.v1.RunnerService.RevokeApiKey
     */
    revokeApiKey: {
        methodKind: "unary";
        input: typeof RevokeApiKeyRequestSchema;
        output: typeof RevokeApiKeyResponseSchema;
    };
    /**
     * @generated from rpc tank.agentctl.v1.RunnerService.ApiUsage
     */
    apiUsage: {
        methodKind: "unary";
        input: typeof ApiUsageRequestSchema;
        output: typeof ApiUsageResponseSchema;
    };
    /**
     * @generated from rpc tank.agentctl.v1.RunnerService.ListBoards
     */
    listBoards: {
        methodKind: "unary";
        input: typeof ListBoardsRequestSchema;
        output: typeof ListBoardsResponseSchema;
    };
    /**
     * @generated from rpc tank.agentctl.v1.RunnerService.ReadBoard
     */
    readBoard: {
        methodKind: "unary";
        input: typeof ReadBoardRequestSchema;
        output: typeof ReadBoardResponseSchema;
    };
    /**
     * @generated from rpc tank.agentctl.v1.RunnerService.DesignSearch
     */
    designSearch: {
        methodKind: "unary";
        input: typeof DesignSearchRequestSchema;
        output: typeof DesignSearchResponseSchema;
    };
    /**
     * @generated from rpc tank.agentctl.v1.RunnerService.DesignRules
     */
    designRules: {
        methodKind: "unary";
        input: typeof DesignRulesRequestSchema;
        output: typeof DesignRulesResponseSchema;
    };
    /**
     * @generated from rpc tank.agentctl.v1.RunnerService.DesignCritique
     */
    designCritique: {
        methodKind: "unary";
        input: typeof DesignCritiqueRequestSchema;
        output: typeof DesignCritiqueResponseSchema;
    };
    /**
     * @generated from rpc tank.agentctl.v1.RunnerService.DrawOnBoard
     */
    drawOnBoard: {
        methodKind: "unary";
        input: typeof DrawOnBoardRequestSchema;
        output: typeof DrawOnBoardResponseSchema;
    };
    /**
     * @generated from rpc tank.agentctl.v1.RunnerService.ArrangeBoard
     */
    arrangeBoard: {
        methodKind: "unary";
        input: typeof ArrangeBoardRequestSchema;
        output: typeof ArrangeBoardResponseSchema;
    };
    /**
     * A workspace, and Channels with a board each, made for the person who asked (2026-12-15).
     *
     * @generated from rpc tank.agentctl.v1.RunnerService.RunCreateWorkspace
     */
    runCreateWorkspace: {
        methodKind: "unary";
        input: typeof RunCreateWorkspaceRequestSchema;
        output: typeof RunCreateWorkspaceResponseSchema;
    };
    /**
     * @generated from rpc tank.agentctl.v1.RunnerService.RunCreateChannel
     */
    runCreateChannel: {
        methodKind: "unary";
        input: typeof RunCreateChannelRequestSchema;
        output: typeof RunCreateChannelResponseSchema;
    };
    /**
     * @generated from rpc tank.agentctl.v1.RunnerService.PlaceMedia
     */
    placeMedia: {
        methodKind: "unary";
        input: typeof PlaceMediaRequestSchema;
        output: typeof PlaceMediaResponseSchema;
    };
    /**
     * Camera to 3D (2026-12-19): start a reconstruction from the run's files, then watch it
     * and place the result on a board.
     *
     * @generated from rpc tank.agentctl.v1.RunnerService.RunReconstruct3D
     */
    runReconstruct3D: {
        methodKind: "unary";
        input: typeof RunReconstruct3DRequestSchema;
        output: typeof RunReconstruct3DResponseSchema;
    };
    /**
     * @generated from rpc tank.agentctl.v1.RunnerService.RunGetReconstruction
     */
    runGetReconstruction: {
        methodKind: "unary";
        input: typeof RunGetReconstructionRequestSchema;
        output: typeof RunGetReconstructionResponseSchema;
    };
    /**
     * @generated from rpc tank.agentctl.v1.RunnerService.ExportFrameWeb
     */
    exportFrameWeb: {
        methodKind: "unary";
        input: typeof ExportFrameWebRequestSchema;
        output: typeof ExportFrameWebResponseSchema;
    };
    /**
     * @generated from rpc tank.agentctl.v1.RunnerService.SearchAssets
     */
    searchAssets: {
        methodKind: "unary";
        input: typeof SearchAssetsRequestSchema;
        output: typeof SearchAssetsResponseSchema;
    };
    /**
     * @generated from rpc tank.agentctl.v1.RunnerService.AgentListLibraryItems
     */
    agentListLibraryItems: {
        methodKind: "unary";
        input: typeof AgentListLibraryItemsRequestSchema;
        output: typeof AgentListLibraryItemsResponseSchema;
    };
    /**
     * @generated from rpc tank.agentctl.v1.RunnerService.AgentUseLibraryItem
     */
    agentUseLibraryItem: {
        methodKind: "unary";
        input: typeof AgentUseLibraryItemRequestSchema;
        output: typeof AgentUseLibraryItemResponseSchema;
    };
    /**
     * @generated from rpc tank.agentctl.v1.RunnerService.SearchLibrary
     */
    searchLibrary: {
        methodKind: "unary";
        input: typeof SearchLibraryRequestSchema;
        output: typeof SearchLibraryResponseSchema;
    };
    /**
     * @generated from rpc tank.agentctl.v1.RunnerService.TagLibraryAssets
     */
    tagLibraryAssets: {
        methodKind: "unary";
        input: typeof TagLibraryAssetsRequestSchema;
        output: typeof TagLibraryAssetsResponseSchema;
    };
    /**
     * @generated from rpc tank.agentctl.v1.RunnerService.WorkbenchSteps
     */
    workbenchSteps: {
        methodKind: "unary";
        input: typeof WorkbenchStepsRequestSchema;
        output: typeof WorkbenchStepsResponseSchema;
    };
    /**
     * @generated from rpc tank.agentctl.v1.RunnerService.WorkbenchShow
     */
    workbenchShow: {
        methodKind: "unary";
        input: typeof WorkbenchShowRequestSchema;
        output: typeof WorkbenchShowResponseSchema;
    };
    /**
     * @generated from rpc tank.agentctl.v1.RunnerService.PollInbox
     */
    pollInbox: {
        methodKind: "unary";
        input: typeof PollInboxRequestSchema;
        output: typeof PollInboxResponseSchema;
    };
    /**
     * @generated from rpc tank.agentctl.v1.RunnerService.OpenPullRequest
     */
    openPullRequest: {
        methodKind: "unary";
        input: typeof OpenPullRequestRequestSchema;
        output: typeof OpenPullRequestResponseSchema;
    };
    /**
     * @generated from rpc tank.agentctl.v1.RunnerService.ClosePullRequest
     */
    closePullRequest: {
        methodKind: "unary";
        input: typeof ClosePullRequestRequestSchema;
        output: typeof ClosePullRequestResponseSchema;
    };
    /**
     * @generated from rpc tank.agentctl.v1.RunnerService.RequestCiWatch
     */
    requestCiWatch: {
        methodKind: "unary";
        input: typeof RequestCiWatchRequestSchema;
        output: typeof RequestCiWatchResponseSchema;
    };
    /**
     * @generated from rpc tank.agentctl.v1.RunnerService.GetCiFailure
     */
    getCiFailure: {
        methodKind: "unary";
        input: typeof GetCiFailureRequestSchema;
        output: typeof GetCiFailureResponseSchema;
    };
    /**
     * @generated from rpc tank.agentctl.v1.RunnerService.ReleaseStatus
     */
    releaseStatus: {
        methodKind: "unary";
        input: typeof ReleaseStatusRequestSchema;
        output: typeof ReleaseStatusResponseSchema;
    };
    /**
     * @generated from rpc tank.agentctl.v1.RunnerService.RecordDecision
     */
    recordDecision: {
        methodKind: "unary";
        input: typeof RecordDecisionRequestSchema;
        output: typeof RecordDecisionResponseSchema;
    };
    /**
     * @generated from rpc tank.agentctl.v1.RunnerService.Remember
     */
    remember: {
        methodKind: "unary";
        input: typeof RememberRequestSchema;
        output: typeof RememberResponseSchema;
    };
    /**
     * Overdrive's predicted work: how far a database change was proven before anybody asked
     * for it. structure = the repository's migrations applied to an empty database in the
     * sandbox. Recorded on the run's prediction; a run that builds none is answered and ignored.
     *
     * @generated from rpc tank.agentctl.v1.RunnerService.ReportMigrationProof
     */
    reportMigrationProof: {
        methodKind: "unary";
        input: typeof ReportMigrationProofRequestSchema;
        output: typeof ReportMigrationProofResponseSchema;
    };
    /**
     * Staged database changes against the run's own product database (TANK-hosted products
     * only; never another product's): a read-only question answered as a summary, never rows,
     * and a data-rewriting migration tried on a short-lived copy that is deleted after. Every
     * call is audited.
     *
     * @generated from rpc tank.agentctl.v1.RunnerService.AskProductDatabase
     */
    askProductDatabase: {
        methodKind: "unary";
        input: typeof AskProductDatabaseRequestSchema;
        output: typeof AskProductDatabaseResponseSchema;
    };
    /**
     * @generated from rpc tank.agentctl.v1.RunnerService.ProveMigrationOnClone
     */
    proveMigrationOnClone: {
        methodKind: "unary";
        input: typeof ProveMigrationOnCloneRequestSchema;
        output: typeof ProveMigrationOnCloneResponseSchema;
    };
    /**
     * Reproduce first: TANK runs a test command on the pushed branch twice in its own check
     * job, once with the change's non-test files put back as they are on the base branch
     * (it must fail) and once as pushed (it must pass), and records both. A bug-fix run's
     * pull request and completion are refused without a passing proof for its head commit.
     *
     * @generated from rpc tank.agentctl.v1.RunnerService.ProveFix
     */
    proveFix: {
        methodKind: "unary";
        input: typeof ProveFixRequestSchema;
        output: typeof ProveFixResponseSchema;
    };
    /**
     * Acceptance first: the run states how done is proven, as checks TANK runs itself (test
     * commands on the pushed commit in a check job, URLs that must answer 200 with a marker).
     * Stating it again replaces it. The run's completion waits for those checks to pass.
     *
     * @generated from rpc tank.agentctl.v1.RunnerService.SetAcceptanceCheck
     */
    setAcceptanceCheck: {
        methodKind: "unary";
        input: typeof SetAcceptanceCheckRequestSchema;
        output: typeof SetAcceptanceCheckResponseSchema;
    };
    /**
     * Client-streaming transcript: assistant_delta, tool_call, tool_result,
     * permission_request, result, usage. Persisted to agent.run_events.
     *
     * @generated from rpc tank.agentctl.v1.RunnerService.StreamEvents
     */
    streamEvents: {
        methodKind: "client_streaming";
        input: typeof StreamEventsRequestSchema;
        output: typeof StreamEventsResponseSchema;
    };
    /**
     * @generated from rpc tank.agentctl.v1.RunnerService.SessionStorePut
     */
    sessionStorePut: {
        methodKind: "unary";
        input: typeof SessionStorePutRequestSchema;
        output: typeof SessionStorePutResponseSchema;
    };
    /**
     * @generated from rpc tank.agentctl.v1.RunnerService.SessionStoreList
     */
    sessionStoreList: {
        methodKind: "unary";
        input: typeof SessionStoreListRequestSchema;
        output: typeof SessionStoreListResponseSchema;
    };
    /**
     * @generated from rpc tank.agentctl.v1.RunnerService.SessionStoreListSessions
     */
    sessionStoreListSessions: {
        methodKind: "unary";
        input: typeof SessionStoreListSessionsRequestSchema;
        output: typeof SessionStoreListSessionsResponseSchema;
    };
    /**
     * @generated from rpc tank.agentctl.v1.RunnerService.SessionStoreListSubkeys
     */
    sessionStoreListSubkeys: {
        methodKind: "unary";
        input: typeof SessionStoreListSubkeysRequestSchema;
        output: typeof SessionStoreListSubkeysResponseSchema;
    };
    /**
     * @generated from rpc tank.agentctl.v1.RunnerService.SessionStoreDelete
     */
    sessionStoreDelete: {
        methodKind: "unary";
        input: typeof SessionStoreDeleteRequestSchema;
        output: typeof SessionStoreDeleteResponseSchema;
    };
    /**
     * A web page the agent made (a mockup, static HTML with its assets) published as a live
     * preview people open: https://<build_id>.preview.<domain>, isolated from TANK, served from
     * the previews bucket so it outlives the sandbox. PublishPage hands out an upload permit
     * for the page's folder; PagePublished, once the files are up, makes it the preview.
     * (cache7, 2026-11-24: a mockup reached people as a zip to download and open locally.)
     *
     * @generated from rpc tank.agentctl.v1.RunnerService.PublishPage
     */
    publishPage: {
        methodKind: "unary";
        input: typeof PublishPageRequestSchema;
        output: typeof PublishPageResponseSchema;
    };
    /**
     * @generated from rpc tank.agentctl.v1.RunnerService.PagePublished
     */
    pagePublished: {
        methodKind: "unary";
        input: typeof PagePublishedRequestSchema;
        output: typeof PagePublishedResponseSchema;
    };
}>;
/**
 * @generated from service tank.agentctl.v1.ControlService
 */
export declare const ControlService: GenService<{
    /**
     * ArenaTurn writes one turn of a service's public conversation on TANK's own model,
     * text only, with no tools and no sandbox, so it can only be answered by TANK's
     * weights. Refused when tank-neural is not served by TANK's own model server.
     *
     * @generated from rpc tank.agentctl.v1.ControlService.ArenaTurn
     */
    arenaTurn: {
        methodKind: "unary";
        input: typeof ArenaTurnRequestSchema;
        output: typeof ArenaTurnResponseSchema;
    };
    /**
     * Guardrails, for the messaging core (which never writes schema agent): the rows and
     * the verdicts live here, the rating is computed here.
     *
     * @generated from rpc tank.agentctl.v1.ControlService.ListGuardrails
     */
    listGuardrails: {
        methodKind: "unary";
        input: typeof ListGuardrailsRequestSchema;
        output: typeof ListGuardrailsResponseSchema;
    };
    /**
     * @generated from rpc tank.agentctl.v1.ControlService.PutGuardrail
     */
    putGuardrail: {
        methodKind: "unary";
        input: typeof PutGuardrailRequestSchema;
        output: typeof PutGuardrailResponseSchema;
    };
    /**
     * Preview secrets, for the messaging core's Settings > Environment: the rows live here,
     * each value in the Lockbox Agent vault.
     *
     * @generated from rpc tank.agentctl.v1.ControlService.ListPreviewSecrets
     */
    listPreviewSecrets: {
        methodKind: "unary";
        input: typeof ListPreviewSecretsRequestSchema;
        output: typeof ListPreviewSecretsResponseSchema;
    };
    /**
     * @generated from rpc tank.agentctl.v1.ControlService.PutPreviewSecret
     */
    putPreviewSecret: {
        methodKind: "unary";
        input: typeof PutPreviewSecretRequestSchema;
        output: typeof PutPreviewSecretResponseSchema;
    };
    /**
     * @generated from rpc tank.agentctl.v1.ControlService.DeletePreviewSecret
     */
    deletePreviewSecret: {
        methodKind: "unary";
        input: typeof DeletePreviewSecretRequestSchema;
        output: typeof DeletePreviewSecretResponseSchema;
    };
    /**
     * @generated from rpc tank.agentctl.v1.ControlService.DeleteGuardrail
     */
    deleteGuardrail: {
        methodKind: "unary";
        input: typeof DeleteGuardrailRequestSchema;
        output: typeof DeleteGuardrailResponseSchema;
    };
    /**
     * @generated from rpc tank.agentctl.v1.ControlService.RateGuardrail
     */
    rateGuardrail: {
        methodKind: "unary";
        input: typeof RateGuardrailRequestSchema;
        output: typeof RateGuardrailResponseSchema;
    };
    /**
     * @generated from rpc tank.agentctl.v1.ControlService.ListGuardrailVerdicts
     */
    listGuardrailVerdicts: {
        methodKind: "unary";
        input: typeof ListGuardrailVerdictsRequestSchema;
        output: typeof ListGuardrailVerdictsResponseSchema;
    };
    /**
     * @generated from rpc tank.agentctl.v1.ControlService.ExtractGuardrails
     */
    extractGuardrails: {
        methodKind: "unary";
        input: typeof ExtractGuardrailsRequestSchema;
        output: typeof ExtractGuardrailsResponseSchema;
    };
    /**
     * Infrastructure connections, for the messaging core: the rows live here, and so do
     * the credentials path and the Lockbox Agent vault. api decides who may ask and sets
     * requested_by.
     * Apps published to Neural (tank.apps.v1). api asks; the control plane owns products,
     * holds each app's token and makes every call to an app.
     *
     * @generated from rpc tank.agentctl.v1.ControlService.ListNeuralApps
     */
    listNeuralApps: {
        methodKind: "unary";
        input: typeof ListNeuralAppsRequestSchema;
        output: typeof ListNeuralAppsResponseSchema;
    };
    /**
     * @generated from rpc tank.agentctl.v1.ControlService.GetNeuralAppTools
     */
    getNeuralAppTools: {
        methodKind: "unary";
        input: typeof GetNeuralAppToolsRequestSchema;
        output: typeof GetNeuralAppToolsResponseSchema;
    };
    /**
     * @generated from rpc tank.agentctl.v1.ControlService.CallNeuralAppTool
     */
    callNeuralAppTool: {
        methodKind: "unary";
        input: typeof CallNeuralAppToolRequestSchema;
        output: typeof CallNeuralAppToolResponseSchema;
    };
    /**
     * Signing in to an app that requires it (App.requires_login). The control plane is the
     * OAuth client (authorization code + PKCE), keeps each person's app token encrypted and
     * never returns it; the api passes the person and decides who may ask.
     *
     * @generated from rpc tank.agentctl.v1.ControlService.StartNeuralAppLogin
     */
    startNeuralAppLogin: {
        methodKind: "unary";
        input: typeof StartNeuralAppLoginRequestSchema;
        output: typeof StartNeuralAppLoginResponseSchema;
    };
    /**
     * @generated from rpc tank.agentctl.v1.ControlService.ListNeuralAppAccounts
     */
    listNeuralAppAccounts: {
        methodKind: "unary";
        input: typeof ListNeuralAppAccountsRequestSchema;
        output: typeof ListNeuralAppAccountsResponseSchema;
    };
    /**
     * @generated from rpc tank.agentctl.v1.ControlService.SignOutOfNeuralApp
     */
    signOutOfNeuralApp: {
        methodKind: "unary";
        input: typeof SignOutOfNeuralAppRequestSchema;
        output: typeof SignOutOfNeuralAppResponseSchema;
    };
    /**
     * @generated from rpc tank.agentctl.v1.ControlService.ListInfraConnections
     */
    listInfraConnections: {
        methodKind: "unary";
        input: typeof ListInfraConnectionsRequestSchema;
        output: typeof ListInfraConnectionsResponseSchema;
    };
    /**
     * The Code tab's infra lens and heat map: requests, error rate, cost and the newest log lines
     * of one resource (a log group, a route, a service) on one of the Channel's connections, read
     * with the control plane's own credentials. Read only; the api decides who may ask.
     *
     * @generated from rpc tank.agentctl.v1.ControlService.ReadInfraSignals
     */
    readInfraSignals: {
        methodKind: "unary";
        input: typeof ReadInfraSignalsRequestSchema;
        output: typeof ReadInfraSignalsResponseSchema;
    };
    /**
     * The products TANK hosts whose code is this repository, for a change's blast radius.
     *
     * @generated from rpc tank.agentctl.v1.ControlService.ListRepoProducts
     */
    listRepoProducts: {
        methodKind: "unary";
        input: typeof ListRepoProductsRequestSchema;
        output: typeof ListRepoProductsResponseSchema;
    };
    /**
     * @generated from rpc tank.agentctl.v1.ControlService.GetInfraConnection
     */
    getInfraConnection: {
        methodKind: "unary";
        input: typeof GetInfraConnectionRequestSchema;
        output: typeof GetInfraConnectionResponseSchema;
    };
    /**
     * @generated from rpc tank.agentctl.v1.ControlService.CreateInfraConnection
     */
    createInfraConnection: {
        methodKind: "unary";
        input: typeof CreateInfraConnectionRequestSchema;
        output: typeof CreateInfraConnectionResponseSchema;
    };
    /**
     * @generated from rpc tank.agentctl.v1.ControlService.UpdateInfraConnection
     */
    updateInfraConnection: {
        methodKind: "unary";
        input: typeof UpdateInfraConnectionRequestSchema;
        output: typeof UpdateInfraConnectionResponseSchema;
    };
    /**
     * @generated from rpc tank.agentctl.v1.ControlService.DeleteInfraConnection
     */
    deleteInfraConnection: {
        methodKind: "unary";
        input: typeof DeleteInfraConnectionRequestSchema;
        output: typeof DeleteInfraConnectionResponseSchema;
    };
    /**
     * @generated from rpc tank.agentctl.v1.ControlService.TestInfraConnection
     */
    testInfraConnection: {
        methodKind: "unary";
        input: typeof TestInfraConnectionRequestSchema;
        output: typeof TestInfraConnectionResponseSchema;
    };
    /**
     * What api needs to sign a board frame in as a test login (infra.v1 SignInTestLogin): the
     * control plane checks the member may use the login and opens its Lockbox item; api checks
     * the password and code against the test account and issues the frame's credentials.
     *
     * @generated from rpc tank.agentctl.v1.ControlService.OpenTestLoginCredentials
     */
    openTestLoginCredentials: {
        methodKind: "unary";
        input: typeof OpenTestLoginCredentialsRequestSchema;
        output: typeof OpenTestLoginCredentialsResponseSchema;
    };
    /**
     * @generated from rpc tank.agentctl.v1.ControlService.GetInfraSetupGuide
     */
    getInfraSetupGuide: {
        methodKind: "unary";
        input: typeof GetInfraSetupGuideRequestSchema;
        output: typeof GetInfraSetupGuideResponseSchema;
    };
    /**
     * @generated from rpc tank.agentctl.v1.ControlService.ListInfraUses
     */
    listInfraUses: {
        methodKind: "unary";
        input: typeof ListInfraUsesRequestSchema;
        output: typeof ListInfraUsesResponseSchema;
    };
    /**
     * @generated from rpc tank.agentctl.v1.ControlService.ListInfraRunbooks
     */
    listInfraRunbooks: {
        methodKind: "unary";
        input: typeof ListInfraRunbooksRequestSchema;
        output: typeof ListInfraRunbooksResponseSchema;
    };
    /**
     * @generated from rpc tank.agentctl.v1.ControlService.PutInfraRunbook
     */
    putInfraRunbook: {
        methodKind: "unary";
        input: typeof PutInfraRunbookRequestSchema;
        output: typeof PutInfraRunbookResponseSchema;
    };
    /**
     * @generated from rpc tank.agentctl.v1.ControlService.DeleteInfraRunbook
     */
    deleteInfraRunbook: {
        methodKind: "unary";
        input: typeof DeleteInfraRunbookRequestSchema;
        output: typeof DeleteInfraRunbookResponseSchema;
    };
    /**
     * @generated from rpc tank.agentctl.v1.ControlService.ListInfraWorkflowCandidates
     */
    listInfraWorkflowCandidates: {
        methodKind: "unary";
        input: typeof ListInfraWorkflowCandidatesRequestSchema;
        output: typeof ListInfraWorkflowCandidatesResponseSchema;
    };
    /**
     * @generated from rpc tank.agentctl.v1.ControlService.ListInfraRelays
     */
    listInfraRelays: {
        methodKind: "unary";
        input: typeof ListInfraRelaysRequestSchema;
        output: typeof ListInfraRelaysResponseSchema;
    };
    /**
     * @generated from rpc tank.agentctl.v1.ControlService.CreateInfraRelay
     */
    createInfraRelay: {
        methodKind: "unary";
        input: typeof CreateInfraRelayRequestSchema;
        output: typeof CreateInfraRelayResponseSchema;
    };
    /**
     * @generated from rpc tank.agentctl.v1.ControlService.RevokeInfraRelay
     */
    revokeInfraRelay: {
        methodKind: "unary";
        input: typeof RevokeInfraRelayRequestSchema;
        output: typeof RevokeInfraRelayResponseSchema;
    };
    /**
     * @generated from rpc tank.agentctl.v1.ControlService.ListInfraReleaseSecrets
     */
    listInfraReleaseSecrets: {
        methodKind: "unary";
        input: typeof ListInfraReleaseSecretsRequestSchema;
        output: typeof ListInfraReleaseSecretsResponseSchema;
    };
    /**
     * @generated from rpc tank.agentctl.v1.ControlService.PutInfraReleaseSecret
     */
    putInfraReleaseSecret: {
        methodKind: "unary";
        input: typeof PutInfraReleaseSecretRequestSchema;
        output: typeof PutInfraReleaseSecretResponseSchema;
    };
    /**
     * @generated from rpc tank.agentctl.v1.ControlService.DeleteInfraReleaseSecret
     */
    deleteInfraReleaseSecret: {
        methodKind: "unary";
        input: typeof DeleteInfraReleaseSecretRequestSchema;
        output: typeof DeleteInfraReleaseSecretResponseSchema;
    };
    /**
     * @generated from rpc tank.agentctl.v1.ControlService.StartRun
     */
    startRun: {
        methodKind: "unary";
        input: typeof StartRunRequestSchema;
        output: typeof StartRunResponseSchema;
    };
    /**
     * @generated from rpc tank.agentctl.v1.ControlService.PrepareRun
     */
    prepareRun: {
        methodKind: "unary";
        input: typeof PrepareRunRequestSchema;
        output: typeof PrepareRunResponseSchema;
    };
    /**
     * @generated from rpc tank.agentctl.v1.ControlService.CancelPreparation
     */
    cancelPreparation: {
        methodKind: "unary";
        input: typeof CancelPreparationRequestSchema;
        output: typeof CancelPreparationResponseSchema;
    };
    /**
     * A draft tags an agent that answers from the Neural model alone (2026-11-23, replies within
     * half a second): the control plane may write that reply ahead of the send. What it writes is
     * used only when the message that arrives is exactly this text, from this person, in this
     * thread, and is thrown away otherwise; nothing is posted or stored by this call. Idempotent,
     * and a no-op for an agent that is not pinned to the Neural model.
     *
     * @generated from rpc tank.agentctl.v1.ControlService.StageReply
     */
    stageReply: {
        methodKind: "unary";
        input: typeof StageReplyRequestSchema;
        output: typeof StageReplyResponseSchema;
    };
    /**
     * @generated from rpc tank.agentctl.v1.ControlService.OpenThread
     */
    openThread: {
        methodKind: "unary";
        input: typeof OpenThreadRequestSchema;
        output: typeof OpenThreadResponseSchema;
    };
    /**
     * @generated from rpc tank.agentctl.v1.ControlService.RefreshNeuralKnowledge
     */
    refreshNeuralKnowledge: {
        methodKind: "unary";
        input: typeof RefreshNeuralKnowledgeRequestSchema;
        output: typeof RefreshNeuralKnowledgeResponseSchema;
    };
    /**
     * @generated from rpc tank.agentctl.v1.ControlService.GetRun
     */
    getRun: {
        methodKind: "unary";
        input: typeof GetRunRequestSchema;
        output: typeof GetRunResponseSchema;
    };
    /**
     * A run's live view as it happened (Overdrive replay): the bench's writes and the live line,
     * for the runs whose Workbench is board_id. The api checks who may read it.
     *
     * @generated from rpc tank.agentctl.v1.ControlService.GetRunReplay
     */
    getRunReplay: {
        methodKind: "unary";
        input: typeof GetRunReplayRequestSchema;
        output: typeof GetRunReplayResponseSchema;
    };
    /**
     * @generated from rpc tank.agentctl.v1.ControlService.ListRuns
     */
    listRuns: {
        methodKind: "unary";
        input: typeof ListRunsRequestSchema;
        output: typeof ListRunsResponseSchema;
    };
    /**
     * @generated from rpc tank.agentctl.v1.ControlService.DecideGate
     */
    decideGate: {
        methodKind: "unary";
        input: typeof DecideGateRequestSchema;
        output: typeof DecideGateResponseSchema;
    };
    /**
     * @generated from rpc tank.agentctl.v1.ControlService.SteerRun
     */
    steerRun: {
        methodKind: "unary";
        input: typeof SteerRunRequestSchema;
        output: typeof SteerRunResponseSchema;
    };
    /**
     * @generated from rpc tank.agentctl.v1.ControlService.CancelRun
     */
    cancelRun: {
        methodKind: "unary";
        input: typeof CancelRunRequestSchema;
        output: typeof CancelRunResponseSchema;
    };
    /**
     * @generated from rpc tank.agentctl.v1.ControlService.ListRunEvents
     */
    listRunEvents: {
        methodKind: "unary";
        input: typeof ListRunEventsRequestSchema;
        output: typeof ListRunEventsResponseSchema;
    };
    /**
     * Creates the repository a product's code lives in, from the product template.
     * The control plane does it because it holds the GitHub App; api asks at product
     * birth. Idempotent: asking twice for the same product returns the same repo.
     *
     * @generated from rpc tank.agentctl.v1.ControlService.CreateProductRepo
     */
    createProductRepo: {
        methodKind: "unary";
        input: typeof CreateProductRepoRequestSchema;
        output: typeof CreateProductRepoResponseSchema;
    };
    /**
     * @generated from rpc tank.agentctl.v1.ControlService.CommitProductFiles
     */
    commitProductFiles: {
        methodKind: "unary";
        input: typeof CommitProductFilesRequestSchema;
        output: typeof CommitProductFilesResponseSchema;
    };
    /**
     * Wakes a product (replicas 1) or puts it to sleep (replicas 0). A product is
     * asleep by default and a new image never wakes it: waking is a decision — a
     * preview, a sale — made here, and recorded in GitOps like everything else.
     *
     * @generated from rpc tank.agentctl.v1.ControlService.SetProductReplicas
     */
    setProductReplicas: {
        methodKind: "unary";
        input: typeof SetProductReplicasRequestSchema;
        output: typeof SetProductReplicasResponseSchema;
    };
    /**
     * Hosting for a repository TANK did not generate: writes the slug's deployment file
     * naming that repository, so its CI may push images for the slug and the app can be
     * woken like a product. The workspace's own installation must reach the repository.
     *
     * @generated from rpc tank.agentctl.v1.ControlService.RegisterDeployment
     */
    registerDeployment: {
        methodKind: "unary";
        input: typeof RegisterDeploymentRequestSchema;
        output: typeof RegisterDeploymentResponseSchema;
    };
    /**
     * What GitOps holds for a slug right now, and whether the repository carries the
     * deploy workflow yet.
     *
     * @generated from rpc tank.agentctl.v1.ControlService.GetDeployment
     */
    getDeployment: {
        methodKind: "unary";
        input: typeof GetDeploymentRequestSchema;
        output: typeof GetDeploymentResponseSchema;
    };
    /**
     * The running state of a slug read from the cluster, with its log tail: what the
     * Infrastructure page shows. Read only.
     *
     * @generated from rpc tank.agentctl.v1.ControlService.GetProductState
     */
    getProductState: {
        methodKind: "unary";
        input: typeof GetProductStateRequestSchema;
        output: typeof GetProductStateResponseSchema;
    };
    /**
     * Opens a page of a slug's product through the headless reader, as a visitor would.
     *
     * @generated from rpc tank.agentctl.v1.ControlService.CheckProductPage
     */
    checkProductPage: {
        methodKind: "unary";
        input: typeof CheckProductPageRequestSchema;
        output: typeof CheckProductPageResponseSchema;
    };
    /**
     * A product's compiled spec, its cost, a build waiting to land, and the operations taken.
     *
     * @generated from rpc tank.agentctl.v1.ControlService.GetProductSpec
     */
    getProductSpec: {
        methodKind: "unary";
        input: typeof GetProductSpecRequestSchema;
        output: typeof GetProductSpecResponseSchema;
    };
    /**
     * Lands a build that waits on a cost approval. The sha must be the waiting build's.
     *
     * @generated from rpc tank.agentctl.v1.ControlService.ApproveProductBuild
     */
    approveProductBuild: {
        methodKind: "unary";
        input: typeof ApproveProductBuildRequestSchema;
        output: typeof ApproveProductBuildResponseSchema;
    };
    /**
     * Restart, pause or resume a schedule, run a job: recorded in GitOps like everything else.
     *
     * @generated from rpc tank.agentctl.v1.ControlService.OperateProduct
     */
    operateProduct: {
        methodKind: "unary";
        input: typeof OperateProductRequestSchema;
        output: typeof OperateProductResponseSchema;
    };
    /**
     * The product's history: every deploy, hold, approval and operation, newest first.
     *
     * @generated from rpc tank.agentctl.v1.ControlService.ListProductChanges
     */
    listProductChanges: {
        methodKind: "unary";
        input: typeof ListProductChangesRequestSchema;
        output: typeof ListProductChangesResponseSchema;
    };
    /**
     * Puts an earlier build back, with the tank.yaml it was built from.
     *
     * @generated from rpc tank.agentctl.v1.ControlService.RollbackProduct
     */
    rollbackProduct: {
        methodKind: "unary";
        input: typeof RollbackProductRequestSchema;
        output: typeof RollbackProductResponseSchema;
    };
    /**
     * Changes one process's size, scale or schedule as a commit to the product's tank.yaml,
     * authored as the person who asked; the build that follows deploys it.
     *
     * @generated from rpc tank.agentctl.v1.ControlService.UpdateProductSpec
     */
    updateProductSpec: {
        methodKind: "unary";
        input: typeof UpdateProductSpecRequestSchema;
        output: typeof UpdateProductSpecResponseSchema;
    };
    /**
     * What a change to tank.yaml would cost and whether it compiles, without making it.
     *
     * @generated from rpc tank.agentctl.v1.ControlService.PreviewProductSpec
     */
    previewProductSpec: {
        methodKind: "unary";
        input: typeof PreviewProductSpecRequestSchema;
        output: typeof PreviewProductSpecResponseSchema;
    };
    /**
     * Makes the change: a commit to tank.yaml in the person's name, deployed on the running
     * build; one that costs more lands at once only with an owner's accepted price.
     *
     * @generated from rpc tank.agentctl.v1.ControlService.ApplyProductSpec
     */
    applyProductSpec: {
        methodKind: "unary";
        input: typeof ApplyProductSpecRequestSchema;
        output: typeof ApplyProductSpecResponseSchema;
    };
    /**
     * @generated from rpc tank.agentctl.v1.ControlService.GetProductSpecText
     */
    getProductSpecText: {
        methodKind: "unary";
        input: typeof GetProductSpecTextRequestSchema;
        output: typeof GetProductSpecTextResponseSchema;
    };
    /**
     * The running product as a docker-compose file anybody can run without TANK.
     *
     * @generated from rpc tank.agentctl.v1.ControlService.ExportProduct
     */
    exportProduct: {
        methodKind: "unary";
        input: typeof ExportProductRequestSchema;
        output: typeof ExportProductResponseSchema;
    };
    /**
     * Sets one of a product's declared secrets. The value is stored and never returned.
     *
     * @generated from rpc tank.agentctl.v1.ControlService.SetProductSecret
     */
    setProductSecret: {
        methodKind: "unary";
        input: typeof SetProductSecretRequestSchema;
        output: typeof SetProductSecretResponseSchema;
    };
    /**
     * Adds the preview-reporting workflow to repositories the workspace's own
     * installation reaches, each as a pull request: branch, file, pull request. Nothing
     * is merged and nothing is written to a default branch — TANK proposes, the
     * workspace decides. Idempotent per repository, and one repository's refusal never
     * stops the others.
     *
     * @generated from rpc tank.agentctl.v1.ControlService.SetUpPreviewWorkflow
     */
    setUpPreviewWorkflow: {
        methodKind: "unary";
        input: typeof SetUpPreviewWorkflowRequestSchema;
        output: typeof SetUpPreviewWorkflowResponseSchema;
    };
    /**
     * Reads a repository the workspace's own installation reaches, at a ref: one file's
     * content, or the list of file paths. For a board's route list and code frames. api
     * asks only after its own grant check; this refuses a repository the installation
     * does not reach, so a workspace can never read through TANK's own installation.
     *
     * @generated from rpc tank.agentctl.v1.ControlService.ReadRepo
     */
    readRepo: {
        methodKind: "unary";
        input: typeof ReadRepoRequestSchema;
        output: typeof ReadRepoResponseSchema;
    };
    /**
     * The code editor's reads and writes, made for a person through the workspace's own
     * installation after api's grant check. A write never lands on the default branch.
     *
     * @generated from rpc tank.agentctl.v1.ControlService.ListRepoBranches
     */
    listRepoBranches: {
        methodKind: "unary";
        input: typeof ListRepoBranchesRequestSchema;
        output: typeof ListRepoBranchesResponseSchema;
    };
    /**
     * @generated from rpc tank.agentctl.v1.ControlService.SearchRepoCode
     */
    searchRepoCode: {
        methodKind: "unary";
        input: typeof SearchRepoCodeRequestSchema;
        output: typeof SearchRepoCodeResponseSchema;
    };
    /**
     * @generated from rpc tank.agentctl.v1.ControlService.WriteRepoFiles
     */
    writeRepoFiles: {
        methodKind: "unary";
        input: typeof WriteRepoFilesRequestSchema;
        output: typeof WriteRepoFilesResponseSchema;
    };
    /**
     * @generated from rpc tank.agentctl.v1.ControlService.CompareRepo
     */
    compareRepo: {
        methodKind: "unary";
        input: typeof CompareRepoRequestSchema;
        output: typeof CompareRepoResponseSchema;
    };
    /**
     * @generated from rpc tank.agentctl.v1.ControlService.ListRepoCommits
     */
    listRepoCommits: {
        methodKind: "unary";
        input: typeof ListRepoCommitsRequestSchema;
        output: typeof ListRepoCommitsResponseSchema;
    };
    /**
     * @generated from rpc tank.agentctl.v1.ControlService.OpenRepoPullRequest
     */
    openRepoPullRequest: {
        methodKind: "unary";
        input: typeof OpenRepoPullRequestRequestSchema;
        output: typeof OpenRepoPullRequestResponseSchema;
    };
    /**
     * A pull request's title, branches and head, and a review posted on it with line comments,
     * for the Code tab's review mode, through the workspace's own installation.
     *
     * @generated from rpc tank.agentctl.v1.ControlService.GetRepoPullRequest
     */
    getRepoPullRequest: {
        methodKind: "unary";
        input: typeof GetRepoPullRequestRequestSchema;
        output: typeof GetRepoPullRequestResponseSchema;
    };
    /**
     * @generated from rpc tank.agentctl.v1.ControlService.SubmitRepoPullRequestReview
     */
    submitRepoPullRequestReview: {
        methodKind: "unary";
        input: typeof SubmitRepoPullRequestReviewRequestSchema;
        output: typeof SubmitRepoPullRequestReviewResponseSchema;
    };
    /**
     * Who last changed each line of one file at a ref: ranges of lines with their commit.
     *
     * @generated from rpc tank.agentctl.v1.ControlService.BlameRepoFile
     */
    blameRepoFile: {
        methodKind: "unary";
        input: typeof BlameRepoFileRequestSchema;
        output: typeof BlameRepoFileResponseSchema;
    };
    /**
     * The code editor's sandbox for a thread: a pod holding the repository at a branch, its
     * dependencies installed, a shell and the branch's dev server. Started for a person after
     * api's grant check, one per thread and person, stopped when idle. It reads through the
     * read-only git proxy and holds no credential that writes.
     *
     * @generated from rpc tank.agentctl.v1.ControlService.StartEditorSandbox
     */
    startEditorSandbox: {
        methodKind: "unary";
        input: typeof StartEditorSandboxRequestSchema;
        output: typeof StartEditorSandboxResponseSchema;
    };
    /**
     * @generated from rpc tank.agentctl.v1.ControlService.GetEditorSandbox
     */
    getEditorSandbox: {
        methodKind: "unary";
        input: typeof GetEditorSandboxRequestSchema;
        output: typeof GetEditorSandboxResponseSchema;
    };
    /**
     * @generated from rpc tank.agentctl.v1.ControlService.StopEditorSandbox
     */
    stopEditorSandbox: {
        methodKind: "unary";
        input: typeof StopEditorSandboxRequestSchema;
        output: typeof StopEditorSandboxResponseSchema;
    };
    /**
     * @generated from rpc tank.agentctl.v1.ControlService.OpenEditorTerminal
     */
    openEditorTerminal: {
        methodKind: "server_streaming";
        input: typeof OpenEditorTerminalRequestSchema;
        output: typeof OpenEditorTerminalResponseSchema;
    };
    /**
     * @generated from rpc tank.agentctl.v1.ControlService.WriteEditorTerminal
     */
    writeEditorTerminal: {
        methodKind: "unary";
        input: typeof WriteEditorTerminalRequestSchema;
        output: typeof WriteEditorTerminalResponseSchema;
    };
    /**
     * The sandbox's language servers and debug adapters, and JSON-RPC sessions with them.
     *
     * @generated from rpc tank.agentctl.v1.ControlService.ListEditorSandboxTools
     */
    listEditorSandboxTools: {
        methodKind: "unary";
        input: typeof ListEditorSandboxToolsRequestSchema;
        output: typeof ListEditorSandboxToolsResponseSchema;
    };
    /**
     * @generated from rpc tank.agentctl.v1.ControlService.OpenEditorToolSession
     */
    openEditorToolSession: {
        methodKind: "server_streaming";
        input: typeof OpenEditorToolSessionRequestSchema;
        output: typeof OpenEditorToolSessionResponseSchema;
    };
    /**
     * @generated from rpc tank.agentctl.v1.ControlService.SendEditorToolMessage
     */
    sendEditorToolMessage: {
        methodKind: "unary";
        input: typeof SendEditorToolMessageRequestSchema;
        output: typeof SendEditorToolMessageResponseSchema;
    };
    /**
     * What the Code tab's debugger saw stop in one file: each stop's top frame with the values of
     * its arguments and locals, recorded by the control plane as a debug session's messages pass
     * through it (stopped, stackTrace, scopes, variables). Kept 30 days, across every session in
     * the Channel, for the time-travel slider. Empty with a reason when nothing was recorded.
     *
     * @generated from rpc tank.agentctl.v1.ControlService.ListEditorExecutions
     */
    listEditorExecutions: {
        methodKind: "unary";
        input: typeof ListEditorExecutionsRequestSchema;
        output: typeof ListEditorExecutionsResponseSchema;
    };
    /**
     * TANK git tells the control plane a branch moved, once the push is accepted and the ref is
     * updated, so the repository's checks start on TANK's runners straight away instead of waiting
     * for the read-only mirror's webhook. Queued once per commit, so the mirror's later webhook for
     * the same head is nothing. A tag, a deleted branch or a repository with no checks is not queued.
     *
     * @generated from rpc tank.agentctl.v1.ControlService.NotifyGitPush
     */
    notifyGitPush: {
        methodKind: "unary";
        input: typeof NotifyGitPushRequestSchema;
        output: typeof NotifyGitPushResponseSchema;
    };
    /**
     * Builds a branch of a repository the workspace's own installation reaches into a
     * static site served at https://<build_id>.preview.<domain>, for board frames. Queues
     * once per commit; answers with the newest build's state for that commit. Refused for
     * a repository outside the installation and past the workspace's daily build cap.
     *
     * @generated from rpc tank.agentctl.v1.ControlService.BuildPreview
     */
    buildPreview: {
        methodKind: "unary";
        input: typeof BuildPreviewRequestSchema;
        output: typeof BuildPreviewResponseSchema;
    };
    /**
     * Opens (or finds) the one pull request that connects a repository's app to boards: the
     * domain proof file and TANK's board bridge, placed for the repository's framework.
     *
     * @generated from rpc tank.agentctl.v1.ControlService.OpenSetupPullRequest
     */
    openSetupPullRequest: {
        methodKind: "unary";
        input: typeof OpenSetupPullRequestRequestSchema;
        output: typeof OpenSetupPullRequestResponseSchema;
    };
    /**
     * What a page shows at a point, read by a headless browser on TANK's side.
     *
     * @generated from rpc tank.agentctl.v1.ControlService.ReadElementAt
     */
    readElementAt: {
        methodKind: "unary";
        input: typeof ReadElementAtRequestSchema;
        output: typeof ReadElementAtResponseSchema;
    };
    /**
     * Merges the pull request of the newest run in a thread, only when its head is exactly
     * sha (the commit a person saw previewed). api asks after its own checks.
     *
     * @generated from rpc tank.agentctl.v1.ControlService.MergeChange
     */
    mergeChange: {
        methodKind: "unary";
        input: typeof MergeChangeRequestSchema;
        output: typeof MergeChangeResponseSchema;
    };
    /**
     * Writes into schema `agent`, which belongs to the control plane. The
     * messaging core may read that schema and may not write it, so each of these
     * is a thing it needs done rather than a statement it issues. See the block
     * of messages below for why this is a call and not a wider grant.
     *
     * @generated from rpc tank.agentctl.v1.ControlService.BindChannelRepo
     */
    bindChannelRepo: {
        methodKind: "unary";
        input: typeof BindChannelRepoRequestSchema;
        output: typeof BindChannelRepoResponseSchema;
    };
    /**
     * @generated from rpc tank.agentctl.v1.ControlService.UnbindChannelRepo
     */
    unbindChannelRepo: {
        methodKind: "unary";
        input: typeof UnbindChannelRepoRequestSchema;
        output: typeof UnbindChannelRepoResponseSchema;
    };
    /**
     * @generated from rpc tank.agentctl.v1.ControlService.SetChannelRepoAccess
     */
    setChannelRepoAccess: {
        methodKind: "unary";
        input: typeof SetChannelRepoAccessRequestSchema;
        output: typeof SetChannelRepoAccessResponseSchema;
    };
    /**
     * @generated from rpc tank.agentctl.v1.ControlService.CreateGitHubConnectState
     */
    createGitHubConnectState: {
        methodKind: "unary";
        input: typeof CreateGitHubConnectStateRequestSchema;
        output: typeof CreateGitHubConnectStateResponseSchema;
    };
    /**
     * @generated from rpc tank.agentctl.v1.ControlService.SetChannelAgentSettings
     */
    setChannelAgentSettings: {
        methodKind: "unary";
        input: typeof SetChannelAgentSettingsRequestSchema;
        output: typeof SetChannelAgentSettingsResponseSchema;
    };
    /**
     * @generated from rpc tank.agentctl.v1.ControlService.SetWorkspaceAgentPolicy
     */
    setWorkspaceAgentPolicy: {
        methodKind: "unary";
        input: typeof SetWorkspaceAgentPolicyRequestSchema;
        output: typeof SetWorkspaceAgentPolicyResponseSchema;
    };
    /**
     * Overdrive: the messaging core authorizes, the control plane owns the rows.
     *
     * @generated from rpc tank.agentctl.v1.ControlService.ListWorkspaceRepoDelivery
     */
    listWorkspaceRepoDelivery: {
        methodKind: "unary";
        input: typeof ListWorkspaceRepoDeliveryRequestSchema;
        output: typeof ListWorkspaceRepoDeliveryResponseSchema;
    };
    /**
     * @generated from rpc tank.agentctl.v1.ControlService.SetWorkspaceRepoDelivery
     */
    setWorkspaceRepoDelivery: {
        methodKind: "unary";
        input: typeof SetWorkspaceRepoDeliveryRequestSchema;
        output: typeof SetWorkspaceRepoDeliveryResponseSchema;
    };
    /**
     * @generated from rpc tank.agentctl.v1.ControlService.SetWorkspaceDeliveryDefault
     */
    setWorkspaceDeliveryDefault: {
        methodKind: "unary";
        input: typeof SetWorkspaceDeliveryDefaultRequestSchema;
        output: typeof SetWorkspaceDeliveryDefaultResponseSchema;
    };
    /**
     * The workspace's Auto default: the messaging core authorizes (admins), the control plane
     * stores it, applies it in ResolvePolicy and decides what waits in the Treads that follow it.
     *
     * @generated from rpc tank.agentctl.v1.ControlService.SetWorkspaceAutoDefault
     */
    setWorkspaceAutoDefault: {
        methodKind: "unary";
        input: typeof SetWorkspaceAutoDefaultRequestSchema;
        output: typeof SetWorkspaceAutoDefaultResponseSchema;
    };
    /**
     * @generated from rpc tank.agentctl.v1.ControlService.ListWorkspacePredictedWork
     */
    listWorkspacePredictedWork: {
        methodKind: "unary";
        input: typeof ListWorkspacePredictedWorkRequestSchema;
        output: typeof ListWorkspacePredictedWorkResponseSchema;
    };
    /**
     * @generated from rpc tank.agentctl.v1.ControlService.DismissWorkspacePredictedWork
     */
    dismissWorkspacePredictedWork: {
        methodKind: "unary";
        input: typeof DismissWorkspacePredictedWorkRequestSchema;
        output: typeof DismissWorkspacePredictedWorkResponseSchema;
    };
    /**
     * @generated from rpc tank.agentctl.v1.ControlService.TakeWorkspacePredictedWork
     */
    takeWorkspacePredictedWork: {
        methodKind: "unary";
        input: typeof TakeWorkspacePredictedWorkRequestSchema;
        output: typeof TakeWorkspacePredictedWorkResponseSchema;
    };
}>;
/**
 * WarmService is the one call a warm sandbox makes to the control plane.
 *
 * @generated from service tank.agentctl.v1.WarmService
 */
export declare const WarmService: GenService<{
    /**
     * @generated from rpc tank.agentctl.v1.WarmService.AwaitClaim
     */
    awaitClaim: {
        methodKind: "unary";
        input: typeof AwaitClaimRequestSchema;
        output: typeof AwaitClaimResponseSchema;
    };
}>;
/**
 * ActivityService takes activity signals from the api (service token).
 *
 * @generated from service tank.agentctl.v1.ActivityService
 */
export declare const ActivityService: GenService<{
    /**
     * @generated from rpc tank.agentctl.v1.ActivityService.NoteActivity
     */
    noteActivity: {
        methodKind: "unary";
        input: typeof NoteActivityRequestSchema;
        output: typeof NoteActivityResponseSchema;
    };
}>;

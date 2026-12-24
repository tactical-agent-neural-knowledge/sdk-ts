import type { GenEnum, GenFile, GenMessage, GenService } from "@bufbuild/protobuf/codegenv1";
import type { Timestamp } from "@bufbuild/protobuf/wkt";
import type { Message } from "@bufbuild/protobuf";
/**
 * Describes the file tank/git/v1/git.proto.
 */
export declare const file_tank_git_v1_git: GenFile;
/**
 * @generated from message tank.git.v1.Repository
 */
export type Repository = Message<"tank.git.v1.Repository"> & {
    /**
     * @generated from field: string id = 1;
     */
    id: string;
    /**
     * @generated from field: string workspace_id = 2;
     */
    workspaceId: string;
    /**
     * owner/name
     *
     * @generated from field: string name = 3;
     */
    name: string;
    /**
     * @generated from field: tank.git.v1.RepoBackend backend = 4;
     */
    backend: RepoBackend;
    /**
     * @generated from field: string default_branch = 5;
     */
    defaultBranch: string;
    /**
     * For TANK git: the KMS key the repository is encrypted under (the workspace's own).
     *
     * @generated from field: string kms_key_arn = 6;
     */
    kmsKeyArn: string;
    /**
     * How sandboxes and runners clone it inside the cluster.
     *
     * @generated from field: string internal_url = 7;
     */
    internalUrl: string;
    /**
     * How a person clones it (TANK git), or its GitHub address.
     *
     * @generated from field: string clone_url = 8;
     */
    cloneUrl: string;
    /**
     * @generated from field: tank.git.v1.MirrorState mirror = 9;
     */
    mirror: MirrorState;
    /**
     * @generated from field: string mirror_url = 10;
     */
    mirrorUrl: string;
    /**
     * @generated from field: google.protobuf.Timestamp mirror_synced_at = 11;
     */
    mirrorSyncedAt?: Timestamp;
    /**
     * @generated from field: google.protobuf.Timestamp last_backup_at = 12;
     */
    lastBackupAt?: Timestamp;
    /**
     * @generated from field: google.protobuf.Timestamp created_at = 13;
     */
    createdAt?: Timestamp;
    /**
     * @generated from field: bool private = 14;
     */
    private: boolean;
};
/**
 * Describes the message tank.git.v1.Repository.
 * Use `create(RepositorySchema)` to create a new message.
 */
export declare const RepositorySchema: GenMessage<Repository>;
/**
 * @generated from message tank.git.v1.CreateRepositoryRequest
 */
export type CreateRepositoryRequest = Message<"tank.git.v1.CreateRepositoryRequest"> & {
    /**
     * @generated from field: string workspace_id = 1;
     */
    workspaceId: string;
    /**
     * @generated from field: string name = 2;
     */
    name: string;
    /**
     * TANK unless the workspace keeps its own GitHub
     *
     * @generated from field: tank.git.v1.RepoBackend backend = 3;
     */
    backend: RepoBackend;
    /**
     * @generated from field: bool private = 4;
     */
    private: boolean;
    /**
     * "main" when empty
     *
     * @generated from field: string default_branch = 5;
     */
    defaultBranch: string;
};
/**
 * Describes the message tank.git.v1.CreateRepositoryRequest.
 * Use `create(CreateRepositoryRequestSchema)` to create a new message.
 */
export declare const CreateRepositoryRequestSchema: GenMessage<CreateRepositoryRequest>;
/**
 * @generated from message tank.git.v1.CreateRepositoryResponse
 */
export type CreateRepositoryResponse = Message<"tank.git.v1.CreateRepositoryResponse"> & {
    /**
     * @generated from field: tank.git.v1.Repository repository = 1;
     */
    repository?: Repository;
};
/**
 * Describes the message tank.git.v1.CreateRepositoryResponse.
 * Use `create(CreateRepositoryResponseSchema)` to create a new message.
 */
export declare const CreateRepositoryResponseSchema: GenMessage<CreateRepositoryResponse>;
/**
 * @generated from message tank.git.v1.GetRepositoryRequest
 */
export type GetRepositoryRequest = Message<"tank.git.v1.GetRepositoryRequest"> & {
    /**
     * @generated from field: string workspace_id = 1;
     */
    workspaceId: string;
    /**
     * @generated from field: string name = 2;
     */
    name: string;
};
/**
 * Describes the message tank.git.v1.GetRepositoryRequest.
 * Use `create(GetRepositoryRequestSchema)` to create a new message.
 */
export declare const GetRepositoryRequestSchema: GenMessage<GetRepositoryRequest>;
/**
 * @generated from message tank.git.v1.GetRepositoryResponse
 */
export type GetRepositoryResponse = Message<"tank.git.v1.GetRepositoryResponse"> & {
    /**
     * @generated from field: tank.git.v1.Repository repository = 1;
     */
    repository?: Repository;
};
/**
 * Describes the message tank.git.v1.GetRepositoryResponse.
 * Use `create(GetRepositoryResponseSchema)` to create a new message.
 */
export declare const GetRepositoryResponseSchema: GenMessage<GetRepositoryResponse>;
/**
 * @generated from message tank.git.v1.ListRepositoriesRequest
 */
export type ListRepositoriesRequest = Message<"tank.git.v1.ListRepositoriesRequest"> & {
    /**
     * @generated from field: string workspace_id = 1;
     */
    workspaceId: string;
    /**
     * unspecified for both
     *
     * @generated from field: tank.git.v1.RepoBackend backend = 2;
     */
    backend: RepoBackend;
};
/**
 * Describes the message tank.git.v1.ListRepositoriesRequest.
 * Use `create(ListRepositoriesRequestSchema)` to create a new message.
 */
export declare const ListRepositoriesRequestSchema: GenMessage<ListRepositoriesRequest>;
/**
 * @generated from message tank.git.v1.ListRepositoriesResponse
 */
export type ListRepositoriesResponse = Message<"tank.git.v1.ListRepositoriesResponse"> & {
    /**
     * @generated from field: repeated tank.git.v1.Repository repositories = 1;
     */
    repositories: Repository[];
};
/**
 * Describes the message tank.git.v1.ListRepositoriesResponse.
 * Use `create(ListRepositoriesResponseSchema)` to create a new message.
 */
export declare const ListRepositoriesResponseSchema: GenMessage<ListRepositoriesResponse>;
/**
 * @generated from message tank.git.v1.BranchRule
 */
export type BranchRule = Message<"tank.git.v1.BranchRule"> & {
    /**
     * @generated from field: string id = 1;
     */
    id: string;
    /**
     * "main", "release/*"
     *
     * @generated from field: string pattern = 2;
     */
    pattern: string;
    /**
     * @generated from field: bool require_pull_request = 3;
     */
    requirePullRequest: boolean;
    /**
     * @generated from field: int32 required_reviews = 4;
     */
    requiredReviews: number;
    /**
     * @generated from field: repeated string required_checks = 5;
     */
    requiredChecks: string[];
    /**
     * @generated from field: bool block_force_push = 6;
     */
    blockForcePush: boolean;
    /**
     * @generated from field: bool block_deletion = 7;
     */
    blockDeletion: boolean;
    /**
     * Agents may push here only through a pull request.
     *
     * @generated from field: bool agents_pull_request_only = 8;
     */
    agentsPullRequestOnly: boolean;
    /**
     * Paths no push may change on this branch (".github/", "kit/").
     *
     * @generated from field: repeated string protected_paths = 9;
     */
    protectedPaths: string[];
};
/**
 * Describes the message tank.git.v1.BranchRule.
 * Use `create(BranchRuleSchema)` to create a new message.
 */
export declare const BranchRuleSchema: GenMessage<BranchRule>;
/**
 * @generated from message tank.git.v1.ListBranchRulesRequest
 */
export type ListBranchRulesRequest = Message<"tank.git.v1.ListBranchRulesRequest"> & {
    /**
     * @generated from field: string workspace_id = 1;
     */
    workspaceId: string;
    /**
     * @generated from field: string repository = 2;
     */
    repository: string;
};
/**
 * Describes the message tank.git.v1.ListBranchRulesRequest.
 * Use `create(ListBranchRulesRequestSchema)` to create a new message.
 */
export declare const ListBranchRulesRequestSchema: GenMessage<ListBranchRulesRequest>;
/**
 * @generated from message tank.git.v1.ListBranchRulesResponse
 */
export type ListBranchRulesResponse = Message<"tank.git.v1.ListBranchRulesResponse"> & {
    /**
     * @generated from field: repeated tank.git.v1.BranchRule rules = 1;
     */
    rules: BranchRule[];
};
/**
 * Describes the message tank.git.v1.ListBranchRulesResponse.
 * Use `create(ListBranchRulesResponseSchema)` to create a new message.
 */
export declare const ListBranchRulesResponseSchema: GenMessage<ListBranchRulesResponse>;
/**
 * @generated from message tank.git.v1.SetBranchRuleRequest
 */
export type SetBranchRuleRequest = Message<"tank.git.v1.SetBranchRuleRequest"> & {
    /**
     * @generated from field: string workspace_id = 1;
     */
    workspaceId: string;
    /**
     * @generated from field: string repository = 2;
     */
    repository: string;
    /**
     * an empty id adds one
     *
     * @generated from field: tank.git.v1.BranchRule rule = 3;
     */
    rule?: BranchRule;
};
/**
 * Describes the message tank.git.v1.SetBranchRuleRequest.
 * Use `create(SetBranchRuleRequestSchema)` to create a new message.
 */
export declare const SetBranchRuleRequestSchema: GenMessage<SetBranchRuleRequest>;
/**
 * @generated from message tank.git.v1.SetBranchRuleResponse
 */
export type SetBranchRuleResponse = Message<"tank.git.v1.SetBranchRuleResponse"> & {
    /**
     * @generated from field: tank.git.v1.BranchRule rule = 1;
     */
    rule?: BranchRule;
};
/**
 * Describes the message tank.git.v1.SetBranchRuleResponse.
 * Use `create(SetBranchRuleResponseSchema)` to create a new message.
 */
export declare const SetBranchRuleResponseSchema: GenMessage<SetBranchRuleResponse>;
/**
 * @generated from message tank.git.v1.DeleteBranchRuleRequest
 */
export type DeleteBranchRuleRequest = Message<"tank.git.v1.DeleteBranchRuleRequest"> & {
    /**
     * @generated from field: string workspace_id = 1;
     */
    workspaceId: string;
    /**
     * @generated from field: string repository = 2;
     */
    repository: string;
    /**
     * @generated from field: string id = 3;
     */
    id: string;
};
/**
 * Describes the message tank.git.v1.DeleteBranchRuleRequest.
 * Use `create(DeleteBranchRuleRequestSchema)` to create a new message.
 */
export declare const DeleteBranchRuleRequestSchema: GenMessage<DeleteBranchRuleRequest>;
/**
 * @generated from message tank.git.v1.DeleteBranchRuleResponse
 */
export type DeleteBranchRuleResponse = Message<"tank.git.v1.DeleteBranchRuleResponse"> & {};
/**
 * Describes the message tank.git.v1.DeleteBranchRuleResponse.
 * Use `create(DeleteBranchRuleResponseSchema)` to create a new message.
 */
export declare const DeleteBranchRuleResponseSchema: GenMessage<DeleteBranchRuleResponse>;
/**
 * Who pushed or committed: a person, or an agent run on a person's behalf.
 *
 * @generated from message tank.git.v1.Actor
 */
export type Actor = Message<"tank.git.v1.Actor"> & {
    /**
     * @generated from field: string user_id = 1;
     */
    userId: string;
    /**
     * @generated from field: string name = 2;
     */
    name: string;
    /**
     * @generated from field: bool agent = 3;
     */
    agent: boolean;
    /**
     * the agent run, for an agent
     *
     * @generated from field: string run_id = 4;
     */
    runId: string;
    /**
     * the person the run works for
     *
     * @generated from field: string on_behalf_of = 5;
     */
    onBehalfOf: string;
};
/**
 * Describes the message tank.git.v1.Actor.
 * Use `create(ActorSchema)` to create a new message.
 */
export declare const ActorSchema: GenMessage<Actor>;
/**
 * @generated from message tank.git.v1.Finding
 */
export type Finding = Message<"tank.git.v1.Finding"> & {
    /**
     * "secrets" | "branch_rule" | "protected_path" | "guardrail" | "size"
     *
     * @generated from field: string inspection = 1;
     */
    inspection: string;
    /**
     * @generated from field: string path = 2;
     */
    path: string;
    /**
     * @generated from field: int32 line = 3;
     */
    line: number;
    /**
     * @generated from field: string message = 4;
     */
    message: string;
    /**
     * @generated from field: string rule_id = 5;
     */
    ruleId: string;
};
/**
 * Describes the message tank.git.v1.Finding.
 * Use `create(FindingSchema)` to create a new message.
 */
export declare const FindingSchema: GenMessage<Finding>;
/**
 * @generated from message tank.git.v1.Push
 */
export type Push = Message<"tank.git.v1.Push"> & {
    /**
     * @generated from field: string id = 1;
     */
    id: string;
    /**
     * @generated from field: string repository = 2;
     */
    repository: string;
    /**
     * @generated from field: string ref = 3;
     */
    ref: string;
    /**
     * @generated from field: string old_sha = 4;
     */
    oldSha: string;
    /**
     * @generated from field: string new_sha = 5;
     */
    newSha: string;
    /**
     * @generated from field: tank.git.v1.Actor actor = 6;
     */
    actor?: Actor;
    /**
     * @generated from field: bool accepted = 7;
     */
    accepted: boolean;
    /**
     * why it was refused, or warnings on an accepted one
     *
     * @generated from field: repeated tank.git.v1.Finding findings = 8;
     */
    findings: Finding[];
    /**
     * @generated from field: google.protobuf.Timestamp at = 9;
     */
    at?: Timestamp;
};
/**
 * Describes the message tank.git.v1.Push.
 * Use `create(PushSchema)` to create a new message.
 */
export declare const PushSchema: GenMessage<Push>;
/**
 * @generated from message tank.git.v1.ListPushesRequest
 */
export type ListPushesRequest = Message<"tank.git.v1.ListPushesRequest"> & {
    /**
     * @generated from field: string workspace_id = 1;
     */
    workspaceId: string;
    /**
     * @generated from field: string repository = 2;
     */
    repository: string;
    /**
     * @generated from field: string ref = 3;
     */
    ref: string;
    /**
     * @generated from field: int32 limit = 4;
     */
    limit: number;
};
/**
 * Describes the message tank.git.v1.ListPushesRequest.
 * Use `create(ListPushesRequestSchema)` to create a new message.
 */
export declare const ListPushesRequestSchema: GenMessage<ListPushesRequest>;
/**
 * @generated from message tank.git.v1.ListPushesResponse
 */
export type ListPushesResponse = Message<"tank.git.v1.ListPushesResponse"> & {
    /**
     * @generated from field: repeated tank.git.v1.Push pushes = 1;
     */
    pushes: Push[];
};
/**
 * Describes the message tank.git.v1.ListPushesResponse.
 * Use `create(ListPushesResponseSchema)` to create a new message.
 */
export declare const ListPushesResponseSchema: GenMessage<ListPushesResponse>;
/**
 * @generated from message tank.git.v1.GetCommitAttributionRequest
 */
export type GetCommitAttributionRequest = Message<"tank.git.v1.GetCommitAttributionRequest"> & {
    /**
     * @generated from field: string workspace_id = 1;
     */
    workspaceId: string;
    /**
     * @generated from field: string repository = 2;
     */
    repository: string;
    /**
     * @generated from field: string sha = 3;
     */
    sha: string;
};
/**
 * Describes the message tank.git.v1.GetCommitAttributionRequest.
 * Use `create(GetCommitAttributionRequestSchema)` to create a new message.
 */
export declare const GetCommitAttributionRequestSchema: GenMessage<GetCommitAttributionRequest>;
/**
 * @generated from message tank.git.v1.GetCommitAttributionResponse
 */
export type GetCommitAttributionResponse = Message<"tank.git.v1.GetCommitAttributionResponse"> & {
    /**
     * @generated from field: tank.git.v1.Actor actor = 1;
     */
    actor?: Actor;
    /**
     * @generated from field: string push_id = 2;
     */
    pushId: string;
    /**
     * signed by the server at push time
     *
     * @generated from field: bool signed = 3;
     */
    signed: boolean;
};
/**
 * Describes the message tank.git.v1.GetCommitAttributionResponse.
 * Use `create(GetCommitAttributionResponseSchema)` to create a new message.
 */
export declare const GetCommitAttributionResponseSchema: GenMessage<GetCommitAttributionResponse>;
/**
 * @generated from message tank.git.v1.ReviewLineComment
 */
export type ReviewLineComment = Message<"tank.git.v1.ReviewLineComment"> & {
    /**
     * @generated from field: string path = 1;
     */
    path: string;
    /**
     * @generated from field: int32 line = 2;
     */
    line: number;
    /**
     * @generated from field: bool old = 3;
     */
    old: boolean;
    /**
     * @generated from field: string body = 4;
     */
    body: string;
};
/**
 * Describes the message tank.git.v1.ReviewLineComment.
 * Use `create(ReviewLineCommentSchema)` to create a new message.
 */
export declare const ReviewLineCommentSchema: GenMessage<ReviewLineComment>;
/**
 * @generated from message tank.git.v1.Review
 */
export type Review = Message<"tank.git.v1.Review"> & {
    /**
     * @generated from field: string id = 1;
     */
    id: string;
    /**
     * @generated from field: tank.git.v1.Actor reviewer = 2;
     */
    reviewer?: Actor;
    /**
     * @generated from field: tank.git.v1.ReviewDecision decision = 3;
     */
    decision: ReviewDecision;
    /**
     * @generated from field: string body = 4;
     */
    body: string;
    /**
     * @generated from field: repeated tank.git.v1.ReviewLineComment comments = 5;
     */
    comments: ReviewLineComment[];
    /**
     * the head it reviewed
     *
     * @generated from field: string sha = 6;
     */
    sha: string;
    /**
     * @generated from field: google.protobuf.Timestamp at = 7;
     */
    at?: Timestamp;
};
/**
 * Describes the message tank.git.v1.Review.
 * Use `create(ReviewSchema)` to create a new message.
 */
export declare const ReviewSchema: GenMessage<Review>;
/**
 * @generated from message tank.git.v1.CheckRun
 */
export type CheckRun = Message<"tank.git.v1.CheckRun"> & {
    /**
     * @generated from field: string id = 1;
     */
    id: string;
    /**
     * @generated from field: string name = 2;
     */
    name: string;
    /**
     * @generated from field: string sha = 3;
     */
    sha: string;
    /**
     * @generated from field: tank.git.v1.CheckConclusion conclusion = 4;
     */
    conclusion: CheckConclusion;
    /**
     * one line
     *
     * @generated from field: string summary = 5;
     */
    summary: string;
    /**
     * the TANK machine it ran on
     *
     * @generated from field: string runner = 6;
     */
    runner: string;
    /**
     * @generated from field: google.protobuf.Timestamp started_at = 7;
     */
    startedAt?: Timestamp;
    /**
     * @generated from field: google.protobuf.Timestamp finished_at = 8;
     */
    finishedAt?: Timestamp;
};
/**
 * Describes the message tank.git.v1.CheckRun.
 * Use `create(CheckRunSchema)` to create a new message.
 */
export declare const CheckRunSchema: GenMessage<CheckRun>;
/**
 * @generated from message tank.git.v1.PullRequest
 */
export type PullRequest = Message<"tank.git.v1.PullRequest"> & {
    /**
     * @generated from field: string id = 1;
     */
    id: string;
    /**
     * @generated from field: string repository = 2;
     */
    repository: string;
    /**
     * @generated from field: int32 number = 3;
     */
    number: number;
    /**
     * @generated from field: string title = 4;
     */
    title: string;
    /**
     * @generated from field: string body = 5;
     */
    body: string;
    /**
     * @generated from field: string head = 6;
     */
    head: string;
    /**
     * @generated from field: string base = 7;
     */
    base: string;
    /**
     * @generated from field: string head_sha = 8;
     */
    headSha: string;
    /**
     * @generated from field: tank.git.v1.PullRequestState state = 9;
     */
    state: PullRequestState;
    /**
     * @generated from field: tank.git.v1.Actor author = 10;
     */
    author?: Actor;
    /**
     * @generated from field: repeated tank.git.v1.Review reviews = 11;
     */
    reviews: Review[];
    /**
     * @generated from field: repeated tank.git.v1.CheckRun checks = 12;
     */
    checks: CheckRun[];
    /**
     * @generated from field: bool mergeable = 13;
     */
    mergeable: boolean;
    /**
     * The branch rule that holds the merge back, empty when it may merge.
     *
     * @generated from field: string blocked_by = 14;
     */
    blockedBy: string;
    /**
     * @generated from field: string merge_sha = 15;
     */
    mergeSha: string;
    /**
     * @generated from field: google.protobuf.Timestamp created_at = 16;
     */
    createdAt?: Timestamp;
    /**
     * @generated from field: google.protobuf.Timestamp merged_at = 17;
     */
    mergedAt?: Timestamp;
};
/**
 * Describes the message tank.git.v1.PullRequest.
 * Use `create(PullRequestSchema)` to create a new message.
 */
export declare const PullRequestSchema: GenMessage<PullRequest>;
/**
 * @generated from message tank.git.v1.CreatePullRequestRequest
 */
export type CreatePullRequestRequest = Message<"tank.git.v1.CreatePullRequestRequest"> & {
    /**
     * @generated from field: string workspace_id = 1;
     */
    workspaceId: string;
    /**
     * @generated from field: string repository = 2;
     */
    repository: string;
    /**
     * @generated from field: string head = 3;
     */
    head: string;
    /**
     * @generated from field: string base = 4;
     */
    base: string;
    /**
     * @generated from field: string title = 5;
     */
    title: string;
    /**
     * @generated from field: string body = 6;
     */
    body: string;
    /**
     * @generated from field: bool draft = 7;
     */
    draft: boolean;
};
/**
 * Describes the message tank.git.v1.CreatePullRequestRequest.
 * Use `create(CreatePullRequestRequestSchema)` to create a new message.
 */
export declare const CreatePullRequestRequestSchema: GenMessage<CreatePullRequestRequest>;
/**
 * @generated from message tank.git.v1.CreatePullRequestResponse
 */
export type CreatePullRequestResponse = Message<"tank.git.v1.CreatePullRequestResponse"> & {
    /**
     * @generated from field: tank.git.v1.PullRequest pull_request = 1;
     */
    pullRequest?: PullRequest;
};
/**
 * Describes the message tank.git.v1.CreatePullRequestResponse.
 * Use `create(CreatePullRequestResponseSchema)` to create a new message.
 */
export declare const CreatePullRequestResponseSchema: GenMessage<CreatePullRequestResponse>;
/**
 * @generated from message tank.git.v1.GetPullRequestRequest
 */
export type GetPullRequestRequest = Message<"tank.git.v1.GetPullRequestRequest"> & {
    /**
     * @generated from field: string workspace_id = 1;
     */
    workspaceId: string;
    /**
     * @generated from field: string repository = 2;
     */
    repository: string;
    /**
     * @generated from field: int32 number = 3;
     */
    number: number;
};
/**
 * Describes the message tank.git.v1.GetPullRequestRequest.
 * Use `create(GetPullRequestRequestSchema)` to create a new message.
 */
export declare const GetPullRequestRequestSchema: GenMessage<GetPullRequestRequest>;
/**
 * @generated from message tank.git.v1.GetPullRequestResponse
 */
export type GetPullRequestResponse = Message<"tank.git.v1.GetPullRequestResponse"> & {
    /**
     * @generated from field: tank.git.v1.PullRequest pull_request = 1;
     */
    pullRequest?: PullRequest;
};
/**
 * Describes the message tank.git.v1.GetPullRequestResponse.
 * Use `create(GetPullRequestResponseSchema)` to create a new message.
 */
export declare const GetPullRequestResponseSchema: GenMessage<GetPullRequestResponse>;
/**
 * @generated from message tank.git.v1.ListPullRequestsRequest
 */
export type ListPullRequestsRequest = Message<"tank.git.v1.ListPullRequestsRequest"> & {
    /**
     * @generated from field: string workspace_id = 1;
     */
    workspaceId: string;
    /**
     * @generated from field: string repository = 2;
     */
    repository: string;
    /**
     * unspecified for open and draft
     *
     * @generated from field: tank.git.v1.PullRequestState state = 3;
     */
    state: PullRequestState;
    /**
     * @generated from field: int32 limit = 4;
     */
    limit: number;
};
/**
 * Describes the message tank.git.v1.ListPullRequestsRequest.
 * Use `create(ListPullRequestsRequestSchema)` to create a new message.
 */
export declare const ListPullRequestsRequestSchema: GenMessage<ListPullRequestsRequest>;
/**
 * @generated from message tank.git.v1.ListPullRequestsResponse
 */
export type ListPullRequestsResponse = Message<"tank.git.v1.ListPullRequestsResponse"> & {
    /**
     * @generated from field: repeated tank.git.v1.PullRequest pull_requests = 1;
     */
    pullRequests: PullRequest[];
};
/**
 * Describes the message tank.git.v1.ListPullRequestsResponse.
 * Use `create(ListPullRequestsResponseSchema)` to create a new message.
 */
export declare const ListPullRequestsResponseSchema: GenMessage<ListPullRequestsResponse>;
/**
 * @generated from message tank.git.v1.ReviewPullRequestRequest
 */
export type ReviewPullRequestRequest = Message<"tank.git.v1.ReviewPullRequestRequest"> & {
    /**
     * @generated from field: string workspace_id = 1;
     */
    workspaceId: string;
    /**
     * @generated from field: string repository = 2;
     */
    repository: string;
    /**
     * @generated from field: int32 number = 3;
     */
    number: number;
    /**
     * @generated from field: tank.git.v1.ReviewDecision decision = 4;
     */
    decision: ReviewDecision;
    /**
     * @generated from field: string body = 5;
     */
    body: string;
    /**
     * @generated from field: repeated tank.git.v1.ReviewLineComment comments = 6;
     */
    comments: ReviewLineComment[];
};
/**
 * Describes the message tank.git.v1.ReviewPullRequestRequest.
 * Use `create(ReviewPullRequestRequestSchema)` to create a new message.
 */
export declare const ReviewPullRequestRequestSchema: GenMessage<ReviewPullRequestRequest>;
/**
 * @generated from message tank.git.v1.ReviewPullRequestResponse
 */
export type ReviewPullRequestResponse = Message<"tank.git.v1.ReviewPullRequestResponse"> & {
    /**
     * @generated from field: tank.git.v1.Review review = 1;
     */
    review?: Review;
};
/**
 * Describes the message tank.git.v1.ReviewPullRequestResponse.
 * Use `create(ReviewPullRequestResponseSchema)` to create a new message.
 */
export declare const ReviewPullRequestResponseSchema: GenMessage<ReviewPullRequestResponse>;
/**
 * @generated from message tank.git.v1.MergePullRequestRequest
 */
export type MergePullRequestRequest = Message<"tank.git.v1.MergePullRequestRequest"> & {
    /**
     * @generated from field: string workspace_id = 1;
     */
    workspaceId: string;
    /**
     * @generated from field: string repository = 2;
     */
    repository: string;
    /**
     * @generated from field: int32 number = 3;
     */
    number: number;
    /**
     * refused when the head moved
     *
     * @generated from field: string expected_head_sha = 4;
     */
    expectedHeadSha: string;
    /**
     * "squash" (default) | "merge" | "rebase"
     *
     * @generated from field: string method = 5;
     */
    method: string;
};
/**
 * Describes the message tank.git.v1.MergePullRequestRequest.
 * Use `create(MergePullRequestRequestSchema)` to create a new message.
 */
export declare const MergePullRequestRequestSchema: GenMessage<MergePullRequestRequest>;
/**
 * @generated from message tank.git.v1.MergePullRequestResponse
 */
export type MergePullRequestResponse = Message<"tank.git.v1.MergePullRequestResponse"> & {
    /**
     * @generated from field: tank.git.v1.PullRequest pull_request = 1;
     */
    pullRequest?: PullRequest;
};
/**
 * Describes the message tank.git.v1.MergePullRequestResponse.
 * Use `create(MergePullRequestResponseSchema)` to create a new message.
 */
export declare const MergePullRequestResponseSchema: GenMessage<MergePullRequestResponse>;
/**
 * @generated from message tank.git.v1.ListCheckRunsRequest
 */
export type ListCheckRunsRequest = Message<"tank.git.v1.ListCheckRunsRequest"> & {
    /**
     * @generated from field: string workspace_id = 1;
     */
    workspaceId: string;
    /**
     * @generated from field: string repository = 2;
     */
    repository: string;
    /**
     * @generated from field: string sha = 3;
     */
    sha: string;
};
/**
 * Describes the message tank.git.v1.ListCheckRunsRequest.
 * Use `create(ListCheckRunsRequestSchema)` to create a new message.
 */
export declare const ListCheckRunsRequestSchema: GenMessage<ListCheckRunsRequest>;
/**
 * @generated from message tank.git.v1.ListCheckRunsResponse
 */
export type ListCheckRunsResponse = Message<"tank.git.v1.ListCheckRunsResponse"> & {
    /**
     * @generated from field: repeated tank.git.v1.CheckRun checks = 1;
     */
    checks: CheckRun[];
};
/**
 * Describes the message tank.git.v1.ListCheckRunsResponse.
 * Use `create(ListCheckRunsResponseSchema)` to create a new message.
 */
export declare const ListCheckRunsResponseSchema: GenMessage<ListCheckRunsResponse>;
/**
 * @generated from message tank.git.v1.GetCheckLogRequest
 */
export type GetCheckLogRequest = Message<"tank.git.v1.GetCheckLogRequest"> & {
    /**
     * @generated from field: string workspace_id = 1;
     */
    workspaceId: string;
    /**
     * @generated from field: string repository = 2;
     */
    repository: string;
    /**
     * @generated from field: string check_run_id = 3;
     */
    checkRunId: string;
    /**
     * bytes already read, to follow a running check
     *
     * @generated from field: int64 offset = 4;
     */
    offset: bigint;
};
/**
 * Describes the message tank.git.v1.GetCheckLogRequest.
 * Use `create(GetCheckLogRequestSchema)` to create a new message.
 */
export declare const GetCheckLogRequestSchema: GenMessage<GetCheckLogRequest>;
/**
 * @generated from message tank.git.v1.GetCheckLogResponse
 */
export type GetCheckLogResponse = Message<"tank.git.v1.GetCheckLogResponse"> & {
    /**
     * @generated from field: bytes log = 1;
     */
    log: Uint8Array;
    /**
     * @generated from field: int64 next_offset = 2;
     */
    nextOffset: bigint;
    /**
     * @generated from field: bool done = 3;
     */
    done: boolean;
};
/**
 * Describes the message tank.git.v1.GetCheckLogResponse.
 * Use `create(GetCheckLogResponseSchema)` to create a new message.
 */
export declare const GetCheckLogResponseSchema: GenMessage<GetCheckLogResponse>;
/**
 * @generated from message tank.git.v1.Backup
 */
export type Backup = Message<"tank.git.v1.Backup"> & {
    /**
     * @generated from field: string id = 1;
     */
    id: string;
    /**
     * @generated from field: string repository = 2;
     */
    repository: string;
    /**
     * @generated from field: string s3_uri = 3;
     */
    s3Uri: string;
    /**
     * @generated from field: int64 bytes = 4;
     */
    bytes: bigint;
    /**
     * the default branch's head when it was taken
     *
     * @generated from field: string head_sha = 5;
     */
    headSha: string;
    /**
     * @generated from field: string kms_key_arn = 6;
     */
    kmsKeyArn: string;
    /**
     * @generated from field: google.protobuf.Timestamp at = 7;
     */
    at?: Timestamp;
};
/**
 * Describes the message tank.git.v1.Backup.
 * Use `create(BackupSchema)` to create a new message.
 */
export declare const BackupSchema: GenMessage<Backup>;
/**
 * @generated from message tank.git.v1.ListBackupsRequest
 */
export type ListBackupsRequest = Message<"tank.git.v1.ListBackupsRequest"> & {
    /**
     * @generated from field: string workspace_id = 1;
     */
    workspaceId: string;
    /**
     * @generated from field: string repository = 2;
     */
    repository: string;
    /**
     * @generated from field: int32 limit = 3;
     */
    limit: number;
};
/**
 * Describes the message tank.git.v1.ListBackupsRequest.
 * Use `create(ListBackupsRequestSchema)` to create a new message.
 */
export declare const ListBackupsRequestSchema: GenMessage<ListBackupsRequest>;
/**
 * @generated from message tank.git.v1.ListBackupsResponse
 */
export type ListBackupsResponse = Message<"tank.git.v1.ListBackupsResponse"> & {
    /**
     * @generated from field: repeated tank.git.v1.Backup backups = 1;
     */
    backups: Backup[];
};
/**
 * Describes the message tank.git.v1.ListBackupsResponse.
 * Use `create(ListBackupsResponseSchema)` to create a new message.
 */
export declare const ListBackupsResponseSchema: GenMessage<ListBackupsResponse>;
/**
 * @generated from message tank.git.v1.RestoreDrill
 */
export type RestoreDrill = Message<"tank.git.v1.RestoreDrill"> & {
    /**
     * @generated from field: string id = 1;
     */
    id: string;
    /**
     * @generated from field: string repository = 2;
     */
    repository: string;
    /**
     * @generated from field: string backup_id = 3;
     */
    backupId: string;
    /**
     * "running" | "passed" | "failed"
     *
     * @generated from field: string state = 4;
     */
    state: string;
    /**
     * What the drill checked: every ref restored at its sha, fsck clean, the restore's time.
     *
     * @generated from field: int32 refs_checked = 5;
     */
    refsChecked: number;
    /**
     * @generated from field: int32 refs_matched = 6;
     */
    refsMatched: number;
    /**
     * @generated from field: bool fsck_clean = 7;
     */
    fsckClean: boolean;
    /**
     * @generated from field: int32 seconds = 8;
     */
    seconds: number;
    /**
     * @generated from field: string reason = 9;
     */
    reason: string;
    /**
     * @generated from field: google.protobuf.Timestamp started_at = 10;
     */
    startedAt?: Timestamp;
    /**
     * @generated from field: google.protobuf.Timestamp finished_at = 11;
     */
    finishedAt?: Timestamp;
};
/**
 * Describes the message tank.git.v1.RestoreDrill.
 * Use `create(RestoreDrillSchema)` to create a new message.
 */
export declare const RestoreDrillSchema: GenMessage<RestoreDrill>;
/**
 * @generated from message tank.git.v1.StartRestoreDrillRequest
 */
export type StartRestoreDrillRequest = Message<"tank.git.v1.StartRestoreDrillRequest"> & {
    /**
     * @generated from field: string workspace_id = 1;
     */
    workspaceId: string;
    /**
     * @generated from field: string repository = 2;
     */
    repository: string;
    /**
     * empty for the newest
     *
     * @generated from field: string backup_id = 3;
     */
    backupId: string;
};
/**
 * Describes the message tank.git.v1.StartRestoreDrillRequest.
 * Use `create(StartRestoreDrillRequestSchema)` to create a new message.
 */
export declare const StartRestoreDrillRequestSchema: GenMessage<StartRestoreDrillRequest>;
/**
 * @generated from message tank.git.v1.StartRestoreDrillResponse
 */
export type StartRestoreDrillResponse = Message<"tank.git.v1.StartRestoreDrillResponse"> & {
    /**
     * @generated from field: tank.git.v1.RestoreDrill drill = 1;
     */
    drill?: RestoreDrill;
};
/**
 * Describes the message tank.git.v1.StartRestoreDrillResponse.
 * Use `create(StartRestoreDrillResponseSchema)` to create a new message.
 */
export declare const StartRestoreDrillResponseSchema: GenMessage<StartRestoreDrillResponse>;
/**
 * @generated from message tank.git.v1.GetRestoreDrillRequest
 */
export type GetRestoreDrillRequest = Message<"tank.git.v1.GetRestoreDrillRequest"> & {
    /**
     * @generated from field: string workspace_id = 1;
     */
    workspaceId: string;
    /**
     * @generated from field: string id = 2;
     */
    id: string;
};
/**
 * Describes the message tank.git.v1.GetRestoreDrillRequest.
 * Use `create(GetRestoreDrillRequestSchema)` to create a new message.
 */
export declare const GetRestoreDrillRequestSchema: GenMessage<GetRestoreDrillRequest>;
/**
 * @generated from message tank.git.v1.GetRestoreDrillResponse
 */
export type GetRestoreDrillResponse = Message<"tank.git.v1.GetRestoreDrillResponse"> & {
    /**
     * @generated from field: tank.git.v1.RestoreDrill drill = 1;
     */
    drill?: RestoreDrill;
};
/**
 * Describes the message tank.git.v1.GetRestoreDrillResponse.
 * Use `create(GetRestoreDrillResponseSchema)` to create a new message.
 */
export declare const GetRestoreDrillResponseSchema: GenMessage<GetRestoreDrillResponse>;
/**
 * @generated from message tank.git.v1.Migration
 */
export type Migration = Message<"tank.git.v1.Migration"> & {
    /**
     * @generated from field: string id = 1;
     */
    id: string;
    /**
     * the GitHub owner/name
     *
     * @generated from field: string source = 2;
     */
    source: string;
    /**
     * the TANK git owner/name
     *
     * @generated from field: string repository = 3;
     */
    repository: string;
    /**
     * "copying" | "verifying" | "switching" (deploy pipelines and sandboxes move over) | "done" | "failed"
     *
     * @generated from field: string state = 4;
     */
    state: string;
    /**
     * @generated from field: int32 refs_copied = 5;
     */
    refsCopied: number;
    /**
     * @generated from field: int32 pull_requests_copied = 6;
     */
    pullRequestsCopied: number;
    /**
     * @generated from field: bool pipelines_moved = 7;
     */
    pipelinesMoved: boolean;
    /**
     * @generated from field: tank.git.v1.MirrorState mirror = 8;
     */
    mirror: MirrorState;
    /**
     * @generated from field: string reason = 9;
     */
    reason: string;
    /**
     * @generated from field: google.protobuf.Timestamp started_at = 10;
     */
    startedAt?: Timestamp;
    /**
     * @generated from field: google.protobuf.Timestamp finished_at = 11;
     */
    finishedAt?: Timestamp;
};
/**
 * Describes the message tank.git.v1.Migration.
 * Use `create(MigrationSchema)` to create a new message.
 */
export declare const MigrationSchema: GenMessage<Migration>;
/**
 * @generated from message tank.git.v1.MigrateRepositoryRequest
 */
export type MigrateRepositoryRequest = Message<"tank.git.v1.MigrateRepositoryRequest"> & {
    /**
     * @generated from field: string workspace_id = 1;
     */
    workspaceId: string;
    /**
     * @generated from field: string source = 2;
     */
    source: string;
    /**
     * a read-only GitHub mirror during the trust period
     *
     * @generated from field: bool keep_mirror = 3;
     */
    keepMirror: boolean;
    /**
     * @generated from field: int32 mirror_days = 4;
     */
    mirrorDays: number;
};
/**
 * Describes the message tank.git.v1.MigrateRepositoryRequest.
 * Use `create(MigrateRepositoryRequestSchema)` to create a new message.
 */
export declare const MigrateRepositoryRequestSchema: GenMessage<MigrateRepositoryRequest>;
/**
 * @generated from message tank.git.v1.MigrateRepositoryResponse
 */
export type MigrateRepositoryResponse = Message<"tank.git.v1.MigrateRepositoryResponse"> & {
    /**
     * @generated from field: tank.git.v1.Migration migration = 1;
     */
    migration?: Migration;
};
/**
 * Describes the message tank.git.v1.MigrateRepositoryResponse.
 * Use `create(MigrateRepositoryResponseSchema)` to create a new message.
 */
export declare const MigrateRepositoryResponseSchema: GenMessage<MigrateRepositoryResponse>;
/**
 * @generated from message tank.git.v1.GetMigrationRequest
 */
export type GetMigrationRequest = Message<"tank.git.v1.GetMigrationRequest"> & {
    /**
     * @generated from field: string workspace_id = 1;
     */
    workspaceId: string;
    /**
     * @generated from field: string id = 2;
     */
    id: string;
};
/**
 * Describes the message tank.git.v1.GetMigrationRequest.
 * Use `create(GetMigrationRequestSchema)` to create a new message.
 */
export declare const GetMigrationRequestSchema: GenMessage<GetMigrationRequest>;
/**
 * @generated from message tank.git.v1.GetMigrationResponse
 */
export type GetMigrationResponse = Message<"tank.git.v1.GetMigrationResponse"> & {
    /**
     * @generated from field: tank.git.v1.Migration migration = 1;
     */
    migration?: Migration;
};
/**
 * Describes the message tank.git.v1.GetMigrationResponse.
 * Use `create(GetMigrationResponseSchema)` to create a new message.
 */
export declare const GetMigrationResponseSchema: GenMessage<GetMigrationResponse>;
/**
 * @generated from message tank.git.v1.EndMirrorRequest
 */
export type EndMirrorRequest = Message<"tank.git.v1.EndMirrorRequest"> & {
    /**
     * @generated from field: string workspace_id = 1;
     */
    workspaceId: string;
    /**
     * @generated from field: string repository = 2;
     */
    repository: string;
};
/**
 * Describes the message tank.git.v1.EndMirrorRequest.
 * Use `create(EndMirrorRequestSchema)` to create a new message.
 */
export declare const EndMirrorRequestSchema: GenMessage<EndMirrorRequest>;
/**
 * @generated from message tank.git.v1.EndMirrorResponse
 */
export type EndMirrorResponse = Message<"tank.git.v1.EndMirrorResponse"> & {
    /**
     * @generated from field: tank.git.v1.Repository repository = 1;
     */
    repository?: Repository;
};
/**
 * Describes the message tank.git.v1.EndMirrorResponse.
 * Use `create(EndMirrorResponseSchema)` to create a new message.
 */
export declare const EndMirrorResponseSchema: GenMessage<EndMirrorResponse>;
/**
 * @generated from message tank.git.v1.RunGetRepositoryRequest
 */
export type RunGetRepositoryRequest = Message<"tank.git.v1.RunGetRepositoryRequest"> & {
    /**
     * @generated from field: string workspace_id = 1;
     */
    workspaceId: string;
    /**
     * @generated from field: string name = 2;
     */
    name: string;
};
/**
 * Describes the message tank.git.v1.RunGetRepositoryRequest.
 * Use `create(RunGetRepositoryRequestSchema)` to create a new message.
 */
export declare const RunGetRepositoryRequestSchema: GenMessage<RunGetRepositoryRequest>;
/**
 * @generated from message tank.git.v1.RunGetRepositoryResponse
 */
export type RunGetRepositoryResponse = Message<"tank.git.v1.RunGetRepositoryResponse"> & {
    /**
     * @generated from field: tank.git.v1.Repository repository = 1;
     */
    repository?: Repository;
};
/**
 * Describes the message tank.git.v1.RunGetRepositoryResponse.
 * Use `create(RunGetRepositoryResponseSchema)` to create a new message.
 */
export declare const RunGetRepositoryResponseSchema: GenMessage<RunGetRepositoryResponse>;
/**
 * @generated from message tank.git.v1.RunCreatePullRequestRequest
 */
export type RunCreatePullRequestRequest = Message<"tank.git.v1.RunCreatePullRequestRequest"> & {
    /**
     * @generated from field: string workspace_id = 1;
     */
    workspaceId: string;
    /**
     * @generated from field: string repository = 2;
     */
    repository: string;
    /**
     * @generated from field: string head = 3;
     */
    head: string;
    /**
     * @generated from field: string base = 4;
     */
    base: string;
    /**
     * @generated from field: string title = 5;
     */
    title: string;
    /**
     * @generated from field: string body = 6;
     */
    body: string;
    /**
     * @generated from field: bool draft = 7;
     */
    draft: boolean;
    /**
     * @generated from field: string run_id = 8;
     */
    runId: string;
    /**
     * shown as the pull request's author, e.g. "tank"
     *
     * @generated from field: string author_name = 9;
     */
    authorName: string;
};
/**
 * Describes the message tank.git.v1.RunCreatePullRequestRequest.
 * Use `create(RunCreatePullRequestRequestSchema)` to create a new message.
 */
export declare const RunCreatePullRequestRequestSchema: GenMessage<RunCreatePullRequestRequest>;
/**
 * @generated from message tank.git.v1.RunCreatePullRequestResponse
 */
export type RunCreatePullRequestResponse = Message<"tank.git.v1.RunCreatePullRequestResponse"> & {
    /**
     * @generated from field: tank.git.v1.PullRequest pull_request = 1;
     */
    pullRequest?: PullRequest;
};
/**
 * Describes the message tank.git.v1.RunCreatePullRequestResponse.
 * Use `create(RunCreatePullRequestResponseSchema)` to create a new message.
 */
export declare const RunCreatePullRequestResponseSchema: GenMessage<RunCreatePullRequestResponse>;
/**
 * @generated from message tank.git.v1.RunMergePullRequestRequest
 */
export type RunMergePullRequestRequest = Message<"tank.git.v1.RunMergePullRequestRequest"> & {
    /**
     * @generated from field: string workspace_id = 1;
     */
    workspaceId: string;
    /**
     * @generated from field: string repository = 2;
     */
    repository: string;
    /**
     * @generated from field: int32 number = 3;
     */
    number: number;
    /**
     * refused when the head moved
     *
     * @generated from field: string expected_head_sha = 4;
     */
    expectedHeadSha: string;
    /**
     * "squash" (default) | "merge"
     *
     * @generated from field: string method = 5;
     */
    method: string;
    /**
     * @generated from field: string run_id = 6;
     */
    runId: string;
    /**
     * @generated from field: string merged_by_name = 7;
     */
    mergedByName: string;
    /**
     * @generated from field: string merged_by_email = 8;
     */
    mergedByEmail: string;
};
/**
 * Describes the message tank.git.v1.RunMergePullRequestRequest.
 * Use `create(RunMergePullRequestRequestSchema)` to create a new message.
 */
export declare const RunMergePullRequestRequestSchema: GenMessage<RunMergePullRequestRequest>;
/**
 * @generated from message tank.git.v1.RunMergePullRequestResponse
 */
export type RunMergePullRequestResponse = Message<"tank.git.v1.RunMergePullRequestResponse"> & {
    /**
     * @generated from field: tank.git.v1.PullRequest pull_request = 1;
     */
    pullRequest?: PullRequest;
};
/**
 * Describes the message tank.git.v1.RunMergePullRequestResponse.
 * Use `create(RunMergePullRequestResponseSchema)` to create a new message.
 */
export declare const RunMergePullRequestResponseSchema: GenMessage<RunMergePullRequestResponse>;
/**
 * @generated from message tank.git.v1.RunGetPullRequestRequest
 */
export type RunGetPullRequestRequest = Message<"tank.git.v1.RunGetPullRequestRequest"> & {
    /**
     * @generated from field: string workspace_id = 1;
     */
    workspaceId: string;
    /**
     * @generated from field: string repository = 2;
     */
    repository: string;
    /**
     * @generated from field: int32 number = 3;
     */
    number: number;
    /**
     * @generated from field: string run_id = 4;
     */
    runId: string;
};
/**
 * Describes the message tank.git.v1.RunGetPullRequestRequest.
 * Use `create(RunGetPullRequestRequestSchema)` to create a new message.
 */
export declare const RunGetPullRequestRequestSchema: GenMessage<RunGetPullRequestRequest>;
/**
 * @generated from message tank.git.v1.RunGetPullRequestResponse
 */
export type RunGetPullRequestResponse = Message<"tank.git.v1.RunGetPullRequestResponse"> & {
    /**
     * @generated from field: tank.git.v1.PullRequest pull_request = 1;
     */
    pullRequest?: PullRequest;
};
/**
 * Describes the message tank.git.v1.RunGetPullRequestResponse.
 * Use `create(RunGetPullRequestResponseSchema)` to create a new message.
 */
export declare const RunGetPullRequestResponseSchema: GenMessage<RunGetPullRequestResponse>;
/**
 * @generated from message tank.git.v1.GrantSandboxCopyRequest
 */
export type GrantSandboxCopyRequest = Message<"tank.git.v1.GrantSandboxCopyRequest"> & {
    /**
     * @generated from field: string workspace_id = 1;
     */
    workspaceId: string;
    /**
     * @generated from field: string repository = 2;
     */
    repository: string;
    /**
     * @generated from field: string ref = 3;
     */
    ref: string;
    /**
     * the run or editor sandbox that will clone
     *
     * @generated from field: string run_id = 4;
     */
    runId: string;
    /**
     * also allow pushing back to agent/* branches
     *
     * @generated from field: bool push = 5;
     */
    push: boolean;
};
/**
 * Describes the message tank.git.v1.GrantSandboxCopyRequest.
 * Use `create(GrantSandboxCopyRequestSchema)` to create a new message.
 */
export declare const GrantSandboxCopyRequestSchema: GenMessage<GrantSandboxCopyRequest>;
/**
 * @generated from message tank.git.v1.GrantSandboxCopyResponse
 */
export type GrantSandboxCopyResponse = Message<"tank.git.v1.GrantSandboxCopyResponse"> & {
    /**
     * in-cluster
     *
     * @generated from field: string url = 1;
     */
    url: string;
    /**
     * short-lived, scoped to this repository and run
     *
     * @generated from field: string grant = 2;
     */
    grant: string;
    /**
     * @generated from field: google.protobuf.Timestamp expires_at = 3;
     */
    expiresAt?: Timestamp;
};
/**
 * Describes the message tank.git.v1.GrantSandboxCopyResponse.
 * Use `create(GrantSandboxCopyResponseSchema)` to create a new message.
 */
export declare const GrantSandboxCopyResponseSchema: GenMessage<GrantSandboxCopyResponse>;
/**
 * @generated from message tank.git.v1.RefUpdate
 */
export type RefUpdate = Message<"tank.git.v1.RefUpdate"> & {
    /**
     * @generated from field: string ref = 1;
     */
    ref: string;
    /**
     * @generated from field: string old_sha = 2;
     */
    oldSha: string;
    /**
     * @generated from field: string new_sha = 3;
     */
    newSha: string;
};
/**
 * Describes the message tank.git.v1.RefUpdate.
 * Use `create(RefUpdateSchema)` to create a new message.
 */
export declare const RefUpdateSchema: GenMessage<RefUpdate>;
/**
 * @generated from message tank.git.v1.InspectPushRequest
 */
export type InspectPushRequest = Message<"tank.git.v1.InspectPushRequest"> & {
    /**
     * @generated from field: string repository = 1;
     */
    repository: string;
    /**
     * @generated from field: repeated tank.git.v1.RefUpdate updates = 2;
     */
    updates: RefUpdate[];
    /**
     * who is pushing, from the grant or the person's session
     *
     * @generated from field: string grant = 3;
     */
    grant: string;
};
/**
 * Describes the message tank.git.v1.InspectPushRequest.
 * Use `create(InspectPushRequestSchema)` to create a new message.
 */
export declare const InspectPushRequestSchema: GenMessage<InspectPushRequest>;
/**
 * @generated from message tank.git.v1.InspectPushResponse
 */
export type InspectPushResponse = Message<"tank.git.v1.InspectPushResponse"> & {
    /**
     * @generated from field: bool accepted = 1;
     */
    accepted: boolean;
    /**
     * @generated from field: repeated tank.git.v1.Finding findings = 2;
     */
    findings: Finding[];
    /**
     * @generated from field: tank.git.v1.Actor actor = 3;
     */
    actor?: Actor;
    /**
     * @generated from field: string push_id = 4;
     */
    pushId: string;
};
/**
 * Describes the message tank.git.v1.InspectPushResponse.
 * Use `create(InspectPushResponseSchema)` to create a new message.
 */
export declare const InspectPushResponseSchema: GenMessage<InspectPushResponse>;
/**
 * @generated from message tank.git.v1.ReportCheckRunRequest
 */
export type ReportCheckRunRequest = Message<"tank.git.v1.ReportCheckRunRequest"> & {
    /**
     * @generated from field: string repository = 1;
     */
    repository: string;
    /**
     * @generated from field: tank.git.v1.CheckRun check = 2;
     */
    check?: CheckRun;
    /**
     * appended to the check's log
     *
     * @generated from field: bytes log_chunk = 3;
     */
    logChunk: Uint8Array;
};
/**
 * Describes the message tank.git.v1.ReportCheckRunRequest.
 * Use `create(ReportCheckRunRequestSchema)` to create a new message.
 */
export declare const ReportCheckRunRequestSchema: GenMessage<ReportCheckRunRequest>;
/**
 * @generated from message tank.git.v1.ReportCheckRunResponse
 */
export type ReportCheckRunResponse = Message<"tank.git.v1.ReportCheckRunResponse"> & {};
/**
 * Describes the message tank.git.v1.ReportCheckRunResponse.
 * Use `create(ReportCheckRunResponseSchema)` to create a new message.
 */
export declare const ReportCheckRunResponseSchema: GenMessage<ReportCheckRunResponse>;
/**
 * @generated from enum tank.git.v1.RepoBackend
 */
export declare enum RepoBackend {
    /**
     * @generated from enum value: REPO_BACKEND_UNSPECIFIED = 0;
     */
    UNSPECIFIED = 0,
    /**
     * @generated from enum value: REPO_BACKEND_GITHUB = 1;
     */
    GITHUB = 1,
    /**
     * @generated from enum value: REPO_BACKEND_TANK = 2;
     */
    TANK = 2
}
/**
 * Describes the enum tank.git.v1.RepoBackend.
 */
export declare const RepoBackendSchema: GenEnum<RepoBackend>;
/**
 * @generated from enum tank.git.v1.MirrorState
 */
export declare enum MirrorState {
    /**
     * @generated from enum value: MIRROR_STATE_UNSPECIFIED = 0;
     */
    UNSPECIFIED = 0,
    /**
     * @generated from enum value: MIRROR_STATE_NONE = 1;
     */
    NONE = 1,
    /**
     * GitHub holds a read-only copy, updated on every push
     *
     * @generated from enum value: MIRROR_STATE_ACTIVE = 2;
     */
    ACTIVE = 2,
    /**
     * the last mirror push failed; reason says why
     *
     * @generated from enum value: MIRROR_STATE_LAGGING = 3;
     */
    LAGGING = 3,
    /**
     * @generated from enum value: MIRROR_STATE_ENDED = 4;
     */
    ENDED = 4
}
/**
 * Describes the enum tank.git.v1.MirrorState.
 */
export declare const MirrorStateSchema: GenEnum<MirrorState>;
/**
 * @generated from enum tank.git.v1.PullRequestState
 */
export declare enum PullRequestState {
    /**
     * @generated from enum value: PULL_REQUEST_STATE_UNSPECIFIED = 0;
     */
    UNSPECIFIED = 0,
    /**
     * @generated from enum value: PULL_REQUEST_STATE_DRAFT = 1;
     */
    DRAFT = 1,
    /**
     * @generated from enum value: PULL_REQUEST_STATE_OPEN = 2;
     */
    OPEN = 2,
    /**
     * @generated from enum value: PULL_REQUEST_STATE_MERGED = 3;
     */
    MERGED = 3,
    /**
     * @generated from enum value: PULL_REQUEST_STATE_CLOSED = 4;
     */
    CLOSED = 4
}
/**
 * Describes the enum tank.git.v1.PullRequestState.
 */
export declare const PullRequestStateSchema: GenEnum<PullRequestState>;
/**
 * @generated from enum tank.git.v1.CheckConclusion
 */
export declare enum CheckConclusion {
    /**
     * @generated from enum value: CHECK_CONCLUSION_UNSPECIFIED = 0;
     */
    UNSPECIFIED = 0,
    /**
     * @generated from enum value: CHECK_CONCLUSION_PENDING = 1;
     */
    PENDING = 1,
    /**
     * @generated from enum value: CHECK_CONCLUSION_RUNNING = 2;
     */
    RUNNING = 2,
    /**
     * @generated from enum value: CHECK_CONCLUSION_SUCCESS = 3;
     */
    SUCCESS = 3,
    /**
     * @generated from enum value: CHECK_CONCLUSION_FAILURE = 4;
     */
    FAILURE = 4,
    /**
     * @generated from enum value: CHECK_CONCLUSION_CANCELLED = 5;
     */
    CANCELLED = 5
}
/**
 * Describes the enum tank.git.v1.CheckConclusion.
 */
export declare const CheckConclusionSchema: GenEnum<CheckConclusion>;
/**
 * @generated from enum tank.git.v1.ReviewDecision
 */
export declare enum ReviewDecision {
    /**
     * @generated from enum value: REVIEW_DECISION_UNSPECIFIED = 0;
     */
    UNSPECIFIED = 0,
    /**
     * @generated from enum value: REVIEW_DECISION_APPROVE = 1;
     */
    APPROVE = 1,
    /**
     * @generated from enum value: REVIEW_DECISION_REQUEST_CHANGES = 2;
     */
    REQUEST_CHANGES = 2,
    /**
     * @generated from enum value: REVIEW_DECISION_COMMENT = 3;
     */
    COMMENT = 3
}
/**
 * Describes the enum tank.git.v1.ReviewDecision.
 */
export declare const ReviewDecisionSchema: GenEnum<ReviewDecision>;
/**
 * TANK-hosted git. A repository lives on one of two backends behind the same calls: GitHub (a
 * customer's own organization, as today) or TANK's in-cluster git server, where each workspace's
 * repositories are encrypted under that workspace's own KMS key and backed up to S3. Pushes are
 * inspected inside the server, branch rules are enforced there, every commit records which
 * person or agent made it, checks run on TANK's machines and sandboxes copy repositories from
 * inside the cluster.
 *
 * @generated from service tank.git.v1.GitHostService
 */
export declare const GitHostService: GenService<{
    /**
     * @generated from rpc tank.git.v1.GitHostService.CreateRepository
     */
    createRepository: {
        methodKind: "unary";
        input: typeof CreateRepositoryRequestSchema;
        output: typeof CreateRepositoryResponseSchema;
    };
    /**
     * @generated from rpc tank.git.v1.GitHostService.GetRepository
     */
    getRepository: {
        methodKind: "unary";
        input: typeof GetRepositoryRequestSchema;
        output: typeof GetRepositoryResponseSchema;
    };
    /**
     * @generated from rpc tank.git.v1.GitHostService.ListRepositories
     */
    listRepositories: {
        methodKind: "unary";
        input: typeof ListRepositoriesRequestSchema;
        output: typeof ListRepositoriesResponseSchema;
    };
    /**
     * Branch rules, enforced by the git server on every push (and mirrored to GitHub's
     * protection for a GitHub-backed repository).
     *
     * @generated from rpc tank.git.v1.GitHostService.ListBranchRules
     */
    listBranchRules: {
        methodKind: "unary";
        input: typeof ListBranchRulesRequestSchema;
        output: typeof ListBranchRulesResponseSchema;
    };
    /**
     * @generated from rpc tank.git.v1.GitHostService.SetBranchRule
     */
    setBranchRule: {
        methodKind: "unary";
        input: typeof SetBranchRuleRequestSchema;
        output: typeof SetBranchRuleResponseSchema;
    };
    /**
     * @generated from rpc tank.git.v1.GitHostService.DeleteBranchRule
     */
    deleteBranchRule: {
        methodKind: "unary";
        input: typeof DeleteBranchRuleRequestSchema;
        output: typeof DeleteBranchRuleResponseSchema;
    };
    /**
     * What the server decided about each push: accepted or refused, and by which inspection.
     *
     * @generated from rpc tank.git.v1.GitHostService.ListPushes
     */
    listPushes: {
        methodKind: "unary";
        input: typeof ListPushesRequestSchema;
        output: typeof ListPushesResponseSchema;
    };
    /**
     * Who made a commit: the person or the agent run, as the server recorded it at push time.
     *
     * @generated from rpc tank.git.v1.GitHostService.GetCommitAttribution
     */
    getCommitAttribution: {
        methodKind: "unary";
        input: typeof GetCommitAttributionRequestSchema;
        output: typeof GetCommitAttributionResponseSchema;
    };
    /**
     * Pull requests on TANK git: opened, reviewed, checked on TANK's runners and merged here.
     *
     * @generated from rpc tank.git.v1.GitHostService.CreatePullRequest
     */
    createPullRequest: {
        methodKind: "unary";
        input: typeof CreatePullRequestRequestSchema;
        output: typeof CreatePullRequestResponseSchema;
    };
    /**
     * @generated from rpc tank.git.v1.GitHostService.GetPullRequest
     */
    getPullRequest: {
        methodKind: "unary";
        input: typeof GetPullRequestRequestSchema;
        output: typeof GetPullRequestResponseSchema;
    };
    /**
     * @generated from rpc tank.git.v1.GitHostService.ListPullRequests
     */
    listPullRequests: {
        methodKind: "unary";
        input: typeof ListPullRequestsRequestSchema;
        output: typeof ListPullRequestsResponseSchema;
    };
    /**
     * @generated from rpc tank.git.v1.GitHostService.ReviewPullRequest
     */
    reviewPullRequest: {
        methodKind: "unary";
        input: typeof ReviewPullRequestRequestSchema;
        output: typeof ReviewPullRequestResponseSchema;
    };
    /**
     * Merges once the branch rules hold (checks green, reviews in); refused with
     * FailedPrecondition and the rule that does not hold otherwise.
     *
     * @generated from rpc tank.git.v1.GitHostService.MergePullRequest
     */
    mergePullRequest: {
        methodKind: "unary";
        input: typeof MergePullRequestRequestSchema;
        output: typeof MergePullRequestResponseSchema;
    };
    /**
     * Check runs on TANK's machines, with their full logs.
     *
     * @generated from rpc tank.git.v1.GitHostService.ListCheckRuns
     */
    listCheckRuns: {
        methodKind: "unary";
        input: typeof ListCheckRunsRequestSchema;
        output: typeof ListCheckRunsResponseSchema;
    };
    /**
     * @generated from rpc tank.git.v1.GitHostService.GetCheckLog
     */
    getCheckLog: {
        methodKind: "unary";
        input: typeof GetCheckLogRequestSchema;
        output: typeof GetCheckLogResponseSchema;
    };
    /**
     * Backups to S3 and the restore drill that proves them.
     *
     * @generated from rpc tank.git.v1.GitHostService.ListBackups
     */
    listBackups: {
        methodKind: "unary";
        input: typeof ListBackupsRequestSchema;
        output: typeof ListBackupsResponseSchema;
    };
    /**
     * @generated from rpc tank.git.v1.GitHostService.StartRestoreDrill
     */
    startRestoreDrill: {
        methodKind: "unary";
        input: typeof StartRestoreDrillRequestSchema;
        output: typeof StartRestoreDrillResponseSchema;
    };
    /**
     * @generated from rpc tank.git.v1.GitHostService.GetRestoreDrill
     */
    getRestoreDrill: {
        methodKind: "unary";
        input: typeof GetRestoreDrillRequestSchema;
        output: typeof GetRestoreDrillResponseSchema;
    };
    /**
     * Moves a GitHub repository onto TANK git, keeping a read-only mirror on GitHub until the
     * trust period ends. Repositories in a customer's own GitHub organization are refused.
     *
     * @generated from rpc tank.git.v1.GitHostService.MigrateRepository
     */
    migrateRepository: {
        methodKind: "unary";
        input: typeof MigrateRepositoryRequestSchema;
        output: typeof MigrateRepositoryResponseSchema;
    };
    /**
     * @generated from rpc tank.git.v1.GitHostService.GetMigration
     */
    getMigration: {
        methodKind: "unary";
        input: typeof GetMigrationRequestSchema;
        output: typeof GetMigrationResponseSchema;
    };
    /**
     * @generated from rpc tank.git.v1.GitHostService.EndMirror
     */
    endMirror: {
        methodKind: "unary";
        input: typeof EndMirrorRequestSchema;
        output: typeof EndMirrorResponseSchema;
    };
}>;
/**
 * The git server's side for TANK's own services: sandboxes and the check runners copy and push
 * through it from inside the cluster, with a short-lived grant instead of a token.
 *
 * @generated from service tank.git.v1.GitInternalService
 */
export declare const GitInternalService: GenService<{
    /**
     * An in-cluster address and a grant to clone one repository at one ref, for a sandbox.
     *
     * @generated from rpc tank.git.v1.GitInternalService.GrantSandboxCopy
     */
    grantSandboxCopy: {
        methodKind: "unary";
        input: typeof GrantSandboxCopyRequestSchema;
        output: typeof GrantSandboxCopyResponseSchema;
    };
    /**
     * The server's pre-receive hook asks this before accepting a push: the inspection, the branch
     * rules and the attribution all run here.
     *
     * @generated from rpc tank.git.v1.GitInternalService.InspectPush
     */
    inspectPush: {
        methodKind: "unary";
        input: typeof InspectPushRequestSchema;
        output: typeof InspectPushResponseSchema;
    };
    /**
     * A check runner reports a check run's progress and result.
     *
     * @generated from rpc tank.git.v1.GitInternalService.ReportCheckRun
     */
    reportCheckRun: {
        methodKind: "unary";
        input: typeof ReportCheckRunRequestSchema;
        output: typeof ReportCheckRunResponseSchema;
    };
    /**
     * The control plane, for an agent run: read a repository to learn whether it lives on TANK
     * git, open a run's pull request and merge it once its checks pass. The person behind the run
     * is named for attribution; there is no signed-in member on these calls.
     *
     * @generated from rpc tank.git.v1.GitInternalService.RunGetRepository
     */
    runGetRepository: {
        methodKind: "unary";
        input: typeof RunGetRepositoryRequestSchema;
        output: typeof RunGetRepositoryResponseSchema;
    };
    /**
     * @generated from rpc tank.git.v1.GitInternalService.RunCreatePullRequest
     */
    runCreatePullRequest: {
        methodKind: "unary";
        input: typeof RunCreatePullRequestRequestSchema;
        output: typeof RunCreatePullRequestResponseSchema;
    };
    /**
     * @generated from rpc tank.git.v1.GitInternalService.RunMergePullRequest
     */
    runMergePullRequest: {
        methodKind: "unary";
        input: typeof RunMergePullRequestRequestSchema;
        output: typeof RunMergePullRequestResponseSchema;
    };
    /**
     * A run's pull request as TANK git holds it now (its head, state and whether it may merge),
     * which the control plane reads where it would ask GitHub for a repository that has moved.
     *
     * @generated from rpc tank.git.v1.GitInternalService.RunGetPullRequest
     */
    runGetPullRequest: {
        methodKind: "unary";
        input: typeof RunGetPullRequestRequestSchema;
        output: typeof RunGetPullRequestResponseSchema;
    };
}>;

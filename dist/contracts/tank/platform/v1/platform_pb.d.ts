import type { GenFile, GenMessage, GenService } from "@bufbuild/protobuf/codegenv1";
import type { Timestamp } from "@bufbuild/protobuf/wkt";
import type { Rule, SearchResponse } from "../../gallery/v1/gallery_pb.js";
import type { Message } from "@bufbuild/protobuf";
/**
 * Describes the file tank/platform/v1/platform.proto.
 */
export declare const file_tank_platform_v1_platform: GenFile;
/**
 * AgentureRow is one product on the board as the console sees it.
 *
 * @generated from message tank.platform.v1.AgentureRow
 */
export type AgentureRow = Message<"tank.platform.v1.AgentureRow"> & {
    /**
     * @generated from field: string workspace_id = 1;
     */
    workspaceId: string;
    /**
     * @generated from field: string slug = 2;
     */
    slug: string;
    /**
     * @generated from field: string name = 3;
     */
    name: string;
    /**
     * @generated from field: string description = 4;
     */
    description: string;
    /**
     * Allocation.
     *
     * @generated from field: bool enabled = 5;
     */
    enabled: boolean;
    /**
     * share of the board's attention, 0 to 100
     *
     * @generated from field: int32 weight = 6;
     */
    weight: number;
    /**
     * @generated from field: google.protobuf.Timestamp next_due_at = 7;
     */
    nextDueAt?: Timestamp;
    /**
     * @generated from field: google.protobuf.Timestamp last_run_at = 8;
     */
    lastRunAt?: Timestamp;
    /**
     * spikes asked for since it joined the board
     *
     * @generated from field: int32 runs = 9;
     */
    runs: number;
    /**
     * why the last attempt failed, if it did
     *
     * @generated from field: string last_error = 10;
     */
    lastError: string;
    /**
     * Work.
     *
     * everything an agent has spent in it
     *
     * @generated from field: int64 agent_minutes = 11;
     */
    agentMinutes: bigint;
    /**
     * empty when nothing is running
     *
     * @generated from field: string live_run_id = 12;
     */
    liveRunId: string;
    /**
     * the live run's state, for the console
     *
     * @generated from field: string live_state = 13;
     */
    liveState: string;
    /**
     * what its agents have cost, all time
     *
     * @generated from field: double spend_usd = 14;
     */
    spendUsd: number;
    /**
     * Money.
     *
     * what it would cost to take over right now
     *
     * @generated from field: int64 price_cents = 15;
     */
    priceCents: bigint;
    /**
     * @generated from field: bool claimed = 16;
     */
    claimed: boolean;
    /**
     * When set, a plan the agent stops at is approved for it rather than waiting for
     * somebody who is not coming.
     *
     * @generated from field: bool auto_approve = 17;
     */
    autoApprove: boolean;
};
/**
 * Describes the message tank.platform.v1.AgentureRow.
 * Use `create(AgentureRowSchema)` to create a new message.
 */
export declare const AgentureRowSchema: GenMessage<AgentureRow>;
/**
 * @generated from message tank.platform.v1.ListAgenturesRequest
 */
export type ListAgenturesRequest = Message<"tank.platform.v1.ListAgenturesRequest"> & {
    /**
     * match on name or slug
     *
     * @generated from field: string query = 1;
     */
    query: string;
    /**
     * @generated from field: int32 limit = 2;
     */
    limit: number;
    /**
     * @generated from field: int32 offset = 3;
     */
    offset: number;
};
/**
 * Describes the message tank.platform.v1.ListAgenturesRequest.
 * Use `create(ListAgenturesRequestSchema)` to create a new message.
 */
export declare const ListAgenturesRequestSchema: GenMessage<ListAgenturesRequest>;
/**
 * @generated from message tank.platform.v1.ListAgenturesResponse
 */
export type ListAgenturesResponse = Message<"tank.platform.v1.ListAgenturesResponse"> & {
    /**
     * @generated from field: repeated tank.platform.v1.AgentureRow agentures = 1;
     */
    agentures: AgentureRow[];
    /**
     * @generated from field: int32 total = 2;
     */
    total: number;
    /**
     * @generated from field: tank.platform.v1.BoardSummary summary = 3;
     */
    summary?: BoardSummary;
};
/**
 * Describes the message tank.platform.v1.ListAgenturesResponse.
 * Use `create(ListAgenturesResponseSchema)` to create a new message.
 */
export declare const ListAgenturesResponseSchema: GenMessage<ListAgenturesResponse>;
/**
 * BoardSummary is the state of the whole board in one line.
 *
 * @generated from message tank.platform.v1.BoardSummary
 */
export type BoardSummary = Message<"tank.platform.v1.BoardSummary"> & {
    /**
     * agents working, or briefed and about to be
     *
     * @generated from field: int32 in_flight = 1;
     */
    inFlight: number;
    /**
     * the cap they are held to
     *
     * @generated from field: int32 max_concurrent = 2;
     */
    maxConcurrent: number;
    /**
     * whether the board's agents run at all
     *
     * @generated from field: bool enabled = 3;
     */
    enabled: boolean;
    /**
     * Stopped outright: nothing starts and anything running is ended. Not the same as
     * a cap of zero, which lets what is running finish.
     *
     * @generated from field: bool killed = 8;
     */
    killed: boolean;
    /**
     * What a product starts as. Does not reach back and change products that exist.
     *
     * @generated from field: bool auto_default = 9;
     */
    autoDefault: boolean;
    /**
     * When agents may work. Minutes past midnight in hours_zone; equal means all day.
     *
     * @generated from field: int32 hours_from = 10;
     */
    hoursFrom: number;
    /**
     * @generated from field: int32 hours_to = 11;
     */
    hoursTo: number;
    /**
     * @generated from field: string hours_zone = 12;
     */
    hoursZone: string;
    /**
     * 0 is Sunday; empty means every day
     *
     * @generated from field: repeated int32 hours_days = 13;
     */
    hoursDays: number[];
    /**
     * @generated from field: int32 unclaimed = 4;
     */
    unclaimed: number;
    /**
     * @generated from field: int64 agent_minutes_24h = 5;
     */
    agentMinutes24h: bigint;
    /**
     * what the board cost in the last day
     *
     * @generated from field: double spend_usd_24h = 6;
     */
    spendUsd24h: number;
    /**
     * @generated from field: double spend_usd_total = 7;
     */
    spendUsdTotal: number;
    /**
     * The last hour and the last three, for reading a change to the cap or the
     * policy before the day's figure can show it.
     *
     * @generated from field: double spend_usd_1h = 14;
     */
    spendUsd1h: number;
    /**
     * @generated from field: double spend_usd_3h = 15;
     */
    spendUsd3h: number;
};
/**
 * Describes the message tank.platform.v1.BoardSummary.
 * Use `create(BoardSummarySchema)` to create a new message.
 */
export declare const BoardSummarySchema: GenMessage<BoardSummary>;
/**
 * SetAllocation changes how much attention a product gets. Weight 0 or enabled=false
 * both stop new work; neither touches a run already going.
 *
 * @generated from message tank.platform.v1.SetAllocationRequest
 */
export type SetAllocationRequest = Message<"tank.platform.v1.SetAllocationRequest"> & {
    /**
     * @generated from field: string workspace_id = 1;
     */
    workspaceId: string;
    /**
     * @generated from field: bool enabled = 2;
     */
    enabled: boolean;
    /**
     * @generated from field: int32 weight = 3;
     */
    weight: number;
    /**
     * become due now rather than at its next turn
     *
     * @generated from field: bool run_now = 4;
     */
    runNow: boolean;
    /**
     * @generated from field: bool auto_approve = 5;
     */
    autoApprove: boolean;
};
/**
 * Describes the message tank.platform.v1.SetAllocationRequest.
 * Use `create(SetAllocationRequestSchema)` to create a new message.
 */
export declare const SetAllocationRequestSchema: GenMessage<SetAllocationRequest>;
/**
 * @generated from message tank.platform.v1.SetAllocationResponse
 */
export type SetAllocationResponse = Message<"tank.platform.v1.SetAllocationResponse"> & {
    /**
     * @generated from field: tank.platform.v1.AgentureRow agenture = 1;
     */
    agenture?: AgentureRow;
};
/**
 * Describes the message tank.platform.v1.SetAllocationResponse.
 * Use `create(SetAllocationResponseSchema)` to create a new message.
 */
export declare const SetAllocationResponseSchema: GenMessage<SetAllocationResponse>;
/**
 * SetBoardSettings changes how the board as a whole behaves.
 *
 * @generated from message tank.platform.v1.SetBoardSettingsRequest
 */
export type SetBoardSettingsRequest = Message<"tank.platform.v1.SetBoardSettingsRequest"> & {
    /**
     * 0 stops new work without losing anything
     *
     * @generated from field: int32 max_concurrent = 1;
     */
    maxConcurrent: number;
    /**
     * stop, and end what is running
     *
     * @generated from field: bool killed = 2;
     */
    killed: boolean;
    /**
     * @generated from field: bool auto_default = 3;
     */
    autoDefault: boolean;
    /**
     * @generated from field: int32 hours_from = 4;
     */
    hoursFrom: number;
    /**
     * @generated from field: int32 hours_to = 5;
     */
    hoursTo: number;
    /**
     * @generated from field: string hours_zone = 6;
     */
    hoursZone: string;
    /**
     * @generated from field: repeated int32 hours_days = 7;
     */
    hoursDays: number[];
};
/**
 * Describes the message tank.platform.v1.SetBoardSettingsRequest.
 * Use `create(SetBoardSettingsRequestSchema)` to create a new message.
 */
export declare const SetBoardSettingsRequestSchema: GenMessage<SetBoardSettingsRequest>;
/**
 * @generated from message tank.platform.v1.SetBoardSettingsResponse
 */
export type SetBoardSettingsResponse = Message<"tank.platform.v1.SetBoardSettingsResponse"> & {
    /**
     * @generated from field: tank.platform.v1.BoardSummary summary = 1;
     */
    summary?: BoardSummary;
};
/**
 * Describes the message tank.platform.v1.SetBoardSettingsResponse.
 * Use `create(SetBoardSettingsResponseSchema)` to create a new message.
 */
export declare const SetBoardSettingsResponseSchema: GenMessage<SetBoardSettingsResponse>;
/**
 * StopRun stops an agent that is working right now.
 *
 * @generated from message tank.platform.v1.StopRunRequest
 */
export type StopRunRequest = Message<"tank.platform.v1.StopRunRequest"> & {
    /**
     * @generated from field: string run_id = 1;
     */
    runId: string;
    /**
     * @generated from field: string reason = 2;
     */
    reason: string;
};
/**
 * Describes the message tank.platform.v1.StopRunRequest.
 * Use `create(StopRunRequestSchema)` to create a new message.
 */
export declare const StopRunRequestSchema: GenMessage<StopRunRequest>;
/**
 * @generated from message tank.platform.v1.StopRunResponse
 */
export type StopRunResponse = Message<"tank.platform.v1.StopRunResponse"> & {};
/**
 * Describes the message tank.platform.v1.StopRunResponse.
 * Use `create(StopRunResponseSchema)` to create a new message.
 */
export declare const StopRunResponseSchema: GenMessage<StopRunResponse>;
/**
 * MergeProposal is a twin the daily pass found: one product that should absorb
 * another. Approving carries it out; nothing is deleted either way.
 *
 * @generated from message tank.platform.v1.MergeProposal
 */
export type MergeProposal = Message<"tank.platform.v1.MergeProposal"> & {
    /**
     * @generated from field: string id = 1;
     */
    id: string;
    /**
     * @generated from field: string absorbed_slug = 2;
     */
    absorbedSlug: string;
    /**
     * @generated from field: string absorbed_name = 3;
     */
    absorbedName: string;
    /**
     * @generated from field: string absorbed_summary = 4;
     */
    absorbedSummary: string;
    /**
     * @generated from field: string survivor_slug = 5;
     */
    survivorSlug: string;
    /**
     * @generated from field: string survivor_name = 6;
     */
    survivorName: string;
    /**
     * @generated from field: string survivor_summary = 7;
     */
    survivorSummary: string;
    /**
     * @generated from field: double similarity = 8;
     */
    similarity: number;
    /**
     * proposed | rejected | done
     *
     * @generated from field: string status = 9;
     */
    status: string;
    /**
     * the board decided it on its own, beyond doubt
     *
     * @generated from field: bool auto = 10;
     */
    auto: boolean;
    /**
     * @generated from field: google.protobuf.Timestamp proposed_at = 11;
     */
    proposedAt?: Timestamp;
    /**
     * @generated from field: google.protobuf.Timestamp done_at = 12;
     */
    doneAt?: Timestamp;
};
/**
 * Describes the message tank.platform.v1.MergeProposal.
 * Use `create(MergeProposalSchema)` to create a new message.
 */
export declare const MergeProposalSchema: GenMessage<MergeProposal>;
/**
 * @generated from message tank.platform.v1.ListMergesRequest
 */
export type ListMergesRequest = Message<"tank.platform.v1.ListMergesRequest"> & {
    /**
     * also what was already merged or kept
     *
     * @generated from field: bool include_decided = 1;
     */
    includeDecided: boolean;
};
/**
 * Describes the message tank.platform.v1.ListMergesRequest.
 * Use `create(ListMergesRequestSchema)` to create a new message.
 */
export declare const ListMergesRequestSchema: GenMessage<ListMergesRequest>;
/**
 * @generated from message tank.platform.v1.ListMergesResponse
 */
export type ListMergesResponse = Message<"tank.platform.v1.ListMergesResponse"> & {
    /**
     * @generated from field: repeated tank.platform.v1.MergeProposal merges = 1;
     */
    merges: MergeProposal[];
};
/**
 * Describes the message tank.platform.v1.ListMergesResponse.
 * Use `create(ListMergesResponseSchema)` to create a new message.
 */
export declare const ListMergesResponseSchema: GenMessage<ListMergesResponse>;
/**
 * @generated from message tank.platform.v1.DecideMergeRequest
 */
export type DecideMergeRequest = Message<"tank.platform.v1.DecideMergeRequest"> & {
    /**
     * @generated from field: string id = 1;
     */
    id: string;
    /**
     * false keeps both products
     *
     * @generated from field: bool approve = 2;
     */
    approve: boolean;
};
/**
 * Describes the message tank.platform.v1.DecideMergeRequest.
 * Use `create(DecideMergeRequestSchema)` to create a new message.
 */
export declare const DecideMergeRequestSchema: GenMessage<DecideMergeRequest>;
/**
 * @generated from message tank.platform.v1.DecideMergeResponse
 */
export type DecideMergeResponse = Message<"tank.platform.v1.DecideMergeResponse"> & {
    /**
     * @generated from field: tank.platform.v1.MergeProposal merge = 1;
     */
    merge?: MergeProposal;
};
/**
 * Describes the message tank.platform.v1.DecideMergeResponse.
 * Use `create(DecideMergeResponseSchema)` to create a new message.
 */
export declare const DecideMergeResponseSchema: GenMessage<DecideMergeResponse>;
/**
 * DropCandidate is a product the drop job would retire today, and why. The job is a
 * dry run until it is switched on; this list is how it is read meanwhile.
 *
 * @generated from message tank.platform.v1.DropCandidate
 */
export type DropCandidate = Message<"tank.platform.v1.DropCandidate"> & {
    /**
     * @generated from field: string workspace_id = 1;
     */
    workspaceId: string;
    /**
     * @generated from field: string slug = 2;
     */
    slug: string;
    /**
     * @generated from field: string name = 3;
     */
    name: string;
    /**
     * @generated from field: string industry = 4;
     */
    industry: string;
    /**
     * @generated from field: int32 score = 5;
     */
    score: number;
    /**
     * @generated from field: string reasons = 6;
     */
    reasons: string;
};
/**
 * Describes the message tank.platform.v1.DropCandidate.
 * Use `create(DropCandidateSchema)` to create a new message.
 */
export declare const DropCandidateSchema: GenMessage<DropCandidate>;
/**
 * @generated from message tank.platform.v1.ListDropCandidatesRequest
 */
export type ListDropCandidatesRequest = Message<"tank.platform.v1.ListDropCandidatesRequest"> & {};
/**
 * Describes the message tank.platform.v1.ListDropCandidatesRequest.
 * Use `create(ListDropCandidatesRequestSchema)` to create a new message.
 */
export declare const ListDropCandidatesRequestSchema: GenMessage<ListDropCandidatesRequest>;
/**
 * @generated from message tank.platform.v1.ListDropCandidatesResponse
 */
export type ListDropCandidatesResponse = Message<"tank.platform.v1.ListDropCandidatesResponse"> & {
    /**
     * @generated from field: repeated tank.platform.v1.DropCandidate candidates = 1;
     */
    candidates: DropCandidate[];
    /**
     * YYYY-MM-DD the list is for
     *
     * @generated from field: string day = 2;
     */
    day: string;
};
/**
 * Describes the message tank.platform.v1.ListDropCandidatesResponse.
 * Use `create(ListDropCandidatesResponseSchema)` to create a new message.
 */
export declare const ListDropCandidatesResponseSchema: GenMessage<ListDropCandidatesResponse>;
/**
 * UserRow is one account as the directory lists it.
 *
 * @generated from message tank.platform.v1.UserRow
 */
export type UserRow = Message<"tank.platform.v1.UserRow"> & {
    /**
     * @generated from field: string id = 1;
     */
    id: string;
    /**
     * @generated from field: string display_name = 2;
     */
    displayName: string;
    /**
     * @generated from field: string email = 3;
     */
    email: string;
    /**
     * user | bot | agent
     *
     * @generated from field: string kind = 4;
     */
    kind: string;
    /**
     * @generated from field: google.protobuf.Timestamp created_at = 5;
     */
    createdAt?: Timestamp;
    /**
     * the last time a session was opened
     *
     * @generated from field: google.protobuf.Timestamp last_login_at = 6;
     */
    lastLoginAt?: Timestamp;
    /**
     * latest across the workspaces they are in
     *
     * @generated from field: google.protobuf.Timestamp last_active_at = 7;
     */
    lastActiveAt?: Timestamp;
    /**
     * @generated from field: int32 workspaces = 8;
     */
    workspaces: number;
    /**
     * @generated from field: bool super_admin = 9;
     */
    superAdmin: boolean;
    /**
     * unset when the account is not suspended
     *
     * @generated from field: google.protobuf.Timestamp suspended_at = 10;
     */
    suspendedAt?: Timestamp;
    /**
     * @generated from field: string suspended_reason = 11;
     */
    suspendedReason: string;
};
/**
 * Describes the message tank.platform.v1.UserRow.
 * Use `create(UserRowSchema)` to create a new message.
 */
export declare const UserRowSchema: GenMessage<UserRow>;
/**
 * @generated from message tank.platform.v1.SearchUsersRequest
 */
export type SearchUsersRequest = Message<"tank.platform.v1.SearchUsersRequest"> & {
    /**
     * name or email
     *
     * @generated from field: string query = 1;
     */
    query: string;
    /**
     * @generated from field: int32 limit = 2;
     */
    limit: number;
    /**
     * @generated from field: int32 offset = 3;
     */
    offset: number;
    /**
     * bots and agents as well as people
     *
     * @generated from field: bool include_machines = 4;
     */
    includeMachines: boolean;
    /**
     * newest (default) | active | login | name
     *
     * @generated from field: string sort = 5;
     */
    sort: string;
};
/**
 * Describes the message tank.platform.v1.SearchUsersRequest.
 * Use `create(SearchUsersRequestSchema)` to create a new message.
 */
export declare const SearchUsersRequestSchema: GenMessage<SearchUsersRequest>;
/**
 * @generated from message tank.platform.v1.SearchUsersResponse
 */
export type SearchUsersResponse = Message<"tank.platform.v1.SearchUsersResponse"> & {
    /**
     * @generated from field: repeated tank.platform.v1.UserRow users = 1;
     */
    users: UserRow[];
    /**
     * @generated from field: int32 total = 2;
     */
    total: number;
};
/**
 * Describes the message tank.platform.v1.SearchUsersResponse.
 * Use `create(SearchUsersResponseSchema)` to create a new message.
 */
export declare const SearchUsersResponseSchema: GenMessage<SearchUsersResponse>;
/**
 * Membership is one workspace somebody is in, and how recently they used it.
 *
 * @generated from message tank.platform.v1.Membership
 */
export type Membership = Message<"tank.platform.v1.Membership"> & {
    /**
     * @generated from field: string workspace_id = 1;
     */
    workspaceId: string;
    /**
     * @generated from field: string slug = 2;
     */
    slug: string;
    /**
     * @generated from field: string name = 3;
     */
    name: string;
    /**
     * @generated from field: string role = 4;
     */
    role: string;
    /**
     * @generated from field: google.protobuf.Timestamp joined_at = 5;
     */
    joinedAt?: Timestamp;
    /**
     * @generated from field: google.protobuf.Timestamp last_active_at = 6;
     */
    lastActiveAt?: Timestamp;
    /**
     * @generated from field: bool deactivated = 7;
     */
    deactivated: boolean;
    /**
     * @generated from field: string plan = 8;
     */
    plan: string;
};
/**
 * Describes the message tank.platform.v1.Membership.
 * Use `create(MembershipSchema)` to create a new message.
 */
export declare const MembershipSchema: GenMessage<Membership>;
/**
 * LoginRow is one session: when it was opened and from what.
 *
 * @generated from message tank.platform.v1.LoginRow
 */
export type LoginRow = Message<"tank.platform.v1.LoginRow"> & {
    /**
     * @generated from field: google.protobuf.Timestamp at = 1;
     */
    at?: Timestamp;
    /**
     * web | mobile_refresh
     *
     * @generated from field: string kind = 2;
     */
    kind: string;
    /**
     * the user agent, shortened
     *
     * @generated from field: string client = 3;
     */
    client: string;
    /**
     * not yet expired
     *
     * @generated from field: bool live = 4;
     */
    live: boolean;
};
/**
 * Describes the message tank.platform.v1.LoginRow.
 * Use `create(LoginRowSchema)` to create a new message.
 */
export declare const LoginRowSchema: GenMessage<LoginRow>;
/**
 * @generated from message tank.platform.v1.GetUserRequest
 */
export type GetUserRequest = Message<"tank.platform.v1.GetUserRequest"> & {
    /**
     * @generated from field: string user_id = 1;
     */
    userId: string;
};
/**
 * Describes the message tank.platform.v1.GetUserRequest.
 * Use `create(GetUserRequestSchema)` to create a new message.
 */
export declare const GetUserRequestSchema: GenMessage<GetUserRequest>;
/**
 * @generated from message tank.platform.v1.GetUserResponse
 */
export type GetUserResponse = Message<"tank.platform.v1.GetUserResponse"> & {
    /**
     * @generated from field: tank.platform.v1.UserRow user = 1;
     */
    user?: UserRow;
    /**
     * @generated from field: repeated tank.platform.v1.Membership memberships = 2;
     */
    memberships: Membership[];
    /**
     * newest first
     *
     * @generated from field: repeated tank.platform.v1.LoginRow logins = 3;
     */
    logins: LoginRow[];
};
/**
 * Describes the message tank.platform.v1.GetUserResponse.
 * Use `create(GetUserResponseSchema)` to create a new message.
 */
export declare const GetUserResponseSchema: GenMessage<GetUserResponse>;
/**
 * WorkspaceRow is one workspace as the directory lists it.
 *
 * @generated from message tank.platform.v1.WorkspaceRow
 */
export type WorkspaceRow = Message<"tank.platform.v1.WorkspaceRow"> & {
    /**
     * @generated from field: string id = 1;
     */
    id: string;
    /**
     * @generated from field: string slug = 2;
     */
    slug: string;
    /**
     * @generated from field: string name = 3;
     */
    name: string;
    /**
     * venture | agenture | service | environment
     *
     * @generated from field: string kind = 4;
     */
    kind: string;
    /**
     * @generated from field: string plan = 5;
     */
    plan: string;
    /**
     * @generated from field: repeated string addons = 6;
     */
    addons: string[];
    /**
     * active human members
     *
     * @generated from field: int32 people = 7;
     */
    people: number;
    /**
     * @generated from field: google.protobuf.Timestamp created_at = 8;
     */
    createdAt?: Timestamp;
    /**
     * the latest of its members
     *
     * @generated from field: google.protobuf.Timestamp last_active_at = 9;
     */
    lastActiveAt?: Timestamp;
    /**
     * @generated from field: string owner_email = 10;
     */
    ownerEmail: string;
    /**
     * @generated from field: int32 agent_runs_30d = 11;
     */
    agentRuns30d: number;
    /**
     * what its agents cost us
     *
     * @generated from field: double agent_cost_usd_30d = 12;
     */
    agentCostUsd30d: number;
    /**
     * what it is charged this month
     *
     * @generated from field: int64 agent_billed_cents_month = 13;
     */
    agentBilledCentsMonth: bigint;
    /**
     * unset when the workspace is not suspended
     *
     * @generated from field: google.protobuf.Timestamp suspended_at = 14;
     */
    suspendedAt?: Timestamp;
    /**
     * @generated from field: string suspended_reason = 15;
     */
    suspendedReason: string;
    /**
     * pays nothing; its raw agent cost still shows here
     *
     * @generated from field: bool no_charge = 16;
     */
    noCharge: boolean;
    /**
     * the rate in force now (1.5 when it has no schedule row)
     *
     * @generated from field: double markup = 17;
     */
    markup: number;
    /**
     * when that rate began; unset for the default
     *
     * @generated from field: google.protobuf.Timestamp markup_effective_from = 18;
     */
    markupEffectiveFrom?: Timestamp;
    /**
     * billed / raw cost this month; 0 with no cost yet
     *
     * @generated from field: double effective_markup = 19;
     */
    effectiveMarkup: number;
    /**
     * premium without a paid subscription: no agent time included each month
     *
     * @generated from field: bool fee_waived = 20;
     */
    feeWaived: boolean;
    /**
     * its agents run off a balance
     *
     * @generated from field: bool agent_time_prepaid = 21;
     */
    agentTimePrepaid: boolean;
    /**
     * what its agents may still spend now; meaningful when prepaid
     *
     * @generated from field: int64 agent_time_available_cents = 22;
     */
    agentTimeAvailableCents: bigint;
    /**
     * customer | trial | internal | test | unclassified
     *
     * @generated from field: string segment = 23;
     */
    segment: string;
    /**
     * auto | manual
     *
     * @generated from field: string segment_source = 24;
     */
    segmentSource: string;
};
/**
 * Describes the message tank.platform.v1.WorkspaceRow.
 * Use `create(WorkspaceRowSchema)` to create a new message.
 */
export declare const WorkspaceRowSchema: GenMessage<WorkspaceRow>;
/**
 * MarkupChange is one row of a workspace's markup schedule (see SetWorkspaceMarkup).
 *
 * @generated from message tank.platform.v1.MarkupChange
 */
export type MarkupChange = Message<"tank.platform.v1.MarkupChange"> & {
    /**
     * @generated from field: double markup = 1;
     */
    markup: number;
    /**
     * @generated from field: google.protobuf.Timestamp effective_from = 2;
     */
    effectiveFrom?: Timestamp;
    /**
     * @generated from field: string reason = 3;
     */
    reason: string;
    /**
     * empty for the migration's own rows
     *
     * @generated from field: string set_by_email = 4;
     */
    setByEmail: string;
};
/**
 * Describes the message tank.platform.v1.MarkupChange.
 * Use `create(MarkupChangeSchema)` to create a new message.
 */
export declare const MarkupChangeSchema: GenMessage<MarkupChange>;
/**
 * @generated from message tank.platform.v1.SearchWorkspacesRequest
 */
export type SearchWorkspacesRequest = Message<"tank.platform.v1.SearchWorkspacesRequest"> & {
    /**
     * name, slug or a member's email
     *
     * @generated from field: string query = 1;
     */
    query: string;
    /**
     * @generated from field: int32 limit = 2;
     */
    limit: number;
    /**
     * @generated from field: int32 offset = 3;
     */
    offset: number;
    /**
     * newest (default) | active | usage | name
     *
     * @generated from field: string sort = 4;
     */
    sort: string;
    /**
     * empty is every kind
     *
     * @generated from field: string kind = 5;
     */
    kind: string;
    /**
     * empty is every plan
     *
     * @generated from field: string plan = 6;
     */
    plan: string;
};
/**
 * Describes the message tank.platform.v1.SearchWorkspacesRequest.
 * Use `create(SearchWorkspacesRequestSchema)` to create a new message.
 */
export declare const SearchWorkspacesRequestSchema: GenMessage<SearchWorkspacesRequest>;
/**
 * @generated from message tank.platform.v1.SearchWorkspacesResponse
 */
export type SearchWorkspacesResponse = Message<"tank.platform.v1.SearchWorkspacesResponse"> & {
    /**
     * @generated from field: repeated tank.platform.v1.WorkspaceRow workspaces = 1;
     */
    workspaces: WorkspaceRow[];
    /**
     * @generated from field: int32 total = 2;
     */
    total: number;
};
/**
 * Describes the message tank.platform.v1.SearchWorkspacesResponse.
 * Use `create(SearchWorkspacesResponseSchema)` to create a new message.
 */
export declare const SearchWorkspacesResponseSchema: GenMessage<SearchWorkspacesResponse>;
/**
 * MemberRow is one person in a workspace.
 *
 * @generated from message tank.platform.v1.MemberRow
 */
export type MemberRow = Message<"tank.platform.v1.MemberRow"> & {
    /**
     * @generated from field: string user_id = 1;
     */
    userId: string;
    /**
     * @generated from field: string display_name = 2;
     */
    displayName: string;
    /**
     * @generated from field: string email = 3;
     */
    email: string;
    /**
     * @generated from field: string kind = 4;
     */
    kind: string;
    /**
     * @generated from field: string role = 5;
     */
    role: string;
    /**
     * @generated from field: google.protobuf.Timestamp joined_at = 6;
     */
    joinedAt?: Timestamp;
    /**
     * @generated from field: google.protobuf.Timestamp last_login_at = 7;
     */
    lastLoginAt?: Timestamp;
    /**
     * @generated from field: google.protobuf.Timestamp last_active_at = 8;
     */
    lastActiveAt?: Timestamp;
    /**
     * @generated from field: bool deactivated = 9;
     */
    deactivated: boolean;
};
/**
 * Describes the message tank.platform.v1.MemberRow.
 * Use `create(MemberRowSchema)` to create a new message.
 */
export declare const MemberRowSchema: GenMessage<MemberRow>;
/**
 * Feature is one thing a workspace can use, and whether it can.
 *
 * @generated from message tank.platform.v1.Feature
 */
export type Feature = Message<"tank.platform.v1.Feature"> & {
    /**
     * premium | agent | shield | books | blueprint | atlas
     *
     * @generated from field: string key = 1;
     */
    key: string;
    /**
     * @generated from field: string label = 2;
     */
    label: string;
    /**
     * @generated from field: bool on = 3;
     */
    on: boolean;
    /**
     * @generated from field: google.protobuf.Timestamp since = 4;
     */
    since?: Timestamp;
};
/**
 * Describes the message tank.platform.v1.Feature.
 * Use `create(FeatureSchema)` to create a new message.
 */
export declare const FeatureSchema: GenMessage<Feature>;
/**
 * @generated from message tank.platform.v1.Subscription
 */
export type Subscription = Message<"tank.platform.v1.Subscription"> & {
    /**
     * @generated from field: string product = 1;
     */
    product: string;
    /**
     * @generated from field: string provider = 2;
     */
    provider: string;
    /**
     * @generated from field: string status = 3;
     */
    status: string;
    /**
     * @generated from field: int32 seats = 4;
     */
    seats: number;
    /**
     * @generated from field: string period_end = 5;
     */
    periodEnd: string;
};
/**
 * Describes the message tank.platform.v1.Subscription.
 * Use `create(SubscriptionSchema)` to create a new message.
 */
export declare const SubscriptionSchema: GenMessage<Subscription>;
/**
 * DailyCount is one day of activity. Counts only.
 *
 * @generated from message tank.platform.v1.DailyCount
 */
export type DailyCount = Message<"tank.platform.v1.DailyCount"> & {
    /**
     * YYYY-MM-DD, UTC
     *
     * @generated from field: string day = 1;
     */
    day: string;
    /**
     * @generated from field: int32 messages = 2;
     */
    messages: number;
    /**
     * distinct people who posted
     *
     * @generated from field: int32 active_people = 3;
     */
    activePeople: number;
    /**
     * @generated from field: int32 agent_runs = 4;
     */
    agentRuns: number;
    /**
     * @generated from field: double agent_cost_usd = 5;
     */
    agentCostUsd: number;
    /**
     * overview only
     *
     * @generated from field: int32 new_people = 6;
     */
    newPeople: number;
    /**
     * overview only
     *
     * @generated from field: int32 new_workspaces = 7;
     */
    newWorkspaces: number;
};
/**
 * Describes the message tank.platform.v1.DailyCount.
 * Use `create(DailyCountSchema)` to create a new message.
 */
export declare const DailyCountSchema: GenMessage<DailyCount>;
/**
 * AgentRunRow is one run without its ask: what an agent was asked is the
 * workspace's content and stays in the workspace.
 *
 * @generated from message tank.platform.v1.AgentRunRow
 */
export type AgentRunRow = Message<"tank.platform.v1.AgentRunRow"> & {
    /**
     * @generated from field: string id = 1;
     */
    id: string;
    /**
     * @generated from field: string agent_name = 2;
     */
    agentName: string;
    /**
     * @generated from field: string state = 3;
     */
    state: string;
    /**
     * @generated from field: google.protobuf.Timestamp started_at = 4;
     */
    startedAt?: Timestamp;
    /**
     * @generated from field: google.protobuf.Timestamp ended_at = 5;
     */
    endedAt?: Timestamp;
    /**
     * @generated from field: int64 minutes = 6;
     */
    minutes: bigint;
    /**
     * @generated from field: double cost_usd = 7;
     */
    costUsd: number;
    /**
     * the models that answered it, from the usage ledger; empty before it was recorded
     *
     * @generated from field: repeated string models = 8;
     */
    models: string[];
};
/**
 * Describes the message tank.platform.v1.AgentRunRow.
 * Use `create(AgentRunRowSchema)` to create a new message.
 */
export declare const AgentRunRowSchema: GenMessage<AgentRunRow>;
/**
 * @generated from message tank.platform.v1.AgentUsage
 */
export type AgentUsage = Message<"tank.platform.v1.AgentUsage"> & {
    /**
     * @generated from field: int32 runs_30d = 1;
     */
    runs30d: number;
    /**
     * @generated from field: int32 failed_30d = 2;
     */
    failed30d: number;
    /**
     * @generated from field: int64 minutes_30d = 3;
     */
    minutes30d: bigint;
    /**
     * @generated from field: double cost_usd_30d = 4;
     */
    costUsd30d: number;
    /**
     * @generated from field: double cost_usd_month = 5;
     */
    costUsdMonth: number;
    /**
     * @generated from field: int64 billed_cents_month = 6;
     */
    billedCentsMonth: bigint;
    /**
     * 0 is no cap
     *
     * @generated from field: int64 cap_cents = 7;
     */
    capCents: bigint;
    /**
     * @generated from field: repeated tank.platform.v1.AgentRunRow recent = 8;
     */
    recent: AgentRunRow[];
    /**
     * the agents it has, by name
     *
     * @generated from field: repeated string agents = 9;
     */
    agents: string[];
    /**
     * What Neural Knowledge saved this month: raw, what the runs would have cost TANK without it
     * (the frozen per-stratum baseline) minus what they cost; and the customer's share of it.
     *
     * @generated from field: double neural_saved_raw_usd_month = 10;
     */
    neuralSavedRawUsdMonth: number;
    /**
     * @generated from field: double neural_saved_customer_usd_month = 11;
     */
    neuralSavedCustomerUsdMonth: number;
    /**
     * The rate this month (agent price as a multiple of raw cost) and every month before it,
     * newest first. 1.5 is the starting rate; it grows with what Neural Knowledge saves.
     *
     * @generated from field: double rate = 12;
     */
    rate: number;
    /**
     * @generated from field: repeated tank.platform.v1.RateMonth rate_history = 13;
     */
    rateHistory: RateMonth[];
    /**
     * Prepaid agent time (tankctl agent-time prepaid), the same figures as Billing's GetAgentTime.
     * When prepaid is true the cap no longer applies: runs stop when available reaches zero.
     *
     * @generated from field: bool prepaid = 14;
     */
    prepaid: boolean;
    /**
     * purchased time left; may dip a little below zero
     *
     * @generated from field: int64 balance_cents = 15;
     */
    balanceCents: bigint;
    /**
     * what runs can still spend: included left + balance
     *
     * @generated from field: int64 available_cents = 16;
     */
    availableCents: bigint;
    /**
     * of this month's included amount, what is left
     *
     * @generated from field: int64 included_left_cents = 17;
     */
    includedLeftCents: bigint;
};
/**
 * Describes the message tank.platform.v1.AgentUsage.
 * Use `create(AgentUsageSchema)` to create a new message.
 */
export declare const AgentUsageSchema: GenMessage<AgentUsage>;
/**
 * One month's rate for a workspace, locked on the 1st from the month before's measured runs.
 *
 * @generated from message tank.platform.v1.RateMonth
 */
export type RateMonth = Message<"tank.platform.v1.RateMonth"> & {
    /**
     * YYYY-MM, the month the rate applies to
     *
     * @generated from field: string month = 1;
     */
    month: string;
    /**
     * @generated from field: double rate = 2;
     */
    rate: number;
    /**
     * what the measured runs would have cost TANK without Neural Knowledge
     *
     * @generated from field: double baseline_usd = 3;
     */
    baselineUsd: number;
    /**
     * what they cost
     *
     * @generated from field: double actual_usd = 4;
     */
    actualUsd: number;
    /**
     * runs with a frozen baseline to compare against
     *
     * @generated from field: int32 measured_runs = 5;
     */
    measuredRuns: number;
    /**
     * baseline - actual, raw
     *
     * @generated from field: double saved_usd = 6;
     */
    savedUsd: number;
};
/**
 * Describes the message tank.platform.v1.RateMonth.
 * Use `create(RateMonthSchema)` to create a new message.
 */
export declare const RateMonthSchema: GenMessage<RateMonth>;
/**
 * @generated from message tank.platform.v1.WorkspaceCounts
 */
export type WorkspaceCounts = Message<"tank.platform.v1.WorkspaceCounts"> & {
    /**
     * @generated from field: int32 treads = 1;
     */
    treads: number;
    /**
     * @generated from field: int64 messages = 2;
     */
    messages: bigint;
    /**
     * @generated from field: int32 files = 3;
     */
    files: number;
    /**
     * @generated from field: int32 boards = 4;
     */
    boards: number;
    /**
     * @generated from field: int32 pages = 5;
     */
    pages: number;
};
/**
 * Describes the message tank.platform.v1.WorkspaceCounts.
 * Use `create(WorkspaceCountsSchema)` to create a new message.
 */
export declare const WorkspaceCountsSchema: GenMessage<WorkspaceCounts>;
/**
 * @generated from message tank.platform.v1.GetWorkspaceRequest
 */
export type GetWorkspaceRequest = Message<"tank.platform.v1.GetWorkspaceRequest"> & {
    /**
     * or
     *
     * @generated from field: string workspace_id = 1;
     */
    workspaceId: string;
    /**
     * @generated from field: string slug = 2;
     */
    slug: string;
};
/**
 * Describes the message tank.platform.v1.GetWorkspaceRequest.
 * Use `create(GetWorkspaceRequestSchema)` to create a new message.
 */
export declare const GetWorkspaceRequestSchema: GenMessage<GetWorkspaceRequest>;
/**
 * @generated from message tank.platform.v1.GetWorkspaceResponse
 */
export type GetWorkspaceResponse = Message<"tank.platform.v1.GetWorkspaceResponse"> & {
    /**
     * @generated from field: tank.platform.v1.WorkspaceRow workspace = 1;
     */
    workspace?: WorkspaceRow;
    /**
     * @generated from field: repeated tank.platform.v1.MemberRow members = 2;
     */
    members: MemberRow[];
    /**
     * @generated from field: repeated tank.platform.v1.Feature features = 3;
     */
    features: Feature[];
    /**
     * @generated from field: repeated tank.platform.v1.Subscription subscriptions = 4;
     */
    subscriptions: Subscription[];
    /**
     * @generated from field: tank.platform.v1.AgentUsage agent_usage = 5;
     */
    agentUsage?: AgentUsage;
    /**
     * the last 30, oldest first
     *
     * @generated from field: repeated tank.platform.v1.DailyCount days = 6;
     */
    days: DailyCount[];
    /**
     * @generated from field: tank.platform.v1.WorkspaceCounts counts = 7;
     */
    counts?: WorkspaceCounts;
    /**
     * @generated from field: tank.platform.v1.Claude5Spend claude5 = 8;
     */
    claude5?: Claude5Spend;
    /**
     * newest first
     *
     * @generated from field: repeated tank.platform.v1.MarkupChange markup_history = 9;
     */
    markupHistory: MarkupChange[];
    /**
     * @generated from field: tank.platform.v1.WorkspaceAgentTime agent_time = 10;
     */
    agentTime?: WorkspaceAgentTime;
};
/**
 * Describes the message tank.platform.v1.GetWorkspaceResponse.
 * Use `create(GetWorkspaceResponseSchema)` to create a new message.
 */
export declare const GetWorkspaceResponseSchema: GenMessage<GetWorkspaceResponse>;
/**
 * WorkspaceAgentTime is a workspace's agent time as the console shows it: the balance a
 * run draws on and what put it there. A workspace that is not prepaid, or is no charge,
 * is never stopped, whatever the balance says.
 *
 * @generated from message tank.platform.v1.WorkspaceAgentTime
 */
export type WorkspaceAgentTime = Message<"tank.platform.v1.WorkspaceAgentTime"> & {
    /**
     * @generated from field: bool prepaid = 1;
     */
    prepaid: boolean;
    /**
     * @generated from field: bool no_charge = 2;
     */
    noCharge: boolean;
    /**
     * no agent time included each month
     *
     * @generated from field: bool fee_waived = 3;
     */
    feeWaived: boolean;
    /**
     * what the plan includes each month (0 when waived or free)
     *
     * @generated from field: int64 included_cents = 4;
     */
    includedCents: bigint;
    /**
     * @generated from field: int64 included_left_cents = 5;
     */
    includedLeftCents: bigint;
    /**
     * bought or given, less what was used past the included amount
     *
     * @generated from field: int64 balance_cents = 6;
     */
    balanceCents: bigint;
    /**
     * included_left + balance
     *
     * @generated from field: int64 available_cents = 7;
     */
    availableCents: bigint;
    /**
     * @generated from field: int64 used_this_month_cents = 8;
     */
    usedThisMonthCents: bigint;
    /**
     * no run may start
     *
     * @generated from field: bool blocked = 9;
     */
    blocked: boolean;
    /**
     * newest first, at most 50: purchases, refills and what was given
     *
     * @generated from field: repeated tank.platform.v1.AgentTimeGift history = 10;
     */
    history: AgentTimeGift[];
};
/**
 * Describes the message tank.platform.v1.WorkspaceAgentTime.
 * Use `create(WorkspaceAgentTimeSchema)` to create a new message.
 */
export declare const WorkspaceAgentTimeSchema: GenMessage<WorkspaceAgentTime>;
/**
 * AgentTimeGift is one addition to (or, negative, removal from) the balance.
 *
 * @generated from message tank.platform.v1.AgentTimeGift
 */
export type AgentTimeGift = Message<"tank.platform.v1.AgentTimeGift"> & {
    /**
     * purchase | auto_refill | adjustment
     *
     * @generated from field: string kind = 1;
     */
    kind: string;
    /**
     * @generated from field: int64 cents = 2;
     */
    cents: bigint;
    /**
     * @generated from field: google.protobuf.Timestamp at = 3;
     */
    at?: Timestamp;
    /**
     * @generated from field: string note = 4;
     */
    note: string;
};
/**
 * Describes the message tank.platform.v1.AgentTimeGift.
 * Use `create(AgentTimeGiftSchema)` to create a new message.
 */
export declare const AgentTimeGiftSchema: GenMessage<AgentTimeGift>;
/**
 * Claude5Spend is a workspace's spend on the Claude 5 family this calendar month (UTC),
 * at what the model costs TANK, against the cap a super admin set (2026-11-12). At or
 * over the cap the gateway answers that workspace's Claude 5 requests with Claude Sonnet
 * 4.6 on Amazon Bedrock instead of refusing them. Raw cost: console only.
 *
 * @generated from message tank.platform.v1.Claude5Spend
 */
export type Claude5Spend = Message<"tank.platform.v1.Claude5Spend"> & {
    /**
     * a cap is set; false = no cap
     *
     * @generated from field: bool capped = 1;
     */
    capped: boolean;
    /**
     * the cap, meaningful when capped
     *
     * @generated from field: int64 cap_cents = 2;
     */
    capCents: bigint;
    /**
     * Claude 5 spend this month so far
     *
     * @generated from field: int64 month_cents = 3;
     */
    monthCents: bigint;
    /**
     * month_cents >= cap_cents while capped
     *
     * @generated from field: bool over_cap = 4;
     */
    overCap: boolean;
};
/**
 * Describes the message tank.platform.v1.Claude5Spend.
 * Use `create(Claude5SpendSchema)` to create a new message.
 */
export declare const Claude5SpendSchema: GenMessage<Claude5Spend>;
/**
 * @generated from message tank.platform.v1.GetOverviewRequest
 */
export type GetOverviewRequest = Message<"tank.platform.v1.GetOverviewRequest"> & {};
/**
 * Describes the message tank.platform.v1.GetOverviewRequest.
 * Use `create(GetOverviewRequestSchema)` to create a new message.
 */
export declare const GetOverviewRequestSchema: GenMessage<GetOverviewRequest>;
/**
 * @generated from message tank.platform.v1.GetOverviewResponse
 */
export type GetOverviewResponse = Message<"tank.platform.v1.GetOverviewResponse"> & {
    /**
     * @generated from field: int32 people = 1;
     */
    people: number;
    /**
     * @generated from field: int32 people_new_7d = 2;
     */
    peopleNew7d: number;
    /**
     * @generated from field: int32 people_active_1d = 3;
     */
    peopleActive1d: number;
    /**
     * @generated from field: int32 people_active_7d = 4;
     */
    peopleActive7d: number;
    /**
     * @generated from field: int32 workspaces = 5;
     */
    workspaces: number;
    /**
     * @generated from field: int32 workspaces_new_7d = 6;
     */
    workspacesNew7d: number;
    /**
     * @generated from field: int32 premium = 7;
     */
    premium: number;
    /**
     * @generated from field: double agent_cost_usd_month = 8;
     */
    agentCostUsdMonth: number;
    /**
     * @generated from field: int32 agent_runs_30d = 9;
     */
    agentRuns30d: number;
    /**
     * the last 30, oldest first
     *
     * @generated from field: repeated tank.platform.v1.DailyCount days = 10;
     */
    days: DailyCount[];
    /**
     * may add and remove super admins
     *
     * @generated from field: bool caller_is_root = 11;
     */
    callerIsRoot: boolean;
    /**
     * the top few by last 7 days of messages
     *
     * @generated from field: repeated tank.platform.v1.WorkspaceRow most_active = 12;
     */
    mostActive: WorkspaceRow[];
    /**
     * what workspaces are charged for agents this month
     *
     * @generated from field: double agent_billed_usd_month = 13;
     */
    agentBilledUsdMonth: number;
    /**
     * billed / raw cost this month; 0 with no cost yet
     *
     * @generated from field: double effective_markup = 14;
     */
    effectiveMarkup: number;
};
/**
 * Describes the message tank.platform.v1.GetOverviewResponse.
 * Use `create(GetOverviewResponseSchema)` to create a new message.
 */
export declare const GetOverviewResponseSchema: GenMessage<GetOverviewResponse>;
/**
 * SuperAdminRow is one person who may use this console.
 *
 * @generated from message tank.platform.v1.SuperAdminRow
 */
export type SuperAdminRow = Message<"tank.platform.v1.SuperAdminRow"> & {
    /**
     * @generated from field: string user_id = 1;
     */
    userId: string;
    /**
     * @generated from field: string email = 2;
     */
    email: string;
    /**
     * @generated from field: string display_name = 3;
     */
    displayName: string;
    /**
     * named in the deployment; not removable here
     *
     * @generated from field: bool root = 4;
     */
    root: boolean;
    /**
     * @generated from field: string added_by_email = 5;
     */
    addedByEmail: string;
    /**
     * @generated from field: google.protobuf.Timestamp added_at = 6;
     */
    addedAt?: Timestamp;
};
/**
 * Describes the message tank.platform.v1.SuperAdminRow.
 * Use `create(SuperAdminRowSchema)` to create a new message.
 */
export declare const SuperAdminRowSchema: GenMessage<SuperAdminRow>;
/**
 * @generated from message tank.platform.v1.ListSuperAdminsRequest
 */
export type ListSuperAdminsRequest = Message<"tank.platform.v1.ListSuperAdminsRequest"> & {};
/**
 * Describes the message tank.platform.v1.ListSuperAdminsRequest.
 * Use `create(ListSuperAdminsRequestSchema)` to create a new message.
 */
export declare const ListSuperAdminsRequestSchema: GenMessage<ListSuperAdminsRequest>;
/**
 * @generated from message tank.platform.v1.ListSuperAdminsResponse
 */
export type ListSuperAdminsResponse = Message<"tank.platform.v1.ListSuperAdminsResponse"> & {
    /**
     * @generated from field: repeated tank.platform.v1.SuperAdminRow admins = 1;
     */
    admins: SuperAdminRow[];
    /**
     * @generated from field: bool caller_is_root = 2;
     */
    callerIsRoot: boolean;
};
/**
 * Describes the message tank.platform.v1.ListSuperAdminsResponse.
 * Use `create(ListSuperAdminsResponseSchema)` to create a new message.
 */
export declare const ListSuperAdminsResponseSchema: GenMessage<ListSuperAdminsResponse>;
/**
 * AddSuperAdmin names an existing account. Root only.
 *
 * @generated from message tank.platform.v1.AddSuperAdminRequest
 */
export type AddSuperAdminRequest = Message<"tank.platform.v1.AddSuperAdminRequest"> & {
    /**
     * @generated from field: string email = 1;
     */
    email: string;
};
/**
 * Describes the message tank.platform.v1.AddSuperAdminRequest.
 * Use `create(AddSuperAdminRequestSchema)` to create a new message.
 */
export declare const AddSuperAdminRequestSchema: GenMessage<AddSuperAdminRequest>;
/**
 * @generated from message tank.platform.v1.AddSuperAdminResponse
 */
export type AddSuperAdminResponse = Message<"tank.platform.v1.AddSuperAdminResponse"> & {
    /**
     * @generated from field: repeated tank.platform.v1.SuperAdminRow admins = 1;
     */
    admins: SuperAdminRow[];
};
/**
 * Describes the message tank.platform.v1.AddSuperAdminResponse.
 * Use `create(AddSuperAdminResponseSchema)` to create a new message.
 */
export declare const AddSuperAdminResponseSchema: GenMessage<AddSuperAdminResponse>;
/**
 * RemoveSuperAdmin removes one added in the console. Root only; a root is not removable.
 *
 * @generated from message tank.platform.v1.RemoveSuperAdminRequest
 */
export type RemoveSuperAdminRequest = Message<"tank.platform.v1.RemoveSuperAdminRequest"> & {
    /**
     * @generated from field: string user_id = 1;
     */
    userId: string;
};
/**
 * Describes the message tank.platform.v1.RemoveSuperAdminRequest.
 * Use `create(RemoveSuperAdminRequestSchema)` to create a new message.
 */
export declare const RemoveSuperAdminRequestSchema: GenMessage<RemoveSuperAdminRequest>;
/**
 * @generated from message tank.platform.v1.RemoveSuperAdminResponse
 */
export type RemoveSuperAdminResponse = Message<"tank.platform.v1.RemoveSuperAdminResponse"> & {
    /**
     * @generated from field: repeated tank.platform.v1.SuperAdminRow admins = 1;
     */
    admins: SuperAdminRow[];
};
/**
 * Describes the message tank.platform.v1.RemoveSuperAdminResponse.
 * Use `create(RemoveSuperAdminResponseSchema)` to create a new message.
 */
export declare const RemoveSuperAdminResponseSchema: GenMessage<RemoveSuperAdminResponse>;
/**
 * NeuronRow is one Neuron as the registry holds it: a LoRA adapter on the base model.
 *
 * @generated from message tank.platform.v1.NeuronRow
 */
export type NeuronRow = Message<"tank.platform.v1.NeuronRow"> & {
    /**
     * code | environments | books | chat | ws-<workspace id>
     *
     * @generated from field: string name = 1;
     */
    name: string;
    /**
     * the training job that made it
     *
     * @generated from field: string version = 2;
     */
    version: string;
    /**
     * specialist | workspace
     *
     * @generated from field: string kind = 3;
     */
    kind: string;
    /**
     * workspace Neurons only
     *
     * @generated from field: string workspace_id = 4;
     */
    workspaceId: string;
    /**
     * @generated from field: string workspace_slug = 5;
     */
    workspaceSlug: string;
    /**
     * the sorter's field a specialist answers
     *
     * @generated from field: string field = 6;
     */
    field: string;
    /**
     * candidate | approved | retired
     *
     * @generated from field: string state = 7;
     */
    state: string;
    /**
     * held-out improvement over the base; 0 when unscored
     *
     * @generated from field: double eval_score = 8;
     */
    evalScore: number;
    /**
     * @generated from field: string eval_note = 9;
     */
    evalNote: string;
    /**
     * @generated from field: google.protobuf.Timestamp trained_at = 10;
     */
    trainedAt?: Timestamp;
    /**
     * @generated from field: google.protobuf.Timestamp approved_at = 11;
     */
    approvedAt?: Timestamp;
    /**
     * on the model server now
     *
     * @generated from field: bool loaded = 12;
     */
    loaded: boolean;
    /**
     * /ai replies it gave
     *
     * @generated from field: int32 answers_30d = 13;
     */
    answers30d: number;
    /**
     * @generated from field: google.protobuf.Timestamp last_answered_at = 14;
     */
    lastAnsweredAt?: Timestamp;
};
/**
 * Describes the message tank.platform.v1.NeuronRow.
 * Use `create(NeuronRowSchema)` to create a new message.
 */
export declare const NeuronRowSchema: GenMessage<NeuronRow>;
/**
 * NeuronWorkspace is a workspace with the Private Neuron add-on and how close it is to
 * its first Neuron: the nightly trainer needs `floor` dialogs before it trains one.
 *
 * @generated from message tank.platform.v1.NeuronWorkspace
 */
export type NeuronWorkspace = Message<"tank.platform.v1.NeuronWorkspace"> & {
    /**
     * @generated from field: string workspace_id = 1;
     */
    workspaceId: string;
    /**
     * @generated from field: string slug = 2;
     */
    slug: string;
    /**
     * @generated from field: string name = 3;
     */
    name: string;
    /**
     * @generated from field: int32 dialogs = 4;
     */
    dialogs: number;
    /**
     * @generated from field: int32 floor = 5;
     */
    floor: number;
    /**
     * none | candidate | approved
     *
     * @generated from field: string neuron_state = 6;
     */
    neuronState: string;
};
/**
 * Describes the message tank.platform.v1.NeuronWorkspace.
 * Use `create(NeuronWorkspaceSchema)` to create a new message.
 */
export declare const NeuronWorkspaceSchema: GenMessage<NeuronWorkspace>;
/**
 * FieldRow is one field the /ai sorter names and which Neuron answers it.
 *
 * @generated from message tank.platform.v1.FieldRow
 */
export type FieldRow = Message<"tank.platform.v1.FieldRow"> & {
    /**
     * @generated from field: string field = 1;
     */
    field: string;
    /**
     * @generated from field: int32 questions_30d = 2;
     */
    questions30d: number;
    /**
     * the approved specialist; "" when the base answers
     *
     * @generated from field: string neuron = 3;
     */
    neuron: string;
};
/**
 * Describes the message tank.platform.v1.FieldRow.
 * Use `create(FieldRowSchema)` to create a new message.
 */
export declare const FieldRowSchema: GenMessage<FieldRow>;
/**
 * @generated from message tank.platform.v1.FeedRow
 */
export type FeedRow = Message<"tank.platform.v1.FeedRow"> & {
    /**
     * @generated from field: string url = 1;
     */
    url: string;
    /**
     * rss | sitemap
     *
     * @generated from field: string kind = 2;
     */
    kind: string;
    /**
     * @generated from field: int64 found = 3;
     */
    found: bigint;
    /**
     * @generated from field: google.protobuf.Timestamp last_fetched_at = 4;
     */
    lastFetchedAt?: Timestamp;
    /**
     * @generated from field: string last_error = 5;
     */
    lastError: string;
};
/**
 * Describes the message tank.platform.v1.FeedRow.
 * Use `create(FeedRowSchema)` to create a new message.
 */
export declare const FeedRowSchema: GenMessage<FeedRow>;
/**
 * @generated from message tank.platform.v1.HostRow
 */
export type HostRow = Message<"tank.platform.v1.HostRow"> & {
    /**
     * @generated from field: string host = 1;
     */
    host: string;
    /**
     * @generated from field: int64 fetched = 2;
     */
    fetched: bigint;
    /**
     * @generated from field: int64 refused = 3;
     */
    refused: bigint;
    /**
     * @generated from field: int32 robots_status = 4;
     */
    robotsStatus: number;
    /**
     * @generated from field: int32 crawl_delay_ms = 5;
     */
    crawlDelayMs: number;
};
/**
 * Describes the message tank.platform.v1.HostRow.
 * Use `create(HostRowSchema)` to create a new message.
 */
export declare const HostRowSchema: GenMessage<HostRow>;
/**
 * @generated from message tank.platform.v1.SourceCount
 */
export type SourceCount = Message<"tank.platform.v1.SourceCount"> & {
    /**
     * wikipedia | news | asked | list
     *
     * @generated from field: string source = 1;
     */
    source: string;
    /**
     * @generated from field: int64 pages = 2;
     */
    pages: bigint;
    /**
     * @generated from field: int64 pages_24h = 3;
     */
    pages24h: bigint;
};
/**
 * Describes the message tank.platform.v1.SourceCount.
 * Use `create(SourceCountSchema)` to create a new message.
 */
export declare const SourceCountSchema: GenMessage<SourceCount>;
/**
 * WebIndex is the crawl as it stands: what is held, what is queued, what is flowing.
 *
 * @generated from message tank.platform.v1.WebIndex
 */
export type WebIndex = Message<"tank.platform.v1.WebIndex"> & {
    /**
     * @generated from field: int64 pages = 1;
     */
    pages: bigint;
    /**
     * @generated from field: int32 hosts = 2;
     */
    hosts: number;
    /**
     * @generated from field: int32 feeds = 3;
     */
    feeds: number;
    /**
     * @generated from field: int64 queued = 4;
     */
    queued: bigint;
    /**
     * due now and not claimed
     *
     * @generated from field: int64 queued_due = 5;
     */
    queuedDue: bigint;
    /**
     * @generated from field: google.protobuf.Timestamp oldest_due = 6;
     */
    oldestDue?: Timestamp;
    /**
     * fetched or re-read
     *
     * @generated from field: int64 pages_1h = 7;
     */
    pages1h: bigint;
    /**
     * @generated from field: int64 pages_24h = 8;
     */
    pages24h: bigint;
    /**
     * @generated from field: repeated tank.platform.v1.SourceCount sources = 9;
     */
    sources: SourceCount[];
    /**
     * @generated from field: repeated tank.platform.v1.FeedRow feed_rows = 10;
     */
    feedRows: FeedRow[];
    /**
     * the busiest
     *
     * @generated from field: repeated tank.platform.v1.HostRow host_rows = 11;
     */
    hostRows: HostRow[];
};
/**
 * Describes the message tank.platform.v1.WebIndex.
 * Use `create(WebIndexSchema)` to create a new message.
 */
export declare const WebIndexSchema: GenMessage<WebIndex>;
/**
 * @generated from message tank.platform.v1.NeuralDay
 */
export type NeuralDay = Message<"tank.platform.v1.NeuralDay"> & {
    /**
     * YYYY-MM-DD, UTC
     *
     * @generated from field: string day = 1;
     */
    day: string;
    /**
     * /ai replies
     *
     * @generated from field: int32 answers = 2;
     */
    answers: number;
    /**
     * distinct people asking
     *
     * @generated from field: int32 people = 3;
     */
    people: number;
    /**
     * @generated from field: int32 lookups = 4;
     */
    lookups: number;
    /**
     * @generated from field: int32 lookups_with_sources = 5;
     */
    lookupsWithSources: number;
    /**
     * @generated from field: int64 input_tokens = 6;
     */
    inputTokens: bigint;
    /**
     * @generated from field: int64 output_tokens = 7;
     */
    outputTokens: bigint;
    /**
     * @generated from field: double cost_usd = 8;
     */
    costUsd: number;
    /**
     * pages the index fetched or re-read
     *
     * @generated from field: int64 pages_read = 9;
     */
    pagesRead: bigint;
    /**
     * tokens agents spent on TANK Neural
     *
     * @generated from field: int64 agent_tokens = 10;
     */
    agentTokens: bigint;
    /**
     * what Neural's GPUs cost that day (AWS Cost Explorer)
     *
     * @generated from field: double gpu_cost_usd = 11;
     */
    gpuCostUsd: number;
    /**
     * what workspaces were charged for Neural chats
     *
     * @generated from field: double charged_usd = 12;
     */
    chargedUsd: number;
};
/**
 * Describes the message tank.platform.v1.NeuralDay.
 * Use `create(NeuralDaySchema)` to create a new message.
 */
export declare const NeuralDaySchema: GenMessage<NeuralDay>;
/**
 * @generated from message tank.platform.v1.NeuralUsage
 */
export type NeuralUsage = Message<"tank.platform.v1.NeuralUsage"> & {
    /**
     * @generated from field: int32 answers_30d = 1;
     */
    answers30d: number;
    /**
     * @generated from field: int32 people_30d = 2;
     */
    people30d: number;
    /**
     * @generated from field: int32 lookups_30d = 3;
     */
    lookups30d: number;
    /**
     * @generated from field: int32 lookups_with_sources_30d = 4;
     */
    lookupsWithSources30d: number;
    /**
     * follow-ups that found the answer out of date
     *
     * @generated from field: int32 changed_30d = 5;
     */
    changed30d: number;
    /**
     * @generated from field: int64 lookup_ms_avg = 6;
     */
    lookupMsAvg: bigint;
    /**
     * @generated from field: int64 input_tokens_30d = 7;
     */
    inputTokens30d: bigint;
    /**
     * @generated from field: int64 output_tokens_30d = 8;
     */
    outputTokens30d: bigint;
    /**
     * @generated from field: double cost_usd_30d = 9;
     */
    costUsd30d: number;
    /**
     * runs that used TANK Neural
     *
     * @generated from field: int32 agent_runs_30d = 10;
     */
    agentRuns30d: number;
    /**
     * @generated from field: int64 agent_tokens_30d = 11;
     */
    agentTokens30d: bigint;
    /**
     * @generated from field: int32 thumbs_up_30d = 12;
     */
    thumbsUp30d: number;
    /**
     * @generated from field: int32 thumbs_down_30d = 13;
     */
    thumbsDown30d: number;
    /**
     * What running Neural actually cost: GPU instances and SageMaker training, from AWS Cost
     * Explorer. cost_usd_30d is a per-token estimate and is not what TANK pays.
     *
     * @generated from field: double gpu_cost_usd_30d = 14;
     */
    gpuCostUsd30d: number;
    /**
     * false when Cost Explorer could not be read
     *
     * @generated from field: bool gpu_cost_known = 15;
     */
    gpuCostKnown: boolean;
    /**
     * what workspaces were charged for Neural chats
     *
     * @generated from field: double charged_usd_30d = 16;
     */
    chargedUsd30d: number;
};
/**
 * Describes the message tank.platform.v1.NeuralUsage.
 * Use `create(NeuralUsageSchema)` to create a new message.
 */
export declare const NeuralUsageSchema: GenMessage<NeuralUsage>;
/**
 * @generated from message tank.platform.v1.GetNeuralRequest
 */
export type GetNeuralRequest = Message<"tank.platform.v1.GetNeuralRequest"> & {};
/**
 * Describes the message tank.platform.v1.GetNeuralRequest.
 * Use `create(GetNeuralRequestSchema)` to create a new message.
 */
export declare const GetNeuralRequestSchema: GenMessage<GetNeuralRequest>;
/**
 * @generated from message tank.platform.v1.GetNeuralResponse
 */
export type GetNeuralResponse = Message<"tank.platform.v1.GetNeuralResponse"> & {
    /**
     * what the server calls the base
     *
     * @generated from field: string base_model = 1;
     */
    baseModel: string;
    /**
     * @generated from field: bool server_up = 2;
     */
    serverUp: boolean;
    /**
     * adapters the server holds now, by served name
     *
     * @generated from field: repeated string loaded = 3;
     */
    loaded: string[];
    /**
     * @generated from field: repeated tank.platform.v1.NeuronRow neurons = 4;
     */
    neurons: NeuronRow[];
    /**
     * @generated from field: repeated tank.platform.v1.NeuronWorkspace neuron_workspaces = 5;
     */
    neuronWorkspaces: NeuronWorkspace[];
    /**
     * @generated from field: repeated tank.platform.v1.FieldRow fields = 6;
     */
    fields: FieldRow[];
    /**
     * @generated from field: tank.platform.v1.WebIndex web = 7;
     */
    web?: WebIndex;
    /**
     * @generated from field: tank.platform.v1.NeuralUsage usage = 8;
     */
    usage?: NeuralUsage;
    /**
     * the last 30, oldest first
     *
     * @generated from field: repeated tank.platform.v1.NeuralDay days = 9;
     */
    days: NeuralDay[];
    /**
     * The nightly benchmarks (suite neural) over time, for the tab's graph: each task's
     * headline metric, oldest first, and the runs where the served model changed.
     *
     * @generated from field: repeated tank.platform.v1.EvalSeries eval_series = 10;
     */
    evalSeries: EvalSeries[];
    /**
     * @generated from field: repeated tank.platform.v1.EvalVersionMark eval_versions = 11;
     */
    evalVersions: EvalVersionMark[];
};
/**
 * Describes the message tank.platform.v1.GetNeuralResponse.
 * Use `create(GetNeuralResponseSchema)` to create a new message.
 */
export declare const GetNeuralResponseSchema: GenMessage<GetNeuralResponse>;
/**
 * EvalRun is one pass of a suite over one model.
 *
 * @generated from message tank.platform.v1.EvalRun
 */
export type EvalRun = Message<"tank.platform.v1.EvalRun"> & {
    /**
     * @generated from field: string id = 1;
     */
    id: string;
    /**
     * neural | tank
     *
     * @generated from field: string suite = 2;
     */
    suite: string;
    /**
     * what was evaluated, e.g. tank-neural
     *
     * @generated from field: string subject = 3;
     */
    subject: string;
    /**
     * the served model name the harness asked
     *
     * @generated from field: string model = 4;
     */
    model: string;
    /**
     * what the server says it is serving (weights path or adapter)
     *
     * @generated from field: string model_version = 5;
     */
    modelVersion: string;
    /**
     * schedule | manual | candidate
     *
     * @generated from field: string trigger = 6;
     */
    trigger: string;
    /**
     * queued | running | done | failed
     *
     * @generated from field: string status = 7;
     */
    status: string;
    /**
     * @generated from field: google.protobuf.Timestamp created_at = 8;
     */
    createdAt?: Timestamp;
    /**
     * unset while queued
     *
     * @generated from field: google.protobuf.Timestamp started_at = 9;
     */
    startedAt?: Timestamp;
    /**
     * unset until done or failed
     *
     * @generated from field: google.protobuf.Timestamp finished_at = 10;
     */
    finishedAt?: Timestamp;
    /**
     * what the run spent; 0 for a suite on TANK's own GPU
     *
     * @generated from field: double cost_usd = 11;
     */
    costUsd: number;
    /**
     * why it failed, in TANK's words
     *
     * @generated from field: string error = 12;
     */
    error: string;
    /**
     * lm-eval version
     *
     * @generated from field: string harness_version = 13;
     */
    harnessVersion: string;
    /**
     * sha256 of the dataset manifests the run read
     *
     * @generated from field: string dataset_manifest_sha = 14;
     */
    datasetManifestSha: string;
    /**
     * @generated from field: int32 tasks_done = 15;
     */
    tasksDone: number;
    /**
     * skipped because the GPU was busy, or failed
     *
     * @generated from field: int32 tasks_skipped = 16;
     */
    tasksSkipped: number;
    /**
     * user id for a manual run
     *
     * @generated from field: string requested_by = 17;
     */
    requestedBy: string;
};
/**
 * Describes the message tank.platform.v1.EvalRun.
 * Use `create(EvalRunSchema)` to create a new message.
 */
export declare const EvalRunSchema: GenMessage<EvalRun>;
/**
 * EvalResult is one metric of one task in a run.
 *
 * @generated from message tank.platform.v1.EvalResult
 */
export type EvalResult = Message<"tank.platform.v1.EvalResult"> & {
    /**
     * e.g. arc_challenge
     *
     * @generated from field: string task = 1;
     */
    task: string;
    /**
     * e.g. acc_norm, exact_match,strict-match
     *
     * @generated from field: string metric = 2;
     */
    metric: string;
    /**
     * @generated from field: double value = 3;
     */
    value: number;
    /**
     * @generated from field: optional double stderr = 4;
     */
    stderr?: number;
    /**
     * questions scored
     *
     * @generated from field: int32 n = 5;
     */
    n: number;
    /**
     * @generated from field: double cost_usd = 6;
     */
    costUsd: number;
    /**
     * answers per model that served them (suite tank)
     *
     * @generated from field: map<string, int32> served_by = 7;
     */
    servedBy: {
        [key: string]: number;
    };
    /**
     * done | skipped | failed
     *
     * @generated from field: string status = 8;
     */
    status: string;
    /**
     * why skipped or failed
     *
     * @generated from field: string note = 9;
     */
    note: string;
    /**
     * the task's headline metric
     *
     * @generated from field: bool primary = 10;
     */
    primary: boolean;
    /**
     * @generated from field: bool higher_is_better = 11;
     */
    higherIsBetter: boolean;
};
/**
 * Describes the message tank.platform.v1.EvalResult.
 * Use `create(EvalResultSchema)` to create a new message.
 */
export declare const EvalResultSchema: GenMessage<EvalResult>;
/**
 * @generated from message tank.platform.v1.EvalPoint
 */
export type EvalPoint = Message<"tank.platform.v1.EvalPoint"> & {
    /**
     * @generated from field: string run_id = 1;
     */
    runId: string;
    /**
     * when the run started
     *
     * @generated from field: google.protobuf.Timestamp at = 2;
     */
    at?: Timestamp;
    /**
     * @generated from field: double value = 3;
     */
    value: number;
    /**
     * @generated from field: optional double stderr = 4;
     */
    stderr?: number;
    /**
     * @generated from field: string model_version = 5;
     */
    modelVersion: string;
};
/**
 * Describes the message tank.platform.v1.EvalPoint.
 * Use `create(EvalPointSchema)` to create a new message.
 */
export declare const EvalPointSchema: GenMessage<EvalPoint>;
/**
 * EvalSeries is one task's headline metric across runs, oldest first.
 *
 * @generated from message tank.platform.v1.EvalSeries
 */
export type EvalSeries = Message<"tank.platform.v1.EvalSeries"> & {
    /**
     * @generated from field: string task = 1;
     */
    task: string;
    /**
     * @generated from field: string metric = 2;
     */
    metric: string;
    /**
     * @generated from field: bool higher_is_better = 3;
     */
    higherIsBetter: boolean;
    /**
     * @generated from field: repeated tank.platform.v1.EvalPoint points = 4;
     */
    points: EvalPoint[];
};
/**
 * Describes the message tank.platform.v1.EvalSeries.
 * Use `create(EvalSeriesSchema)` to create a new message.
 */
export declare const EvalSeriesSchema: GenMessage<EvalSeries>;
/**
 * EvalVersionMark is a run where the served model was not the one before it.
 *
 * @generated from message tank.platform.v1.EvalVersionMark
 */
export type EvalVersionMark = Message<"tank.platform.v1.EvalVersionMark"> & {
    /**
     * @generated from field: string run_id = 1;
     */
    runId: string;
    /**
     * @generated from field: google.protobuf.Timestamp at = 2;
     */
    at?: Timestamp;
    /**
     * @generated from field: string model_version = 3;
     */
    modelVersion: string;
};
/**
 * Describes the message tank.platform.v1.EvalVersionMark.
 * Use `create(EvalVersionMarkSchema)` to create a new message.
 */
export declare const EvalVersionMarkSchema: GenMessage<EvalVersionMark>;
/**
 * @generated from message tank.platform.v1.ListEvalRunsRequest
 */
export type ListEvalRunsRequest = Message<"tank.platform.v1.ListEvalRunsRequest"> & {
    /**
     * empty: every suite
     *
     * @generated from field: string suite = 1;
     */
    suite: string;
    /**
     * default 50, at most 200
     *
     * @generated from field: int32 limit = 2;
     */
    limit: number;
};
/**
 * Describes the message tank.platform.v1.ListEvalRunsRequest.
 * Use `create(ListEvalRunsRequestSchema)` to create a new message.
 */
export declare const ListEvalRunsRequestSchema: GenMessage<ListEvalRunsRequest>;
/**
 * @generated from message tank.platform.v1.ListEvalRunsResponse
 */
export type ListEvalRunsResponse = Message<"tank.platform.v1.ListEvalRunsResponse"> & {
    /**
     * newest first
     *
     * @generated from field: repeated tank.platform.v1.EvalRun runs = 1;
     */
    runs: EvalRun[];
};
/**
 * Describes the message tank.platform.v1.ListEvalRunsResponse.
 * Use `create(ListEvalRunsResponseSchema)` to create a new message.
 */
export declare const ListEvalRunsResponseSchema: GenMessage<ListEvalRunsResponse>;
/**
 * @generated from message tank.platform.v1.GetEvalRunRequest
 */
export type GetEvalRunRequest = Message<"tank.platform.v1.GetEvalRunRequest"> & {
    /**
     * @generated from field: string id = 1;
     */
    id: string;
};
/**
 * Describes the message tank.platform.v1.GetEvalRunRequest.
 * Use `create(GetEvalRunRequestSchema)` to create a new message.
 */
export declare const GetEvalRunRequestSchema: GenMessage<GetEvalRunRequest>;
/**
 * @generated from message tank.platform.v1.GetEvalRunResponse
 */
export type GetEvalRunResponse = Message<"tank.platform.v1.GetEvalRunResponse"> & {
    /**
     * @generated from field: tank.platform.v1.EvalRun run = 1;
     */
    run?: EvalRun;
    /**
     * @generated from field: repeated tank.platform.v1.EvalResult results = 2;
     */
    results: EvalResult[];
};
/**
 * Describes the message tank.platform.v1.GetEvalRunResponse.
 * Use `create(GetEvalRunResponseSchema)` to create a new message.
 */
export declare const GetEvalRunResponseSchema: GenMessage<GetEvalRunResponse>;
/**
 * @generated from message tank.platform.v1.GetEvalSeriesRequest
 */
export type GetEvalSeriesRequest = Message<"tank.platform.v1.GetEvalSeriesRequest"> & {
    /**
     * neural
     *
     * @generated from field: string suite = 1;
     */
    suite: string;
    /**
     * empty: every model in the suite
     *
     * @generated from field: string model = 2;
     */
    model: string;
    /**
     * empty: every task with a headline metric
     *
     * @generated from field: repeated string tasks = 3;
     */
    tasks: string[];
    /**
     * default 90
     *
     * @generated from field: int32 days = 4;
     */
    days: number;
};
/**
 * Describes the message tank.platform.v1.GetEvalSeriesRequest.
 * Use `create(GetEvalSeriesRequestSchema)` to create a new message.
 */
export declare const GetEvalSeriesRequestSchema: GenMessage<GetEvalSeriesRequest>;
/**
 * @generated from message tank.platform.v1.GetEvalSeriesResponse
 */
export type GetEvalSeriesResponse = Message<"tank.platform.v1.GetEvalSeriesResponse"> & {
    /**
     * @generated from field: repeated tank.platform.v1.EvalSeries series = 1;
     */
    series: EvalSeries[];
    /**
     * @generated from field: repeated tank.platform.v1.EvalVersionMark versions = 2;
     */
    versions: EvalVersionMark[];
};
/**
 * Describes the message tank.platform.v1.GetEvalSeriesResponse.
 * Use `create(GetEvalSeriesResponseSchema)` to create a new message.
 */
export declare const GetEvalSeriesResponseSchema: GenMessage<GetEvalSeriesResponse>;
/**
 * StartEvalRun runs a suite now, outside its schedule: a Job from the suite's CronJob.
 * FAILED_PRECONDITION while a run of that suite is queued or running.
 *
 * @generated from message tank.platform.v1.StartEvalRunRequest
 */
export type StartEvalRunRequest = Message<"tank.platform.v1.StartEvalRunRequest"> & {
    /**
     * neural
     *
     * @generated from field: string suite = 1;
     */
    suite: string;
};
/**
 * Describes the message tank.platform.v1.StartEvalRunRequest.
 * Use `create(StartEvalRunRequestSchema)` to create a new message.
 */
export declare const StartEvalRunRequestSchema: GenMessage<StartEvalRunRequest>;
/**
 * @generated from message tank.platform.v1.StartEvalRunResponse
 */
export type StartEvalRunResponse = Message<"tank.platform.v1.StartEvalRunResponse"> & {
    /**
     * queued
     *
     * @generated from field: tank.platform.v1.EvalRun run = 1;
     */
    run?: EvalRun;
};
/**
 * Describes the message tank.platform.v1.StartEvalRunResponse.
 * Use `create(StartEvalRunResponseSchema)` to create a new message.
 */
export declare const StartEvalRunResponseSchema: GenMessage<StartEvalRunResponse>;
/**
 * SetWorkspacePlan moves a workspace between free and premium. Premium provisions its
 * agent. Nothing is charged or refunded: Stripe and the App Store are not touched.
 * A workspace made premium here with no paid subscription has its fee waived: no agent
 * time is included each month, so its agents run only on time given or bought. A paid
 * subscription starting later ends the waiver.
 *
 * @generated from message tank.platform.v1.SetWorkspacePlanRequest
 */
export type SetWorkspacePlanRequest = Message<"tank.platform.v1.SetWorkspacePlanRequest"> & {
    /**
     * @generated from field: string workspace_id = 1;
     */
    workspaceId: string;
    /**
     * free | premium
     *
     * @generated from field: string plan = 2;
     */
    plan: string;
};
/**
 * Describes the message tank.platform.v1.SetWorkspacePlanRequest.
 * Use `create(SetWorkspacePlanRequestSchema)` to create a new message.
 */
export declare const SetWorkspacePlanRequestSchema: GenMessage<SetWorkspacePlanRequest>;
/**
 * @generated from message tank.platform.v1.SetWorkspacePlanResponse
 */
export type SetWorkspacePlanResponse = Message<"tank.platform.v1.SetWorkspacePlanResponse"> & {};
/**
 * Describes the message tank.platform.v1.SetWorkspacePlanResponse.
 * Use `create(SetWorkspacePlanResponseSchema)` to create a new message.
 */
export declare const SetWorkspacePlanResponseSchema: GenMessage<SetWorkspacePlanResponse>;
/**
 * SetWorkspaceAddon turns one add-on on or off.
 *
 * @generated from message tank.platform.v1.SetWorkspaceAddonRequest
 */
export type SetWorkspaceAddonRequest = Message<"tank.platform.v1.SetWorkspaceAddonRequest"> & {
    /**
     * @generated from field: string workspace_id = 1;
     */
    workspaceId: string;
    /**
     * shield | books | blueprint | atlas | neuron | agentops
     *
     * @generated from field: string addon = 2;
     */
    addon: string;
    /**
     * @generated from field: bool on = 3;
     */
    on: boolean;
};
/**
 * Describes the message tank.platform.v1.SetWorkspaceAddonRequest.
 * Use `create(SetWorkspaceAddonRequestSchema)` to create a new message.
 */
export declare const SetWorkspaceAddonRequestSchema: GenMessage<SetWorkspaceAddonRequest>;
/**
 * @generated from message tank.platform.v1.SetWorkspaceAddonResponse
 */
export type SetWorkspaceAddonResponse = Message<"tank.platform.v1.SetWorkspaceAddonResponse"> & {};
/**
 * Describes the message tank.platform.v1.SetWorkspaceAddonResponse.
 * Use `create(SetWorkspaceAddonResponseSchema)` to create a new message.
 */
export declare const SetWorkspaceAddonResponseSchema: GenMessage<SetWorkspaceAddonResponse>;
/**
 * SuspendWorkspace stops everyone using a workspace, its agents included, until it is
 * unsuspended. Nothing in it is changed or deleted.
 *
 * @generated from message tank.platform.v1.SuspendWorkspaceRequest
 */
export type SuspendWorkspaceRequest = Message<"tank.platform.v1.SuspendWorkspaceRequest"> & {
    /**
     * @generated from field: string workspace_id = 1;
     */
    workspaceId: string;
    /**
     * false unsuspends
     *
     * @generated from field: bool suspended = 2;
     */
    suspended: boolean;
    /**
     * kept with the suspension and in the audit log
     *
     * @generated from field: string reason = 3;
     */
    reason: string;
};
/**
 * Describes the message tank.platform.v1.SuspendWorkspaceRequest.
 * Use `create(SuspendWorkspaceRequestSchema)` to create a new message.
 */
export declare const SuspendWorkspaceRequestSchema: GenMessage<SuspendWorkspaceRequest>;
/**
 * @generated from message tank.platform.v1.SuspendWorkspaceResponse
 */
export type SuspendWorkspaceResponse = Message<"tank.platform.v1.SuspendWorkspaceResponse"> & {};
/**
 * Describes the message tank.platform.v1.SuspendWorkspaceResponse.
 * Use `create(SuspendWorkspaceResponseSchema)` to create a new message.
 */
export declare const SuspendWorkspaceResponseSchema: GenMessage<SuspendWorkspaceResponse>;
/**
 * SuspendUser signs a person out everywhere and refuses them across the platform until
 * they are unsuspended. Their memberships, messages and keys are kept.
 *
 * @generated from message tank.platform.v1.SuspendUserRequest
 */
export type SuspendUserRequest = Message<"tank.platform.v1.SuspendUserRequest"> & {
    /**
     * @generated from field: string user_id = 1;
     */
    userId: string;
    /**
     * @generated from field: bool suspended = 2;
     */
    suspended: boolean;
    /**
     * @generated from field: string reason = 3;
     */
    reason: string;
};
/**
 * Describes the message tank.platform.v1.SuspendUserRequest.
 * Use `create(SuspendUserRequestSchema)` to create a new message.
 */
export declare const SuspendUserRequestSchema: GenMessage<SuspendUserRequest>;
/**
 * @generated from message tank.platform.v1.SuspendUserResponse
 */
export type SuspendUserResponse = Message<"tank.platform.v1.SuspendUserResponse"> & {};
/**
 * Describes the message tank.platform.v1.SuspendUserResponse.
 * Use `create(SuspendUserResponseSchema)` to create a new message.
 */
export declare const SuspendUserResponseSchema: GenMessage<SuspendUserResponse>;
/**
 * SetWorkspaceNoCharge marks a workspace that will never pay (Robby, 2026-11-12: ones
 * he uses himself). It pays no fees and its agent time is never stopped or sold; its
 * raw agent cost still shows on the console. Distinct from a waived fee, which still
 * pays for agent time. Recorded as workspace.no_charge.changed.
 *
 * @generated from message tank.platform.v1.SetWorkspaceNoChargeRequest
 */
export type SetWorkspaceNoChargeRequest = Message<"tank.platform.v1.SetWorkspaceNoChargeRequest"> & {
    /**
     * @generated from field: string workspace_id = 1;
     */
    workspaceId: string;
    /**
     * @generated from field: bool no_charge = 2;
     */
    noCharge: boolean;
    /**
     * kept in the audit log
     *
     * @generated from field: string reason = 3;
     */
    reason: string;
};
/**
 * Describes the message tank.platform.v1.SetWorkspaceNoChargeRequest.
 * Use `create(SetWorkspaceNoChargeRequestSchema)` to create a new message.
 */
export declare const SetWorkspaceNoChargeRequestSchema: GenMessage<SetWorkspaceNoChargeRequest>;
/**
 * @generated from message tank.platform.v1.SetWorkspaceNoChargeResponse
 */
export type SetWorkspaceNoChargeResponse = Message<"tank.platform.v1.SetWorkspaceNoChargeResponse"> & {};
/**
 * Describes the message tank.platform.v1.SetWorkspaceNoChargeResponse.
 * Use `create(SetWorkspaceNoChargeResponseSchema)` to create a new message.
 */
export declare const SetWorkspaceNoChargeResponseSchema: GenMessage<SetWorkspaceNoChargeResponse>;
/**
 * GiveAgentTime adds agent time to a workspace's balance without a payment (Robby,
 * 2026-11-16: a few dollars for a new customer, more when one runs out, or a top-up for
 * one that buys its own). The balance rises by cents at once and a workspace that was
 * stopped for having none may run again. A negative cents takes back what was given by
 * mistake, never below a balance of zero. The workspace is put on prepaid agent time if
 * it was not. An addition is listed in the workspace's billing history as given, with
 * the note. Recorded as agent_time.bought with kind adjustment in the workspace's log.
 *
 * @generated from message tank.platform.v1.GiveAgentTimeRequest
 */
export type GiveAgentTimeRequest = Message<"tank.platform.v1.GiveAgentTimeRequest"> & {
    /**
     * @generated from field: string workspace_id = 1;
     */
    workspaceId: string;
    /**
     * not zero; at most 1,000,000 either way
     *
     * @generated from field: int64 cents = 2;
     */
    cents: bigint;
    /**
     * why; the workspace's admins read it in billing history
     *
     * @generated from field: string note = 3;
     */
    note: string;
};
/**
 * Describes the message tank.platform.v1.GiveAgentTimeRequest.
 * Use `create(GiveAgentTimeRequestSchema)` to create a new message.
 */
export declare const GiveAgentTimeRequestSchema: GenMessage<GiveAgentTimeRequest>;
/**
 * @generated from message tank.platform.v1.GiveAgentTimeResponse
 */
export type GiveAgentTimeResponse = Message<"tank.platform.v1.GiveAgentTimeResponse"> & {
    /**
     * @generated from field: tank.platform.v1.WorkspaceAgentTime agent_time = 1;
     */
    agentTime?: WorkspaceAgentTime;
};
/**
 * Describes the message tank.platform.v1.GiveAgentTimeResponse.
 * Use `create(GiveAgentTimeResponseSchema)` to create a new message.
 */
export declare const GiveAgentTimeResponseSchema: GenMessage<GiveAgentTimeResponse>;
/**
 * SetWorkspaceMarkup adds a row to a workspace's markup schedule: from effective_from
 * (empty is now) its agent usage is priced at markup times raw cost. Rows are added and
 * never edited, so usage before the date keeps the rate it was priced at. markup must be
 * at least 1 and at most 10. Recorded as workspace.markup.changed.
 *
 * @generated from message tank.platform.v1.SetWorkspaceMarkupRequest
 */
export type SetWorkspaceMarkupRequest = Message<"tank.platform.v1.SetWorkspaceMarkupRequest"> & {
    /**
     * @generated from field: string workspace_id = 1;
     */
    workspaceId: string;
    /**
     * @generated from field: double markup = 2;
     */
    markup: number;
    /**
     * @generated from field: google.protobuf.Timestamp effective_from = 3;
     */
    effectiveFrom?: Timestamp;
    /**
     * kept in the schedule and the audit log
     *
     * @generated from field: string reason = 4;
     */
    reason: string;
};
/**
 * Describes the message tank.platform.v1.SetWorkspaceMarkupRequest.
 * Use `create(SetWorkspaceMarkupRequestSchema)` to create a new message.
 */
export declare const SetWorkspaceMarkupRequestSchema: GenMessage<SetWorkspaceMarkupRequest>;
/**
 * @generated from message tank.platform.v1.SetWorkspaceMarkupResponse
 */
export type SetWorkspaceMarkupResponse = Message<"tank.platform.v1.SetWorkspaceMarkupResponse"> & {
    /**
     * newest first
     *
     * @generated from field: repeated tank.platform.v1.MarkupChange markup_history = 1;
     */
    markupHistory: MarkupChange[];
    /**
     * the rate in force now
     *
     * @generated from field: double markup = 2;
     */
    markup: number;
};
/**
 * Describes the message tank.platform.v1.SetWorkspaceMarkupResponse.
 * Use `create(SetWorkspaceMarkupResponseSchema)` to create a new message.
 */
export declare const SetWorkspaceMarkupResponseSchema: GenMessage<SetWorkspaceMarkupResponse>;
/**
 * SetWorkspaceClaude5Cap sets or clears a workspace's monthly cap on Claude 5 spend, in
 * cents of raw model cost (see Claude5Spend). capped false clears it (no cap). Recorded
 * as workspace.claude5_cap.changed.
 *
 * @generated from message tank.platform.v1.SetWorkspaceClaude5CapRequest
 */
export type SetWorkspaceClaude5CapRequest = Message<"tank.platform.v1.SetWorkspaceClaude5CapRequest"> & {
    /**
     * @generated from field: string workspace_id = 1;
     */
    workspaceId: string;
    /**
     * @generated from field: bool capped = 2;
     */
    capped: boolean;
    /**
     * > 0 when capped
     *
     * @generated from field: int64 cap_cents = 3;
     */
    capCents: bigint;
    /**
     * kept in the audit log
     *
     * @generated from field: string reason = 4;
     */
    reason: string;
};
/**
 * Describes the message tank.platform.v1.SetWorkspaceClaude5CapRequest.
 * Use `create(SetWorkspaceClaude5CapRequestSchema)` to create a new message.
 */
export declare const SetWorkspaceClaude5CapRequestSchema: GenMessage<SetWorkspaceClaude5CapRequest>;
/**
 * @generated from message tank.platform.v1.SetWorkspaceClaude5CapResponse
 */
export type SetWorkspaceClaude5CapResponse = Message<"tank.platform.v1.SetWorkspaceClaude5CapResponse"> & {
    /**
     * @generated from field: tank.platform.v1.Claude5Spend claude5 = 1;
     */
    claude5?: Claude5Spend;
};
/**
 * Describes the message tank.platform.v1.SetWorkspaceClaude5CapResponse.
 * Use `create(SetWorkspaceClaude5CapResponseSchema)` to create a new message.
 */
export declare const SetWorkspaceClaude5CapResponseSchema: GenMessage<SetWorkspaceClaude5CapResponse>;
/**
 * CreateWorkspace makes a workspace owned by the calling super admin (Robby, 2026-11-12:
 * workspaces he uses himself, made from the console rather than tankctl). It is made
 * exactly as the app makes one (its owner and #general), then given its plan (premium
 * provisions its agent, as SetWorkspacePlan does) and, when asked, marked no charge.
 * A premium workspace made here pays no subscription, so unless it is no charge its fee
 * is waived and it has no agent time until some is given (agent_time_cents) or bought.
 * Recorded as operator.workspace.created in the new workspace's log and the platform's.
 * A slug already in use is ALREADY_EXISTS.
 *
 * @generated from message tank.platform.v1.CreateWorkspaceRequest
 */
export type CreateWorkspaceRequest = Message<"tank.platform.v1.CreateWorkspaceRequest"> & {
    /**
     * @generated from field: string name = 1;
     */
    name: string;
    /**
     * empty makes one from the name
     *
     * @generated from field: string slug = 2;
     */
    slug: string;
    /**
     * free | premium; empty is free
     *
     * @generated from field: string plan = 3;
     */
    plan: string;
    /**
     * as SetWorkspaceNoCharge
     *
     * @generated from field: bool no_charge = 4;
     */
    noCharge: boolean;
    /**
     * agent time given at the start, as GiveAgentTime; 0 gives none
     *
     * @generated from field: int64 agent_time_cents = 5;
     */
    agentTimeCents: bigint;
};
/**
 * Describes the message tank.platform.v1.CreateWorkspaceRequest.
 * Use `create(CreateWorkspaceRequestSchema)` to create a new message.
 */
export declare const CreateWorkspaceRequestSchema: GenMessage<CreateWorkspaceRequest>;
/**
 * @generated from message tank.platform.v1.CreateWorkspaceResponse
 */
export type CreateWorkspaceResponse = Message<"tank.platform.v1.CreateWorkspaceResponse"> & {
    /**
     * @generated from field: tank.platform.v1.WorkspaceRow workspace = 1;
     */
    workspace?: WorkspaceRow;
};
/**
 * Describes the message tank.platform.v1.CreateWorkspaceResponse.
 * Use `create(CreateWorkspaceResponseSchema)` to create a new message.
 */
export declare const CreateWorkspaceResponseSchema: GenMessage<CreateWorkspaceResponse>;
/**
 * Benchmarks (Robby, 2026-11-29): how long a task takes from the ask until a person can
 * see it, how often it finishes, and what it costs TANK against what TANK bills for it.
 * Every figure is the server's; the console draws what it is handed.
 *
 * A task is a tasks row from the day tasks began (tasks_from). Before that there were no
 * task rows, so a thread's runs are taken as one task: from its first run to its last
 * run's ending, a later run in the thread being rework. methods says which period was
 * counted which way.
 *
 * @generated from message tank.platform.v1.GetBenchmarksRequest
 */
export type GetBenchmarksRequest = Message<"tank.platform.v1.GetBenchmarksRequest"> & {
    /**
     * back from now; 0 is everything recorded
     *
     * @generated from field: int32 days = 1;
     */
    days: number;
    /**
     * one workspace; empty is every workspace
     *
     * @generated from field: string workspace_id = 2;
     */
    workspaceId: string;
};
/**
 * Describes the message tank.platform.v1.GetBenchmarksRequest.
 * Use `create(GetBenchmarksRequestSchema)` to create a new message.
 */
export declare const GetBenchmarksRequestSchema: GenMessage<GetBenchmarksRequest>;
/**
 * BenchmarkGroup is one slice of tasks: the whole range, a day, a size or a workspace.
 * A task falls in the day it was asked for.
 *
 * @generated from message tank.platform.v1.BenchmarkGroup
 */
export type BenchmarkGroup = Message<"tank.platform.v1.BenchmarkGroup"> & {
    /**
     * "all", a day (YYYY-MM-DD), a size, or a workspace id
     *
     * @generated from field: string key = 1;
     */
    key: string;
    /**
     * a workspace's name; empty otherwise
     *
     * @generated from field: string name = 2;
     */
    name: string;
    /**
     * "tasks", "runs", or "mixed" when the slice spans both
     *
     * @generated from field: string method = 3;
     */
    method: string;
    /**
     * @generated from field: int32 tasks = 4;
     */
    tasks: number;
    /**
     * done, ready to check or waiting on a deploy
     *
     * @generated from field: int32 finished = 5;
     */
    finished: number;
    /**
     * stuck, failed, or stopped by the system
     *
     * @generated from field: int32 not_finished = 6;
     */
    notFinished: number;
    /**
     * stopped by a person; outside the rate
     *
     * @generated from field: int32 cancelled = 7;
     */
    cancelled: number;
    /**
     * still queued, working or waiting on a person
     *
     * @generated from field: int32 open = 8;
     */
    open: number;
    /**
     * finished in one run with nothing sent back
     *
     * @generated from field: int32 first_try = 9;
     */
    firstTry: number;
    /**
     * finished / (finished + not_finished)
     *
     * @generated from field: double success_rate = 10;
     */
    successRate: number;
    /**
     * first_try / finished
     *
     * @generated from field: double first_try_rate = 11;
     */
    firstTryRate: number;
    /**
     * finished tasks whose ready moment is known
     *
     * @generated from field: int32 timed = 12;
     */
    timed: number;
    /**
     * ask to ready, over timed
     *
     * @generated from field: double duration_median_s = 13;
     */
    durationMedianS: number;
    /**
     * @generated from field: double duration_p90_s = 14;
     */
    durationP90S: number;
    /**
     * false for a day before model cost was recorded
     *
     * @generated from field: bool cost_recorded = 15;
     */
    costRecorded: boolean;
    /**
     * model calls at provider cost
     *
     * @generated from field: double model_usd = 16;
     */
    modelUsd: number;
    /**
     * estimate: run time at sandbox_hour_usd
     *
     * @generated from field: double sandbox_usd = 17;
     */
    sandboxUsd: number;
    /**
     * warm sandboxes the task's runs claimed
     *
     * @generated from field: double warm_usd = 18;
     */
    warmUsd: number;
    /**
     * model + sandbox + warm: what the tasks cost TANK
     *
     * @generated from field: double cost_usd = 19;
     */
    costUsd: number;
    /**
     * model cost at each workspace's markup (what Spend shows)
     *
     * @generated from field: double priced_usd = 20;
     */
    pricedUsd: number;
    /**
     * priced, only where the workspace pays for agent time
     *
     * @generated from field: double billed_usd = 21;
     */
    billedUsd: number;
    /**
     * billed - cost
     *
     * @generated from field: double margin_usd = 22;
     */
    marginUsd: number;
    /**
     * per task, over tasks with cost recorded
     *
     * @generated from field: double cost_median_usd = 23;
     */
    costMedianUsd: number;
    /**
     * @generated from field: double cost_p90_usd = 24;
     */
    costP90Usd: number;
    /**
     * @generated from field: double billed_median_usd = 25;
     */
    billedMedianUsd: number;
    /**
     * @generated from field: double billed_p90_usd = 26;
     */
    billedP90Usd: number;
};
/**
 * Describes the message tank.platform.v1.BenchmarkGroup.
 * Use `create(BenchmarkGroupSchema)` to create a new message.
 */
export declare const BenchmarkGroupSchema: GenMessage<BenchmarkGroup>;
/**
 * BenchmarkStage is how long after the ask a milestone was reached, over the tasks where
 * it was recorded: acked, first_reply, sandbox_ready, first_edit, pull_request,
 * checks_green, live.
 *
 * @generated from message tank.platform.v1.BenchmarkStage
 */
export type BenchmarkStage = Message<"tank.platform.v1.BenchmarkStage"> & {
    /**
     * @generated from field: string key = 1;
     */
    key: string;
    /**
     * @generated from field: int32 tasks = 2;
     */
    tasks: number;
    /**
     * @generated from field: double median_s = 3;
     */
    medianS: number;
    /**
     * @generated from field: double p90_s = 4;
     */
    p90S: number;
    /**
     * the first time this milestone was ever recorded
     *
     * @generated from field: google.protobuf.Timestamp recorded_from = 5;
     */
    recordedFrom?: Timestamp;
};
/**
 * Describes the message tank.platform.v1.BenchmarkStage.
 * Use `create(BenchmarkStageSchema)` to create a new message.
 */
export declare const BenchmarkStageSchema: GenMessage<BenchmarkStage>;
/**
 * BenchmarkLine is a cost that belongs to no one task: the control plane's own model calls,
 * runs that are not a person's task, warm sandboxes nobody claimed, TANK checks.
 *
 * @generated from message tank.platform.v1.BenchmarkLine
 */
export type BenchmarkLine = Message<"tank.platform.v1.BenchmarkLine"> & {
    /**
     * control_calls, other_runs, warm_unclaimed, checks
     *
     * @generated from field: string key = 1;
     */
    key: string;
    /**
     * @generated from field: double usd = 2;
     */
    usd: number;
    /**
     * false: no dollar figure is recorded for it
     *
     * @generated from field: bool recorded = 3;
     */
    recorded: boolean;
    /**
     * @generated from field: bool estimate = 4;
     */
    estimate: boolean;
    /**
     * calls, runs, sandboxes or checks
     *
     * @generated from field: int32 count = 5;
     */
    count: number;
    /**
     * runner or sandbox hours, where it has them
     *
     * @generated from field: double hours = 6;
     */
    hours: number;
    /**
     * @generated from field: google.protobuf.Timestamp recorded_from = 7;
     */
    recordedFrom?: Timestamp;
};
/**
 * Describes the message tank.platform.v1.BenchmarkLine.
 * Use `create(BenchmarkLineSchema)` to create a new message.
 */
export declare const BenchmarkLineSchema: GenMessage<BenchmarkLine>;
/**
 * BenchmarkMethod is a stretch of the range counted one way: "runs" before tasks existed,
 * "tasks" after.
 *
 * @generated from message tank.platform.v1.BenchmarkMethod
 */
export type BenchmarkMethod = Message<"tank.platform.v1.BenchmarkMethod"> & {
    /**
     * @generated from field: string method = 1;
     */
    method: string;
    /**
     * @generated from field: google.protobuf.Timestamp from = 2;
     */
    from?: Timestamp;
    /**
     * @generated from field: google.protobuf.Timestamp to = 3;
     */
    to?: Timestamp;
};
/**
 * Describes the message tank.platform.v1.BenchmarkMethod.
 * Use `create(BenchmarkMethodSchema)` to create a new message.
 */
export declare const BenchmarkMethodSchema: GenMessage<BenchmarkMethod>;
/**
 * BenchmarkSource is one source an agent with several of them drew on over the range
 * (@tank and neural-router, 2027-01-01: "what was used for what and how many tokens and the
 * cost from each"): a model, or one of a neural-router's tiers (tool, cache, neural, frontier).
 *
 * @generated from message tank.platform.v1.BenchmarkSource
 */
export type BenchmarkSource = Message<"tank.platform.v1.BenchmarkSource"> & {
    /**
     * "tank" or "neural-router"
     *
     * @generated from field: string agent = 1;
     */
    agent: string;
    /**
     * the model, or "tool" / "cache" for a tier with none
     *
     * @generated from field: string source = 2;
     */
    source: string;
    /**
     * @tank: the run's mode ("task", "plan", "verify", ...); neural-router: tier and project type ("neural · database")
     *
     * @generated from field: string used_for = 3;
     */
    usedFor: string;
    /**
     * runs for a model, asks for a tier
     *
     * @generated from field: int64 calls = 4;
     */
    calls: bigint;
    /**
     * cache reads and writes included
     *
     * @generated from field: int64 input_tokens = 5;
     */
    inputTokens: bigint;
    /**
     * @generated from field: int64 output_tokens = 6;
     */
    outputTokens: bigint;
    /**
     * TANK's raw cost, before markup
     *
     * @generated from field: double cost_usd = 7;
     */
    costUsd: number;
};
/**
 * Describes the message tank.platform.v1.BenchmarkSource.
 * Use `create(BenchmarkSourceSchema)` to create a new message.
 */
export declare const BenchmarkSourceSchema: GenMessage<BenchmarkSource>;
/**
 * @generated from message tank.platform.v1.GetBenchmarksResponse
 */
export type GetBenchmarksResponse = Message<"tank.platform.v1.GetBenchmarksResponse"> & {
    /**
     * the range actually covered
     *
     * @generated from field: google.protobuf.Timestamp from = 1;
     */
    from?: Timestamp;
    /**
     * @generated from field: google.protobuf.Timestamp to = 2;
     */
    to?: Timestamp;
    /**
     * @generated from field: tank.platform.v1.BenchmarkGroup total = 3;
     */
    total?: BenchmarkGroup;
    /**
     * every day from the first run recorded in the range
     *
     * @generated from field: repeated tank.platform.v1.BenchmarkGroup days = 4;
     */
    days: BenchmarkGroup[];
    /**
     * tiny, single_area, multi_area, assist, other
     *
     * @generated from field: repeated tank.platform.v1.BenchmarkGroup sizes = 5;
     */
    sizes: BenchmarkGroup[];
    /**
     * most tasks first, at most 100
     *
     * @generated from field: repeated tank.platform.v1.BenchmarkGroup workspaces = 6;
     */
    workspaces: BenchmarkGroup[];
    /**
     * @generated from field: repeated tank.platform.v1.BenchmarkStage stages = 7;
     */
    stages: BenchmarkStage[];
    /**
     * @generated from field: repeated tank.platform.v1.BenchmarkLine platform = 8;
     */
    platform: BenchmarkLine[];
    /**
     * @generated from field: repeated tank.platform.v1.BenchmarkMethod methods = 9;
     */
    methods: BenchmarkMethod[];
    /**
     * where each series' data starts
     *
     * @generated from field: google.protobuf.Timestamp runs_from = 10;
     */
    runsFrom?: Timestamp;
    /**
     * @generated from field: google.protobuf.Timestamp tasks_from = 11;
     */
    tasksFrom?: Timestamp;
    /**
     * @generated from field: google.protobuf.Timestamp cost_from = 12;
     */
    costFrom?: Timestamp;
    /**
     * @generated from field: google.protobuf.Timestamp stages_from = 13;
     */
    stagesFrom?: Timestamp;
    /**
     * @generated from field: google.protobuf.Timestamp warm_from = 14;
     */
    warmFrom?: Timestamp;
    /**
     * @generated from field: google.protobuf.Timestamp checks_from = 15;
     */
    checksFrom?: Timestamp;
    /**
     * the hourly basis of sandbox_usd
     *
     * @generated from field: double sandbox_hour_usd = 16;
     */
    sandboxHourUsd: number;
    /**
     * debited from prepaid agent time in charged_months
     *
     * @generated from field: double charged_usd = 17;
     */
    chargedUsd: number;
    /**
     * YYYY-MM, every month the range touches
     *
     * @generated from field: repeated string charged_months = 18;
     */
    chargedMonths: string[];
    /**
     * most cost first
     *
     * @generated from field: repeated tank.platform.v1.BenchmarkSource sources = 19;
     */
    sources: BenchmarkSource[];
};
/**
 * Describes the message tank.platform.v1.GetBenchmarksResponse.
 * Use `create(GetBenchmarksResponseSchema)` to create a new message.
 */
export declare const GetBenchmarksResponseSchema: GenMessage<GetBenchmarksResponse>;
/**
 * Head-to-head benchmarks (Robby, 2027-01-01): every night a small, a medium and a large task,
 * picked at random and different each night, are solved separately by Neural, a neural-router,
 * @tank and Claude Opus 5.5, and each answer is graded against the task's reference. The
 * console shows correctness, cost, time to output and tokens side by side; @tank and the
 * neural-router also say which source did what, with its tokens and cost.
 *
 * @generated from message tank.platform.v1.HeadToHeadEntry
 */
export type HeadToHeadEntry = Message<"tank.platform.v1.HeadToHeadEntry"> & {
    /**
     * "neural", "neural-router", "tank" or "claude-opus-5-5"
     *
     * @generated from field: string contestant = 1;
     */
    contestant: string;
    /**
     * 0..1, the grader's
     *
     * @generated from field: double score = 2;
     */
    score: number;
    /**
     * score at or above the pass mark
     *
     * @generated from field: bool correct = 3;
     */
    correct: boolean;
    /**
     * the grader's one line
     *
     * @generated from field: string verdict = 4;
     */
    verdict: string;
    /**
     * ask to last token
     *
     * @generated from field: int64 duration_ms = 5;
     */
    durationMs: bigint;
    /**
     * @generated from field: int64 input_tokens = 6;
     */
    inputTokens: bigint;
    /**
     * @generated from field: int64 output_tokens = 7;
     */
    outputTokens: bigint;
    /**
     * TANK's raw cost, before markup
     *
     * @generated from field: double cost_usd = 8;
     */
    costUsd: number;
    /**
     * @tank and neural-router: what was used for what
     *
     * @generated from field: repeated tank.platform.v1.BenchmarkSource sources = 9;
     */
    sources: BenchmarkSource[];
    /**
     * the start of the answer, at most 2,000 characters
     *
     * @generated from field: string answer = 10;
     */
    answer: string;
    /**
     * set when the contestant gave no answer
     *
     * @generated from field: string error = 11;
     */
    error: string;
    /**
     * the real @tank run behind the entry; empty for one-call contestants
     *
     * @generated from field: string run_id = 12;
     */
    runId: string;
};
/**
 * Describes the message tank.platform.v1.HeadToHeadEntry.
 * Use `create(HeadToHeadEntrySchema)` to create a new message.
 */
export declare const HeadToHeadEntrySchema: GenMessage<HeadToHeadEntry>;
/**
 * @generated from message tank.platform.v1.HeadToHeadTask
 */
export type HeadToHeadTask = Message<"tank.platform.v1.HeadToHeadTask"> & {
    /**
     * @generated from field: string id = 1;
     */
    id: string;
    /**
     * "small", "medium" or "large"
     *
     * @generated from field: string size = 2;
     */
    size: string;
    /**
     * the task's family: "calculation", "lookup", "code", ...
     *
     * @generated from field: string kind = 3;
     */
    kind: string;
    /**
     * @generated from field: string title = 4;
     */
    title: string;
    /**
     * @generated from field: string prompt = 5;
     */
    prompt: string;
    /**
     * one per contestant, in the run's contestant order
     *
     * @generated from field: repeated tank.platform.v1.HeadToHeadEntry entries = 6;
     */
    entries: HeadToHeadEntry[];
};
/**
 * Describes the message tank.platform.v1.HeadToHeadTask.
 * Use `create(HeadToHeadTaskSchema)` to create a new message.
 */
export declare const HeadToHeadTaskSchema: GenMessage<HeadToHeadTask>;
/**
 * HeadToHeadTotal is one contestant over a run, or over the runs a list covers.
 *
 * @generated from message tank.platform.v1.HeadToHeadTotal
 */
export type HeadToHeadTotal = Message<"tank.platform.v1.HeadToHeadTotal"> & {
    /**
     * @generated from field: string contestant = 1;
     */
    contestant: string;
    /**
     * @generated from field: int32 tasks = 2;
     */
    tasks: number;
    /**
     * @generated from field: int32 correct = 3;
     */
    correct: number;
    /**
     * @generated from field: double mean_score = 4;
     */
    meanScore: number;
    /**
     * summed over the tasks
     *
     * @generated from field: int64 duration_ms = 5;
     */
    durationMs: bigint;
    /**
     * @generated from field: int64 input_tokens = 6;
     */
    inputTokens: bigint;
    /**
     * @generated from field: int64 output_tokens = 7;
     */
    outputTokens: bigint;
    /**
     * @generated from field: double cost_usd = 8;
     */
    costUsd: number;
};
/**
 * Describes the message tank.platform.v1.HeadToHeadTotal.
 * Use `create(HeadToHeadTotalSchema)` to create a new message.
 */
export declare const HeadToHeadTotalSchema: GenMessage<HeadToHeadTotal>;
/**
 * @generated from message tank.platform.v1.HeadToHeadRun
 */
export type HeadToHeadRun = Message<"tank.platform.v1.HeadToHeadRun"> & {
    /**
     * @generated from field: string id = 1;
     */
    id: string;
    /**
     * @generated from field: google.protobuf.Timestamp started_at = 2;
     */
    startedAt?: Timestamp;
    /**
     * unset while running
     *
     * @generated from field: google.protobuf.Timestamp finished_at = 3;
     */
    finishedAt?: Timestamp;
    /**
     * "queued", "running", "done" or "failed"
     *
     * @generated from field: string state = 4;
     */
    state: string;
    /**
     * "nightly" or "manual"
     *
     * @generated from field: string trigger = 5;
     */
    trigger: string;
    /**
     * @generated from field: string error = 6;
     */
    error: string;
    /**
     * @generated from field: repeated string contestants = 7;
     */
    contestants: string[];
    /**
     * only in GetHeadToHeadRun
     *
     * @generated from field: repeated tank.platform.v1.HeadToHeadTask tasks = 8;
     */
    tasks: HeadToHeadTask[];
    /**
     * @generated from field: repeated tank.platform.v1.HeadToHeadTotal totals = 9;
     */
    totals: HeadToHeadTotal[];
};
/**
 * Describes the message tank.platform.v1.HeadToHeadRun.
 * Use `create(HeadToHeadRunSchema)` to create a new message.
 */
export declare const HeadToHeadRunSchema: GenMessage<HeadToHeadRun>;
/**
 * @generated from message tank.platform.v1.ListHeadToHeadRunsRequest
 */
export type ListHeadToHeadRunsRequest = Message<"tank.platform.v1.ListHeadToHeadRunsRequest"> & {
    /**
     * @generated from field: int32 limit = 1;
     */
    limit: number;
};
/**
 * Describes the message tank.platform.v1.ListHeadToHeadRunsRequest.
 * Use `create(ListHeadToHeadRunsRequestSchema)` to create a new message.
 */
export declare const ListHeadToHeadRunsRequestSchema: GenMessage<ListHeadToHeadRunsRequest>;
/**
 * @generated from message tank.platform.v1.ListHeadToHeadRunsResponse
 */
export type ListHeadToHeadRunsResponse = Message<"tank.platform.v1.ListHeadToHeadRunsResponse"> & {
    /**
     * newest first
     *
     * @generated from field: repeated tank.platform.v1.HeadToHeadRun runs = 1;
     */
    runs: HeadToHeadRun[];
    /**
     * every finished run listed, per contestant
     *
     * @generated from field: repeated tank.platform.v1.HeadToHeadTotal totals = 2;
     */
    totals: HeadToHeadTotal[];
};
/**
 * Describes the message tank.platform.v1.ListHeadToHeadRunsResponse.
 * Use `create(ListHeadToHeadRunsResponseSchema)` to create a new message.
 */
export declare const ListHeadToHeadRunsResponseSchema: GenMessage<ListHeadToHeadRunsResponse>;
/**
 * @generated from message tank.platform.v1.GetHeadToHeadRunRequest
 */
export type GetHeadToHeadRunRequest = Message<"tank.platform.v1.GetHeadToHeadRunRequest"> & {
    /**
     * @generated from field: string id = 1;
     */
    id: string;
};
/**
 * Describes the message tank.platform.v1.GetHeadToHeadRunRequest.
 * Use `create(GetHeadToHeadRunRequestSchema)` to create a new message.
 */
export declare const GetHeadToHeadRunRequestSchema: GenMessage<GetHeadToHeadRunRequest>;
/**
 * @generated from message tank.platform.v1.GetHeadToHeadRunResponse
 */
export type GetHeadToHeadRunResponse = Message<"tank.platform.v1.GetHeadToHeadRunResponse"> & {
    /**
     * @generated from field: tank.platform.v1.HeadToHeadRun run = 1;
     */
    run?: HeadToHeadRun;
};
/**
 * Describes the message tank.platform.v1.GetHeadToHeadRunResponse.
 * Use `create(GetHeadToHeadRunResponseSchema)` to create a new message.
 */
export declare const GetHeadToHeadRunResponseSchema: GenMessage<GetHeadToHeadRunResponse>;
/**
 * @generated from message tank.platform.v1.StartHeadToHeadRunRequest
 */
export type StartHeadToHeadRunRequest = Message<"tank.platform.v1.StartHeadToHeadRunRequest"> & {};
/**
 * Describes the message tank.platform.v1.StartHeadToHeadRunRequest.
 * Use `create(StartHeadToHeadRunRequestSchema)` to create a new message.
 */
export declare const StartHeadToHeadRunRequestSchema: GenMessage<StartHeadToHeadRunRequest>;
/**
 * @generated from message tank.platform.v1.StartHeadToHeadRunResponse
 */
export type StartHeadToHeadRunResponse = Message<"tank.platform.v1.StartHeadToHeadRunResponse"> & {
    /**
     * @generated from field: tank.platform.v1.HeadToHeadRun run = 1;
     */
    run?: HeadToHeadRun;
};
/**
 * Describes the message tank.platform.v1.StartHeadToHeadRunResponse.
 * Use `create(StartHeadToHeadRunResponseSchema)` to create a new message.
 */
export declare const StartHeadToHeadRunResponseSchema: GenMessage<StartHeadToHeadRunResponse>;
/**
 * Workspace performance (Robby, 2026-12-03): what every workspace's agents and people
 * did today, in the last 7 days and in the last 30 days. Every figure is the server's;
 * the console draws what it is handed and formats durations, nothing more.
 *
 * "Today" is the viewer's day: the request names the browser's IANA time zone and the
 * server cuts the day there. The 7 and 30 day windows roll back from now.
 *
 * @generated from message tank.platform.v1.GetWorkspacePerformanceRequest
 */
export type GetWorkspacePerformanceRequest = Message<"tank.platform.v1.GetWorkspacePerformanceRequest"> & {
    /**
     * IANA name, e.g. "America/Denver"; empty is UTC; unknown is INVALID_ARGUMENT
     *
     * @generated from field: string time_zone = 1;
     */
    timeZone: string;
};
/**
 * Describes the message tank.platform.v1.GetWorkspacePerformanceRequest.
 * Use `create(GetWorkspacePerformanceRequestSchema)` to create a new message.
 */
export declare const GetWorkspacePerformanceRequestSchema: GenMessage<GetWorkspacePerformanceRequest>;
/**
 * PerformanceWindow is one stretch of time for one workspace (or for all of them).
 * A task is a thread with at least one run a person is behind that started in the window;
 * a task's outcome is its last such run's. A median with nothing under it is unset, never 0.
 *
 * @generated from message tank.platform.v1.PerformanceWindow
 */
export type PerformanceWindow = Message<"tank.platform.v1.PerformanceWindow"> & {
    /**
     * @generated from field: google.protobuf.Timestamp from = 1;
     */
    from?: Timestamp;
    /**
     * @generated from field: google.protobuf.Timestamp to = 2;
     */
    to?: Timestamp;
    /**
     * distinct people who wrote a message
     *
     * @generated from field: int32 people_active = 3;
     */
    peopleActive: number;
    /**
     * @generated from field: int32 tasks = 4;
     */
    tasks: number;
    /**
     * last run done
     *
     * @generated from field: int32 tasks_finished = 5;
     */
    tasksFinished: number;
    /**
     * finished, and that run was the only one
     *
     * @generated from field: int32 tasks_finished_one_run = 6;
     */
    tasksFinishedOneRun: number;
    /**
     * last run failed
     *
     * @generated from field: int32 tasks_failed = 7;
     */
    tasksFailed: number;
    /**
     * last run is waiting on a person now
     *
     * @generated from field: int32 tasks_waiting = 8;
     */
    tasksWaiting: number;
    /**
     * finished within 60 seconds of the ask
     *
     * @generated from field: int32 tasks_under_minute = 9;
     */
    tasksUnderMinute: number;
    /**
     * @generated from field: int32 runs = 10;
     */
    runs: number;
    /**
     * @generated from field: int32 runs_failed = 11;
     */
    runsFailed: number;
    /**
     * ask to first reply
     *
     * @generated from field: optional double first_reply_median_s = 12;
     */
    firstReplyMedianS?: number;
    /**
     * @generated from field: optional double first_reply_p90_s = 13;
     */
    firstReplyP90S?: number;
    /**
     * runs the two figures above are over
     *
     * @generated from field: int32 first_reply_runs = 14;
     */
    firstReplyRuns: number;
    /**
     * of those, runs whose ask time was recorded (the rest count from the run's start)
     *
     * @generated from field: int32 first_reply_asked_runs = 15;
     */
    firstReplyAskedRuns: number;
    /**
     * ask to live
     *
     * @generated from field: optional double start_to_live_median_s = 16;
     */
    startToLiveMedianS?: number;
    /**
     * @generated from field: int32 start_to_live_runs = 17;
     */
    startToLiveRuns: number;
    /**
     * pull request pushed to its checks green
     *
     * @generated from field: optional double pr_to_green_median_s = 18;
     */
    prToGreenMedianS?: number;
    /**
     * @generated from field: int32 pr_to_green_runs = 19;
     */
    prToGreenRuns: number;
    /**
     * @generated from field: optional double merged_to_live_median_s = 20;
     */
    mergedToLiveMedianS?: number;
    /**
     * @generated from field: int32 merged_to_live_runs = 21;
     */
    mergedToLiveRuns: number;
    /**
     * an approval asked for to its decision, over approvals decided in the window
     *
     * @generated from field: optional double approval_wait_median_s = 22;
     */
    approvalWaitMedianS?: number;
    /**
     * @generated from field: int32 approvals_decided = 23;
     */
    approvalsDecided: number;
    /**
     * model calls at provider cost
     *
     * @generated from field: double spend_usd = 24;
     */
    spendUsd: number;
    /**
     * of that, on runs that ended failed
     *
     * @generated from field: double failed_spend_usd = 25;
     */
    failedSpendUsd: number;
    /**
     * The bar: first try, and something to look at within 60 seconds. Counted by the control
     * plane, one row per ask (agent.task_bar); an ask is the run that answered a person's
     * message and the runs that carried it on. Asks still running are counted apart and are
     * in none of the other figures.
     *
     * asks judged
     *
     * @generated from field: int32 bar_tasks = 26;
     */
    barTasks: number;
    /**
     * asks still running or waiting, not judged yet
     *
     * @generated from field: int32 bar_open = 27;
     */
    barOpen: number;
    /**
     * reached their end state with nothing failed, retried, corrected or red on the record
     *
     * @generated from field: int32 bar_first_try = 28;
     */
    barFirstTry: number;
    /**
     * the person had something to look at within 60 seconds of the ask
     *
     * @generated from field: int32 bar_under_minute = 29;
     */
    barUnderMinute: number;
    /**
     * both
     *
     * @generated from field: int32 bar_met = 30;
     */
    barMet: number;
    /**
     * ask to the first preview, pull request or answer
     *
     * @generated from field: optional double seen_median_s = 31;
     */
    seenMedianS?: number;
    /**
     * @generated from field: optional double seen_p90_s = 32;
     */
    seenP90S?: number;
    /**
     * asks the two figures above are over
     *
     * @generated from field: int32 seen_tasks = 33;
     */
    seenTasks: number;
    /**
     * asks that missed the bar by cause, most first
     *
     * @generated from field: repeated tank.platform.v1.BarMiss bar_misses = 34;
     */
    barMisses: BarMiss[];
};
/**
 * Describes the message tank.platform.v1.PerformanceWindow.
 * Use `create(PerformanceWindowSchema)` to create a new message.
 */
export declare const PerformanceWindowSchema: GenMessage<PerformanceWindow>;
/**
 * BarMiss is the asks of a window that missed the bar for one cause.
 *
 * @generated from message tank.platform.v1.BarMiss
 */
export type BarMiss = Message<"tank.platform.v1.BarMiss"> & {
    /**
     * one of the control plane's closed list, e.g. "checks_red"
     *
     * @generated from field: string cause = 1;
     */
    cause: string;
    /**
     * tank | person
     *
     * @generated from field: string owner = 2;
     */
    owner: string;
    /**
     * @generated from field: int32 tasks = 3;
     */
    tasks: number;
    /**
     * the newest of them, at most ten
     *
     * @generated from field: repeated tank.platform.v1.BarTask examples = 4;
     */
    examples: BarTask[];
};
/**
 * Describes the message tank.platform.v1.BarMiss.
 * Use `create(BarMissSchema)` to create a new message.
 */
export declare const BarMissSchema: GenMessage<BarMiss>;
/**
 * BarTask names one ask so the console can link to its thread. No words of it.
 *
 * @generated from message tank.platform.v1.BarTask
 */
export type BarTask = Message<"tank.platform.v1.BarTask"> & {
    /**
     * @generated from field: string ask_run_id = 1;
     */
    askRunId: string;
    /**
     * @generated from field: string workspace_id = 2;
     */
    workspaceId: string;
    /**
     * @generated from field: string workspace_slug = 3;
     */
    workspaceSlug: string;
    /**
     * @generated from field: string channel_id = 4;
     */
    channelId: string;
    /**
     * @generated from field: string thread_root_id = 5;
     */
    threadRootId: string;
    /**
     * @generated from field: google.protobuf.Timestamp asked_at = 6;
     */
    askedAt?: Timestamp;
    /**
     * @generated from field: optional double seen_s = 7;
     */
    seenS?: number;
};
/**
 * Describes the message tank.platform.v1.BarTask.
 * Use `create(BarTaskSchema)` to create a new message.
 */
export declare const BarTaskSchema: GenMessage<BarTask>;
/**
 * WorkspacePerformance is one workspace's three windows. In totals the identity fields
 * are empty and each window is counted across every workspace (medians over all the runs,
 * not a median of medians; a person active in two workspaces is one person).
 *
 * @generated from message tank.platform.v1.WorkspacePerformance
 */
export type WorkspacePerformance = Message<"tank.platform.v1.WorkspacePerformance"> & {
    /**
     * @generated from field: string workspace_id = 1;
     */
    workspaceId: string;
    /**
     * @generated from field: string slug = 2;
     */
    slug: string;
    /**
     * @generated from field: string name = 3;
     */
    name: string;
    /**
     * venture | agenture | service | environment
     *
     * @generated from field: string kind = 4;
     */
    kind: string;
    /**
     * @generated from field: string plan = 5;
     */
    plan: string;
    /**
     * @generated from field: tank.platform.v1.PerformanceWindow today = 6;
     */
    today?: PerformanceWindow;
    /**
     * the last 7 days
     *
     * @generated from field: tank.platform.v1.PerformanceWindow week = 7;
     */
    week?: PerformanceWindow;
    /**
     * the last 30 days
     *
     * @generated from field: tank.platform.v1.PerformanceWindow month = 8;
     */
    month?: PerformanceWindow;
};
/**
 * Describes the message tank.platform.v1.WorkspacePerformance.
 * Use `create(WorkspacePerformanceSchema)` to create a new message.
 */
export declare const WorkspacePerformanceSchema: GenMessage<WorkspacePerformance>;
/**
 * @generated from message tank.platform.v1.GetWorkspacePerformanceResponse
 */
export type GetWorkspacePerformanceResponse = Message<"tank.platform.v1.GetWorkspacePerformanceResponse"> & {
    /**
     * every workspace with a run, spend or a person's message in the last 30 days; most tasks today first, then most in 7 days
     *
     * @generated from field: repeated tank.platform.v1.WorkspacePerformance workspaces = 1;
     */
    workspaces: WorkspacePerformance[];
    /**
     * @generated from field: tank.platform.v1.WorkspacePerformance totals = 2;
     */
    totals?: WorkspacePerformance;
    /**
     * the zone today was cut in
     *
     * @generated from field: string time_zone = 3;
     */
    timeZone: string;
    /**
     * @generated from field: google.protobuf.Timestamp as_of = 4;
     */
    asOf?: Timestamp;
};
/**
 * Describes the message tank.platform.v1.GetWorkspacePerformanceResponse.
 * Use `create(GetWorkspacePerformanceResponseSchema)` to create a new message.
 */
export declare const GetWorkspacePerformanceResponseSchema: GenMessage<GetWorkspacePerformanceResponse>;
/**
 * Margin Radar (Robby, 2026-12-05): one row per workspace of what its agents cost TANK, what
 * the workspace was charged, and whether it is worth keeping an eye on. Super admins only,
 * figures only (no message, title or file), across every workspace. Every figure is the
 * server's. Values read from before the run facts were captured are estimates; a row says
 * how many of its runs those are in estimated_runs.
 *
 * @generated from message tank.platform.v1.GetRadarRequest
 */
export type GetRadarRequest = Message<"tank.platform.v1.GetRadarRequest"> & {
    /**
     * customer | trial | internal | test | unclassified; empty is all but test
     *
     * @generated from field: repeated string segments = 1;
     */
    segments: string[];
    /**
     * 7 or 30; 0 is 7. The prior window of the same length is what a jump is judged against
     *
     * @generated from field: int32 window_days = 2;
     */
    windowDays: number;
    /**
     * rebuild the rollups first instead of reading the daily ones
     *
     * @generated from field: bool refresh = 3;
     */
    refresh: boolean;
};
/**
 * Describes the message tank.platform.v1.GetRadarRequest.
 * Use `create(GetRadarRequestSchema)` to create a new message.
 */
export declare const GetRadarRequestSchema: GenMessage<GetRadarRequest>;
/**
 * @generated from message tank.platform.v1.RadarModelTokens
 */
export type RadarModelTokens = Message<"tank.platform.v1.RadarModelTokens"> & {
    /**
     * @generated from field: string model = 1;
     */
    model: string;
    /**
     * @generated from field: int64 input_tokens = 2;
     */
    inputTokens: bigint;
    /**
     * @generated from field: int64 output_tokens = 3;
     */
    outputTokens: bigint;
    /**
     * @generated from field: int64 cache_read_tokens = 4;
     */
    cacheReadTokens: bigint;
    /**
     * @generated from field: int64 cache_write_tokens = 5;
     */
    cacheWriteTokens: bigint;
    /**
     * @generated from field: double cost_usd = 6;
     */
    costUsd: number;
};
/**
 * Describes the message tank.platform.v1.RadarModelTokens.
 * Use `create(RadarModelTokensSchema)` to create a new message.
 */
export declare const RadarModelTokensSchema: GenMessage<RadarModelTokens>;
/**
 * @generated from message tank.platform.v1.RadarRow
 */
export type RadarRow = Message<"tank.platform.v1.RadarRow"> & {
    /**
     * @generated from field: string workspace_id = 1;
     */
    workspaceId: string;
    /**
     * @generated from field: string slug = 2;
     */
    slug: string;
    /**
     * @generated from field: string name = 3;
     */
    name: string;
    /**
     * @generated from field: string kind = 4;
     */
    kind: string;
    /**
     * @generated from field: string plan = 5;
     */
    plan: string;
    /**
     * customer | trial | internal | test | unclassified
     *
     * @generated from field: string segment = 6;
     */
    segment: string;
    /**
     * auto | manual
     *
     * @generated from field: string segment_source = 7;
     */
    segmentSource: string;
    /**
     * @generated from field: string owner_email = 8;
     */
    ownerEmail: string;
    /**
     * @generated from field: int32 runs = 9;
     */
    runs: number;
    /**
     * @generated from field: int32 completed_runs = 10;
     */
    completedRuns: number;
    /**
     * failed, expired and abandoned
     *
     * @generated from field: int32 failed_runs = 11;
     */
    failedRuns: number;
    /**
     * @generated from field: int32 tasks = 12;
     */
    tasks: number;
    /**
     * completed over runs that reached an end; unset with none
     *
     * @generated from field: optional double success_rate = 13;
     */
    successRate?: number;
    /**
     * @generated from field: optional double runs_per_task = 14;
     */
    runsPerTask?: number;
    /**
     * @generated from field: double cost_usd = 15;
     */
    costUsd: number;
    /**
     * @generated from field: double charge_usd = 16;
     */
    chargeUsd: number;
    /**
     * @generated from field: double margin_usd = 17;
     */
    marginUsd: number;
    /**
     * unset when nothing was charged
     *
     * @generated from field: optional double margin_pct = 18;
     */
    marginPct?: number;
    /**
     * @generated from field: int64 input_tokens = 19;
     */
    inputTokens: bigint;
    /**
     * @generated from field: int64 output_tokens = 20;
     */
    outputTokens: bigint;
    /**
     * @generated from field: int64 cache_read_tokens = 21;
     */
    cacheReadTokens: bigint;
    /**
     * @generated from field: int64 cache_write_tokens = 22;
     */
    cacheWriteTokens: bigint;
    /**
     * @generated from field: repeated tank.platform.v1.RadarModelTokens models = 23;
     */
    models: RadarModelTokens[];
    /**
     * @generated from field: optional double cost_per_completed_run_usd = 24;
     */
    costPerCompletedRunUsd?: number;
    /**
     * cost of runs that failed, expired or were abandoned
     *
     * @generated from field: double sunk_cost_usd = 25;
     */
    sunkCostUsd: number;
    /**
     * @generated from field: bool prepaid = 26;
     */
    prepaid: boolean;
    /**
     * @generated from field: double credit_balance_usd = 27;
     */
    creditBalanceUsd: number;
    /**
     * charge per day over the trailing 7 days
     *
     * @generated from field: optional double burn_per_day_usd = 28;
     */
    burnPerDayUsd?: number;
    /**
     * balance over that burn; unset when not prepaid or nothing burnt
     *
     * @generated from field: optional double runway_days = 29;
     */
    runwayDays?: number;
    /**
     * @generated from field: google.protobuf.Timestamp last_run_at = 30;
     */
    lastRunAt?: Timestamp;
    /**
     * the same figure for the window before
     *
     * @generated from field: double prior_cost_usd = 31;
     */
    priorCostUsd: number;
    /**
     * @generated from field: int32 estimated_runs = 32;
     */
    estimatedRuns: number;
    /**
     * inactive_7d | spend_jump | no_credit_or_invoice | low_margin | low_runway
     *
     * @generated from field: repeated string flags = 33;
     */
    flags: string[];
    /**
     * Neural API use, from ai_usage
     *
     * @generated from field: int64 neural_input_tokens = 34;
     */
    neuralInputTokens: bigint;
    /**
     * @generated from field: int64 neural_output_tokens = 35;
     */
    neuralOutputTokens: bigint;
    /**
     * @generated from field: double neural_cost_usd = 36;
     */
    neuralCostUsd: number;
    /**
     * @generated from field: double neural_charge_usd = 37;
     */
    neuralChargeUsd: number;
    /**
     * the monthly GPU figure allocated by token share
     *
     * @generated from field: double neural_gpu_share_usd = 38;
     */
    neuralGpuShareUsd: number;
    /**
     * questions neural-router agents took (agent.router_calls)
     *
     * @generated from field: int32 router_asks = 39;
     */
    routerAsks: number;
    /**
     * of those, the ones escalated to a frontier model
     *
     * @generated from field: int32 router_frontier_asks = 40;
     */
    routerFrontierAsks: number;
    /**
     * the frontier tokens of those escalations' runs
     *
     * @generated from field: int64 router_frontier_tokens = 41;
     */
    routerFrontierTokens: bigint;
};
/**
 * Describes the message tank.platform.v1.RadarRow.
 * Use `create(RadarRowSchema)` to create a new message.
 */
export declare const RadarRowSchema: GenMessage<RadarRow>;
/**
 * @generated from message tank.platform.v1.RadarTotals
 */
export type RadarTotals = Message<"tank.platform.v1.RadarTotals"> & {
    /**
     * @generated from field: int32 runs = 1;
     */
    runs: number;
    /**
     * @generated from field: int32 completed_runs = 2;
     */
    completedRuns: number;
    /**
     * @generated from field: int32 failed_runs = 3;
     */
    failedRuns: number;
    /**
     * @generated from field: double cost_usd = 4;
     */
    costUsd: number;
    /**
     * @generated from field: double charge_usd = 5;
     */
    chargeUsd: number;
    /**
     * @generated from field: double margin_usd = 6;
     */
    marginUsd: number;
    /**
     * @generated from field: optional double margin_pct = 7;
     */
    marginPct?: number;
    /**
     * @generated from field: double sunk_cost_usd = 8;
     */
    sunkCostUsd: number;
    /**
     * @generated from field: optional double cost_per_completed_run_usd = 9;
     */
    costPerCompletedRunUsd?: number;
    /**
     * @generated from field: int64 input_tokens = 10;
     */
    inputTokens: bigint;
    /**
     * @generated from field: int64 output_tokens = 11;
     */
    outputTokens: bigint;
    /**
     * @generated from field: repeated tank.platform.v1.RadarModelTokens models = 12;
     */
    models: RadarModelTokens[];
    /**
     * @generated from field: int64 neural_tokens = 13;
     */
    neuralTokens: bigint;
    /**
     * @generated from field: double neural_cost_usd = 14;
     */
    neuralCostUsd: number;
    /**
     * @generated from field: double neural_charge_usd = 15;
     */
    neuralChargeUsd: number;
};
/**
 * Describes the message tank.platform.v1.RadarTotals.
 * Use `create(RadarTotalsSchema)` to create a new message.
 */
export declare const RadarTotalsSchema: GenMessage<RadarTotals>;
/**
 * RadarWeek is one week of the platform trend, Monday to Sunday UTC, oldest first.
 *
 * @generated from message tank.platform.v1.RadarWeek
 */
export type RadarWeek = Message<"tank.platform.v1.RadarWeek"> & {
    /**
     * @generated from field: google.protobuf.Timestamp week_start = 1;
     */
    weekStart?: Timestamp;
    /**
     * @generated from field: int32 runs = 2;
     */
    runs: number;
    /**
     * @generated from field: int32 completed_runs = 3;
     */
    completedRuns: number;
    /**
     * @generated from field: double cost_usd = 4;
     */
    costUsd: number;
    /**
     * @generated from field: double charge_usd = 5;
     */
    chargeUsd: number;
    /**
     * @generated from field: optional double cost_per_completed_run_usd = 6;
     */
    costPerCompletedRunUsd?: number;
};
/**
 * Describes the message tank.platform.v1.RadarWeek.
 * Use `create(RadarWeekSchema)` to create a new message.
 */
export declare const RadarWeekSchema: GenMessage<RadarWeek>;
/**
 * @generated from message tank.platform.v1.RadarAlert
 */
export type RadarAlert = Message<"tank.platform.v1.RadarAlert"> & {
    /**
     * @generated from field: string workspace_id = 1;
     */
    workspaceId: string;
    /**
     * @generated from field: string slug = 2;
     */
    slug: string;
    /**
     * no_credit_or_invoice | low_margin | low_runway
     *
     * @generated from field: string kind = 3;
     */
    kind: string;
    /**
     * @generated from field: string message = 4;
     */
    message: string;
    /**
     * @generated from field: google.protobuf.Timestamp fired_at = 5;
     */
    firedAt?: Timestamp;
    /**
     * unset while it still holds
     *
     * @generated from field: google.protobuf.Timestamp cleared_at = 6;
     */
    clearedAt?: Timestamp;
};
/**
 * Describes the message tank.platform.v1.RadarAlert.
 * Use `create(RadarAlertSchema)` to create a new message.
 */
export declare const RadarAlertSchema: GenMessage<RadarAlert>;
/**
 * @generated from message tank.platform.v1.GetRadarResponse
 */
export type GetRadarResponse = Message<"tank.platform.v1.GetRadarResponse"> & {
    /**
     * most cost first
     *
     * @generated from field: repeated tank.platform.v1.RadarRow rows = 1;
     */
    rows: RadarRow[];
    /**
     * over the rows shown
     *
     * @generated from field: tank.platform.v1.RadarTotals totals = 2;
     */
    totals?: RadarTotals;
    /**
     * the last 12 weeks, over the rows shown
     *
     * @generated from field: repeated tank.platform.v1.RadarWeek trend = 3;
     */
    trend: RadarWeek[];
    /**
     * those that hold now
     *
     * @generated from field: repeated tank.platform.v1.RadarAlert alerts = 4;
     */
    alerts: RadarAlert[];
    /**
     * @generated from field: int32 window_days = 5;
     */
    windowDays: number;
    /**
     * when the rollups were last built
     *
     * @generated from field: google.protobuf.Timestamp as_of = 6;
     */
    asOf?: Timestamp;
    /**
     * the operator's figure for the Neural GPUs; 0 is not set
     *
     * @generated from field: double gpu_monthly_usd = 7;
     */
    gpuMonthlyUsd: number;
    /**
     * that figure over the month's Neural tokens
     *
     * @generated from field: optional double neural_internal_per_mtok_usd = 8;
     */
    neuralInternalPerMtokUsd?: number;
};
/**
 * Describes the message tank.platform.v1.GetRadarResponse.
 * Use `create(GetRadarResponseSchema)` to create a new message.
 */
export declare const GetRadarResponseSchema: GenMessage<GetRadarResponse>;
/**
 * @generated from message tank.platform.v1.SetWorkspaceSegmentRequest
 */
export type SetWorkspaceSegmentRequest = Message<"tank.platform.v1.SetWorkspaceSegmentRequest"> & {
    /**
     * @generated from field: string workspace_id = 1;
     */
    workspaceId: string;
    /**
     * customer | trial | internal | test | unclassified
     *
     * @generated from field: string segment = 2;
     */
    segment: string;
    /**
     * kept in the audit log
     *
     * @generated from field: string reason = 3;
     */
    reason: string;
};
/**
 * Describes the message tank.platform.v1.SetWorkspaceSegmentRequest.
 * Use `create(SetWorkspaceSegmentRequestSchema)` to create a new message.
 */
export declare const SetWorkspaceSegmentRequestSchema: GenMessage<SetWorkspaceSegmentRequest>;
/**
 * @generated from message tank.platform.v1.SetWorkspaceSegmentResponse
 */
export type SetWorkspaceSegmentResponse = Message<"tank.platform.v1.SetWorkspaceSegmentResponse"> & {
    /**
     * @generated from field: string segment = 1;
     */
    segment: string;
    /**
     * manual after this
     *
     * @generated from field: string segment_source = 2;
     */
    segmentSource: string;
};
/**
 * Describes the message tank.platform.v1.SetWorkspaceSegmentResponse.
 * Use `create(SetWorkspaceSegmentResponseSchema)` to create a new message.
 */
export declare const SetWorkspaceSegmentResponseSchema: GenMessage<SetWorkspaceSegmentResponse>;
/**
 * @generated from message tank.platform.v1.SetRadarSettingsRequest
 */
export type SetRadarSettingsRequest = Message<"tank.platform.v1.SetRadarSettingsRequest"> & {
    /**
     * unset leaves it
     *
     * @generated from field: optional double neural_gpu_monthly_usd = 1;
     */
    neuralGpuMonthlyUsd?: number;
    /**
     * the thread alerts are posted in; empty turns them off
     *
     * @generated from field: optional string alert_channel_id = 2;
     */
    alertChannelId?: string;
};
/**
 * Describes the message tank.platform.v1.SetRadarSettingsRequest.
 * Use `create(SetRadarSettingsRequestSchema)` to create a new message.
 */
export declare const SetRadarSettingsRequestSchema: GenMessage<SetRadarSettingsRequest>;
/**
 * @generated from message tank.platform.v1.SetRadarSettingsResponse
 */
export type SetRadarSettingsResponse = Message<"tank.platform.v1.SetRadarSettingsResponse"> & {
    /**
     * @generated from field: double neural_gpu_monthly_usd = 1;
     */
    neuralGpuMonthlyUsd: number;
    /**
     * @generated from field: string alert_channel_id = 2;
     */
    alertChannelId: string;
};
/**
 * Describes the message tank.platform.v1.SetRadarSettingsResponse.
 * Use `create(SetRadarSettingsResponseSchema)` to create a new message.
 */
export declare const SetRadarSettingsResponseSchema: GenMessage<SetRadarSettingsResponse>;
/**
 * Gallery: the design library behind Neural and the Blueprint tools. Super-admin only;
 * the console is the only place its name appears.
 *
 * @generated from message tank.platform.v1.GallerySource
 */
export type GallerySource = Message<"tank.platform.v1.GallerySource"> & {
    /**
     * @generated from field: string key = 1;
     */
    key: string;
    /**
     * @generated from field: string title = 2;
     */
    title: string;
    /**
     * @generated from field: string author = 3;
     */
    author: string;
    /**
     * @generated from field: string license = 4;
     */
    license: string;
    /**
     * @generated from field: string url = 5;
     */
    url: string;
    /**
     * false: retrieval only, never in a Neural training set
     *
     * @generated from field: bool train_allowed = 6;
     */
    trainAllowed: boolean;
    /**
     * @generated from field: int32 documents = 7;
     */
    documents: number;
    /**
     * @generated from field: int32 passages = 8;
     */
    passages: number;
    /**
     * @generated from field: int32 images = 9;
     */
    images: number;
    /**
     * @generated from field: google.protobuf.Timestamp ingested_at = 10;
     */
    ingestedAt?: Timestamp;
    /**
     * the copy of record (sha or archive id)
     *
     * @generated from field: string revision = 11;
     */
    revision: string;
    /**
     * why train_allowed is false, licensing notes
     *
     * @generated from field: string note = 12;
     */
    note: string;
};
/**
 * Describes the message tank.platform.v1.GallerySource.
 * Use `create(GallerySourceSchema)` to create a new message.
 */
export declare const GallerySourceSchema: GenMessage<GallerySource>;
/**
 * @generated from message tank.platform.v1.GetGalleryRequest
 */
export type GetGalleryRequest = Message<"tank.platform.v1.GetGalleryRequest"> & {};
/**
 * Describes the message tank.platform.v1.GetGalleryRequest.
 * Use `create(GetGalleryRequestSchema)` to create a new message.
 */
export declare const GetGalleryRequestSchema: GenMessage<GetGalleryRequest>;
/**
 * @generated from message tank.platform.v1.GetGalleryResponse
 */
export type GetGalleryResponse = Message<"tank.platform.v1.GetGalleryResponse"> & {
    /**
     * @generated from field: repeated tank.platform.v1.GallerySource sources = 1;
     */
    sources: GallerySource[];
    /**
     * @generated from field: int32 rules_proposed = 2;
     */
    rulesProposed: number;
    /**
     * @generated from field: int32 rules_approved = 3;
     */
    rulesApproved: number;
    /**
     * @generated from field: int32 rules_rejected = 4;
     */
    rulesRejected: number;
    /**
     * @generated from field: int32 passages = 5;
     */
    passages: number;
    /**
     * @generated from field: int32 images = 6;
     */
    images: number;
    /**
     * passages with an embedding
     *
     * @generated from field: int32 embedded = 7;
     */
    embedded: number;
};
/**
 * Describes the message tank.platform.v1.GetGalleryResponse.
 * Use `create(GetGalleryResponseSchema)` to create a new message.
 */
export declare const GetGalleryResponseSchema: GenMessage<GetGalleryResponse>;
/**
 * @generated from message tank.platform.v1.ListGalleryRulesRequest
 */
export type ListGalleryRulesRequest = Message<"tank.platform.v1.ListGalleryRulesRequest"> & {
    /**
     * @generated from field: string status = 1;
     */
    status: string;
};
/**
 * Describes the message tank.platform.v1.ListGalleryRulesRequest.
 * Use `create(ListGalleryRulesRequestSchema)` to create a new message.
 */
export declare const ListGalleryRulesRequestSchema: GenMessage<ListGalleryRulesRequest>;
/**
 * @generated from message tank.platform.v1.ListGalleryRulesResponse
 */
export type ListGalleryRulesResponse = Message<"tank.platform.v1.ListGalleryRulesResponse"> & {
    /**
     * @generated from field: repeated tank.gallery.v1.Rule rules = 1;
     */
    rules: Rule[];
};
/**
 * Describes the message tank.platform.v1.ListGalleryRulesResponse.
 * Use `create(ListGalleryRulesResponseSchema)` to create a new message.
 */
export declare const ListGalleryRulesResponseSchema: GenMessage<ListGalleryRulesResponse>;
/**
 * @generated from message tank.platform.v1.ReviewGalleryRulesRequest
 */
export type ReviewGalleryRulesRequest = Message<"tank.platform.v1.ReviewGalleryRulesRequest"> & {
    /**
     * @generated from field: repeated string rule_ids = 1;
     */
    ruleIds: string[];
    /**
     * approve | reject | propose (undo)
     *
     * @generated from field: string decision = 2;
     */
    decision: string;
    /**
     * @generated from field: string note = 3;
     */
    note: string;
};
/**
 * Describes the message tank.platform.v1.ReviewGalleryRulesRequest.
 * Use `create(ReviewGalleryRulesRequestSchema)` to create a new message.
 */
export declare const ReviewGalleryRulesRequestSchema: GenMessage<ReviewGalleryRulesRequest>;
/**
 * @generated from message tank.platform.v1.ReviewGalleryRulesResponse
 */
export type ReviewGalleryRulesResponse = Message<"tank.platform.v1.ReviewGalleryRulesResponse"> & {
    /**
     * @generated from field: int32 changed = 1;
     */
    changed: number;
};
/**
 * Describes the message tank.platform.v1.ReviewGalleryRulesResponse.
 * Use `create(ReviewGalleryRulesResponseSchema)` to create a new message.
 */
export declare const ReviewGalleryRulesResponseSchema: GenMessage<ReviewGalleryRulesResponse>;
/**
 * @generated from message tank.platform.v1.SearchGalleryRequest
 */
export type SearchGalleryRequest = Message<"tank.platform.v1.SearchGalleryRequest"> & {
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
 * Describes the message tank.platform.v1.SearchGalleryRequest.
 * Use `create(SearchGalleryRequestSchema)` to create a new message.
 */
export declare const SearchGalleryRequestSchema: GenMessage<SearchGalleryRequest>;
/**
 * @generated from message tank.platform.v1.SearchGalleryResponse
 */
export type SearchGalleryResponse = Message<"tank.platform.v1.SearchGalleryResponse"> & {
    /**
     * @generated from field: tank.gallery.v1.SearchResponse result = 1;
     */
    result?: SearchResponse;
};
/**
 * Describes the message tank.platform.v1.SearchGalleryResponse.
 * Use `create(SearchGalleryResponseSchema)` to create a new message.
 */
export declare const SearchGalleryResponseSchema: GenMessage<SearchGalleryResponse>;
/**
 * @generated from service tank.platform.v1.PlatformService
 */
export declare const PlatformService: GenService<{
    /**
     * @generated from rpc tank.platform.v1.PlatformService.ListAgentures
     */
    listAgentures: {
        methodKind: "unary";
        input: typeof ListAgenturesRequestSchema;
        output: typeof ListAgenturesResponseSchema;
    };
    /**
     * @generated from rpc tank.platform.v1.PlatformService.SetAllocation
     */
    setAllocation: {
        methodKind: "unary";
        input: typeof SetAllocationRequestSchema;
        output: typeof SetAllocationResponseSchema;
    };
    /**
     * @generated from rpc tank.platform.v1.PlatformService.SetBoardSettings
     */
    setBoardSettings: {
        methodKind: "unary";
        input: typeof SetBoardSettingsRequestSchema;
        output: typeof SetBoardSettingsResponseSchema;
    };
    /**
     * @generated from rpc tank.platform.v1.PlatformService.StopRun
     */
    stopRun: {
        methodKind: "unary";
        input: typeof StopRunRequestSchema;
        output: typeof StopRunResponseSchema;
    };
    /**
     * @generated from rpc tank.platform.v1.PlatformService.ListMerges
     */
    listMerges: {
        methodKind: "unary";
        input: typeof ListMergesRequestSchema;
        output: typeof ListMergesResponseSchema;
    };
    /**
     * @generated from rpc tank.platform.v1.PlatformService.DecideMerge
     */
    decideMerge: {
        methodKind: "unary";
        input: typeof DecideMergeRequestSchema;
        output: typeof DecideMergeResponseSchema;
    };
    /**
     * @generated from rpc tank.platform.v1.PlatformService.ListDropCandidates
     */
    listDropCandidates: {
        methodKind: "unary";
        input: typeof ListDropCandidatesRequestSchema;
        output: typeof ListDropCandidatesResponseSchema;
    };
    /**
     * @generated from rpc tank.platform.v1.PlatformService.GetOverview
     */
    getOverview: {
        methodKind: "unary";
        input: typeof GetOverviewRequestSchema;
        output: typeof GetOverviewResponseSchema;
    };
    /**
     * @generated from rpc tank.platform.v1.PlatformService.SearchUsers
     */
    searchUsers: {
        methodKind: "unary";
        input: typeof SearchUsersRequestSchema;
        output: typeof SearchUsersResponseSchema;
    };
    /**
     * @generated from rpc tank.platform.v1.PlatformService.GetUser
     */
    getUser: {
        methodKind: "unary";
        input: typeof GetUserRequestSchema;
        output: typeof GetUserResponseSchema;
    };
    /**
     * @generated from rpc tank.platform.v1.PlatformService.SearchWorkspaces
     */
    searchWorkspaces: {
        methodKind: "unary";
        input: typeof SearchWorkspacesRequestSchema;
        output: typeof SearchWorkspacesResponseSchema;
    };
    /**
     * @generated from rpc tank.platform.v1.PlatformService.GetWorkspace
     */
    getWorkspace: {
        methodKind: "unary";
        input: typeof GetWorkspaceRequestSchema;
        output: typeof GetWorkspaceResponseSchema;
    };
    /**
     * @generated from rpc tank.platform.v1.PlatformService.ListSuperAdmins
     */
    listSuperAdmins: {
        methodKind: "unary";
        input: typeof ListSuperAdminsRequestSchema;
        output: typeof ListSuperAdminsResponseSchema;
    };
    /**
     * @generated from rpc tank.platform.v1.PlatformService.AddSuperAdmin
     */
    addSuperAdmin: {
        methodKind: "unary";
        input: typeof AddSuperAdminRequestSchema;
        output: typeof AddSuperAdminResponseSchema;
    };
    /**
     * @generated from rpc tank.platform.v1.PlatformService.RemoveSuperAdmin
     */
    removeSuperAdmin: {
        methodKind: "unary";
        input: typeof RemoveSuperAdminRequestSchema;
        output: typeof RemoveSuperAdminResponseSchema;
    };
    /**
     * @generated from rpc tank.platform.v1.PlatformService.GetNeural
     */
    getNeural: {
        methodKind: "unary";
        input: typeof GetNeuralRequestSchema;
        output: typeof GetNeuralResponseSchema;
    };
    /**
     * @generated from rpc tank.platform.v1.PlatformService.SetWorkspacePlan
     */
    setWorkspacePlan: {
        methodKind: "unary";
        input: typeof SetWorkspacePlanRequestSchema;
        output: typeof SetWorkspacePlanResponseSchema;
    };
    /**
     * @generated from rpc tank.platform.v1.PlatformService.SetWorkspaceAddon
     */
    setWorkspaceAddon: {
        methodKind: "unary";
        input: typeof SetWorkspaceAddonRequestSchema;
        output: typeof SetWorkspaceAddonResponseSchema;
    };
    /**
     * @generated from rpc tank.platform.v1.PlatformService.SuspendWorkspace
     */
    suspendWorkspace: {
        methodKind: "unary";
        input: typeof SuspendWorkspaceRequestSchema;
        output: typeof SuspendWorkspaceResponseSchema;
    };
    /**
     * @generated from rpc tank.platform.v1.PlatformService.SuspendUser
     */
    suspendUser: {
        methodKind: "unary";
        input: typeof SuspendUserRequestSchema;
        output: typeof SuspendUserResponseSchema;
    };
    /**
     * @generated from rpc tank.platform.v1.PlatformService.SetWorkspaceNoCharge
     */
    setWorkspaceNoCharge: {
        methodKind: "unary";
        input: typeof SetWorkspaceNoChargeRequestSchema;
        output: typeof SetWorkspaceNoChargeResponseSchema;
    };
    /**
     * @generated from rpc tank.platform.v1.PlatformService.GiveAgentTime
     */
    giveAgentTime: {
        methodKind: "unary";
        input: typeof GiveAgentTimeRequestSchema;
        output: typeof GiveAgentTimeResponseSchema;
    };
    /**
     * @generated from rpc tank.platform.v1.PlatformService.SetWorkspaceMarkup
     */
    setWorkspaceMarkup: {
        methodKind: "unary";
        input: typeof SetWorkspaceMarkupRequestSchema;
        output: typeof SetWorkspaceMarkupResponseSchema;
    };
    /**
     * @generated from rpc tank.platform.v1.PlatformService.CreateWorkspace
     */
    createWorkspace: {
        methodKind: "unary";
        input: typeof CreateWorkspaceRequestSchema;
        output: typeof CreateWorkspaceResponseSchema;
    };
    /**
     * @generated from rpc tank.platform.v1.PlatformService.SetWorkspaceClaude5Cap
     */
    setWorkspaceClaude5Cap: {
        methodKind: "unary";
        input: typeof SetWorkspaceClaude5CapRequestSchema;
        output: typeof SetWorkspaceClaude5CapResponseSchema;
    };
    /**
     * @generated from rpc tank.platform.v1.PlatformService.ListEvalRuns
     */
    listEvalRuns: {
        methodKind: "unary";
        input: typeof ListEvalRunsRequestSchema;
        output: typeof ListEvalRunsResponseSchema;
    };
    /**
     * @generated from rpc tank.platform.v1.PlatformService.GetEvalRun
     */
    getEvalRun: {
        methodKind: "unary";
        input: typeof GetEvalRunRequestSchema;
        output: typeof GetEvalRunResponseSchema;
    };
    /**
     * @generated from rpc tank.platform.v1.PlatformService.GetEvalSeries
     */
    getEvalSeries: {
        methodKind: "unary";
        input: typeof GetEvalSeriesRequestSchema;
        output: typeof GetEvalSeriesResponseSchema;
    };
    /**
     * @generated from rpc tank.platform.v1.PlatformService.StartEvalRun
     */
    startEvalRun: {
        methodKind: "unary";
        input: typeof StartEvalRunRequestSchema;
        output: typeof StartEvalRunResponseSchema;
    };
    /**
     * @generated from rpc tank.platform.v1.PlatformService.GetBenchmarks
     */
    getBenchmarks: {
        methodKind: "unary";
        input: typeof GetBenchmarksRequestSchema;
        output: typeof GetBenchmarksResponseSchema;
    };
    /**
     * @generated from rpc tank.platform.v1.PlatformService.ListHeadToHeadRuns
     */
    listHeadToHeadRuns: {
        methodKind: "unary";
        input: typeof ListHeadToHeadRunsRequestSchema;
        output: typeof ListHeadToHeadRunsResponseSchema;
    };
    /**
     * @generated from rpc tank.platform.v1.PlatformService.GetHeadToHeadRun
     */
    getHeadToHeadRun: {
        methodKind: "unary";
        input: typeof GetHeadToHeadRunRequestSchema;
        output: typeof GetHeadToHeadRunResponseSchema;
    };
    /**
     * @generated from rpc tank.platform.v1.PlatformService.StartHeadToHeadRun
     */
    startHeadToHeadRun: {
        methodKind: "unary";
        input: typeof StartHeadToHeadRunRequestSchema;
        output: typeof StartHeadToHeadRunResponseSchema;
    };
    /**
     * @generated from rpc tank.platform.v1.PlatformService.GetWorkspacePerformance
     */
    getWorkspacePerformance: {
        methodKind: "unary";
        input: typeof GetWorkspacePerformanceRequestSchema;
        output: typeof GetWorkspacePerformanceResponseSchema;
    };
    /**
     * @generated from rpc tank.platform.v1.PlatformService.GetRadar
     */
    getRadar: {
        methodKind: "unary";
        input: typeof GetRadarRequestSchema;
        output: typeof GetRadarResponseSchema;
    };
    /**
     * @generated from rpc tank.platform.v1.PlatformService.SetWorkspaceSegment
     */
    setWorkspaceSegment: {
        methodKind: "unary";
        input: typeof SetWorkspaceSegmentRequestSchema;
        output: typeof SetWorkspaceSegmentResponseSchema;
    };
    /**
     * @generated from rpc tank.platform.v1.PlatformService.SetRadarSettings
     */
    setRadarSettings: {
        methodKind: "unary";
        input: typeof SetRadarSettingsRequestSchema;
        output: typeof SetRadarSettingsResponseSchema;
    };
    /**
     * @generated from rpc tank.platform.v1.PlatformService.GetGallery
     */
    getGallery: {
        methodKind: "unary";
        input: typeof GetGalleryRequestSchema;
        output: typeof GetGalleryResponseSchema;
    };
    /**
     * @generated from rpc tank.platform.v1.PlatformService.ListGalleryRules
     */
    listGalleryRules: {
        methodKind: "unary";
        input: typeof ListGalleryRulesRequestSchema;
        output: typeof ListGalleryRulesResponseSchema;
    };
    /**
     * @generated from rpc tank.platform.v1.PlatformService.ReviewGalleryRules
     */
    reviewGalleryRules: {
        methodKind: "unary";
        input: typeof ReviewGalleryRulesRequestSchema;
        output: typeof ReviewGalleryRulesResponseSchema;
    };
    /**
     * @generated from rpc tank.platform.v1.PlatformService.SearchGallery
     */
    searchGallery: {
        methodKind: "unary";
        input: typeof SearchGalleryRequestSchema;
        output: typeof SearchGalleryResponseSchema;
    };
}>;

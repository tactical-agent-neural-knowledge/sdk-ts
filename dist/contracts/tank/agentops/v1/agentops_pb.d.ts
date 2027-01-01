import type { GenEnum, GenFile, GenMessage, GenService } from "@bufbuild/protobuf/codegenv1";
import type { Timestamp } from "@bufbuild/protobuf/wkt";
import type { RouterConfig } from "../../agent/v1/agent_pb.js";
import type { Message } from "@bufbuild/protobuf";
/**
 * Describes the file tank/agentops/v1/agentops.proto.
 */
export declare const file_tank_agentops_v1_agentops: GenFile;
/**
 * Which tools a member may use, by tool name as the runner knows them (Bash, Edit,
 * open_pull_request, ...). An empty allow list means everything the Tread's policy
 * permits; deny always wins. Neither can widen what the policy permits.
 *
 * @generated from message tank.agentops.v1.ToolPolicy
 */
export type ToolPolicy = Message<"tank.agentops.v1.ToolPolicy"> & {
    /**
     * @generated from field: repeated string allow = 1;
     */
    allow: string[];
    /**
     * @generated from field: repeated string deny = 2;
     */
    deny: string[];
};
/**
 * Describes the message tank.agentops.v1.ToolPolicy.
 * Use `create(ToolPolicySchema)` to create a new message.
 */
export declare const ToolPolicySchema: GenMessage<ToolPolicy>;
/**
 * What one hand-off may spend. Zero means the team's default, and a hand-off can
 * never exceed what its parent has left.
 *
 * @generated from message tank.agentops.v1.Envelope
 */
export type Envelope = Message<"tank.agentops.v1.Envelope"> & {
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
 * Describes the message tank.agentops.v1.Envelope.
 * Use `create(EnvelopeSchema)` to create a new message.
 */
export declare const EnvelopeSchema: GenMessage<Envelope>;
/**
 * @generated from message tank.agentops.v1.Member
 */
export type Member = Message<"tank.agentops.v1.Member"> & {
    /**
     * @generated from field: string id = 1;
     */
    id: string;
    /**
     * @generated from field: string agent_id = 2;
     */
    agentId: string;
    /**
     * the agent's user row, for @mentions
     *
     * @generated from field: string principal_id = 3;
     */
    principalId: string;
    /**
     * @generated from field: tank.agentops.v1.Seat seat = 4;
     */
    seat: Seat;
    /**
     * "Reviewer"
     *
     * @generated from field: string title = 5;
     */
    title: string;
    /**
     * "reviewer": what @ resolves inside an attached Tread
     *
     * @generated from field: string handle = 6;
     */
    handle: string;
    /**
     * who this member is here and what it does
     *
     * @generated from field: string prompt = 7;
     */
    prompt: string;
    /**
     * the ladder, preferred first; each must be allowed by policy
     *
     * @generated from field: repeated string models = 8;
     */
    models: string[];
    /**
     * @generated from field: tank.agentops.v1.ToolPolicy tools = 9;
     */
    tools?: ToolPolicy;
    /**
     * may hand work to other members
     *
     * @generated from field: bool delegate = 10;
     */
    delegate: boolean;
    /**
     * member ids it may hand to; empty with delegate = any specialist
     *
     * @generated from field: repeated string delegate_to = 11;
     */
    delegateTo: string[];
    /**
     * kinds of ask that route here ("tests", "migration", "review")
     *
     * @generated from field: repeated string triggers = 12;
     */
    triggers: string[];
    /**
     * default for a hand-off to this member
     *
     * @generated from field: tank.agentops.v1.Envelope envelope = 13;
     */
    envelope?: Envelope;
    /**
     * @generated from field: bool enabled = 14;
     */
    enabled: boolean;
    /**
     * What it did, at the Tread rate.
     *
     * @generated from field: double spend_today_usd = 15;
     */
    spendTodayUsd: number;
    /**
     * @generated from field: double spend_month_usd = 16;
     */
    spendMonthUsd: number;
    /**
     * @generated from field: int32 runs_today = 17;
     */
    runsToday: number;
    /**
     * @generated from field: int32 running_now = 18;
     */
    runningNow: number;
    /**
     * A person's seat: their user id; the handle is theirs; no agent, no prompt.
     *
     * @generated from field: string user_id = 19;
     */
    userId: string;
    /**
     * The evidence: what this member actually finished, by kind of ask, so the
     * coordinator routes by record rather than by the roster's claims.
     *
     * @generated from field: tank.agentops.v1.MemberRecord record = 20;
     */
    record?: MemberRecord;
    /**
     * The workspace agent sitting in this seat (Agent.id). When set, the agent's own
     * name, handle and persona are the seat's: a team assigns agents, it does not copy them.
     *
     * @generated from field: string ops_agent_id = 21;
     */
    opsAgentId: string;
};
/**
 * Describes the message tank.agentops.v1.Member.
 * Use `create(MemberSchema)` to create a new message.
 */
export declare const MemberSchema: GenMessage<Member>;
/**
 * What a member has actually done over thirty days.
 *
 * @generated from message tank.agentops.v1.MemberRecord
 */
export type MemberRecord = Message<"tank.agentops.v1.MemberRecord"> & {
    /**
     * @generated from field: int32 finished = 1;
     */
    finished: number;
    /**
     * @generated from field: int32 failed = 2;
     */
    failed: number;
    /**
     * hand-offs the coordinator accepted
     *
     * @generated from field: int32 accepted = 3;
     */
    accepted: number;
    /**
     * @generated from field: int32 rejected = 4;
     */
    rejected: number;
    /**
     * @generated from field: double avg_cost_usd = 5;
     */
    avgCostUsd: number;
    /**
     * @generated from field: double avg_minutes = 6;
     */
    avgMinutes: number;
    /**
     * @generated from field: repeated tank.agentops.v1.KindRecord kinds = 7;
     */
    kinds: KindRecord[];
};
/**
 * Describes the message tank.agentops.v1.MemberRecord.
 * Use `create(MemberRecordSchema)` to create a new message.
 */
export declare const MemberRecordSchema: GenMessage<MemberRecord>;
/**
 * @generated from message tank.agentops.v1.KindRecord
 */
export type KindRecord = Message<"tank.agentops.v1.KindRecord"> & {
    /**
     * the trigger the ask matched, else the run's task class
     *
     * @generated from field: string kind = 1;
     */
    kind: string;
    /**
     * @generated from field: int32 finished = 2;
     */
    finished: number;
    /**
     * @generated from field: int32 failed = 3;
     */
    failed: number;
    /**
     * @generated from field: int32 accepted = 4;
     */
    accepted: number;
    /**
     * @generated from field: int32 rejected = 5;
     */
    rejected: number;
};
/**
 * Describes the message tank.agentops.v1.KindRecord.
 * Use `create(KindRecordSchema)` to create a new message.
 */
export declare const KindRecordSchema: GenMessage<KindRecord>;
/**
 * @generated from message tank.agentops.v1.Team
 */
export type Team = Message<"tank.agentops.v1.Team"> & {
    /**
     * @generated from field: string id = 1;
     */
    id: string;
    /**
     * @generated from field: string workspace_id = 2;
     */
    workspaceId: string;
    /**
     * "Release team"
     *
     * @generated from field: string name = 3;
     */
    name: string;
    /**
     * "release": @release in an attached Tread
     *
     * @generated from field: string handle = 4;
     */
    handle: string;
    /**
     * one or two lines the coordinator reads first
     *
     * @generated from field: string purpose = 5;
     */
    purpose: string;
    /**
     * @generated from field: repeated tank.agentops.v1.Member members = 6;
     */
    members: Member[];
    /**
     * the Treads it works in
     *
     * @generated from field: repeated string channel_ids = 7;
     */
    channelIds: string[];
    /**
     * 0 = no cap
     *
     * @generated from field: double daily_cap_usd = 8;
     */
    dailyCapUsd: number;
    /**
     * 0 = the workspace's
     *
     * @generated from field: int32 concurrent_cap = 9;
     */
    concurrentCap: number;
    /**
     * the team's default hand-off envelope
     *
     * @generated from field: tank.agentops.v1.Envelope envelope = 10;
     */
    envelope?: Envelope;
    /**
     * @generated from field: double spend_today_usd = 11;
     */
    spendTodayUsd: number;
    /**
     * @generated from field: double spend_month_usd = 12;
     */
    spendMonthUsd: number;
    /**
     * @generated from field: int32 runs_today = 13;
     */
    runsToday: number;
    /**
     * @generated from field: int32 running_now = 14;
     */
    runningNow: number;
    /**
     * @generated from field: google.protobuf.Timestamp created_at = 15;
     */
    createdAt?: Timestamp;
    /**
     * @generated from field: google.protobuf.Timestamp updated_at = 16;
     */
    updatedAt?: Timestamp;
    /**
     * @generated from field: string created_by = 17;
     */
    createdBy: string;
    /**
     * The formation board: one lane per member, hand-off edges drawn as they happen, a
     * note dropped in a lane steers that member's run. Made with the team.
     *
     * @generated from field: string board_id = 18;
     */
    boardId: string;
    /**
     * Draining: no new run starts and no new hand-off is made; what runs finishes.
     *
     * @generated from field: bool paused = 19;
     */
    paused: boolean;
    /**
     * What the team's runs hold right now (files, tables, routes, Treads), so two
     * agents never work the same thing at once.
     *
     * @generated from field: repeated tank.agentops.v1.Claim claims = 20;
     */
    claims: Claim[];
    /**
     * @generated from field: tank.agentops.v1.TeamSlo slo = 21;
     */
    slo?: TeamSlo;
    /**
     * A shift: the team works a backlog on its own at a time of day, inside an envelope,
     * and posts a brief when the shift ends.
     *
     * @generated from field: tank.agentops.v1.Shift shift = 22;
     */
    shift?: Shift;
    /**
     * What the team learned, newest last: lines its hand-offs reported done and what
     * members chose to remember. Every member's run reads them.
     *
     * @generated from field: repeated string memory = 23;
     */
    memory: string[];
    /**
     * What the team is for and by when. A goal whose end passes with no closure is
     * surfaced rather than worked on quietly forever.
     *
     * @generated from field: string goal = 24;
     */
    goal: string;
    /**
     * @generated from field: google.protobuf.Timestamp starts_at = 25;
     */
    startsAt?: Timestamp;
    /**
     * @generated from field: google.protobuf.Timestamp ends_at = 26;
     */
    endsAt?: Timestamp;
    /**
     * Pace: the team's participation, the same shape as an agent's. It sets how often
     * the team reads its channels and acts on its own; it overrides its agents' own
     * participation while they work for the team.
     *
     * @generated from field: tank.agentops.v1.Participation pace = 27;
     */
    pace?: Participation;
    /**
     * Optional, like an agent's: unset leaves the workspace's defaults.
     *
     * @generated from field: tank.agentops.v1.ModelPolicy model_policy = 28;
     */
    modelPolicy?: ModelPolicy;
    /**
     * @generated from field: bool private = 29;
     */
    private: boolean;
    /**
     * The agents on the team by Agent.id, in roster order (members carry the seats).
     *
     * @generated from field: repeated string agent_ids = 30;
     */
    agentIds: string[];
};
/**
 * Describes the message tank.agentops.v1.Team.
 * Use `create(TeamSchema)` to create a new message.
 */
export declare const TeamSchema: GenMessage<Team>;
/**
 * @generated from message tank.agentops.v1.Shift
 */
export type Shift = Message<"tank.agentops.v1.Shift"> & {
    /**
     * @generated from field: bool enabled = 1;
     */
    enabled: boolean;
    /**
     * 0..23
     *
     * @generated from field: int32 start_hour_utc = 2;
     */
    startHourUtc: number;
    /**
     * how long the shift runs; the brief posts at the end
     *
     * @generated from field: int32 hours = 3;
     */
    hours: number;
    /**
     * the shift's envelope
     *
     * @generated from field: double usd = 4;
     */
    usd: number;
    /**
     * what to work on: "the backlog in #eng", a list, a goal
     *
     * @generated from field: string ask = 5;
     */
    ask: string;
    /**
     * the Tread the shift runs in (one the team is attached to)
     *
     * @generated from field: string channel_id = 6;
     */
    channelId: string;
    /**
     * @generated from field: google.protobuf.Timestamp last_started_at = 7;
     */
    lastStartedAt?: Timestamp;
    /**
     * @generated from field: google.protobuf.Timestamp last_brief_at = 8;
     */
    lastBriefAt?: Timestamp;
};
/**
 * Describes the message tank.agentops.v1.Shift.
 * Use `create(ShiftSchema)` to create a new message.
 */
export declare const ShiftSchema: GenMessage<Shift>;
/**
 * @generated from message tank.agentops.v1.SetTeamShiftRequest
 */
export type SetTeamShiftRequest = Message<"tank.agentops.v1.SetTeamShiftRequest"> & {
    /**
     * @generated from field: string workspace_id = 1;
     */
    workspaceId: string;
    /**
     * @generated from field: string team_id = 2;
     */
    teamId: string;
    /**
     * @generated from field: tank.agentops.v1.Shift shift = 3;
     */
    shift?: Shift;
};
/**
 * Describes the message tank.agentops.v1.SetTeamShiftRequest.
 * Use `create(SetTeamShiftRequestSchema)` to create a new message.
 */
export declare const SetTeamShiftRequestSchema: GenMessage<SetTeamShiftRequest>;
/**
 * @generated from message tank.agentops.v1.SetTeamShiftResponse
 */
export type SetTeamShiftResponse = Message<"tank.agentops.v1.SetTeamShiftResponse"> & {
    /**
     * @generated from field: tank.agentops.v1.Team team = 1;
     */
    team?: Team;
};
/**
 * Describes the message tank.agentops.v1.SetTeamShiftResponse.
 * Use `create(SetTeamShiftResponseSchema)` to create a new message.
 */
export declare const SetTeamShiftResponseSchema: GenMessage<SetTeamShiftResponse>;
/**
 * Replay: the team's runs and hand-offs over a window, as a tree with cost on every
 * node, so "why did this cost $40" has an answer per branch.
 *
 * @generated from message tank.agentops.v1.ReplayRun
 */
export type ReplayRun = Message<"tank.agentops.v1.ReplayRun"> & {
    /**
     * @generated from field: string run_id = 1;
     */
    runId: string;
    /**
     * @generated from field: string parent_run_id = 2;
     */
    parentRunId: string;
    /**
     * @generated from field: string member_id = 3;
     */
    memberId: string;
    /**
     * who ran it
     *
     * @generated from field: string title = 4;
     */
    title: string;
    /**
     * @generated from field: string handle = 5;
     */
    handle: string;
    /**
     * @generated from field: string ask = 6;
     */
    ask: string;
    /**
     * @generated from field: string state = 7;
     */
    state: string;
    /**
     * @generated from field: google.protobuf.Timestamp started_at = 8;
     */
    startedAt?: Timestamp;
    /**
     * @generated from field: google.protobuf.Timestamp ended_at = 9;
     */
    endedAt?: Timestamp;
    /**
     * this run alone, at the Tread rate
     *
     * @generated from field: double cost_usd = 10;
     */
    costUsd: number;
    /**
     * this run and every hand-off under it
     *
     * @generated from field: double tree_cost_usd = 11;
     */
    treeCostUsd: number;
    /**
     * accepted | rejected | "" for a hand-off
     *
     * @generated from field: string verdict = 12;
     */
    verdict: string;
    /**
     * @generated from field: string channel_id = 13;
     */
    channelId: string;
    /**
     * @generated from field: string thread_root_id = 14;
     */
    threadRootId: string;
    /**
     * @generated from field: string pr_url = 15;
     */
    prUrl: string;
    /**
     * @generated from field: int32 depth = 16;
     */
    depth: number;
    /**
     * a hand-off to a person (state waiting | done | timed_out)
     *
     * @generated from field: bool person = 17;
     */
    person: boolean;
    /**
     * @generated from field: string requested_by = 18;
     */
    requestedBy: string;
};
/**
 * Describes the message tank.agentops.v1.ReplayRun.
 * Use `create(ReplayRunSchema)` to create a new message.
 */
export declare const ReplayRunSchema: GenMessage<ReplayRun>;
/**
 * @generated from message tank.agentops.v1.GetTeamReplayRequest
 */
export type GetTeamReplayRequest = Message<"tank.agentops.v1.GetTeamReplayRequest"> & {
    /**
     * @generated from field: string workspace_id = 1;
     */
    workspaceId: string;
    /**
     * @generated from field: string team_id = 2;
     */
    teamId: string;
    /**
     * default: seven days
     *
     * @generated from field: google.protobuf.Timestamp since = 3;
     */
    since?: Timestamp;
    /**
     * @generated from field: google.protobuf.Timestamp until = 4;
     */
    until?: Timestamp;
};
/**
 * Describes the message tank.agentops.v1.GetTeamReplayRequest.
 * Use `create(GetTeamReplayRequestSchema)` to create a new message.
 */
export declare const GetTeamReplayRequestSchema: GenMessage<GetTeamReplayRequest>;
/**
 * @generated from message tank.agentops.v1.GetTeamReplayResponse
 */
export type GetTeamReplayResponse = Message<"tank.agentops.v1.GetTeamReplayResponse"> & {
    /**
     * oldest first, parents before their hand-offs
     *
     * @generated from field: repeated tank.agentops.v1.ReplayRun runs = 1;
     */
    runs: ReplayRun[];
    /**
     * @generated from field: double total_usd = 2;
     */
    totalUsd: number;
};
/**
 * Describes the message tank.agentops.v1.GetTeamReplayResponse.
 * Use `create(GetTeamReplayResponseSchema)` to create a new message.
 */
export declare const GetTeamReplayResponseSchema: GenMessage<GetTeamReplayResponse>;
/**
 * Publish the team as a template others start from: the workspace's own, or everyone's.
 *
 * @generated from message tank.agentops.v1.PublishTemplateRequest
 */
export type PublishTemplateRequest = Message<"tank.agentops.v1.PublishTemplateRequest"> & {
    /**
     * @generated from field: string workspace_id = 1;
     */
    workspaceId: string;
    /**
     * @generated from field: string team_id = 2;
     */
    teamId: string;
    /**
     * @generated from field: string name = 3;
     */
    name: string;
    /**
     * @generated from field: string summary = 4;
     */
    summary: string;
    /**
     * share across every workspace; false keeps it in this one
     *
     * @generated from field: bool everyone = 5;
     */
    everyone: boolean;
};
/**
 * Describes the message tank.agentops.v1.PublishTemplateRequest.
 * Use `create(PublishTemplateRequestSchema)` to create a new message.
 */
export declare const PublishTemplateRequestSchema: GenMessage<PublishTemplateRequest>;
/**
 * @generated from message tank.agentops.v1.PublishTemplateResponse
 */
export type PublishTemplateResponse = Message<"tank.agentops.v1.PublishTemplateResponse"> & {
    /**
     * @generated from field: tank.agentops.v1.Template template = 1;
     */
    template?: Template;
};
/**
 * Describes the message tank.agentops.v1.PublishTemplateResponse.
 * Use `create(PublishTemplateResponseSchema)` to create a new message.
 */
export declare const PublishTemplateResponseSchema: GenMessage<PublishTemplateResponse>;
/**
 * A claim: one run holds one thing for its duration. A second run wanting it waits
 * or is told who has it.
 *
 * @generated from message tank.agentops.v1.Claim
 */
export type Claim = Message<"tank.agentops.v1.Claim"> & {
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
    /**
     * @generated from field: string run_id = 3;
     */
    runId: string;
    /**
     * the member holding it
     *
     * @generated from field: string title = 4;
     */
    title: string;
    /**
     * what for
     *
     * @generated from field: string ask = 5;
     */
    ask: string;
    /**
     * @generated from field: google.protobuf.Timestamp since = 6;
     */
    since?: Timestamp;
};
/**
 * Describes the message tank.agentops.v1.Claim.
 * Use `create(ClaimSchema)` to create a new message.
 */
export declare const ClaimSchema: GenMessage<Claim>;
/**
 * How the team is doing, over the last thirty days and right now.
 *
 * @generated from message tank.agentops.v1.TeamSlo
 */
export type TeamSlo = Message<"tank.agentops.v1.TeamSlo"> & {
    /**
     * from a run's start to its first message in the thread
     *
     * @generated from field: double first_result_minutes_p50 = 1;
     */
    firstResultMinutesP50: number;
    /**
     * @generated from field: double run_minutes_p95 = 2;
     */
    runMinutesP95: number;
    /**
     * @generated from field: int32 finished_30d = 3;
     */
    finished30d: number;
    /**
     * @generated from field: int32 failed_30d = 4;
     */
    failed30d: number;
    /**
     * running with no sign of life for ten minutes
     *
     * @generated from field: int32 stalled_now = 5;
     */
    stalledNow: number;
    /**
     * hand-offs accepted over hand-offs judged
     *
     * @generated from field: double accepted_rate_30d = 6;
     */
    acceptedRate30d: number;
    /**
     * Near the daily cap (80%): the coordinator is told to finish, not start.
     *
     * @generated from field: bool near_cap = 7;
     */
    nearCap: boolean;
};
/**
 * Describes the message tank.agentops.v1.TeamSlo.
 * Use `create(TeamSloSchema)` to create a new message.
 */
export declare const TeamSloSchema: GenMessage<TeamSlo>;
/**
 * Drain (paused = true): nothing new starts, what runs finishes. Resume with false.
 *
 * @generated from message tank.agentops.v1.SetTeamPauseRequest
 */
export type SetTeamPauseRequest = Message<"tank.agentops.v1.SetTeamPauseRequest"> & {
    /**
     * @generated from field: string workspace_id = 1;
     */
    workspaceId: string;
    /**
     * @generated from field: string team_id = 2;
     */
    teamId: string;
    /**
     * @generated from field: bool paused = 3;
     */
    paused: boolean;
};
/**
 * Describes the message tank.agentops.v1.SetTeamPauseRequest.
 * Use `create(SetTeamPauseRequestSchema)` to create a new message.
 */
export declare const SetTeamPauseRequestSchema: GenMessage<SetTeamPauseRequest>;
/**
 * @generated from message tank.agentops.v1.SetTeamPauseResponse
 */
export type SetTeamPauseResponse = Message<"tank.agentops.v1.SetTeamPauseResponse"> & {
    /**
     * @generated from field: tank.agentops.v1.Team team = 1;
     */
    team?: Team;
};
/**
 * Describes the message tank.agentops.v1.SetTeamPauseResponse.
 * Use `create(SetTeamPauseResponseSchema)` to create a new message.
 */
export declare const SetTeamPauseResponseSchema: GenMessage<SetTeamPauseResponse>;
/**
 * Stop everything the team is doing now, hand-offs included, and drain.
 *
 * @generated from message tank.agentops.v1.StopTeamRequest
 */
export type StopTeamRequest = Message<"tank.agentops.v1.StopTeamRequest"> & {
    /**
     * @generated from field: string workspace_id = 1;
     */
    workspaceId: string;
    /**
     * @generated from field: string team_id = 2;
     */
    teamId: string;
    /**
     * @generated from field: string reason = 3;
     */
    reason: string;
};
/**
 * Describes the message tank.agentops.v1.StopTeamRequest.
 * Use `create(StopTeamRequestSchema)` to create a new message.
 */
export declare const StopTeamRequestSchema: GenMessage<StopTeamRequest>;
/**
 * @generated from message tank.agentops.v1.StopTeamResponse
 */
export type StopTeamResponse = Message<"tank.agentops.v1.StopTeamResponse"> & {
    /**
     * @generated from field: tank.agentops.v1.Team team = 1;
     */
    team?: Team;
    /**
     * runs cancelled
     *
     * @generated from field: int32 stopped = 2;
     */
    stopped: number;
};
/**
 * Describes the message tank.agentops.v1.StopTeamResponse.
 * Use `create(StopTeamResponseSchema)` to create a new message.
 */
export declare const StopTeamResponseSchema: GenMessage<StopTeamResponse>;
/**
 * A roster ready to start from; the members are a starting point, editable.
 *
 * @generated from message tank.agentops.v1.Template
 */
export type Template = Message<"tank.agentops.v1.Template"> & {
    /**
     * @generated from field: string key = 1;
     */
    key: string;
    /**
     * @generated from field: string name = 2;
     */
    name: string;
    /**
     * one line for the picker
     *
     * @generated from field: string summary = 3;
     */
    summary: string;
    /**
     * name, handle, purpose, members, envelope filled; no ids
     *
     * @generated from field: tank.agentops.v1.Team team = 4;
     */
    team?: Team;
    /**
     * Who shared it: "" for one TANK ships, the workspace's name for its own, or the
     * sharing workspace's name for one shared with everyone.
     *
     * @generated from field: string shared_by = 5;
     */
    sharedBy: string;
    /**
     * this workspace published it (so it can be withdrawn)
     *
     * @generated from field: bool mine = 6;
     */
    mine: boolean;
};
/**
 * Describes the message tank.agentops.v1.Template.
 * Use `create(TemplateSchema)` to create a new message.
 */
export declare const TemplateSchema: GenMessage<Template>;
/**
 * @generated from message tank.agentops.v1.ListTeamsRequest
 */
export type ListTeamsRequest = Message<"tank.agentops.v1.ListTeamsRequest"> & {
    /**
     * @generated from field: string workspace_id = 1;
     */
    workspaceId: string;
    /**
     * only teams attached to this Tread; empty = every team
     *
     * @generated from field: string channel_id = 2;
     */
    channelId: string;
};
/**
 * Describes the message tank.agentops.v1.ListTeamsRequest.
 * Use `create(ListTeamsRequestSchema)` to create a new message.
 */
export declare const ListTeamsRequestSchema: GenMessage<ListTeamsRequest>;
/**
 * @generated from message tank.agentops.v1.ListTeamsResponse
 */
export type ListTeamsResponse = Message<"tank.agentops.v1.ListTeamsResponse"> & {
    /**
     * @generated from field: repeated tank.agentops.v1.Team teams = 1;
     */
    teams: Team[];
    /**
     * @generated from field: repeated tank.agentops.v1.Template templates = 2;
     */
    templates: Template[];
    /**
     * @generated from field: bool can_manage = 3;
     */
    canManage: boolean;
};
/**
 * Describes the message tank.agentops.v1.ListTeamsResponse.
 * Use `create(ListTeamsResponseSchema)` to create a new message.
 */
export declare const ListTeamsResponseSchema: GenMessage<ListTeamsResponse>;
/**
 * @generated from message tank.agentops.v1.GetTeamRequest
 */
export type GetTeamRequest = Message<"tank.agentops.v1.GetTeamRequest"> & {
    /**
     * @generated from field: string workspace_id = 1;
     */
    workspaceId: string;
    /**
     * @generated from field: string team_id = 2;
     */
    teamId: string;
};
/**
 * Describes the message tank.agentops.v1.GetTeamRequest.
 * Use `create(GetTeamRequestSchema)` to create a new message.
 */
export declare const GetTeamRequestSchema: GenMessage<GetTeamRequest>;
/**
 * @generated from message tank.agentops.v1.GetTeamResponse
 */
export type GetTeamResponse = Message<"tank.agentops.v1.GetTeamResponse"> & {
    /**
     * @generated from field: tank.agentops.v1.Team team = 1;
     */
    team?: Team;
};
/**
 * Describes the message tank.agentops.v1.GetTeamResponse.
 * Use `create(GetTeamResponseSchema)` to create a new message.
 */
export declare const GetTeamResponseSchema: GenMessage<GetTeamResponse>;
/**
 * Makes a team and provisions an agent principal per member. A template key brings
 * its roster; members given here replace the template's. channel_id attaches it to
 * that Tread at once.
 *
 * @generated from message tank.agentops.v1.CreateTeamRequest
 */
export type CreateTeamRequest = Message<"tank.agentops.v1.CreateTeamRequest"> & {
    /**
     * @generated from field: string workspace_id = 1;
     */
    workspaceId: string;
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
     * @generated from field: string template_key = 5;
     */
    templateKey: string;
    /**
     * @generated from field: repeated tank.agentops.v1.Member members = 6;
     */
    members: Member[];
    /**
     * @generated from field: string channel_id = 7;
     */
    channelId: string;
    /**
     * The team's goal, timeline and pace, and its optional model policy and private
     * memory, set on the one create screen.
     *
     * @generated from field: string goal = 8;
     */
    goal: string;
    /**
     * @generated from field: google.protobuf.Timestamp starts_at = 9;
     */
    startsAt?: Timestamp;
    /**
     * @generated from field: google.protobuf.Timestamp ends_at = 10;
     */
    endsAt?: Timestamp;
    /**
     * @generated from field: tank.agentops.v1.Participation pace = 11;
     */
    pace?: Participation;
    /**
     * @generated from field: tank.agentops.v1.ModelPolicy model_policy = 12;
     */
    modelPolicy?: ModelPolicy;
    /**
     * @generated from field: bool private = 13;
     */
    private: boolean;
};
/**
 * Describes the message tank.agentops.v1.CreateTeamRequest.
 * Use `create(CreateTeamRequestSchema)` to create a new message.
 */
export declare const CreateTeamRequestSchema: GenMessage<CreateTeamRequest>;
/**
 * @generated from message tank.agentops.v1.CreateTeamResponse
 */
export type CreateTeamResponse = Message<"tank.agentops.v1.CreateTeamResponse"> & {
    /**
     * @generated from field: tank.agentops.v1.Team team = 1;
     */
    team?: Team;
};
/**
 * Describes the message tank.agentops.v1.CreateTeamResponse.
 * Use `create(CreateTeamResponseSchema)` to create a new message.
 */
export declare const CreateTeamResponseSchema: GenMessage<CreateTeamResponse>;
/**
 * Replaces the team's name, handle, purpose, caps, envelope and roster. A member
 * without an id is added (its principal provisioned); a member missing from the
 * list is removed (its runs stop being started; what it said stays).
 *
 * @generated from message tank.agentops.v1.UpdateTeamRequest
 */
export type UpdateTeamRequest = Message<"tank.agentops.v1.UpdateTeamRequest"> & {
    /**
     * @generated from field: string workspace_id = 1;
     */
    workspaceId: string;
    /**
     * @generated from field: tank.agentops.v1.Team team = 2;
     */
    team?: Team;
};
/**
 * Describes the message tank.agentops.v1.UpdateTeamRequest.
 * Use `create(UpdateTeamRequestSchema)` to create a new message.
 */
export declare const UpdateTeamRequestSchema: GenMessage<UpdateTeamRequest>;
/**
 * @generated from message tank.agentops.v1.UpdateTeamResponse
 */
export type UpdateTeamResponse = Message<"tank.agentops.v1.UpdateTeamResponse"> & {
    /**
     * @generated from field: tank.agentops.v1.Team team = 1;
     */
    team?: Team;
};
/**
 * Describes the message tank.agentops.v1.UpdateTeamResponse.
 * Use `create(UpdateTeamResponseSchema)` to create a new message.
 */
export declare const UpdateTeamResponseSchema: GenMessage<UpdateTeamResponse>;
/**
 * @generated from message tank.agentops.v1.DeleteTeamRequest
 */
export type DeleteTeamRequest = Message<"tank.agentops.v1.DeleteTeamRequest"> & {
    /**
     * @generated from field: string workspace_id = 1;
     */
    workspaceId: string;
    /**
     * @generated from field: string team_id = 2;
     */
    teamId: string;
};
/**
 * Describes the message tank.agentops.v1.DeleteTeamRequest.
 * Use `create(DeleteTeamRequestSchema)` to create a new message.
 */
export declare const DeleteTeamRequestSchema: GenMessage<DeleteTeamRequest>;
/**
 * @generated from message tank.agentops.v1.DeleteTeamResponse
 */
export type DeleteTeamResponse = Message<"tank.agentops.v1.DeleteTeamResponse"> & {};
/**
 * Describes the message tank.agentops.v1.DeleteTeamResponse.
 * Use `create(DeleteTeamResponseSchema)` to create a new message.
 */
export declare const DeleteTeamResponseSchema: GenMessage<DeleteTeamResponse>;
/**
 * Puts the team to work in a Tread: its members are seated there and its handle
 * resolves. A team may be in any number of Treads.
 *
 * @generated from message tank.agentops.v1.AttachTeamRequest
 */
export type AttachTeamRequest = Message<"tank.agentops.v1.AttachTeamRequest"> & {
    /**
     * @generated from field: string workspace_id = 1;
     */
    workspaceId: string;
    /**
     * @generated from field: string team_id = 2;
     */
    teamId: string;
    /**
     * @generated from field: string channel_id = 3;
     */
    channelId: string;
};
/**
 * Describes the message tank.agentops.v1.AttachTeamRequest.
 * Use `create(AttachTeamRequestSchema)` to create a new message.
 */
export declare const AttachTeamRequestSchema: GenMessage<AttachTeamRequest>;
/**
 * @generated from message tank.agentops.v1.AttachTeamResponse
 */
export type AttachTeamResponse = Message<"tank.agentops.v1.AttachTeamResponse"> & {
    /**
     * @generated from field: tank.agentops.v1.Team team = 1;
     */
    team?: Team;
};
/**
 * Describes the message tank.agentops.v1.AttachTeamResponse.
 * Use `create(AttachTeamResponseSchema)` to create a new message.
 */
export declare const AttachTeamResponseSchema: GenMessage<AttachTeamResponse>;
/**
 * @generated from message tank.agentops.v1.DetachTeamRequest
 */
export type DetachTeamRequest = Message<"tank.agentops.v1.DetachTeamRequest"> & {
    /**
     * @generated from field: string workspace_id = 1;
     */
    workspaceId: string;
    /**
     * @generated from field: string team_id = 2;
     */
    teamId: string;
    /**
     * @generated from field: string channel_id = 3;
     */
    channelId: string;
};
/**
 * Describes the message tank.agentops.v1.DetachTeamRequest.
 * Use `create(DetachTeamRequestSchema)` to create a new message.
 */
export declare const DetachTeamRequestSchema: GenMessage<DetachTeamRequest>;
/**
 * @generated from message tank.agentops.v1.DetachTeamResponse
 */
export type DetachTeamResponse = Message<"tank.agentops.v1.DetachTeamResponse"> & {
    /**
     * @generated from field: tank.agentops.v1.Team team = 1;
     */
    team?: Team;
};
/**
 * Describes the message tank.agentops.v1.DetachTeamResponse.
 * Use `create(DetachTeamResponseSchema)` to create a new message.
 */
export declare const DetachTeamResponseSchema: GenMessage<DetachTeamResponse>;
/**
 * The team as a file (team.yaml), portable between workspaces.
 *
 * @generated from message tank.agentops.v1.ExportTeamRequest
 */
export type ExportTeamRequest = Message<"tank.agentops.v1.ExportTeamRequest"> & {
    /**
     * @generated from field: string workspace_id = 1;
     */
    workspaceId: string;
    /**
     * @generated from field: string team_id = 2;
     */
    teamId: string;
};
/**
 * Describes the message tank.agentops.v1.ExportTeamRequest.
 * Use `create(ExportTeamRequestSchema)` to create a new message.
 */
export declare const ExportTeamRequestSchema: GenMessage<ExportTeamRequest>;
/**
 * @generated from message tank.agentops.v1.ExportTeamResponse
 */
export type ExportTeamResponse = Message<"tank.agentops.v1.ExportTeamResponse"> & {
    /**
     * @generated from field: string yaml = 1;
     */
    yaml: string;
};
/**
 * Describes the message tank.agentops.v1.ExportTeamResponse.
 * Use `create(ExportTeamResponseSchema)` to create a new message.
 */
export declare const ExportTeamResponseSchema: GenMessage<ExportTeamResponse>;
/**
 * @generated from message tank.agentops.v1.ImportTeamRequest
 */
export type ImportTeamRequest = Message<"tank.agentops.v1.ImportTeamRequest"> & {
    /**
     * @generated from field: string workspace_id = 1;
     */
    workspaceId: string;
    /**
     * @generated from field: string yaml = 2;
     */
    yaml: string;
    /**
     * attach at once, optional
     *
     * @generated from field: string channel_id = 3;
     */
    channelId: string;
};
/**
 * Describes the message tank.agentops.v1.ImportTeamRequest.
 * Use `create(ImportTeamRequestSchema)` to create a new message.
 */
export declare const ImportTeamRequestSchema: GenMessage<ImportTeamRequest>;
/**
 * @generated from message tank.agentops.v1.ImportTeamResponse
 */
export type ImportTeamResponse = Message<"tank.agentops.v1.ImportTeamResponse"> & {
    /**
     * @generated from field: tank.agentops.v1.Team team = 1;
     */
    team?: Team;
};
/**
 * Describes the message tank.agentops.v1.ImportTeamResponse.
 * Use `create(ImportTeamResponseSchema)` to create a new message.
 */
export declare const ImportTeamResponseSchema: GenMessage<ImportTeamResponse>;
/**
 * When an agent (or, as its pace, a team) takes part.
 *
 * @generated from message tank.agentops.v1.Participation
 */
export type Participation = Message<"tank.agentops.v1.Participation"> & {
    /**
     * @generated from field: tank.agentops.v1.Participation.Mode mode = 1;
     */
    mode: Participation_Mode;
    /**
     * @generated from field: tank.agentops.v1.Cadence cadence = 2;
     */
    cadence: Cadence;
    /**
     * MODE_SCHEDULED: 0..23
     *
     * @generated from field: int32 start_hour_utc = 3;
     */
    startHourUtc: number;
    /**
     * MODE_SCHEDULED: how long the window lasts
     *
     * @generated from field: int32 hours = 4;
     */
    hours: number;
    /**
     * 0 = Sunday; empty = every day
     *
     * @generated from field: repeated int32 weekdays = 5;
     */
    weekdays: number[];
    /**
     * Pace that adapts: a team on a slow cadence steps up to half-hourly while
     * something urgent is open in its channels, then steps back down.
     *
     * @generated from field: bool adaptive = 6;
     */
    adaptive: boolean;
};
/**
 * Describes the message tank.agentops.v1.Participation.
 * Use `create(ParticipationSchema)` to create a new message.
 */
export declare const ParticipationSchema: GenMessage<Participation>;
/**
 * @generated from enum tank.agentops.v1.Participation.Mode
 */
export declare enum Participation_Mode {
    /**
     * @generated from enum value: MODE_UNSPECIFIED = 0;
     */
    UNSPECIFIED = 0,
    /**
     * only when @mentioned or handed work
     *
     * @generated from enum value: MODE_MENTIONED = 1;
     */
    MENTIONED = 1,
    /**
     * on its cadence, inside the hours and weekdays below
     *
     * @generated from enum value: MODE_SCHEDULED = 2;
     */
    SCHEDULED = 2,
    /**
     * on its cadence, any time
     *
     * @generated from enum value: MODE_ALWAYS = 3;
     */
    ALWAYS = 3
}
/**
 * Describes the enum tank.agentops.v1.Participation.Mode.
 */
export declare const Participation_ModeSchema: GenEnum<Participation_Mode>;
/**
 * Which models an agent or team may use. Optional: unset (KIND_UNSPECIFIED) is the
 * workspace's own default and nothing is forced.
 *
 * @generated from message tank.agentops.v1.ModelPolicy
 */
export type ModelPolicy = Message<"tank.agentops.v1.ModelPolicy"> & {
    /**
     * @generated from field: tank.agentops.v1.ModelPolicy.Kind kind = 1;
     */
    kind: ModelPolicy_Kind;
    /**
     * @generated from field: repeated string models = 2;
     */
    models: string[];
    /**
     * @generated from field: repeated tank.agentops.v1.ModelRoute routes = 3;
     */
    routes: ModelRoute[];
};
/**
 * Describes the message tank.agentops.v1.ModelPolicy.
 * Use `create(ModelPolicySchema)` to create a new message.
 */
export declare const ModelPolicySchema: GenMessage<ModelPolicy>;
/**
 * @generated from enum tank.agentops.v1.ModelPolicy.Kind
 */
export declare enum ModelPolicy_Kind {
    /**
     * @generated from enum value: KIND_UNSPECIFIED = 0;
     */
    UNSPECIFIED = 0,
    /**
     * TANK Neural and nothing else: no call leaves TANK's inference
     *
     * @generated from enum value: KIND_NEURAL_ONLY = 1;
     */
    NEURAL_ONLY = 1,
    /**
     * exactly the models listed, preferred first
     *
     * @generated from enum value: KIND_ALLOWED = 2;
     */
    ALLOWED = 2,
    /**
     * by the routes below, by the kind of work
     *
     * @generated from enum value: KIND_ROUTED = 3;
     */
    ROUTED = 3
}
/**
 * Describes the enum tank.agentops.v1.ModelPolicy.Kind.
 */
export declare const ModelPolicy_KindSchema: GenEnum<ModelPolicy_Kind>;
/**
 * @generated from message tank.agentops.v1.ModelRoute
 */
export type ModelRoute = Message<"tank.agentops.v1.ModelRoute"> & {
    /**
     * reasoning | routine | code | review | a task class
     *
     * @generated from field: string when = 1;
     */
    when: string;
    /**
     * "neural", "claude-opus-5-5", "claude-sonnet-5", ...
     *
     * @generated from field: string model = 2;
     */
    model: string;
};
/**
 * Describes the message tank.agentops.v1.ModelRoute.
 * Use `create(ModelRouteSchema)` to create a new message.
 */
export declare const ModelRouteSchema: GenMessage<ModelRoute>;
/**
 * Time an idle agent spends getting better at its craft. Zero minutes means none.
 *
 * @generated from message tank.agentops.v1.TrainingBudget
 */
export type TrainingBudget = Message<"tank.agentops.v1.TrainingBudget"> & {
    /**
     * @generated from field: int32 minutes_per_week = 1;
     */
    minutesPerWeek: number;
    /**
     * @generated from field: double usd_per_week = 2;
     */
    usdPerWeek: number;
    /**
     * study (Vault and Atlas it has not absorbed) | tools (build or refine its own) |
     * research (the web, docs, books, videos on its craft) | apprentice (replay the best
     * agent in its craft in this workspace). Empty means all of them.
     *
     * @generated from field: repeated string modes = 3;
     */
    modes: string[];
};
/**
 * Describes the message tank.agentops.v1.TrainingBudget.
 * Use `create(TrainingBudgetSchema)` to create a new message.
 */
export declare const TrainingBudgetSchema: GenMessage<TrainingBudget>;
/**
 * @generated from message tank.agentops.v1.Agent
 */
export type Agent = Message<"tank.agentops.v1.Agent"> & {
    /**
     * @generated from field: string id = 1;
     */
    id: string;
    /**
     * the agent principal's id
     *
     * @generated from field: string agent_id = 2;
     */
    agentId: string;
    /**
     * its user row, for @mentions
     *
     * @generated from field: string principal_id = 3;
     */
    principalId: string;
    /**
     * "CFO", "Ada"
     *
     * @generated from field: string name = 4;
     */
    name: string;
    /**
     * "cfo": what @ resolves
     *
     * @generated from field: string handle = 5;
     */
    handle: string;
    /**
     * personality and skills, in plain words
     *
     * @generated from field: string persona = 6;
     */
    persona: string;
    /**
     * @generated from field: bool enabled = 7;
     */
    enabled: boolean;
    /**
     * @generated from field: tank.agentops.v1.Participation participation = 8;
     */
    participation?: Participation;
    /**
     * Channels it works in on its own, solo. Its teams' channels are on the teams.
     *
     * @generated from field: repeated string channel_ids = 9;
     */
    channelIds: string[];
    /**
     * solo in every channel of the workspace
     *
     * @generated from field: bool all_channels = 10;
     */
    allChannels: boolean;
    /**
     * read only: the teams it is on
     *
     * @generated from field: repeated string team_ids = 11;
     */
    teamIds: string[];
    /**
     * optional
     *
     * @generated from field: tank.agentops.v1.ModelPolicy model_policy = 12;
     */
    modelPolicy?: ModelPolicy;
    /**
     * Private Neuron (optional): Neural only, and its memory walled off from every other
     * agent and team in the workspace.
     *
     * @generated from field: bool private = 13;
     */
    private: boolean;
    /**
     * @generated from field: tank.agentops.v1.TrainingBudget training = 14;
     */
    training?: TrainingBudget;
    /**
     * 0 = no cap
     *
     * @generated from field: double daily_cap_usd = 15;
     */
    dailyCapUsd: number;
    /**
     * 0 = the workspace's
     *
     * @generated from field: int32 concurrent_cap = 16;
     */
    concurrentCap: number;
    /**
     * the starter it came from ("cfo"), "" for none
     *
     * @generated from field: string template = 17;
     */
    template: string;
    /**
     * @generated from field: double spend_today_usd = 18;
     */
    spendTodayUsd: number;
    /**
     * @generated from field: double spend_month_usd = 19;
     */
    spendMonthUsd: number;
    /**
     * @generated from field: int32 runs_today = 20;
     */
    runsToday: number;
    /**
     * @generated from field: int32 running_now = 21;
     */
    runningNow: number;
    /**
     * @generated from field: tank.agentops.v1.MemberRecord record = 22;
     */
    record?: MemberRecord;
    /**
     * @generated from field: tank.agentops.v1.AgentStatus status = 23;
     */
    status: AgentStatus;
    /**
     * why: "waiting on @qa", "stopped at a guardrail"
     *
     * @generated from field: string status_note = 24;
     */
    statusNote: string;
    /**
     * @generated from field: google.protobuf.Timestamp created_at = 25;
     */
    createdAt?: Timestamp;
    /**
     * @generated from field: google.protobuf.Timestamp updated_at = 26;
     */
    updatedAt?: Timestamp;
    /**
     * Set, this agent is a neural-router (tank.agent.v1.AGENT_KIND_ROUTER): it answers from the
     * cheapest tier that can, and sends only the rest to a frontier model.
     *
     * @generated from field: tank.agent.v1.RouterConfig router = 27;
     */
    router?: RouterConfig;
};
/**
 * Describes the message tank.agentops.v1.Agent.
 * Use `create(AgentSchema)` to create a new message.
 */
export declare const AgentSchema: GenMessage<Agent>;
/**
 * A starter persona; everything in it is editable once added.
 *
 * @generated from message tank.agentops.v1.AgentTemplate
 */
export type AgentTemplate = Message<"tank.agentops.v1.AgentTemplate"> & {
    /**
     * @generated from field: string key = 1;
     */
    key: string;
    /**
     * @generated from field: string name = 2;
     */
    name: string;
    /**
     * @generated from field: string handle = 3;
     */
    handle: string;
    /**
     * @generated from field: string persona = 4;
     */
    persona: string;
    /**
     * @generated from field: string summary = 5;
     */
    summary: string;
};
/**
 * Describes the message tank.agentops.v1.AgentTemplate.
 * Use `create(AgentTemplateSchema)` to create a new message.
 */
export declare const AgentTemplateSchema: GenMessage<AgentTemplate>;
/**
 * @generated from message tank.agentops.v1.ListAgentsRequest
 */
export type ListAgentsRequest = Message<"tank.agentops.v1.ListAgentsRequest"> & {
    /**
     * @generated from field: string workspace_id = 1;
     */
    workspaceId: string;
};
/**
 * Describes the message tank.agentops.v1.ListAgentsRequest.
 * Use `create(ListAgentsRequestSchema)` to create a new message.
 */
export declare const ListAgentsRequestSchema: GenMessage<ListAgentsRequest>;
/**
 * @generated from message tank.agentops.v1.ListAgentsResponse
 */
export type ListAgentsResponse = Message<"tank.agentops.v1.ListAgentsResponse"> & {
    /**
     * @generated from field: repeated tank.agentops.v1.Agent agents = 1;
     */
    agents: Agent[];
    /**
     * @generated from field: repeated tank.agentops.v1.AgentTemplate templates = 2;
     */
    templates: AgentTemplate[];
    /**
     * @generated from field: bool can_manage = 3;
     */
    canManage: boolean;
};
/**
 * Describes the message tank.agentops.v1.ListAgentsResponse.
 * Use `create(ListAgentsResponseSchema)` to create a new message.
 */
export declare const ListAgentsResponseSchema: GenMessage<ListAgentsResponse>;
/**
 * Makes an agent and provisions its principal under the handle. A template key
 * brings its name, handle and persona; what is given here replaces them.
 *
 * @generated from message tank.agentops.v1.CreateAgentRequest
 */
export type CreateAgentRequest = Message<"tank.agentops.v1.CreateAgentRequest"> & {
    /**
     * @generated from field: string workspace_id = 1;
     */
    workspaceId: string;
    /**
     * @generated from field: tank.agentops.v1.Agent agent = 2;
     */
    agent?: Agent;
    /**
     * @generated from field: string template_key = 3;
     */
    templateKey: string;
    /**
     * assign at once, optional
     *
     * @generated from field: string team_id = 4;
     */
    teamId: string;
};
/**
 * Describes the message tank.agentops.v1.CreateAgentRequest.
 * Use `create(CreateAgentRequestSchema)` to create a new message.
 */
export declare const CreateAgentRequestSchema: GenMessage<CreateAgentRequest>;
/**
 * @generated from message tank.agentops.v1.CreateAgentResponse
 */
export type CreateAgentResponse = Message<"tank.agentops.v1.CreateAgentResponse"> & {
    /**
     * @generated from field: tank.agentops.v1.Agent agent = 1;
     */
    agent?: Agent;
};
/**
 * Describes the message tank.agentops.v1.CreateAgentResponse.
 * Use `create(CreateAgentResponseSchema)` to create a new message.
 */
export declare const CreateAgentResponseSchema: GenMessage<CreateAgentResponse>;
/**
 * Replaces everything editable on the agent named by agent.id.
 *
 * @generated from message tank.agentops.v1.UpdateAgentRequest
 */
export type UpdateAgentRequest = Message<"tank.agentops.v1.UpdateAgentRequest"> & {
    /**
     * @generated from field: string workspace_id = 1;
     */
    workspaceId: string;
    /**
     * @generated from field: tank.agentops.v1.Agent agent = 2;
     */
    agent?: Agent;
};
/**
 * Describes the message tank.agentops.v1.UpdateAgentRequest.
 * Use `create(UpdateAgentRequestSchema)` to create a new message.
 */
export declare const UpdateAgentRequestSchema: GenMessage<UpdateAgentRequest>;
/**
 * @generated from message tank.agentops.v1.UpdateAgentResponse
 */
export type UpdateAgentResponse = Message<"tank.agentops.v1.UpdateAgentResponse"> & {
    /**
     * @generated from field: tank.agentops.v1.Agent agent = 1;
     */
    agent?: Agent;
};
/**
 * Describes the message tank.agentops.v1.UpdateAgentResponse.
 * Use `create(UpdateAgentResponseSchema)` to create a new message.
 */
export declare const UpdateAgentResponseSchema: GenMessage<UpdateAgentResponse>;
/**
 * Removes the agent from the workspace and from every team. What it said stays.
 *
 * @generated from message tank.agentops.v1.DeleteAgentRequest
 */
export type DeleteAgentRequest = Message<"tank.agentops.v1.DeleteAgentRequest"> & {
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
 * Describes the message tank.agentops.v1.DeleteAgentRequest.
 * Use `create(DeleteAgentRequestSchema)` to create a new message.
 */
export declare const DeleteAgentRequestSchema: GenMessage<DeleteAgentRequest>;
/**
 * @generated from message tank.agentops.v1.DeleteAgentResponse
 */
export type DeleteAgentResponse = Message<"tank.agentops.v1.DeleteAgentResponse"> & {};
/**
 * Describes the message tank.agentops.v1.DeleteAgentResponse.
 * Use `create(DeleteAgentResponseSchema)` to create a new message.
 */
export declare const DeleteAgentResponseSchema: GenMessage<DeleteAgentResponse>;
/**
 * @generated from message tank.agentops.v1.AssignAgentRequest
 */
export type AssignAgentRequest = Message<"tank.agentops.v1.AssignAgentRequest"> & {
    /**
     * @generated from field: string workspace_id = 1;
     */
    workspaceId: string;
    /**
     * @generated from field: string team_id = 2;
     */
    teamId: string;
    /**
     * Agent.id
     *
     * @generated from field: string id = 3;
     */
    id: string;
    /**
     * default specialist
     *
     * @generated from field: tank.agentops.v1.Seat seat = 4;
     */
    seat: Seat;
};
/**
 * Describes the message tank.agentops.v1.AssignAgentRequest.
 * Use `create(AssignAgentRequestSchema)` to create a new message.
 */
export declare const AssignAgentRequestSchema: GenMessage<AssignAgentRequest>;
/**
 * @generated from message tank.agentops.v1.AssignAgentResponse
 */
export type AssignAgentResponse = Message<"tank.agentops.v1.AssignAgentResponse"> & {
    /**
     * @generated from field: tank.agentops.v1.Team team = 1;
     */
    team?: Team;
};
/**
 * Describes the message tank.agentops.v1.AssignAgentResponse.
 * Use `create(AssignAgentResponseSchema)` to create a new message.
 */
export declare const AssignAgentResponseSchema: GenMessage<AssignAgentResponse>;
/**
 * @generated from message tank.agentops.v1.UnassignAgentRequest
 */
export type UnassignAgentRequest = Message<"tank.agentops.v1.UnassignAgentRequest"> & {
    /**
     * @generated from field: string workspace_id = 1;
     */
    workspaceId: string;
    /**
     * @generated from field: string team_id = 2;
     */
    teamId: string;
    /**
     * @generated from field: string id = 3;
     */
    id: string;
};
/**
 * Describes the message tank.agentops.v1.UnassignAgentRequest.
 * Use `create(UnassignAgentRequestSchema)` to create a new message.
 */
export declare const UnassignAgentRequestSchema: GenMessage<UnassignAgentRequest>;
/**
 * @generated from message tank.agentops.v1.UnassignAgentResponse
 */
export type UnassignAgentResponse = Message<"tank.agentops.v1.UnassignAgentResponse"> & {
    /**
     * @generated from field: tank.agentops.v1.Team team = 1;
     */
    team?: Team;
};
/**
 * Describes the message tank.agentops.v1.UnassignAgentResponse.
 * Use `create(UnassignAgentResponseSchema)` to create a new message.
 */
export declare const UnassignAgentResponseSchema: GenMessage<UnassignAgentResponse>;
/**
 * A change an agent proposes to its own persona or tools, from its track record, a
 * training session or an eval. Nothing changes until a person accepts it, and an
 * accepted one can be rolled back.
 *
 * @generated from message tank.agentops.v1.Amendment
 */
export type Amendment = Message<"tank.agentops.v1.Amendment"> & {
    /**
     * @generated from field: string id = 1;
     */
    id: string;
    /**
     * Agent.id
     *
     * @generated from field: string agent_id = 2;
     */
    agentId: string;
    /**
     * track_record | training | eval | overturned
     *
     * @generated from field: string source = 3;
     */
    source: string;
    /**
     * "Was wrong twice about deploy timing: now flags it"
     *
     * @generated from field: string summary = 4;
     */
    summary: string;
    /**
     * the persona (or tool) as it was
     *
     * @generated from field: string before = 5;
     */
    before: string;
    /**
     * as it would be
     *
     * @generated from field: string after = 6;
     */
    after: string;
    /**
     * run ids, decision ids, session ids
     *
     * @generated from field: repeated string evidence = 7;
     */
    evidence: string[];
    /**
     * @generated from field: tank.agentops.v1.AmendmentStatus status = 8;
     */
    status: AmendmentStatus;
    /**
     * @generated from field: string decided_by = 9;
     */
    decidedBy: string;
    /**
     * @generated from field: google.protobuf.Timestamp created_at = 10;
     */
    createdAt?: Timestamp;
    /**
     * @generated from field: google.protobuf.Timestamp decided_at = 11;
     */
    decidedAt?: Timestamp;
    /**
     * persona | tool:<name>
     *
     * @generated from field: string target = 12;
     */
    target: string;
};
/**
 * Describes the message tank.agentops.v1.Amendment.
 * Use `create(AmendmentSchema)` to create a new message.
 */
export declare const AmendmentSchema: GenMessage<Amendment>;
/**
 * @generated from message tank.agentops.v1.ListAmendmentsRequest
 */
export type ListAmendmentsRequest = Message<"tank.agentops.v1.ListAmendmentsRequest"> & {
    /**
     * @generated from field: string workspace_id = 1;
     */
    workspaceId: string;
    /**
     * empty = every agent
     *
     * @generated from field: string agent_id = 2;
     */
    agentId: string;
};
/**
 * Describes the message tank.agentops.v1.ListAmendmentsRequest.
 * Use `create(ListAmendmentsRequestSchema)` to create a new message.
 */
export declare const ListAmendmentsRequestSchema: GenMessage<ListAmendmentsRequest>;
/**
 * @generated from message tank.agentops.v1.ListAmendmentsResponse
 */
export type ListAmendmentsResponse = Message<"tank.agentops.v1.ListAmendmentsResponse"> & {
    /**
     * @generated from field: repeated tank.agentops.v1.Amendment amendments = 1;
     */
    amendments: Amendment[];
};
/**
 * Describes the message tank.agentops.v1.ListAmendmentsResponse.
 * Use `create(ListAmendmentsResponseSchema)` to create a new message.
 */
export declare const ListAmendmentsResponseSchema: GenMessage<ListAmendmentsResponse>;
/**
 * @generated from message tank.agentops.v1.DecideAmendmentRequest
 */
export type DecideAmendmentRequest = Message<"tank.agentops.v1.DecideAmendmentRequest"> & {
    /**
     * @generated from field: string workspace_id = 1;
     */
    workspaceId: string;
    /**
     * @generated from field: string id = 2;
     */
    id: string;
    /**
     * ACCEPTED, DECLINED or ROLLED_BACK
     *
     * @generated from field: tank.agentops.v1.AmendmentStatus status = 3;
     */
    status: AmendmentStatus;
};
/**
 * Describes the message tank.agentops.v1.DecideAmendmentRequest.
 * Use `create(DecideAmendmentRequestSchema)` to create a new message.
 */
export declare const DecideAmendmentRequestSchema: GenMessage<DecideAmendmentRequest>;
/**
 * @generated from message tank.agentops.v1.DecideAmendmentResponse
 */
export type DecideAmendmentResponse = Message<"tank.agentops.v1.DecideAmendmentResponse"> & {
    /**
     * @generated from field: tank.agentops.v1.Amendment amendment = 1;
     */
    amendment?: Amendment;
    /**
     * @generated from field: tank.agentops.v1.Agent agent = 2;
     */
    agent?: Agent;
};
/**
 * Describes the message tank.agentops.v1.DecideAmendmentResponse.
 * Use `create(DecideAmendmentResponseSchema)` to create a new message.
 */
export declare const DecideAmendmentResponseSchema: GenMessage<DecideAmendmentResponse>;
/**
 * One stretch of idle time spent on the craft.
 *
 * @generated from message tank.agentops.v1.TrainingSession
 */
export type TrainingSession = Message<"tank.agentops.v1.TrainingSession"> & {
    /**
     * @generated from field: string id = 1;
     */
    id: string;
    /**
     * @generated from field: string agent_id = 2;
     */
    agentId: string;
    /**
     * study | tools | research | apprentice
     *
     * @generated from field: string mode = 3;
     */
    mode: string;
    /**
     * what it worked on
     *
     * @generated from field: string focus = 4;
     */
    focus: string;
    /**
     * @generated from field: google.protobuf.Timestamp started_at = 5;
     */
    startedAt?: Timestamp;
    /**
     * @generated from field: google.protobuf.Timestamp ended_at = 6;
     */
    endedAt?: Timestamp;
    /**
     * @generated from field: int32 minutes = 7;
     */
    minutes: number;
    /**
     * @generated from field: double cost_usd = 8;
     */
    costUsd: number;
    /**
     * what it learned or built
     *
     * @generated from field: string summary = 9;
     */
    summary: string;
    /**
     * pages, threads, urls it read
     *
     * @generated from field: repeated string sources = 10;
     */
    sources: string[];
    /**
     * the diff it proposed, if any
     *
     * @generated from field: string amendment_id = 11;
     */
    amendmentId: string;
    /**
     * its benchmark, before and after
     *
     * @generated from field: double score_before = 12;
     */
    scoreBefore: number;
    /**
     * @generated from field: double score_after = 13;
     */
    scoreAfter: number;
    /**
     * @generated from field: string benchmark_id = 14;
     */
    benchmarkId: string;
    /**
     * @generated from field: string run_id = 15;
     */
    runId: string;
};
/**
 * Describes the message tank.agentops.v1.TrainingSession.
 * Use `create(TrainingSessionSchema)` to create a new message.
 */
export declare const TrainingSessionSchema: GenMessage<TrainingSession>;
/**
 * @generated from message tank.agentops.v1.ListTrainingSessionsRequest
 */
export type ListTrainingSessionsRequest = Message<"tank.agentops.v1.ListTrainingSessionsRequest"> & {
    /**
     * @generated from field: string workspace_id = 1;
     */
    workspaceId: string;
    /**
     * @generated from field: string agent_id = 2;
     */
    agentId: string;
};
/**
 * Describes the message tank.agentops.v1.ListTrainingSessionsRequest.
 * Use `create(ListTrainingSessionsRequestSchema)` to create a new message.
 */
export declare const ListTrainingSessionsRequestSchema: GenMessage<ListTrainingSessionsRequest>;
/**
 * @generated from message tank.agentops.v1.ListTrainingSessionsResponse
 */
export type ListTrainingSessionsResponse = Message<"tank.agentops.v1.ListTrainingSessionsResponse"> & {
    /**
     * @generated from field: repeated tank.agentops.v1.TrainingSession sessions = 1;
     */
    sessions: TrainingSession[];
};
/**
 * Describes the message tank.agentops.v1.ListTrainingSessionsResponse.
 * Use `create(ListTrainingSessionsResponseSchema)` to create a new message.
 */
export declare const ListTrainingSessionsResponseSchema: GenMessage<ListTrainingSessionsResponse>;
/**
 * A test an agent writes for itself from the calls it got wrong or was unsure of.
 *
 * @generated from message tank.agentops.v1.BenchmarkCase
 */
export type BenchmarkCase = Message<"tank.agentops.v1.BenchmarkCase"> & {
    /**
     * @generated from field: string id = 1;
     */
    id: string;
    /**
     * @generated from field: string situation = 2;
     */
    situation: string;
    /**
     * what actually turned out right
     *
     * @generated from field: string expected = 3;
     */
    expected: string;
    /**
     * the real past call it comes from
     *
     * @generated from field: string source_run_id = 4;
     */
    sourceRunId: string;
    /**
     * whose call (apprenticeship: the best agent in the craft)
     *
     * @generated from field: string source_agent_id = 5;
     */
    sourceAgentId: string;
    /**
     * @generated from field: bool passed_before = 6;
     */
    passedBefore: boolean;
    /**
     * @generated from field: bool passed_after = 7;
     */
    passedAfter: boolean;
};
/**
 * Describes the message tank.agentops.v1.BenchmarkCase.
 * Use `create(BenchmarkCaseSchema)` to create a new message.
 */
export declare const BenchmarkCaseSchema: GenMessage<BenchmarkCase>;
/**
 * @generated from message tank.agentops.v1.Benchmark
 */
export type Benchmark = Message<"tank.agentops.v1.Benchmark"> & {
    /**
     * @generated from field: string id = 1;
     */
    id: string;
    /**
     * @generated from field: string agent_id = 2;
     */
    agentId: string;
    /**
     * @generated from field: string craft = 3;
     */
    craft: string;
    /**
     * @generated from field: repeated tank.agentops.v1.BenchmarkCase cases = 4;
     */
    cases: BenchmarkCase[];
    /**
     * 0..1
     *
     * @generated from field: double score_before = 5;
     */
    scoreBefore: number;
    /**
     * @generated from field: double score_after = 6;
     */
    scoreAfter: number;
    /**
     * @generated from field: google.protobuf.Timestamp created_at = 7;
     */
    createdAt?: Timestamp;
    /**
     * @generated from field: google.protobuf.Timestamp scored_at = 8;
     */
    scoredAt?: Timestamp;
};
/**
 * Describes the message tank.agentops.v1.Benchmark.
 * Use `create(BenchmarkSchema)` to create a new message.
 */
export declare const BenchmarkSchema: GenMessage<Benchmark>;
/**
 * @generated from message tank.agentops.v1.ListBenchmarksRequest
 */
export type ListBenchmarksRequest = Message<"tank.agentops.v1.ListBenchmarksRequest"> & {
    /**
     * @generated from field: string workspace_id = 1;
     */
    workspaceId: string;
    /**
     * @generated from field: string agent_id = 2;
     */
    agentId: string;
};
/**
 * Describes the message tank.agentops.v1.ListBenchmarksRequest.
 * Use `create(ListBenchmarksRequestSchema)` to create a new message.
 */
export declare const ListBenchmarksRequestSchema: GenMessage<ListBenchmarksRequest>;
/**
 * @generated from message tank.agentops.v1.ListBenchmarksResponse
 */
export type ListBenchmarksResponse = Message<"tank.agentops.v1.ListBenchmarksResponse"> & {
    /**
     * @generated from field: repeated tank.agentops.v1.Benchmark benchmarks = 1;
     */
    benchmarks: Benchmark[];
};
/**
 * Describes the message tank.agentops.v1.ListBenchmarksResponse.
 * Use `create(ListBenchmarksResponseSchema)` to create a new message.
 */
export declare const ListBenchmarksResponseSchema: GenMessage<ListBenchmarksResponse>;
/**
 * Scores over time, for an agent or a team.
 *
 * @generated from message tank.agentops.v1.ScorePoint
 */
export type ScorePoint = Message<"tank.agentops.v1.ScorePoint"> & {
    /**
     * @generated from field: google.protobuf.Timestamp at = 1;
     */
    at?: Timestamp;
    /**
     * benchmark pass rate and accepted work over judged work
     *
     * @generated from field: double accuracy = 2;
     */
    accuracy: number;
    /**
     * average per finished run
     *
     * @generated from field: double cost_usd = 3;
     */
    costUsd: number;
    /**
     * average per finished run
     *
     * @generated from field: double minutes = 4;
     */
    minutes: number;
    /**
     * work rolled back, rejected or overturned, over finished
     *
     * @generated from field: double override_rate = 5;
     */
    overrideRate: number;
    /**
     * team only: accepted hand-offs and won bids that held
     *
     * @generated from field: double handoff_quality = 6;
     */
    handoffQuality: number;
    /**
     * @generated from field: int32 samples = 7;
     */
    samples: number;
};
/**
 * Describes the message tank.agentops.v1.ScorePoint.
 * Use `create(ScorePointSchema)` to create a new message.
 */
export declare const ScorePointSchema: GenMessage<ScorePoint>;
/**
 * @generated from message tank.agentops.v1.Scoreboard
 */
export type Scoreboard = Message<"tank.agentops.v1.Scoreboard"> & {
    /**
     * agent | team
     *
     * @generated from field: string subject = 1;
     */
    subject: string;
    /**
     * @generated from field: string subject_id = 2;
     */
    subjectId: string;
    /**
     * @generated from field: tank.agentops.v1.ScorePoint now = 3;
     */
    now?: ScorePoint;
    /**
     * oldest first, one per eval
     *
     * @generated from field: repeated tank.agentops.v1.ScorePoint history = 4;
     */
    history: ScorePoint[];
    /**
     * Team only: how the team did against its best single agent on the same asks.
     *
     * @generated from field: double vs_solo = 5;
     */
    vsSolo: number;
    /**
     * @generated from field: repeated string notes = 6;
     */
    notes: string[];
};
/**
 * Describes the message tank.agentops.v1.Scoreboard.
 * Use `create(ScoreboardSchema)` to create a new message.
 */
export declare const ScoreboardSchema: GenMessage<Scoreboard>;
/**
 * @generated from message tank.agentops.v1.GetScoreboardRequest
 */
export type GetScoreboardRequest = Message<"tank.agentops.v1.GetScoreboardRequest"> & {
    /**
     * @generated from field: string workspace_id = 1;
     */
    workspaceId: string;
    /**
     * one of agent_id or team_id
     *
     * @generated from field: string agent_id = 2;
     */
    agentId: string;
    /**
     * @generated from field: string team_id = 3;
     */
    teamId: string;
};
/**
 * Describes the message tank.agentops.v1.GetScoreboardRequest.
 * Use `create(GetScoreboardRequestSchema)` to create a new message.
 */
export declare const GetScoreboardRequestSchema: GenMessage<GetScoreboardRequest>;
/**
 * @generated from message tank.agentops.v1.GetScoreboardResponse
 */
export type GetScoreboardResponse = Message<"tank.agentops.v1.GetScoreboardResponse"> & {
    /**
     * @generated from field: tank.agentops.v1.Scoreboard scoreboard = 1;
     */
    scoreboard?: Scoreboard;
};
/**
 * Describes the message tank.agentops.v1.GetScoreboardResponse.
 * Use `create(GetScoreboardResponseSchema)` to create a new message.
 */
export declare const GetScoreboardResponseSchema: GenMessage<GetScoreboardResponse>;
/**
 * @generated from message tank.agentops.v1.GetRouterSavingsRequest
 */
export type GetRouterSavingsRequest = Message<"tank.agentops.v1.GetRouterSavingsRequest"> & {
    /**
     * @generated from field: string workspace_id = 1;
     */
    workspaceId: string;
    /**
     * @generated from field: string agent_id = 2;
     */
    agentId: string;
    /**
     * 0 = 30
     *
     * @generated from field: int32 days = 3;
     */
    days: number;
};
/**
 * Describes the message tank.agentops.v1.GetRouterSavingsRequest.
 * Use `create(GetRouterSavingsRequestSchema)` to create a new message.
 */
export declare const GetRouterSavingsRequestSchema: GenMessage<GetRouterSavingsRequest>;
/**
 * One tier's share of a router agent's asks.
 *
 * @generated from message tank.agentops.v1.RouterTierUse
 */
export type RouterTierUse = Message<"tank.agentops.v1.RouterTierUse"> & {
    /**
     * tool | cache | neural | frontier
     *
     * @generated from field: string tier = 1;
     */
    tier: string;
    /**
     * @generated from field: int32 asks = 2;
     */
    asks: number;
    /**
     * Neural's for the cheap tiers; a frontier tier's are its runs'
     *
     * @generated from field: int64 input_tokens = 3;
     */
    inputTokens: bigint;
    /**
     * @generated from field: int64 output_tokens = 4;
     */
    outputTokens: bigint;
    /**
     * the asker said it was right
     *
     * @generated from field: int32 accepted = 5;
     */
    accepted: number;
    /**
     * the asker said it was wrong
     *
     * @generated from field: int32 corrected = 6;
     */
    corrected: number;
};
/**
 * Describes the message tank.agentops.v1.RouterTierUse.
 * Use `create(RouterTierUseSchema)` to create a new message.
 */
export declare const RouterTierUseSchema: GenMessage<RouterTierUse>;
/**
 * @generated from message tank.agentops.v1.RouterSavings
 */
export type RouterSavings = Message<"tank.agentops.v1.RouterSavings"> & {
    /**
     * @generated from field: string agent_id = 1;
     */
    agentId: string;
    /**
     * @generated from field: int32 days = 2;
     */
    days: number;
    /**
     * @generated from field: int32 asks = 3;
     */
    asks: number;
    /**
     * @generated from field: repeated tank.agentops.v1.RouterTierUse tiers = 4;
     */
    tiers: RouterTierUse[];
    /**
     * Frontier tokens this agent spent, per ask it took.
     *
     * @generated from field: double frontier_tokens_per_ask = 5;
     */
    frontierTokensPerAsk: number;
    /**
     * The workspace's other agents (@tank and the crew): frontier tokens per run, over the same
     * days, and how many runs that averages. 0 runs means there is no baseline yet.
     *
     * @generated from field: double baseline_tokens_per_ask = 6;
     */
    baselineTokensPerAsk: number;
    /**
     * @generated from field: int32 baseline_runs = 7;
     */
    baselineRuns: number;
    /**
     * 1 - frontier_tokens_per_ask / baseline_tokens_per_ask, 0 with no baseline.
     *
     * @generated from field: double saved_share = 8;
     */
    savedShare: number;
    /**
     * @generated from field: double cache_hit_rate = 9;
     */
    cacheHitRate: number;
    /**
     * Neural's agreement with the frontier answers it shadowed, 0..1, and over how many.
     *
     * @generated from field: double shadow_agreement = 10;
     */
    shadowAgreement: number;
    /**
     * @generated from field: int32 shadow_scored = 11;
     */
    shadowScored: number;
};
/**
 * Describes the message tank.agentops.v1.RouterSavings.
 * Use `create(RouterSavingsSchema)` to create a new message.
 */
export declare const RouterSavingsSchema: GenMessage<RouterSavings>;
/**
 * @generated from message tank.agentops.v1.GetRouterSavingsResponse
 */
export type GetRouterSavingsResponse = Message<"tank.agentops.v1.GetRouterSavingsResponse"> & {
    /**
     * @generated from field: tank.agentops.v1.RouterSavings savings = 1;
     */
    savings?: RouterSavings;
};
/**
 * Describes the message tank.agentops.v1.GetRouterSavingsResponse.
 * Use `create(GetRouterSavingsResponseSchema)` to create a new message.
 */
export declare const GetRouterSavingsResponseSchema: GenMessage<GetRouterSavingsResponse>;
/**
 * Who took incoming team work and why: agents bid on their record and load.
 *
 * @generated from message tank.agentops.v1.Bid
 */
export type Bid = Message<"tank.agentops.v1.Bid"> & {
    /**
     * @generated from field: string agent_id = 1;
     */
    agentId: string;
    /**
     * its record on this kind of work, 0..1
     *
     * @generated from field: double fit = 2;
     */
    fit: number;
    /**
     * what it is carrying now, 0..1
     *
     * @generated from field: double load = 3;
     */
    load: number;
    /**
     * @generated from field: double score = 4;
     */
    score: number;
    /**
     * "@qa got this wrong last time; I'll take it"
     *
     * @generated from field: string reason = 5;
     */
    reason: string;
};
/**
 * Describes the message tank.agentops.v1.Bid.
 * Use `create(BidSchema)` to create a new message.
 */
export declare const BidSchema: GenMessage<Bid>;
/**
 * @generated from message tank.agentops.v1.Negotiation
 */
export type Negotiation = Message<"tank.agentops.v1.Negotiation"> & {
    /**
     * @generated from field: string id = 1;
     */
    id: string;
    /**
     * @generated from field: string team_id = 2;
     */
    teamId: string;
    /**
     * @generated from field: string ask = 3;
     */
    ask: string;
    /**
     * @generated from field: string kind = 4;
     */
    kind: string;
    /**
     * @generated from field: repeated tank.agentops.v1.Bid bids = 5;
     */
    bids: Bid[];
    /**
     * @generated from field: string winner_agent_id = 6;
     */
    winnerAgentId: string;
    /**
     * @generated from field: string reason = 7;
     */
    reason: string;
    /**
     * @generated from field: string run_id = 8;
     */
    runId: string;
    /**
     * @generated from field: string channel_id = 9;
     */
    channelId: string;
    /**
     * @generated from field: google.protobuf.Timestamp at = 10;
     */
    at?: Timestamp;
    /**
     * A mid-task hand-off: the agent saw it was the wrong one for the job.
     *
     * @generated from field: bool handoff = 11;
     */
    handoff: boolean;
    /**
     * @generated from field: string from_agent_id = 12;
     */
    fromAgentId: string;
};
/**
 * Describes the message tank.agentops.v1.Negotiation.
 * Use `create(NegotiationSchema)` to create a new message.
 */
export declare const NegotiationSchema: GenMessage<Negotiation>;
/**
 * @generated from message tank.agentops.v1.ListNegotiationsRequest
 */
export type ListNegotiationsRequest = Message<"tank.agentops.v1.ListNegotiationsRequest"> & {
    /**
     * @generated from field: string workspace_id = 1;
     */
    workspaceId: string;
    /**
     * @generated from field: string team_id = 2;
     */
    teamId: string;
    /**
     * @generated from field: int32 limit = 3;
     */
    limit: number;
};
/**
 * Describes the message tank.agentops.v1.ListNegotiationsRequest.
 * Use `create(ListNegotiationsRequestSchema)` to create a new message.
 */
export declare const ListNegotiationsRequestSchema: GenMessage<ListNegotiationsRequest>;
/**
 * @generated from message tank.agentops.v1.ListNegotiationsResponse
 */
export type ListNegotiationsResponse = Message<"tank.agentops.v1.ListNegotiationsResponse"> & {
    /**
     * @generated from field: repeated tank.agentops.v1.Negotiation negotiations = 1;
     */
    negotiations: Negotiation[];
};
/**
 * Describes the message tank.agentops.v1.ListNegotiationsResponse.
 * Use `create(ListNegotiationsResponseSchema)` to create a new message.
 */
export declare const ListNegotiationsResponseSchema: GenMessage<ListNegotiationsResponse>;
/**
 * Two agents held in tension, surfaced to a person rather than averaged away.
 *
 * @generated from message tank.agentops.v1.Position
 */
export type Position = Message<"tank.agentops.v1.Position"> & {
    /**
     * @generated from field: string agent_id = 1;
     */
    agentId: string;
    /**
     * speed | risk | cost | ...
     *
     * @generated from field: string stance = 2;
     */
    stance: string;
    /**
     * @generated from field: string argument = 3;
     */
    argument: string;
};
/**
 * Describes the message tank.agentops.v1.Position.
 * Use `create(PositionSchema)` to create a new message.
 */
export declare const PositionSchema: GenMessage<Position>;
/**
 * @generated from message tank.agentops.v1.Disagreement
 */
export type Disagreement = Message<"tank.agentops.v1.Disagreement"> & {
    /**
     * @generated from field: string id = 1;
     */
    id: string;
    /**
     * @generated from field: string team_id = 2;
     */
    teamId: string;
    /**
     * @generated from field: string question = 3;
     */
    question: string;
    /**
     * @generated from field: repeated tank.agentops.v1.Position positions = 4;
     */
    positions: Position[];
    /**
     * open | resolved
     *
     * @generated from field: string status = 5;
     */
    status: string;
    /**
     * @generated from field: string resolution = 6;
     */
    resolution: string;
    /**
     * @generated from field: string resolved_by = 7;
     */
    resolvedBy: string;
    /**
     * @generated from field: string channel_id = 8;
     */
    channelId: string;
    /**
     * @generated from field: string thread_root_id = 9;
     */
    threadRootId: string;
    /**
     * @generated from field: string run_id = 10;
     */
    runId: string;
    /**
     * @generated from field: google.protobuf.Timestamp at = 11;
     */
    at?: Timestamp;
};
/**
 * Describes the message tank.agentops.v1.Disagreement.
 * Use `create(DisagreementSchema)` to create a new message.
 */
export declare const DisagreementSchema: GenMessage<Disagreement>;
/**
 * @generated from message tank.agentops.v1.ListDisagreementsRequest
 */
export type ListDisagreementsRequest = Message<"tank.agentops.v1.ListDisagreementsRequest"> & {
    /**
     * @generated from field: string workspace_id = 1;
     */
    workspaceId: string;
    /**
     * @generated from field: string team_id = 2;
     */
    teamId: string;
};
/**
 * Describes the message tank.agentops.v1.ListDisagreementsRequest.
 * Use `create(ListDisagreementsRequestSchema)` to create a new message.
 */
export declare const ListDisagreementsRequestSchema: GenMessage<ListDisagreementsRequest>;
/**
 * @generated from message tank.agentops.v1.ListDisagreementsResponse
 */
export type ListDisagreementsResponse = Message<"tank.agentops.v1.ListDisagreementsResponse"> & {
    /**
     * @generated from field: repeated tank.agentops.v1.Disagreement disagreements = 1;
     */
    disagreements: Disagreement[];
};
/**
 * Describes the message tank.agentops.v1.ListDisagreementsResponse.
 * Use `create(ListDisagreementsResponseSchema)` to create a new message.
 */
export declare const ListDisagreementsResponseSchema: GenMessage<ListDisagreementsResponse>;
/**
 * @generated from message tank.agentops.v1.ResolveDisagreementRequest
 */
export type ResolveDisagreementRequest = Message<"tank.agentops.v1.ResolveDisagreementRequest"> & {
    /**
     * @generated from field: string workspace_id = 1;
     */
    workspaceId: string;
    /**
     * @generated from field: string id = 2;
     */
    id: string;
    /**
     * the side taken, or the person's own words
     *
     * @generated from field: string resolution = 3;
     */
    resolution: string;
};
/**
 * Describes the message tank.agentops.v1.ResolveDisagreementRequest.
 * Use `create(ResolveDisagreementRequestSchema)` to create a new message.
 */
export declare const ResolveDisagreementRequestSchema: GenMessage<ResolveDisagreementRequest>;
/**
 * @generated from message tank.agentops.v1.ResolveDisagreementResponse
 */
export type ResolveDisagreementResponse = Message<"tank.agentops.v1.ResolveDisagreementResponse"> & {
    /**
     * @generated from field: tank.agentops.v1.Disagreement disagreement = 1;
     */
    disagreement?: Disagreement;
};
/**
 * Describes the message tank.agentops.v1.ResolveDisagreementResponse.
 * Use `create(ResolveDisagreementResponseSchema)` to create a new message.
 */
export declare const ResolveDisagreementResponseSchema: GenMessage<ResolveDisagreementResponse>;
/**
 * Why an agent acted, written once at the action and never regenerated, so asking
 * twice gets the same answer. An overturned decision traces back to who made it.
 *
 * @generated from message tank.agentops.v1.Decision
 */
export type Decision = Message<"tank.agentops.v1.Decision"> & {
    /**
     * @generated from field: string id = 1;
     */
    id: string;
    /**
     * @generated from field: string agent_id = 2;
     */
    agentId: string;
    /**
     * @generated from field: string team_id = 3;
     */
    teamId: string;
    /**
     * @generated from field: string run_id = 4;
     */
    runId: string;
    /**
     * @generated from field: string action = 5;
     */
    action: string;
    /**
     * @generated from field: string why = 6;
     */
    why: string;
    /**
     * 0..1, its own
     *
     * @generated from field: double confidence = 7;
     */
    confidence: number;
    /**
     * easy | hard | none
     *
     * @generated from field: string reversibility = 8;
     */
    reversibility: string;
    /**
     * @generated from field: google.protobuf.Timestamp at = 9;
     */
    at?: Timestamp;
    /**
     * the decision, run or person that overturned it
     *
     * @generated from field: string overturned_by = 10;
     */
    overturnedBy: string;
    /**
     * @generated from field: google.protobuf.Timestamp overturned_at = 11;
     */
    overturnedAt?: Timestamp;
};
/**
 * Describes the message tank.agentops.v1.Decision.
 * Use `create(DecisionSchema)` to create a new message.
 */
export declare const DecisionSchema: GenMessage<Decision>;
/**
 * @generated from message tank.agentops.v1.ListDecisionsRequest
 */
export type ListDecisionsRequest = Message<"tank.agentops.v1.ListDecisionsRequest"> & {
    /**
     * @generated from field: string workspace_id = 1;
     */
    workspaceId: string;
    /**
     * @generated from field: string agent_id = 2;
     */
    agentId: string;
    /**
     * @generated from field: string team_id = 3;
     */
    teamId: string;
    /**
     * @generated from field: int32 limit = 4;
     */
    limit: number;
};
/**
 * Describes the message tank.agentops.v1.ListDecisionsRequest.
 * Use `create(ListDecisionsRequestSchema)` to create a new message.
 */
export declare const ListDecisionsRequestSchema: GenMessage<ListDecisionsRequest>;
/**
 * @generated from message tank.agentops.v1.ListDecisionsResponse
 */
export type ListDecisionsResponse = Message<"tank.agentops.v1.ListDecisionsResponse"> & {
    /**
     * @generated from field: repeated tank.agentops.v1.Decision decisions = 1;
     */
    decisions: Decision[];
};
/**
 * Describes the message tank.agentops.v1.ListDecisionsResponse.
 * Use `create(ListDecisionsResponseSchema)` to create a new message.
 */
export declare const ListDecisionsResponseSchema: GenMessage<ListDecisionsResponse>;
/**
 * The living org: every team and agent as they are right now, what each team has
 * learned, and what the overseer noticed (duplicated work, an idle team, a goal past
 * its end, a solo agent ready for a team).
 *
 * @generated from message tank.agentops.v1.OrgTeam
 */
export type OrgTeam = Message<"tank.agentops.v1.OrgTeam"> & {
    /**
     * @generated from field: string team_id = 1;
     */
    teamId: string;
    /**
     * @generated from field: string name = 2;
     */
    name: string;
    /**
     * @generated from field: string goal = 3;
     */
    goal: string;
    /**
     * @generated from field: repeated string agent_ids = 4;
     */
    agentIds: string[];
    /**
     * titles of its Atlas pages and memory lines
     *
     * @generated from field: repeated string learned = 5;
     */
    learned: string[];
    /**
     * working | idle | paused | overdue
     *
     * @generated from field: string state = 6;
     */
    state: string;
    /**
     * @generated from field: int32 running_now = 7;
     */
    runningNow: number;
};
/**
 * Describes the message tank.agentops.v1.OrgTeam.
 * Use `create(OrgTeamSchema)` to create a new message.
 */
export declare const OrgTeamSchema: GenMessage<OrgTeam>;
/**
 * @generated from message tank.agentops.v1.OrgNotice
 */
export type OrgNotice = Message<"tank.agentops.v1.OrgNotice"> & {
    /**
     * duplicate | idle | overdue | candidate | near_cap | nominate
     *
     * @generated from field: string kind = 1;
     */
    kind: string;
    /**
     * @generated from field: string text = 2;
     */
    text: string;
    /**
     * @generated from field: repeated string agent_ids = 3;
     */
    agentIds: string[];
    /**
     * @generated from field: repeated string team_ids = 4;
     */
    teamIds: string[];
};
/**
 * Describes the message tank.agentops.v1.OrgNotice.
 * Use `create(OrgNoticeSchema)` to create a new message.
 */
export declare const OrgNoticeSchema: GenMessage<OrgNotice>;
/**
 * @generated from message tank.agentops.v1.GetOrgChartRequest
 */
export type GetOrgChartRequest = Message<"tank.agentops.v1.GetOrgChartRequest"> & {
    /**
     * @generated from field: string workspace_id = 1;
     */
    workspaceId: string;
};
/**
 * Describes the message tank.agentops.v1.GetOrgChartRequest.
 * Use `create(GetOrgChartRequestSchema)` to create a new message.
 */
export declare const GetOrgChartRequestSchema: GenMessage<GetOrgChartRequest>;
/**
 * @generated from message tank.agentops.v1.GetOrgChartResponse
 */
export type GetOrgChartResponse = Message<"tank.agentops.v1.GetOrgChartResponse"> & {
    /**
     * @generated from field: repeated tank.agentops.v1.OrgTeam teams = 1;
     */
    teams: OrgTeam[];
    /**
     * @generated from field: repeated tank.agentops.v1.Agent agents = 2;
     */
    agents: Agent[];
    /**
     * @generated from field: repeated tank.agentops.v1.OrgNotice notices = 3;
     */
    notices: OrgNotice[];
};
/**
 * Describes the message tank.agentops.v1.GetOrgChartResponse.
 * Use `create(GetOrgChartResponseSchema)` to create a new message.
 */
export declare const GetOrgChartResponseSchema: GenMessage<GetOrgChartResponse>;
/**
 * Where a member sits in the team.
 *
 * @generated from enum tank.agentops.v1.Seat
 */
export declare enum Seat {
    /**
     * @generated from enum value: SEAT_UNSPECIFIED = 0;
     */
    UNSPECIFIED = 0,
    /**
     * receives the team's asks; decides what to hand to whom
     *
     * @generated from enum value: SEAT_COORDINATOR = 1;
     */
    COORDINATOR = 1,
    /**
     * does bounded work and reports back
     *
     * @generated from enum value: SEAT_SPECIALIST = 2;
     */
    SPECIALIST = 2,
    /**
     * a person on the team: a hand-off to them is a question with a deadline
     *
     * @generated from enum value: SEAT_PERSON = 3;
     */
    PERSON = 3
}
/**
 * Describes the enum tank.agentops.v1.Seat.
 */
export declare const SeatSchema: GenEnum<Seat>;
/**
 * How often something reads its channels and acts without being asked.
 *
 * @generated from enum tank.agentops.v1.Cadence
 */
export declare enum Cadence {
    /**
     * @generated from enum value: CADENCE_UNSPECIFIED = 0;
     */
    UNSPECIFIED = 0,
    /**
     * about once a day per channel
     *
     * @generated from enum value: CADENCE_DAILY = 1;
     */
    DAILY = 1,
    /**
     * every few hours
     *
     * @generated from enum value: CADENCE_HOURS = 2;
     */
    HOURS = 2,
    /**
     * every half hour
     *
     * @generated from enum value: CADENCE_HALF_HOUR = 3;
     */
    HALF_HOUR = 3
}
/**
 * Describes the enum tank.agentops.v1.Cadence.
 */
export declare const CadenceSchema: GenEnum<Cadence>;
/**
 * @generated from enum tank.agentops.v1.AgentStatus
 */
export declare enum AgentStatus {
    /**
     * @generated from enum value: AGENT_STATUS_UNSPECIFIED = 0;
     */
    UNSPECIFIED = 0,
    /**
     * @generated from enum value: AGENT_STATUS_IDLE = 1;
     */
    IDLE = 1,
    /**
     * a run is going
     *
     * @generated from enum value: AGENT_STATUS_ACTIVE = 2;
     */
    ACTIVE = 2,
    /**
     * stopped at a guardrail, a cap or a question
     *
     * @generated from enum value: AGENT_STATUS_BLOCKED = 3;
     */
    BLOCKED = 3,
    /**
     * waiting on another agent's hand-off
     *
     * @generated from enum value: AGENT_STATUS_WAITING = 4;
     */
    WAITING = 4,
    /**
     * @generated from enum value: AGENT_STATUS_TRAINING = 5;
     */
    TRAINING = 5,
    /**
     * @generated from enum value: AGENT_STATUS_OFF = 6;
     */
    OFF = 6
}
/**
 * Describes the enum tank.agentops.v1.AgentStatus.
 */
export declare const AgentStatusSchema: GenEnum<AgentStatus>;
/**
 * @generated from enum tank.agentops.v1.AmendmentStatus
 */
export declare enum AmendmentStatus {
    /**
     * @generated from enum value: AMENDMENT_STATUS_UNSPECIFIED = 0;
     */
    UNSPECIFIED = 0,
    /**
     * @generated from enum value: AMENDMENT_STATUS_PROPOSED = 1;
     */
    PROPOSED = 1,
    /**
     * @generated from enum value: AMENDMENT_STATUS_ACCEPTED = 2;
     */
    ACCEPTED = 2,
    /**
     * @generated from enum value: AMENDMENT_STATUS_ROLLED_BACK = 3;
     */
    ROLLED_BACK = 3,
    /**
     * @generated from enum value: AMENDMENT_STATUS_DECLINED = 4;
     */
    DECLINED = 4
}
/**
 * Describes the enum tank.agentops.v1.AmendmentStatus.
 */
export declare const AmendmentStatusSchema: GenEnum<AmendmentStatus>;
/**
 * @generated from service tank.agentops.v1.OpsService
 */
export declare const OpsService: GenService<{
    /**
     * @generated from rpc tank.agentops.v1.OpsService.ListTeams
     */
    listTeams: {
        methodKind: "unary";
        input: typeof ListTeamsRequestSchema;
        output: typeof ListTeamsResponseSchema;
    };
    /**
     * @generated from rpc tank.agentops.v1.OpsService.GetTeam
     */
    getTeam: {
        methodKind: "unary";
        input: typeof GetTeamRequestSchema;
        output: typeof GetTeamResponseSchema;
    };
    /**
     * @generated from rpc tank.agentops.v1.OpsService.CreateTeam
     */
    createTeam: {
        methodKind: "unary";
        input: typeof CreateTeamRequestSchema;
        output: typeof CreateTeamResponseSchema;
    };
    /**
     * @generated from rpc tank.agentops.v1.OpsService.UpdateTeam
     */
    updateTeam: {
        methodKind: "unary";
        input: typeof UpdateTeamRequestSchema;
        output: typeof UpdateTeamResponseSchema;
    };
    /**
     * @generated from rpc tank.agentops.v1.OpsService.DeleteTeam
     */
    deleteTeam: {
        methodKind: "unary";
        input: typeof DeleteTeamRequestSchema;
        output: typeof DeleteTeamResponseSchema;
    };
    /**
     * @generated from rpc tank.agentops.v1.OpsService.AttachTeam
     */
    attachTeam: {
        methodKind: "unary";
        input: typeof AttachTeamRequestSchema;
        output: typeof AttachTeamResponseSchema;
    };
    /**
     * @generated from rpc tank.agentops.v1.OpsService.DetachTeam
     */
    detachTeam: {
        methodKind: "unary";
        input: typeof DetachTeamRequestSchema;
        output: typeof DetachTeamResponseSchema;
    };
    /**
     * @generated from rpc tank.agentops.v1.OpsService.ExportTeam
     */
    exportTeam: {
        methodKind: "unary";
        input: typeof ExportTeamRequestSchema;
        output: typeof ExportTeamResponseSchema;
    };
    /**
     * @generated from rpc tank.agentops.v1.OpsService.ImportTeam
     */
    importTeam: {
        methodKind: "unary";
        input: typeof ImportTeamRequestSchema;
        output: typeof ImportTeamResponseSchema;
    };
    /**
     * @generated from rpc tank.agentops.v1.OpsService.SetTeamPause
     */
    setTeamPause: {
        methodKind: "unary";
        input: typeof SetTeamPauseRequestSchema;
        output: typeof SetTeamPauseResponseSchema;
    };
    /**
     * @generated from rpc tank.agentops.v1.OpsService.StopTeam
     */
    stopTeam: {
        methodKind: "unary";
        input: typeof StopTeamRequestSchema;
        output: typeof StopTeamResponseSchema;
    };
    /**
     * @generated from rpc tank.agentops.v1.OpsService.SetTeamShift
     */
    setTeamShift: {
        methodKind: "unary";
        input: typeof SetTeamShiftRequestSchema;
        output: typeof SetTeamShiftResponseSchema;
    };
    /**
     * @generated from rpc tank.agentops.v1.OpsService.GetTeamReplay
     */
    getTeamReplay: {
        methodKind: "unary";
        input: typeof GetTeamReplayRequestSchema;
        output: typeof GetTeamReplayResponseSchema;
    };
    /**
     * @generated from rpc tank.agentops.v1.OpsService.PublishTemplate
     */
    publishTemplate: {
        methodKind: "unary";
        input: typeof PublishTemplateRequestSchema;
        output: typeof PublishTemplateResponseSchema;
    };
    /**
     * Agents: the workspace's crew, each usable solo or on teams.
     *
     * @generated from rpc tank.agentops.v1.OpsService.ListAgents
     */
    listAgents: {
        methodKind: "unary";
        input: typeof ListAgentsRequestSchema;
        output: typeof ListAgentsResponseSchema;
    };
    /**
     * @generated from rpc tank.agentops.v1.OpsService.CreateAgent
     */
    createAgent: {
        methodKind: "unary";
        input: typeof CreateAgentRequestSchema;
        output: typeof CreateAgentResponseSchema;
    };
    /**
     * @generated from rpc tank.agentops.v1.OpsService.UpdateAgent
     */
    updateAgent: {
        methodKind: "unary";
        input: typeof UpdateAgentRequestSchema;
        output: typeof UpdateAgentResponseSchema;
    };
    /**
     * @generated from rpc tank.agentops.v1.OpsService.DeleteAgent
     */
    deleteAgent: {
        methodKind: "unary";
        input: typeof DeleteAgentRequestSchema;
        output: typeof DeleteAgentResponseSchema;
    };
    /**
     * @generated from rpc tank.agentops.v1.OpsService.AssignAgent
     */
    assignAgent: {
        methodKind: "unary";
        input: typeof AssignAgentRequestSchema;
        output: typeof AssignAgentResponseSchema;
    };
    /**
     * @generated from rpc tank.agentops.v1.OpsService.UnassignAgent
     */
    unassignAgent: {
        methodKind: "unary";
        input: typeof UnassignAgentRequestSchema;
        output: typeof UnassignAgentResponseSchema;
    };
    /**
     * How agents get better, and the record of what they did.
     *
     * @generated from rpc tank.agentops.v1.OpsService.ListAmendments
     */
    listAmendments: {
        methodKind: "unary";
        input: typeof ListAmendmentsRequestSchema;
        output: typeof ListAmendmentsResponseSchema;
    };
    /**
     * @generated from rpc tank.agentops.v1.OpsService.DecideAmendment
     */
    decideAmendment: {
        methodKind: "unary";
        input: typeof DecideAmendmentRequestSchema;
        output: typeof DecideAmendmentResponseSchema;
    };
    /**
     * @generated from rpc tank.agentops.v1.OpsService.ListTrainingSessions
     */
    listTrainingSessions: {
        methodKind: "unary";
        input: typeof ListTrainingSessionsRequestSchema;
        output: typeof ListTrainingSessionsResponseSchema;
    };
    /**
     * @generated from rpc tank.agentops.v1.OpsService.ListBenchmarks
     */
    listBenchmarks: {
        methodKind: "unary";
        input: typeof ListBenchmarksRequestSchema;
        output: typeof ListBenchmarksResponseSchema;
    };
    /**
     * @generated from rpc tank.agentops.v1.OpsService.GetScoreboard
     */
    getScoreboard: {
        methodKind: "unary";
        input: typeof GetScoreboardRequestSchema;
        output: typeof GetScoreboardResponseSchema;
    };
    /**
     * A neural-router agent's savings: frontier tokens per ask against the workspace's other
     * agents, the cache hit rate, the tier mix and Neural's shadow agreement. Owners and admins.
     *
     * @generated from rpc tank.agentops.v1.OpsService.GetRouterSavings
     */
    getRouterSavings: {
        methodKind: "unary";
        input: typeof GetRouterSavingsRequestSchema;
        output: typeof GetRouterSavingsResponseSchema;
    };
    /**
     * @generated from rpc tank.agentops.v1.OpsService.ListNegotiations
     */
    listNegotiations: {
        methodKind: "unary";
        input: typeof ListNegotiationsRequestSchema;
        output: typeof ListNegotiationsResponseSchema;
    };
    /**
     * @generated from rpc tank.agentops.v1.OpsService.ListDisagreements
     */
    listDisagreements: {
        methodKind: "unary";
        input: typeof ListDisagreementsRequestSchema;
        output: typeof ListDisagreementsResponseSchema;
    };
    /**
     * @generated from rpc tank.agentops.v1.OpsService.ResolveDisagreement
     */
    resolveDisagreement: {
        methodKind: "unary";
        input: typeof ResolveDisagreementRequestSchema;
        output: typeof ResolveDisagreementResponseSchema;
    };
    /**
     * @generated from rpc tank.agentops.v1.OpsService.ListDecisions
     */
    listDecisions: {
        methodKind: "unary";
        input: typeof ListDecisionsRequestSchema;
        output: typeof ListDecisionsResponseSchema;
    };
    /**
     * @generated from rpc tank.agentops.v1.OpsService.GetOrgChart
     */
    getOrgChart: {
        methodKind: "unary";
        input: typeof GetOrgChartRequestSchema;
        output: typeof GetOrgChartResponseSchema;
    };
}>;

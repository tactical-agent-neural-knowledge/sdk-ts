import type { GenEnum, GenFile, GenMessage, GenService } from "@bufbuild/protobuf/codegenv1";
import type { Timestamp } from "@bufbuild/protobuf/wkt";
import type { Message } from "@bufbuild/protobuf";
/**
 * Describes the file tank/editor/v1/neural.proto.
 */
export declare const file_tank_editor_v1_neural: GenFile;
/**
 * Where something Neural says came from, for the editor to link.
 *
 * @generated from message tank.editor.v1.InsightSource
 */
export type InsightSource = Message<"tank.editor.v1.InsightSource"> & {
    /**
     * "neuron" | "commit" | "pull_request" | "incident" | "thread" | "page" | "infra" | "books" | "shield" | "spend" | "guardrail" | "run"
     *
     * @generated from field: string kind = 1;
     */
    kind: string;
    /**
     * its id: a sha, a pull request number, a page id, a run id
     *
     * @generated from field: string ref = 2;
     */
    ref: string;
    /**
     * @generated from field: string title = 3;
     */
    title: string;
    /**
     * @generated from field: string url = 4;
     */
    url: string;
};
/**
 * Describes the message tank.editor.v1.InsightSource.
 * Use `create(InsightSourceSchema)` to create a new message.
 */
export declare const InsightSourceSchema: GenMessage<InsightSource>;
/**
 * One thing Neural says about a range of lines.
 *
 * @generated from message tank.editor.v1.LineInsight
 */
export type LineInsight = Message<"tank.editor.v1.LineInsight"> & {
    /**
     * @generated from field: tank.editor.v1.InsightKind kind = 1;
     */
    kind: InsightKind;
    /**
     * @generated from field: tank.editor.v1.InsightSeverity severity = 2;
     */
    severity: InsightSeverity;
    /**
     * 1-based, inclusive
     *
     * @generated from field: int32 start_line = 3;
     */
    startLine: number;
    /**
     * @generated from field: int32 end_line = 4;
     */
    endLine: number;
    /**
     * one line, for the gutter's hover
     *
     * @generated from field: string title = 5;
     */
    title: string;
    /**
     * markdown
     *
     * @generated from field: string body = 6;
     */
    body: string;
    /**
     * 0..1 for the heat maps (regret, prod errors, forgetting); 0 when the kind has none.
     *
     * @generated from field: double score = 7;
     */
    score: number;
    /**
     * The measured value behind the score, in the unit named ("errors/min", "usd/day", "days").
     *
     * @generated from field: double value = 8;
     */
    value: number;
    /**
     * @generated from field: string unit = 9;
     */
    unit: string;
    /**
     * @generated from field: repeated tank.editor.v1.InsightSource sources = 10;
     */
    sources: InsightSource[];
};
/**
 * Describes the message tank.editor.v1.LineInsight.
 * Use `create(LineInsightSchema)` to create a new message.
 */
export declare const LineInsightSchema: GenMessage<LineInsight>;
/**
 * @generated from message tank.editor.v1.GetLineInsightsRequest
 */
export type GetLineInsightsRequest = Message<"tank.editor.v1.GetLineInsightsRequest"> & {
    /**
     * @generated from field: string channel_id = 1;
     */
    channelId: string;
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
     * @generated from field: repeated tank.editor.v1.InsightKind kinds = 5;
     */
    kinds: InsightKind[];
    /**
     * Unsaved content to read instead of the ref's, so hints follow the person's edits.
     *
     * @generated from field: bytes content = 6;
     */
    content: Uint8Array;
};
/**
 * Describes the message tank.editor.v1.GetLineInsightsRequest.
 * Use `create(GetLineInsightsRequestSchema)` to create a new message.
 */
export declare const GetLineInsightsRequestSchema: GenMessage<GetLineInsightsRequest>;
/**
 * @generated from message tank.editor.v1.GetLineInsightsResponse
 */
export type GetLineInsightsResponse = Message<"tank.editor.v1.GetLineInsightsResponse"> & {
    /**
     * @generated from field: repeated tank.editor.v1.LineInsight insights = 1;
     */
    insights: LineInsight[];
    /**
     * the commit read
     *
     * @generated from field: string sha = 2;
     */
    sha: string;
    /**
     * "ok" | "partial" (a source could not be read; reason says which)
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
 * Describes the message tank.editor.v1.GetLineInsightsResponse.
 * Use `create(GetLineInsightsResponseSchema)` to create a new message.
 */
export declare const GetLineInsightsResponseSchema: GenMessage<GetLineInsightsResponse>;
/**
 * @generated from message tank.editor.v1.HoverKnowledgeRequest
 */
export type HoverKnowledgeRequest = Message<"tank.editor.v1.HoverKnowledgeRequest"> & {
    /**
     * @generated from field: string channel_id = 1;
     */
    channelId: string;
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
     * @generated from field: int32 line = 5;
     */
    line: number;
    /**
     * @generated from field: int32 column = 6;
     */
    column: number;
    /**
     * the word under the cursor, as the editor sees it
     *
     * @generated from field: string symbol = 7;
     */
    symbol: string;
};
/**
 * Describes the message tank.editor.v1.HoverKnowledgeRequest.
 * Use `create(HoverKnowledgeRequestSchema)` to create a new message.
 */
export declare const HoverKnowledgeRequestSchema: GenMessage<HoverKnowledgeRequest>;
/**
 * @generated from message tank.editor.v1.HoverKnowledgeResponse
 */
export type HoverKnowledgeResponse = Message<"tank.editor.v1.HoverKnowledgeResponse"> & {
    /**
     * empty when Neural knows nothing worth saying
     *
     * @generated from field: string markdown = 1;
     */
    markdown: string;
    /**
     * @generated from field: string last_changed_by = 2;
     */
    lastChangedBy: string;
    /**
     * @generated from field: string last_change_sha = 3;
     */
    lastChangeSha: string;
    /**
     * @generated from field: string last_change_why = 4;
     */
    lastChangeWhy: string;
    /**
     * @generated from field: int32 pull_request = 5;
     */
    pullRequest: number;
    /**
     * @generated from field: repeated tank.editor.v1.InsightSource sources = 6;
     */
    sources: InsightSource[];
};
/**
 * Describes the message tank.editor.v1.HoverKnowledgeResponse.
 * Use `create(HoverKnowledgeResponseSchema)` to create a new message.
 */
export declare const HoverKnowledgeResponseSchema: GenMessage<HoverKnowledgeResponse>;
/**
 * @generated from message tank.editor.v1.BiographyEntry
 */
export type BiographyEntry = Message<"tank.editor.v1.BiographyEntry"> & {
    /**
     * @generated from field: google.protobuf.Timestamp at = 1;
     */
    at?: Timestamp;
    /**
     * a person's name or an agent's
     *
     * @generated from field: string who = 2;
     */
    who: string;
    /**
     * @generated from field: bool agent = 3;
     */
    agent: boolean;
    /**
     * one line: what changed
     *
     * @generated from field: string what = 4;
     */
    what: string;
    /**
     * @generated from field: string why = 5;
     */
    why: string;
    /**
     * what broke after it, if anything
     *
     * @generated from field: string broke = 6;
     */
    broke: string;
    /**
     * @generated from field: repeated tank.editor.v1.InsightSource sources = 7;
     */
    sources: InsightSource[];
};
/**
 * Describes the message tank.editor.v1.BiographyEntry.
 * Use `create(BiographyEntrySchema)` to create a new message.
 */
export declare const BiographyEntrySchema: GenMessage<BiographyEntry>;
/**
 * @generated from message tank.editor.v1.GetFileBiographyRequest
 */
export type GetFileBiographyRequest = Message<"tank.editor.v1.GetFileBiographyRequest"> & {
    /**
     * @generated from field: string channel_id = 1;
     */
    channelId: string;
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
 * Describes the message tank.editor.v1.GetFileBiographyRequest.
 * Use `create(GetFileBiographyRequestSchema)` to create a new message.
 */
export declare const GetFileBiographyRequestSchema: GenMessage<GetFileBiographyRequest>;
/**
 * @generated from message tank.editor.v1.GetFileBiographyResponse
 */
export type GetFileBiographyResponse = Message<"tank.editor.v1.GetFileBiographyResponse"> & {
    /**
     * the file's story in a paragraph
     *
     * @generated from field: string summary = 1;
     */
    summary: string;
    /**
     * @generated from field: repeated tank.editor.v1.BiographyEntry entries = 2;
     */
    entries: BiographyEntry[];
};
/**
 * Describes the message tank.editor.v1.GetFileBiographyResponse.
 * Use `create(GetFileBiographyResponseSchema)` to create a new message.
 */
export declare const GetFileBiographyResponseSchema: GenMessage<GetFileBiographyResponse>;
/**
 * @generated from message tank.editor.v1.GuardrailFinding
 */
export type GuardrailFinding = Message<"tank.editor.v1.GuardrailFinding"> & {
    /**
     * @generated from field: string guardrail_id = 1;
     */
    guardrailId: string;
    /**
     * the guardrail as written
     *
     * @generated from field: string rule = 2;
     */
    rule: string;
    /**
     * @generated from field: int32 start_line = 3;
     */
    startLine: number;
    /**
     * @generated from field: int32 end_line = 4;
     */
    endLine: number;
    /**
     * @generated from field: int32 start_column = 5;
     */
    startColumn: number;
    /**
     * @generated from field: int32 end_column = 6;
     */
    endColumn: number;
    /**
     * @generated from field: string message = 7;
     */
    message: string;
    /**
     * @generated from field: tank.editor.v1.InsightSeverity severity = 8;
     */
    severity: InsightSeverity;
};
/**
 * Describes the message tank.editor.v1.GuardrailFinding.
 * Use `create(GuardrailFindingSchema)` to create a new message.
 */
export declare const GuardrailFindingSchema: GenMessage<GuardrailFinding>;
/**
 * @generated from message tank.editor.v1.LintGuardrailsRequest
 */
export type LintGuardrailsRequest = Message<"tank.editor.v1.LintGuardrailsRequest"> & {
    /**
     * @generated from field: string channel_id = 1;
     */
    channelId: string;
    /**
     * @generated from field: string repo = 2;
     */
    repo: string;
    /**
     * @generated from field: string path = 3;
     */
    path: string;
    /**
     * @generated from field: bytes content = 4;
     */
    content: Uint8Array;
};
/**
 * Describes the message tank.editor.v1.LintGuardrailsRequest.
 * Use `create(LintGuardrailsRequestSchema)` to create a new message.
 */
export declare const LintGuardrailsRequestSchema: GenMessage<LintGuardrailsRequest>;
/**
 * @generated from message tank.editor.v1.LintGuardrailsResponse
 */
export type LintGuardrailsResponse = Message<"tank.editor.v1.LintGuardrailsResponse"> & {
    /**
     * @generated from field: repeated tank.editor.v1.GuardrailFinding findings = 1;
     */
    findings: GuardrailFinding[];
};
/**
 * Describes the message tank.editor.v1.LintGuardrailsResponse.
 * Use `create(LintGuardrailsResponseSchema)` to create a new message.
 */
export declare const LintGuardrailsResponseSchema: GenMessage<LintGuardrailsResponse>;
/**
 * @generated from message tank.editor.v1.InfraLogLine
 */
export type InfraLogLine = Message<"tank.editor.v1.InfraLogLine"> & {
    /**
     * @generated from field: google.protobuf.Timestamp at = 1;
     */
    at?: Timestamp;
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
 * Describes the message tank.editor.v1.InfraLogLine.
 * Use `create(InfraLogLineSchema)` to create a new message.
 */
export declare const InfraLogLineSchema: GenMessage<InfraLogLine>;
/**
 * @generated from message tank.editor.v1.GetInfraLensRequest
 */
export type GetInfraLensRequest = Message<"tank.editor.v1.GetInfraLensRequest"> & {
    /**
     * @generated from field: string channel_id = 1;
     */
    channelId: string;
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
     * the handler, query or function
     *
     * @generated from field: string symbol = 5;
     */
    symbol: string;
    /**
     * @generated from field: int32 line = 6;
     */
    line: number;
};
/**
 * Describes the message tank.editor.v1.GetInfraLensRequest.
 * Use `create(GetInfraLensRequestSchema)` to create a new message.
 */
export declare const GetInfraLensRequestSchema: GenMessage<GetInfraLensRequest>;
/**
 * @generated from message tank.editor.v1.GetInfraLensResponse
 */
export type GetInfraLensResponse = Message<"tank.editor.v1.GetInfraLensResponse"> & {
    /**
     * the infrastructure connection read
     *
     * @generated from field: string connection = 1;
     */
    connection: string;
    /**
     * what the symbol maps to there (a route, a log group, a query)
     *
     * @generated from field: string resource = 2;
     */
    resource: string;
    /**
     * @generated from field: double requests_per_minute = 3;
     */
    requestsPerMinute: number;
    /**
     * 0..1 over the last hour
     *
     * @generated from field: double error_rate = 4;
     */
    errorRate: number;
    /**
     * @generated from field: double cost_usd_per_day = 5;
     */
    costUsdPerDay: number;
    /**
     * the newest, at most 50
     *
     * @generated from field: repeated tank.editor.v1.InfraLogLine logs = 6;
     */
    logs: InfraLogLine[];
    /**
     * "ok" | "unmapped" | "no_connection"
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
 * Describes the message tank.editor.v1.GetInfraLensResponse.
 * Use `create(GetInfraLensResponseSchema)` to create a new message.
 */
export declare const GetInfraLensResponseSchema: GenMessage<GetInfraLensResponse>;
/**
 * @generated from message tank.editor.v1.RecordConsideredChangeRequest
 */
export type RecordConsideredChangeRequest = Message<"tank.editor.v1.RecordConsideredChangeRequest"> & {
    /**
     * @generated from field: string channel_id = 1;
     */
    channelId: string;
    /**
     * @generated from field: string repo = 2;
     */
    repo: string;
    /**
     * @generated from field: string path = 3;
     */
    path: string;
    /**
     * @generated from field: int32 start_line = 4;
     */
    startLine: number;
    /**
     * @generated from field: int32 end_line = 5;
     */
    endLine: number;
    /**
     * why it was left as it is
     *
     * @generated from field: string why = 6;
     */
    why: string;
    /**
     * set when an agent considered it
     *
     * @generated from field: string run_id = 7;
     */
    runId: string;
};
/**
 * Describes the message tank.editor.v1.RecordConsideredChangeRequest.
 * Use `create(RecordConsideredChangeRequestSchema)` to create a new message.
 */
export declare const RecordConsideredChangeRequestSchema: GenMessage<RecordConsideredChangeRequest>;
/**
 * @generated from message tank.editor.v1.RecordConsideredChangeResponse
 */
export type RecordConsideredChangeResponse = Message<"tank.editor.v1.RecordConsideredChangeResponse"> & {
    /**
     * @generated from field: string id = 1;
     */
    id: string;
};
/**
 * Describes the message tank.editor.v1.RecordConsideredChangeResponse.
 * Use `create(RecordConsideredChangeResponseSchema)` to create a new message.
 */
export declare const RecordConsideredChangeResponseSchema: GenMessage<RecordConsideredChangeResponse>;
/**
 * One cursor in a co-editing session.
 *
 * @generated from message tank.editor.v1.CoEditCursor
 */
export type CoEditCursor = Message<"tank.editor.v1.CoEditCursor"> & {
    /**
     * @generated from field: string who = 1;
     */
    who: string;
    /**
     * @generated from field: bool agent = 2;
     */
    agent: boolean;
    /**
     * @generated from field: string run_id = 3;
     */
    runId: string;
    /**
     * @generated from field: int32 line = 4;
     */
    line: number;
    /**
     * @generated from field: int32 column = 5;
     */
    column: number;
    /**
     * @generated from field: int32 selection_end_line = 6;
     */
    selectionEndLine: number;
    /**
     * @generated from field: int32 selection_end_column = 7;
     */
    selectionEndColumn: number;
};
/**
 * Describes the message tank.editor.v1.CoEditCursor.
 * Use `create(CoEditCursorSchema)` to create a new message.
 */
export declare const CoEditCursorSchema: GenMessage<CoEditCursor>;
/**
 * A hunk an agent proposes in a file a person has open.
 *
 * @generated from message tank.editor.v1.AgentHunk
 */
export type AgentHunk = Message<"tank.editor.v1.AgentHunk"> & {
    /**
     * @generated from field: string id = 1;
     */
    id: string;
    /**
     * @generated from field: string run_id = 2;
     */
    runId: string;
    /**
     * @generated from field: string path = 3;
     */
    path: string;
    /**
     * in the person's working copy
     *
     * @generated from field: int32 start_line = 4;
     */
    startLine: number;
    /**
     * @generated from field: int32 end_line = 5;
     */
    endLine: number;
    /**
     * unified diff
     *
     * @generated from field: string patch = 6;
     */
    patch: string;
    /**
     * @generated from field: string why = 7;
     */
    why: string;
    /**
     * "proposed" | "accepted" | "rejected" | "superseded"
     *
     * @generated from field: string state = 8;
     */
    state: string;
};
/**
 * Describes the message tank.editor.v1.AgentHunk.
 * Use `create(AgentHunkSchema)` to create a new message.
 */
export declare const AgentHunkSchema: GenMessage<AgentHunk>;
/**
 * @generated from message tank.editor.v1.WatchCoEditRequest
 */
export type WatchCoEditRequest = Message<"tank.editor.v1.WatchCoEditRequest"> & {
    /**
     * @generated from field: string channel_id = 1;
     */
    channelId: string;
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
};
/**
 * Describes the message tank.editor.v1.WatchCoEditRequest.
 * Use `create(WatchCoEditRequestSchema)` to create a new message.
 */
export declare const WatchCoEditRequestSchema: GenMessage<WatchCoEditRequest>;
/**
 * @generated from message tank.editor.v1.WatchCoEditResponse
 */
export type WatchCoEditResponse = Message<"tank.editor.v1.WatchCoEditResponse"> & {
    /**
     * @generated from oneof tank.editor.v1.WatchCoEditResponse.event
     */
    event: {
        /**
         * @generated from field: tank.editor.v1.CoEditCursor cursor = 1;
         */
        value: CoEditCursor;
        case: "cursor";
    } | {
        /**
         * @generated from field: tank.editor.v1.AgentHunk hunk = 2;
         */
        value: AgentHunk;
        case: "hunk";
    } | {
        /**
         * One line of the running commentary: who is changing what, so neither clobbers the other.
         *
         * @generated from field: string commentary = 3;
         */
        value: string;
        case: "commentary";
    } | {
        /**
         * The cursor of who left.
         *
         * @generated from field: string left = 4;
         */
        value: string;
        case: "left";
    } | {
        case: undefined;
        value?: undefined;
    };
};
/**
 * Describes the message tank.editor.v1.WatchCoEditResponse.
 * Use `create(WatchCoEditResponseSchema)` to create a new message.
 */
export declare const WatchCoEditResponseSchema: GenMessage<WatchCoEditResponse>;
/**
 * @generated from message tank.editor.v1.UpdateCoEditCursorRequest
 */
export type UpdateCoEditCursorRequest = Message<"tank.editor.v1.UpdateCoEditCursorRequest"> & {
    /**
     * @generated from field: string channel_id = 1;
     */
    channelId: string;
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
     * @generated from field: tank.editor.v1.CoEditCursor cursor = 5;
     */
    cursor?: CoEditCursor;
};
/**
 * Describes the message tank.editor.v1.UpdateCoEditCursorRequest.
 * Use `create(UpdateCoEditCursorRequestSchema)` to create a new message.
 */
export declare const UpdateCoEditCursorRequestSchema: GenMessage<UpdateCoEditCursorRequest>;
/**
 * @generated from message tank.editor.v1.UpdateCoEditCursorResponse
 */
export type UpdateCoEditCursorResponse = Message<"tank.editor.v1.UpdateCoEditCursorResponse"> & {};
/**
 * Describes the message tank.editor.v1.UpdateCoEditCursorResponse.
 * Use `create(UpdateCoEditCursorResponseSchema)` to create a new message.
 */
export declare const UpdateCoEditCursorResponseSchema: GenMessage<UpdateCoEditCursorResponse>;
/**
 * @generated from message tank.editor.v1.DecideAgentHunkRequest
 */
export type DecideAgentHunkRequest = Message<"tank.editor.v1.DecideAgentHunkRequest"> & {
    /**
     * @generated from field: string channel_id = 1;
     */
    channelId: string;
    /**
     * @generated from field: string hunk_id = 2;
     */
    hunkId: string;
    /**
     * @generated from field: bool accept = 3;
     */
    accept: boolean;
    /**
     * for a rejection, told to the agent
     *
     * @generated from field: string reason = 4;
     */
    reason: string;
};
/**
 * Describes the message tank.editor.v1.DecideAgentHunkRequest.
 * Use `create(DecideAgentHunkRequestSchema)` to create a new message.
 */
export declare const DecideAgentHunkRequestSchema: GenMessage<DecideAgentHunkRequest>;
/**
 * @generated from message tank.editor.v1.DecideAgentHunkResponse
 */
export type DecideAgentHunkResponse = Message<"tank.editor.v1.DecideAgentHunkResponse"> & {
    /**
     * @generated from field: tank.editor.v1.AgentHunk hunk = 1;
     */
    hunk?: AgentHunk;
};
/**
 * Describes the message tank.editor.v1.DecideAgentHunkResponse.
 * Use `create(DecideAgentHunkResponseSchema)` to create a new message.
 */
export declare const DecideAgentHunkResponseSchema: GenMessage<DecideAgentHunkResponse>;
/**
 * @generated from message tank.editor.v1.TimelineEdit
 */
export type TimelineEdit = Message<"tank.editor.v1.TimelineEdit"> & {
    /**
     * @generated from field: google.protobuf.Timestamp at = 1;
     */
    at?: Timestamp;
    /**
     * @generated from field: int32 seq = 2;
     */
    seq: number;
    /**
     * the edit, as unified diff against the step before
     *
     * @generated from field: string patch = 3;
     */
    patch: string;
    /**
     * what the agent was thinking when it made it
     *
     * @generated from field: string reasoning = 4;
     */
    reasoning: string;
    /**
     * the tool call that made it
     *
     * @generated from field: string tool = 5;
     */
    tool: string;
};
/**
 * Describes the message tank.editor.v1.TimelineEdit.
 * Use `create(TimelineEditSchema)` to create a new message.
 */
export declare const TimelineEditSchema: GenMessage<TimelineEdit>;
/**
 * @generated from message tank.editor.v1.GetRunTimelineRequest
 */
export type GetRunTimelineRequest = Message<"tank.editor.v1.GetRunTimelineRequest"> & {
    /**
     * @generated from field: string channel_id = 1;
     */
    channelId: string;
    /**
     * @generated from field: string run_id = 2;
     */
    runId: string;
    /**
     * empty for every file the run changed
     *
     * @generated from field: string path = 3;
     */
    path: string;
};
/**
 * Describes the message tank.editor.v1.GetRunTimelineRequest.
 * Use `create(GetRunTimelineRequestSchema)` to create a new message.
 */
export declare const GetRunTimelineRequestSchema: GenMessage<GetRunTimelineRequest>;
/**
 * @generated from message tank.editor.v1.GetRunTimelineResponse
 */
export type GetRunTimelineResponse = Message<"tank.editor.v1.GetRunTimelineResponse"> & {
    /**
     * @generated from field: repeated tank.editor.v1.TimelineEdit edits = 1;
     */
    edits: TimelineEdit[];
    /**
     * @generated from field: repeated string paths = 2;
     */
    paths: string[];
};
/**
 * Describes the message tank.editor.v1.GetRunTimelineResponse.
 * Use `create(GetRunTimelineResponseSchema)` to create a new message.
 */
export declare const GetRunTimelineResponseSchema: GenMessage<GetRunTimelineResponse>;
/**
 * @generated from message tank.editor.v1.AskAboutCodeRequest
 */
export type AskAboutCodeRequest = Message<"tank.editor.v1.AskAboutCodeRequest"> & {
    /**
     * @generated from field: string channel_id = 1;
     */
    channelId: string;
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
     * @generated from field: int32 start_line = 5;
     */
    startLine: number;
    /**
     * @generated from field: int32 end_line = 6;
     */
    endLine: number;
    /**
     * @generated from field: string question = 7;
     */
    question: string;
};
/**
 * Describes the message tank.editor.v1.AskAboutCodeRequest.
 * Use `create(AskAboutCodeRequestSchema)` to create a new message.
 */
export declare const AskAboutCodeRequestSchema: GenMessage<AskAboutCodeRequest>;
/**
 * @generated from message tank.editor.v1.AskAboutCodeResponse
 */
export type AskAboutCodeResponse = Message<"tank.editor.v1.AskAboutCodeResponse"> & {
    /**
     * the question, posted in the thread
     *
     * @generated from field: string message_id = 1;
     */
    messageId: string;
    /**
     * @generated from field: string thread_id = 2;
     */
    threadId: string;
};
/**
 * Describes the message tank.editor.v1.AskAboutCodeResponse.
 * Use `create(AskAboutCodeResponseSchema)` to create a new message.
 */
export declare const AskAboutCodeResponseSchema: GenMessage<AskAboutCodeResponse>;
/**
 * @generated from message tank.editor.v1.PaletteToPlanRequest
 */
export type PaletteToPlanRequest = Message<"tank.editor.v1.PaletteToPlanRequest"> & {
    /**
     * @generated from field: string channel_id = 1;
     */
    channelId: string;
    /**
     * @generated from field: string repo = 2;
     */
    repo: string;
    /**
     * @generated from field: string ref = 3;
     */
    ref: string;
    /**
     * @generated from field: string command = 4;
     */
    command: string;
    /**
     * what the person has open, as context
     *
     * @generated from field: repeated string open_paths = 5;
     */
    openPaths: string[];
};
/**
 * Describes the message tank.editor.v1.PaletteToPlanRequest.
 * Use `create(PaletteToPlanRequestSchema)` to create a new message.
 */
export declare const PaletteToPlanRequestSchema: GenMessage<PaletteToPlanRequest>;
/**
 * @generated from message tank.editor.v1.PaletteToPlanResponse
 */
export type PaletteToPlanResponse = Message<"tank.editor.v1.PaletteToPlanResponse"> & {
    /**
     * the run that writes the plan card
     *
     * @generated from field: string run_id = 1;
     */
    runId: string;
    /**
     * @generated from field: string thread_id = 2;
     */
    threadId: string;
};
/**
 * Describes the message tank.editor.v1.PaletteToPlanResponse.
 * Use `create(PaletteToPlanResponseSchema)` to create a new message.
 */
export declare const PaletteToPlanResponseSchema: GenMessage<PaletteToPlanResponse>;
/**
 * @generated from message tank.editor.v1.BranchFromSourceRequest
 */
export type BranchFromSourceRequest = Message<"tank.editor.v1.BranchFromSourceRequest"> & {
    /**
     * @generated from field: string channel_id = 1;
     */
    channelId: string;
    /**
     * @generated from field: string repo = 2;
     */
    repo: string;
    /**
     * @generated from field: tank.editor.v1.BranchSource source = 3;
     */
    source: BranchSource;
    /**
     * the page block or the board frame
     *
     * @generated from field: string source_id = 4;
     */
    sourceId: string;
    /**
     * for a frame
     *
     * @generated from field: string board_id = 5;
     */
    boardId: string;
};
/**
 * Describes the message tank.editor.v1.BranchFromSourceRequest.
 * Use `create(BranchFromSourceRequestSchema)` to create a new message.
 */
export declare const BranchFromSourceRequestSchema: GenMessage<BranchFromSourceRequest>;
/**
 * @generated from message tank.editor.v1.BranchFromSourceResponse
 */
export type BranchFromSourceResponse = Message<"tank.editor.v1.BranchFromSourceResponse"> & {
    /**
     * @generated from field: string branch = 1;
     */
    branch: string;
    /**
     * @generated from field: repeated string open_paths = 2;
     */
    openPaths: string[];
    /**
     * the scaffold commit, empty when nothing was written
     *
     * @generated from field: string sha = 3;
     */
    sha: string;
};
/**
 * Describes the message tank.editor.v1.BranchFromSourceResponse.
 * Use `create(BranchFromSourceResponseSchema)` to create a new message.
 */
export declare const BranchFromSourceResponseSchema: GenMessage<BranchFromSourceResponse>;
/**
 * @generated from message tank.editor.v1.VoiceRefactorRequest
 */
export type VoiceRefactorRequest = Message<"tank.editor.v1.VoiceRefactorRequest"> & {
    /**
     * @generated from field: string channel_id = 1;
     */
    channelId: string;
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
     * empty starts one
     *
     * @generated from field: string session_id = 5;
     */
    sessionId: string;
    /**
     * everything said so far
     *
     * @generated from field: string transcript = 6;
     */
    transcript: string;
    /**
     * the file as it is in the editor
     *
     * @generated from field: bytes content = 7;
     */
    content: Uint8Array;
};
/**
 * Describes the message tank.editor.v1.VoiceRefactorRequest.
 * Use `create(VoiceRefactorRequestSchema)` to create a new message.
 */
export declare const VoiceRefactorRequestSchema: GenMessage<VoiceRefactorRequest>;
/**
 * @generated from message tank.editor.v1.VoiceRefactorResponse
 */
export type VoiceRefactorResponse = Message<"tank.editor.v1.VoiceRefactorResponse"> & {
    /**
     * @generated from field: string session_id = 1;
     */
    sessionId: string;
    /**
     * the whole diff as it stands now
     *
     * @generated from field: string patch = 2;
     */
    patch: string;
    /**
     * @generated from field: string summary = 3;
     */
    summary: string;
};
/**
 * Describes the message tank.editor.v1.VoiceRefactorResponse.
 * Use `create(VoiceRefactorResponseSchema)` to create a new message.
 */
export declare const VoiceRefactorResponseSchema: GenMessage<VoiceRefactorResponse>;
/**
 * @generated from message tank.editor.v1.ReviewFinding
 */
export type ReviewFinding = Message<"tank.editor.v1.ReviewFinding"> & {
    /**
     * @generated from field: tank.editor.v1.ReviewerKind reviewer = 1;
     */
    reviewer: ReviewerKind;
    /**
     * @generated from field: tank.editor.v1.InsightSeverity severity = 2;
     */
    severity: InsightSeverity;
    /**
     * @generated from field: string path = 3;
     */
    path: string;
    /**
     * @generated from field: int32 start_line = 4;
     */
    startLine: number;
    /**
     * @generated from field: int32 end_line = 5;
     */
    endLine: number;
    /**
     * @generated from field: string title = 6;
     */
    title: string;
    /**
     * markdown
     *
     * @generated from field: string body = 7;
     */
    body: string;
    /**
     * a replacement patch, when there is one
     *
     * @generated from field: string suggestion = 8;
     */
    suggestion: string;
    /**
     * @generated from field: repeated tank.editor.v1.InsightSource sources = 9;
     */
    sources: InsightSource[];
};
/**
 * Describes the message tank.editor.v1.ReviewFinding.
 * Use `create(ReviewFindingSchema)` to create a new message.
 */
export declare const ReviewFindingSchema: GenMessage<ReviewFinding>;
/**
 * @generated from message tank.editor.v1.ReviewChangeRequest
 */
export type ReviewChangeRequest = Message<"tank.editor.v1.ReviewChangeRequest"> & {
    /**
     * @generated from field: string channel_id = 1;
     */
    channelId: string;
    /**
     * @generated from field: string repo = 2;
     */
    repo: string;
    /**
     * @generated from field: string base = 3;
     */
    base: string;
    /**
     * a ref, or empty with patch set for unsaved work
     *
     * @generated from field: string head = 4;
     */
    head: string;
    /**
     * @generated from field: string patch = 5;
     */
    patch: string;
    /**
     * empty is every reviewer
     *
     * @generated from field: repeated tank.editor.v1.ReviewerKind reviewers = 6;
     */
    reviewers: ReviewerKind[];
    /**
     * for the ghost pairer: whose eyes
     *
     * @generated from field: string contributor = 7;
     */
    contributor: string;
};
/**
 * Describes the message tank.editor.v1.ReviewChangeRequest.
 * Use `create(ReviewChangeRequestSchema)` to create a new message.
 */
export declare const ReviewChangeRequestSchema: GenMessage<ReviewChangeRequest>;
/**
 * @generated from message tank.editor.v1.ReviewChangeResponse
 */
export type ReviewChangeResponse = Message<"tank.editor.v1.ReviewChangeResponse"> & {
    /**
     * @generated from field: repeated tank.editor.v1.ReviewFinding findings = 1;
     */
    findings: ReviewFinding[];
    /**
     * @generated from field: string summary = 2;
     */
    summary: string;
};
/**
 * Describes the message tank.editor.v1.ReviewChangeResponse.
 * Use `create(ReviewChangeResponseSchema)` to create a new message.
 */
export declare const ReviewChangeResponseSchema: GenMessage<ReviewChangeResponse>;
/**
 * @generated from message tank.editor.v1.BlastTarget
 */
export type BlastTarget = Message<"tank.editor.v1.BlastTarget"> & {
    /**
     * "workspace" | "channel" | "product" | "repo" | "page" | "books"
     *
     * @generated from field: string kind = 1;
     */
    kind: string;
    /**
     * @generated from field: string id = 2;
     */
    id: string;
    /**
     * @generated from field: string name = 3;
     */
    name: string;
    /**
     * the path from the change to it
     *
     * @generated from field: string why = 4;
     */
    why: string;
};
/**
 * Describes the message tank.editor.v1.BlastTarget.
 * Use `create(BlastTargetSchema)` to create a new message.
 */
export declare const BlastTargetSchema: GenMessage<BlastTarget>;
/**
 * @generated from message tank.editor.v1.GetBlastRadiusRequest
 */
export type GetBlastRadiusRequest = Message<"tank.editor.v1.GetBlastRadiusRequest"> & {
    /**
     * @generated from field: string channel_id = 1;
     */
    channelId: string;
    /**
     * @generated from field: string repo = 2;
     */
    repo: string;
    /**
     * @generated from field: string ref = 3;
     */
    ref: string;
    /**
     * @generated from field: string patch = 4;
     */
    patch: string;
};
/**
 * Describes the message tank.editor.v1.GetBlastRadiusRequest.
 * Use `create(GetBlastRadiusRequestSchema)` to create a new message.
 */
export declare const GetBlastRadiusRequestSchema: GenMessage<GetBlastRadiusRequest>;
/**
 * @generated from message tank.editor.v1.GetBlastRadiusResponse
 */
export type GetBlastRadiusResponse = Message<"tank.editor.v1.GetBlastRadiusResponse"> & {
    /**
     * @generated from field: repeated tank.editor.v1.BlastTarget targets = 1;
     */
    targets: BlastTarget[];
};
/**
 * Describes the message tank.editor.v1.GetBlastRadiusResponse.
 * Use `create(GetBlastRadiusResponseSchema)` to create a new message.
 */
export declare const GetBlastRadiusResponseSchema: GenMessage<GetBlastRadiusResponse>;
/**
 * @generated from message tank.editor.v1.ChangeDoc
 */
export type ChangeDoc = Message<"tank.editor.v1.ChangeDoc"> & {
    /**
     * @generated from field: tank.editor.v1.ChangeDocKind kind = 1;
     */
    kind: ChangeDocKind;
    /**
     * @generated from field: string title = 2;
     */
    title: string;
    /**
     * markdown
     *
     * @generated from field: string body = 3;
     */
    body: string;
    /**
     * @generated from field: repeated tank.editor.v1.InsightSource sources = 4;
     */
    sources: InsightSource[];
};
/**
 * Describes the message tank.editor.v1.ChangeDoc.
 * Use `create(ChangeDocSchema)` to create a new message.
 */
export declare const ChangeDocSchema: GenMessage<ChangeDoc>;
/**
 * What the person did in the session, for a commit message written from intent.
 *
 * @generated from message tank.editor.v1.SessionActivity
 */
export type SessionActivity = Message<"tank.editor.v1.SessionActivity"> & {
    /**
     * @generated from field: repeated string opened_paths = 1;
     */
    openedPaths: string[];
    /**
     * @generated from field: repeated string searches = 2;
     */
    searches: string[];
    /**
     * palette and terminal commands
     *
     * @generated from field: repeated string commands = 3;
     */
    commands: string[];
    /**
     * @generated from field: int32 keystrokes = 4;
     */
    keystrokes: number;
    /**
     * @generated from field: int32 seconds = 5;
     */
    seconds: number;
};
/**
 * Describes the message tank.editor.v1.SessionActivity.
 * Use `create(SessionActivitySchema)` to create a new message.
 */
export declare const SessionActivitySchema: GenMessage<SessionActivity>;
/**
 * @generated from message tank.editor.v1.DraftChangeDocsRequest
 */
export type DraftChangeDocsRequest = Message<"tank.editor.v1.DraftChangeDocsRequest"> & {
    /**
     * @generated from field: string channel_id = 1;
     */
    channelId: string;
    /**
     * @generated from field: string repo = 2;
     */
    repo: string;
    /**
     * @generated from field: string base = 3;
     */
    base: string;
    /**
     * @generated from field: string head = 4;
     */
    head: string;
    /**
     * @generated from field: string patch = 5;
     */
    patch: string;
    /**
     * @generated from field: repeated tank.editor.v1.ChangeDocKind kinds = 6;
     */
    kinds: ChangeDocKind[];
    /**
     * @generated from field: tank.editor.v1.SessionActivity activity = 7;
     */
    activity?: SessionActivity;
    /**
     * for CHANGE_DOC_KIND_PR_FOR_NAMED_REVIEWER
     *
     * @generated from field: string reviewer = 8;
     */
    reviewer: string;
};
/**
 * Describes the message tank.editor.v1.DraftChangeDocsRequest.
 * Use `create(DraftChangeDocsRequestSchema)` to create a new message.
 */
export declare const DraftChangeDocsRequestSchema: GenMessage<DraftChangeDocsRequest>;
/**
 * @generated from message tank.editor.v1.DraftChangeDocsResponse
 */
export type DraftChangeDocsResponse = Message<"tank.editor.v1.DraftChangeDocsResponse"> & {
    /**
     * @generated from field: repeated tank.editor.v1.ChangeDoc docs = 1;
     */
    docs: ChangeDoc[];
};
/**
 * Describes the message tank.editor.v1.DraftChangeDocsResponse.
 * Use `create(DraftChangeDocsResponseSchema)` to create a new message.
 */
export declare const DraftChangeDocsResponseSchema: GenMessage<DraftChangeDocsResponse>;
/**
 * @generated from message tank.editor.v1.ExplainCodeRequest
 */
export type ExplainCodeRequest = Message<"tank.editor.v1.ExplainCodeRequest"> & {
    /**
     * @generated from field: string channel_id = 1;
     */
    channelId: string;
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
     * @generated from field: int32 start_line = 5;
     */
    startLine: number;
    /**
     * @generated from field: int32 end_line = 6;
     */
    endLine: number;
    /**
     * @generated from field: tank.editor.v1.Audience audience = 7;
     */
    audience: Audience;
};
/**
 * Describes the message tank.editor.v1.ExplainCodeRequest.
 * Use `create(ExplainCodeRequestSchema)` to create a new message.
 */
export declare const ExplainCodeRequestSchema: GenMessage<ExplainCodeRequest>;
/**
 * @generated from message tank.editor.v1.ExplainCodeResponse
 */
export type ExplainCodeResponse = Message<"tank.editor.v1.ExplainCodeResponse"> & {
    /**
     * @generated from field: string markdown = 1;
     */
    markdown: string;
    /**
     * the one written for
     *
     * @generated from field: tank.editor.v1.Audience audience = 2;
     */
    audience: Audience;
    /**
     * @generated from field: repeated tank.editor.v1.InsightSource sources = 3;
     */
    sources: InsightSource[];
};
/**
 * Describes the message tank.editor.v1.ExplainCodeResponse.
 * Use `create(ExplainCodeResponseSchema)` to create a new message.
 */
export declare const ExplainCodeResponseSchema: GenMessage<ExplainCodeResponse>;
/**
 * @generated from message tank.editor.v1.ToneCheckRequest
 */
export type ToneCheckRequest = Message<"tank.editor.v1.ToneCheckRequest"> & {
    /**
     * @generated from field: string channel_id = 1;
     */
    channelId: string;
    /**
     * @generated from field: string text = 2;
     */
    text: string;
    /**
     * "review_comment" | "commit_message"
     *
     * @generated from field: string kind = 3;
     */
    kind: string;
};
/**
 * Describes the message tank.editor.v1.ToneCheckRequest.
 * Use `create(ToneCheckRequestSchema)` to create a new message.
 */
export declare const ToneCheckRequestSchema: GenMessage<ToneCheckRequest>;
/**
 * @generated from message tank.editor.v1.ToneCheckResponse
 */
export type ToneCheckResponse = Message<"tank.editor.v1.ToneCheckResponse"> & {
    /**
     * a review comment, kept technical; empty when nothing needed changing
     *
     * @generated from field: string rewritten = 1;
     */
    rewritten: string;
    /**
     * a commit message that reads as pushed in frustration or a hurry
     *
     * @generated from field: bool rushed = 2;
     */
    rushed: boolean;
    /**
     * @generated from field: string note = 3;
     */
    note: string;
};
/**
 * Describes the message tank.editor.v1.ToneCheckResponse.
 * Use `create(ToneCheckResponseSchema)` to create a new message.
 */
export declare const ToneCheckResponseSchema: GenMessage<ToneCheckResponse>;
/**
 * @generated from message tank.editor.v1.RevertBet
 */
export type RevertBet = Message<"tank.editor.v1.RevertBet"> & {
    /**
     * @generated from field: string repo = 1;
     */
    repo: string;
    /**
     * @generated from field: int32 pull_request = 2;
     */
    pullRequest: number;
    /**
     * that it is reverted within 30 days
     *
     * @generated from field: double probability = 3;
     */
    probability: number;
    /**
     * @generated from field: google.protobuf.Timestamp placed_at = 4;
     */
    placedAt?: Timestamp;
    /**
     * "open" | "reverted" | "kept"
     *
     * @generated from field: string outcome = 5;
     */
    outcome: string;
    /**
     * @generated from field: string why = 6;
     */
    why: string;
};
/**
 * Describes the message tank.editor.v1.RevertBet.
 * Use `create(RevertBetSchema)` to create a new message.
 */
export declare const RevertBetSchema: GenMessage<RevertBet>;
/**
 * @generated from message tank.editor.v1.GetRevertBetsRequest
 */
export type GetRevertBetsRequest = Message<"tank.editor.v1.GetRevertBetsRequest"> & {
    /**
     * @generated from field: string channel_id = 1;
     */
    channelId: string;
    /**
     * empty for every repo the Channel reaches
     *
     * @generated from field: string repo = 2;
     */
    repo: string;
    /**
     * @generated from field: int32 limit = 3;
     */
    limit: number;
};
/**
 * Describes the message tank.editor.v1.GetRevertBetsRequest.
 * Use `create(GetRevertBetsRequestSchema)` to create a new message.
 */
export declare const GetRevertBetsRequestSchema: GenMessage<GetRevertBetsRequest>;
/**
 * @generated from message tank.editor.v1.GetRevertBetsResponse
 */
export type GetRevertBetsResponse = Message<"tank.editor.v1.GetRevertBetsResponse"> & {
    /**
     * @generated from field: repeated tank.editor.v1.RevertBet bets = 1;
     */
    bets: RevertBet[];
    /**
     * @generated from field: int32 settled = 2;
     */
    settled: number;
    /**
     * Brier score of the settled bets, 0 (perfect) .. 1.
     *
     * @generated from field: double brier = 3;
     */
    brier: number;
};
/**
 * Describes the message tank.editor.v1.GetRevertBetsResponse.
 * Use `create(GetRevertBetsResponseSchema)` to create a new message.
 */
export declare const GetRevertBetsResponseSchema: GenMessage<GetRevertBetsResponse>;
/**
 * @generated from message tank.editor.v1.NarrateSandboxRequest
 */
export type NarrateSandboxRequest = Message<"tank.editor.v1.NarrateSandboxRequest"> & {
    /**
     * @generated from field: string channel_id = 1;
     */
    channelId: string;
};
/**
 * Describes the message tank.editor.v1.NarrateSandboxRequest.
 * Use `create(NarrateSandboxRequestSchema)` to create a new message.
 */
export declare const NarrateSandboxRequestSchema: GenMessage<NarrateSandboxRequest>;
/**
 * @generated from message tank.editor.v1.NarrateSandboxResponse
 */
export type NarrateSandboxResponse = Message<"tank.editor.v1.NarrateSandboxResponse"> & {
    /**
     * @generated from field: google.protobuf.Timestamp at = 1;
     */
    at?: Timestamp;
    /**
     * what the sandbox is doing, in a sentence
     *
     * @generated from field: string line = 2;
     */
    line: string;
    /**
     * the terminal it is about, if one
     *
     * @generated from field: string terminal_id = 3;
     */
    terminalId: string;
};
/**
 * Describes the message tank.editor.v1.NarrateSandboxResponse.
 * Use `create(NarrateSandboxResponseSchema)` to create a new message.
 */
export declare const NarrateSandboxResponseSchema: GenMessage<NarrateSandboxResponse>;
/**
 * @generated from message tank.editor.v1.StackFrameStory
 */
export type StackFrameStory = Message<"tank.editor.v1.StackFrameStory"> & {
    /**
     * @generated from field: string path = 1;
     */
    path: string;
    /**
     * @generated from field: int32 line = 2;
     */
    line: number;
    /**
     * @generated from field: string function = 3;
     */
    function: string;
    /**
     * the commit that last changed the line
     *
     * @generated from field: string commit_sha = 4;
     */
    commitSha: string;
    /**
     * @generated from field: string commit_why = 5;
     */
    commitWhy: string;
    /**
     * @generated from field: string explanation = 6;
     */
    explanation: string;
};
/**
 * Describes the message tank.editor.v1.StackFrameStory.
 * Use `create(StackFrameStorySchema)` to create a new message.
 */
export declare const StackFrameStorySchema: GenMessage<StackFrameStory>;
/**
 * @generated from message tank.editor.v1.ExplainStackTraceRequest
 */
export type ExplainStackTraceRequest = Message<"tank.editor.v1.ExplainStackTraceRequest"> & {
    /**
     * @generated from field: string channel_id = 1;
     */
    channelId: string;
    /**
     * @generated from field: string repo = 2;
     */
    repo: string;
    /**
     * @generated from field: string ref = 3;
     */
    ref: string;
    /**
     * @generated from field: string trace = 4;
     */
    trace: string;
};
/**
 * Describes the message tank.editor.v1.ExplainStackTraceRequest.
 * Use `create(ExplainStackTraceRequestSchema)` to create a new message.
 */
export declare const ExplainStackTraceRequestSchema: GenMessage<ExplainStackTraceRequest>;
/**
 * @generated from message tank.editor.v1.ExplainStackTraceResponse
 */
export type ExplainStackTraceResponse = Message<"tank.editor.v1.ExplainStackTraceResponse"> & {
    /**
     * @generated from field: string summary = 1;
     */
    summary: string;
    /**
     * @generated from field: repeated tank.editor.v1.StackFrameStory frames = 2;
     */
    frames: StackFrameStory[];
    /**
     * @generated from field: string likely_cause_sha = 3;
     */
    likelyCauseSha: string;
};
/**
 * Describes the message tank.editor.v1.ExplainStackTraceResponse.
 * Use `create(ExplainStackTraceResponseSchema)` to create a new message.
 */
export declare const ExplainStackTraceResponseSchema: GenMessage<ExplainStackTraceResponse>;
/**
 * @generated from message tank.editor.v1.ProposedTest
 */
export type ProposedTest = Message<"tank.editor.v1.ProposedTest"> & {
    /**
     * the test file it belongs in
     *
     * @generated from field: string path = 1;
     */
    path: string;
    /**
     * @generated from field: string name = 2;
     */
    name: string;
    /**
     * @generated from field: string code = 3;
     */
    code: string;
    /**
     * the caller or the traffic it came from
     *
     * @generated from field: string why = 4;
     */
    why: string;
    /**
     * @generated from field: tank.editor.v1.TestSource source = 5;
     */
    source: TestSource;
};
/**
 * Describes the message tank.editor.v1.ProposedTest.
 * Use `create(ProposedTestSchema)` to create a new message.
 */
export declare const ProposedTestSchema: GenMessage<ProposedTest>;
/**
 * @generated from message tank.editor.v1.ProposeTestsRequest
 */
export type ProposeTestsRequest = Message<"tank.editor.v1.ProposeTestsRequest"> & {
    /**
     * @generated from field: string channel_id = 1;
     */
    channelId: string;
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
     * @generated from field: string symbol = 5;
     */
    symbol: string;
    /**
     * @generated from field: repeated tank.editor.v1.TestSource sources = 6;
     */
    sources: TestSource[];
};
/**
 * Describes the message tank.editor.v1.ProposeTestsRequest.
 * Use `create(ProposeTestsRequestSchema)` to create a new message.
 */
export declare const ProposeTestsRequestSchema: GenMessage<ProposeTestsRequest>;
/**
 * @generated from message tank.editor.v1.ProposeTestsResponse
 */
export type ProposeTestsResponse = Message<"tank.editor.v1.ProposeTestsResponse"> & {
    /**
     * @generated from field: repeated tank.editor.v1.ProposedTest tests = 1;
     */
    tests: ProposedTest[];
};
/**
 * Describes the message tank.editor.v1.ProposeTestsResponse.
 * Use `create(ProposeTestsResponseSchema)` to create a new message.
 */
export declare const ProposeTestsResponseSchema: GenMessage<ProposeTestsResponse>;
/**
 * @generated from message tank.editor.v1.ExecutionSample
 */
export type ExecutionSample = Message<"tank.editor.v1.ExecutionSample"> & {
    /**
     * @generated from field: string run_id = 1;
     */
    runId: string;
    /**
     * @generated from field: google.protobuf.Timestamp at = 2;
     */
    at?: Timestamp;
    /**
     * @generated from field: string args_json = 3;
     */
    argsJson: string;
    /**
     * @generated from field: string result_json = 4;
     */
    resultJson: string;
    /**
     * @generated from field: string error = 5;
     */
    error: string;
    /**
     * @generated from field: int32 duration_ms = 6;
     */
    durationMs: number;
    /**
     * Values of locals at each line, for scrubbing: line -> JSON.
     *
     * @generated from field: map<int32, string> locals = 7;
     */
    locals: {
        [key: number]: string;
    };
};
/**
 * Describes the message tank.editor.v1.ExecutionSample.
 * Use `create(ExecutionSampleSchema)` to create a new message.
 */
export declare const ExecutionSampleSchema: GenMessage<ExecutionSample>;
/**
 * @generated from message tank.editor.v1.GetExecutionHistoryRequest
 */
export type GetExecutionHistoryRequest = Message<"tank.editor.v1.GetExecutionHistoryRequest"> & {
    /**
     * @generated from field: string channel_id = 1;
     */
    channelId: string;
    /**
     * @generated from field: string repo = 2;
     */
    repo: string;
    /**
     * @generated from field: string path = 3;
     */
    path: string;
    /**
     * @generated from field: string symbol = 4;
     */
    symbol: string;
    /**
     * @generated from field: int32 limit = 5;
     */
    limit: number;
};
/**
 * Describes the message tank.editor.v1.GetExecutionHistoryRequest.
 * Use `create(GetExecutionHistoryRequestSchema)` to create a new message.
 */
export declare const GetExecutionHistoryRequestSchema: GenMessage<GetExecutionHistoryRequest>;
/**
 * @generated from message tank.editor.v1.GetExecutionHistoryResponse
 */
export type GetExecutionHistoryResponse = Message<"tank.editor.v1.GetExecutionHistoryResponse"> & {
    /**
     * @generated from field: repeated tank.editor.v1.ExecutionSample samples = 1;
     */
    samples: ExecutionSample[];
};
/**
 * Describes the message tank.editor.v1.GetExecutionHistoryResponse.
 * Use `create(GetExecutionHistoryResponseSchema)` to create a new message.
 */
export declare const GetExecutionHistoryResponseSchema: GenMessage<GetExecutionHistoryResponse>;
/**
 * @generated from message tank.editor.v1.VariantSandbox
 */
export type VariantSandbox = Message<"tank.editor.v1.VariantSandbox"> & {
    /**
     * @generated from field: string id = 1;
     */
    id: string;
    /**
     * @generated from field: tank.editor.v1.VariantKind kind = 2;
     */
    kind: VariantKind;
    /**
     * "starting" | "running" | "done" | "failed"
     *
     * @generated from field: string state = 3;
     */
    state: string;
    /**
     * the approach or the what-if asked for
     *
     * @generated from field: string prompt = 4;
     */
    prompt: string;
    /**
     * the alternate code
     *
     * @generated from field: string patch = 5;
     */
    patch: string;
    /**
     * markdown: how it behaved beside the original
     *
     * @generated from field: string report = 6;
     */
    report: string;
    /**
     * @generated from field: string preview_url = 7;
     */
    previewUrl: string;
    /**
     * @generated from field: string reason = 8;
     */
    reason: string;
};
/**
 * Describes the message tank.editor.v1.VariantSandbox.
 * Use `create(VariantSandboxSchema)` to create a new message.
 */
export declare const VariantSandboxSchema: GenMessage<VariantSandbox>;
/**
 * @generated from message tank.editor.v1.StartVariantSandboxRequest
 */
export type StartVariantSandboxRequest = Message<"tank.editor.v1.StartVariantSandboxRequest"> & {
    /**
     * @generated from field: string channel_id = 1;
     */
    channelId: string;
    /**
     * @generated from field: string repo = 2;
     */
    repo: string;
    /**
     * @generated from field: string ref = 3;
     */
    ref: string;
    /**
     * @generated from field: tank.editor.v1.VariantKind kind = 4;
     */
    kind: VariantKind;
    /**
     * @generated from field: string path = 5;
     */
    path: string;
    /**
     * @generated from field: string symbol = 6;
     */
    symbol: string;
    /**
     * "a queue instead of a lock"; for a load ghost, the load to expect
     *
     * @generated from field: string prompt = 7;
     */
    prompt: string;
};
/**
 * Describes the message tank.editor.v1.StartVariantSandboxRequest.
 * Use `create(StartVariantSandboxRequestSchema)` to create a new message.
 */
export declare const StartVariantSandboxRequestSchema: GenMessage<StartVariantSandboxRequest>;
/**
 * @generated from message tank.editor.v1.StartVariantSandboxResponse
 */
export type StartVariantSandboxResponse = Message<"tank.editor.v1.StartVariantSandboxResponse"> & {
    /**
     * @generated from field: tank.editor.v1.VariantSandbox variant = 1;
     */
    variant?: VariantSandbox;
};
/**
 * Describes the message tank.editor.v1.StartVariantSandboxResponse.
 * Use `create(StartVariantSandboxResponseSchema)` to create a new message.
 */
export declare const StartVariantSandboxResponseSchema: GenMessage<StartVariantSandboxResponse>;
/**
 * @generated from message tank.editor.v1.GetVariantSandboxRequest
 */
export type GetVariantSandboxRequest = Message<"tank.editor.v1.GetVariantSandboxRequest"> & {
    /**
     * @generated from field: string channel_id = 1;
     */
    channelId: string;
    /**
     * @generated from field: string id = 2;
     */
    id: string;
};
/**
 * Describes the message tank.editor.v1.GetVariantSandboxRequest.
 * Use `create(GetVariantSandboxRequestSchema)` to create a new message.
 */
export declare const GetVariantSandboxRequestSchema: GenMessage<GetVariantSandboxRequest>;
/**
 * @generated from message tank.editor.v1.GetVariantSandboxResponse
 */
export type GetVariantSandboxResponse = Message<"tank.editor.v1.GetVariantSandboxResponse"> & {
    /**
     * @generated from field: tank.editor.v1.VariantSandbox variant = 1;
     */
    variant?: VariantSandbox;
};
/**
 * Describes the message tank.editor.v1.GetVariantSandboxResponse.
 * Use `create(GetVariantSandboxResponseSchema)` to create a new message.
 */
export declare const GetVariantSandboxResponseSchema: GenMessage<GetVariantSandboxResponse>;
/**
 * @generated from message tank.editor.v1.ConflictResolution
 */
export type ConflictResolution = Message<"tank.editor.v1.ConflictResolution"> & {
    /**
     * @generated from field: string path = 1;
     */
    path: string;
    /**
     * the file as resolved
     *
     * @generated from field: string merged = 2;
     */
    merged: string;
    /**
     * whose intent won where, and from which message
     *
     * @generated from field: string reasoning = 3;
     */
    reasoning: string;
    /**
     * @generated from field: repeated tank.editor.v1.InsightSource sources = 4;
     */
    sources: InsightSource[];
};
/**
 * Describes the message tank.editor.v1.ConflictResolution.
 * Use `create(ConflictResolutionSchema)` to create a new message.
 */
export declare const ConflictResolutionSchema: GenMessage<ConflictResolution>;
/**
 * @generated from message tank.editor.v1.ResolveConflictsRequest
 */
export type ResolveConflictsRequest = Message<"tank.editor.v1.ResolveConflictsRequest"> & {
    /**
     * @generated from field: string channel_id = 1;
     */
    channelId: string;
    /**
     * @generated from field: string repo = 2;
     */
    repo: string;
    /**
     * @generated from field: string base = 3;
     */
    base: string;
    /**
     * @generated from field: string ours = 4;
     */
    ours: string;
    /**
     * @generated from field: string theirs = 5;
     */
    theirs: string;
};
/**
 * Describes the message tank.editor.v1.ResolveConflictsRequest.
 * Use `create(ResolveConflictsRequestSchema)` to create a new message.
 */
export declare const ResolveConflictsRequestSchema: GenMessage<ResolveConflictsRequest>;
/**
 * @generated from message tank.editor.v1.ResolveConflictsResponse
 */
export type ResolveConflictsResponse = Message<"tank.editor.v1.ResolveConflictsResponse"> & {
    /**
     * @generated from field: repeated tank.editor.v1.ConflictResolution resolutions = 1;
     */
    resolutions: ConflictResolution[];
    /**
     * paths left for a person
     *
     * @generated from field: repeated string unresolved = 2;
     */
    unresolved: string[];
};
/**
 * Describes the message tank.editor.v1.ResolveConflictsResponse.
 * Use `create(ResolveConflictsResponseSchema)` to create a new message.
 */
export declare const ResolveConflictsResponseSchema: GenMessage<ResolveConflictsResponse>;
/**
 * @generated from message tank.editor.v1.PredictedConflict
 */
export type PredictedConflict = Message<"tank.editor.v1.PredictedConflict"> & {
    /**
     * @generated from field: string path = 1;
     */
    path: string;
    /**
     * @generated from field: int32 start_line = 2;
     */
    startLine: number;
    /**
     * @generated from field: int32 end_line = 3;
     */
    endLine: number;
    /**
     * @generated from field: string other_who = 4;
     */
    otherWho: string;
    /**
     * @generated from field: string other_branch = 5;
     */
    otherBranch: string;
    /**
     * @generated from field: string why = 6;
     */
    why: string;
};
/**
 * Describes the message tank.editor.v1.PredictedConflict.
 * Use `create(PredictedConflictSchema)` to create a new message.
 */
export declare const PredictedConflictSchema: GenMessage<PredictedConflict>;
/**
 * @generated from message tank.editor.v1.PredictConflictsRequest
 */
export type PredictConflictsRequest = Message<"tank.editor.v1.PredictConflictsRequest"> & {
    /**
     * @generated from field: string channel_id = 1;
     */
    channelId: string;
    /**
     * @generated from field: string repo = 2;
     */
    repo: string;
    /**
     * @generated from field: string ref = 3;
     */
    ref: string;
    /**
     * unpushed work
     *
     * @generated from field: string patch = 4;
     */
    patch: string;
};
/**
 * Describes the message tank.editor.v1.PredictConflictsRequest.
 * Use `create(PredictConflictsRequestSchema)` to create a new message.
 */
export declare const PredictConflictsRequestSchema: GenMessage<PredictConflictsRequest>;
/**
 * @generated from message tank.editor.v1.PredictConflictsResponse
 */
export type PredictConflictsResponse = Message<"tank.editor.v1.PredictConflictsResponse"> & {
    /**
     * @generated from field: repeated tank.editor.v1.PredictedConflict conflicts = 1;
     */
    conflicts: PredictedConflict[];
};
/**
 * Describes the message tank.editor.v1.PredictConflictsResponse.
 * Use `create(PredictConflictsResponseSchema)` to create a new message.
 */
export declare const PredictConflictsResponseSchema: GenMessage<PredictConflictsResponse>;
/**
 * @generated from message tank.editor.v1.SimilarCode
 */
export type SimilarCode = Message<"tank.editor.v1.SimilarCode"> & {
    /**
     * empty for a cross-workspace pattern, which never names its source
     *
     * @generated from field: string repo = 1;
     */
    repo: string;
    /**
     * @generated from field: string path = 2;
     */
    path: string;
    /**
     * @generated from field: int32 start_line = 3;
     */
    startLine: number;
    /**
     * @generated from field: int32 end_line = 4;
     */
    endLine: number;
    /**
     * 0..1
     *
     * @generated from field: double similarity = 5;
     */
    similarity: number;
    /**
     * @generated from field: string note = 6;
     */
    note: string;
    /**
     * a pattern that failed elsewhere, anonymized
     *
     * @generated from field: bool failure_pattern = 7;
     */
    failurePattern: boolean;
};
/**
 * Describes the message tank.editor.v1.SimilarCode.
 * Use `create(SimilarCodeSchema)` to create a new message.
 */
export declare const SimilarCodeSchema: GenMessage<SimilarCode>;
/**
 * @generated from message tank.editor.v1.FindSimilarCodeRequest
 */
export type FindSimilarCodeRequest = Message<"tank.editor.v1.FindSimilarCodeRequest"> & {
    /**
     * @generated from field: string channel_id = 1;
     */
    channelId: string;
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
     * @generated from field: bytes content = 5;
     */
    content: Uint8Array;
    /**
     * @generated from field: bool include_failure_patterns = 6;
     */
    includeFailurePatterns: boolean;
};
/**
 * Describes the message tank.editor.v1.FindSimilarCodeRequest.
 * Use `create(FindSimilarCodeRequestSchema)` to create a new message.
 */
export declare const FindSimilarCodeRequestSchema: GenMessage<FindSimilarCodeRequest>;
/**
 * @generated from message tank.editor.v1.FindSimilarCodeResponse
 */
export type FindSimilarCodeResponse = Message<"tank.editor.v1.FindSimilarCodeResponse"> & {
    /**
     * @generated from field: repeated tank.editor.v1.SimilarCode matches = 1;
     */
    matches: SimilarCode[];
};
/**
 * Describes the message tank.editor.v1.FindSimilarCodeResponse.
 * Use `create(FindSimilarCodeResponseSchema)` to create a new message.
 */
export declare const FindSimilarCodeResponseSchema: GenMessage<FindSimilarCodeResponse>;
/**
 * @generated from message tank.editor.v1.DependencyForecast
 */
export type DependencyForecast = Message<"tank.editor.v1.DependencyForecast"> & {
    /**
     * @generated from field: string name = 1;
     */
    name: string;
    /**
     * @generated from field: string current = 2;
     */
    current: string;
    /**
     * the release candidate or the next version
     *
     * @generated from field: string next = 3;
     */
    next: string;
    /**
     * @generated from field: double break_probability = 4;
     */
    breakProbability: number;
    /**
     * the open issues or changes behind it
     *
     * @generated from field: string why = 5;
     */
    why: string;
    /**
     * @generated from field: repeated tank.editor.v1.InsightSource sources = 6;
     */
    sources: InsightSource[];
};
/**
 * Describes the message tank.editor.v1.DependencyForecast.
 * Use `create(DependencyForecastSchema)` to create a new message.
 */
export declare const DependencyForecastSchema: GenMessage<DependencyForecast>;
/**
 * @generated from message tank.editor.v1.GetDependencyWeatherRequest
 */
export type GetDependencyWeatherRequest = Message<"tank.editor.v1.GetDependencyWeatherRequest"> & {
    /**
     * @generated from field: string channel_id = 1;
     */
    channelId: string;
    /**
     * @generated from field: string repo = 2;
     */
    repo: string;
    /**
     * @generated from field: string ref = 3;
     */
    ref: string;
};
/**
 * Describes the message tank.editor.v1.GetDependencyWeatherRequest.
 * Use `create(GetDependencyWeatherRequestSchema)` to create a new message.
 */
export declare const GetDependencyWeatherRequestSchema: GenMessage<GetDependencyWeatherRequest>;
/**
 * @generated from message tank.editor.v1.GetDependencyWeatherResponse
 */
export type GetDependencyWeatherResponse = Message<"tank.editor.v1.GetDependencyWeatherResponse"> & {
    /**
     * @generated from field: repeated tank.editor.v1.DependencyForecast forecasts = 1;
     */
    forecasts: DependencyForecast[];
    /**
     * @generated from field: google.protobuf.Timestamp read_at = 2;
     */
    readAt?: Timestamp;
};
/**
 * Describes the message tank.editor.v1.GetDependencyWeatherResponse.
 * Use `create(GetDependencyWeatherResponseSchema)` to create a new message.
 */
export declare const GetDependencyWeatherResponseSchema: GenMessage<GetDependencyWeatherResponse>;
/**
 * @generated from message tank.editor.v1.ArchitectureNode
 */
export type ArchitectureNode = Message<"tank.editor.v1.ArchitectureNode"> & {
    /**
     * @generated from field: string id = 1;
     */
    id: string;
    /**
     * @generated from field: string label = 2;
     */
    label: string;
    /**
     * "service" | "module" | "database" | "queue" | "external"
     *
     * @generated from field: string kind = 3;
     */
    kind: string;
    /**
     * @generated from field: repeated string paths = 4;
     */
    paths: string[];
    /**
     * touched by the working copy's changes
     *
     * @generated from field: bool changed = 5;
     */
    changed: boolean;
};
/**
 * Describes the message tank.editor.v1.ArchitectureNode.
 * Use `create(ArchitectureNodeSchema)` to create a new message.
 */
export declare const ArchitectureNodeSchema: GenMessage<ArchitectureNode>;
/**
 * @generated from message tank.editor.v1.ArchitectureEdge
 */
export type ArchitectureEdge = Message<"tank.editor.v1.ArchitectureEdge"> & {
    /**
     * @generated from field: string from = 1;
     */
    from: string;
    /**
     * @generated from field: string to = 2;
     */
    to: string;
    /**
     * @generated from field: string label = 3;
     */
    label: string;
};
/**
 * Describes the message tank.editor.v1.ArchitectureEdge.
 * Use `create(ArchitectureEdgeSchema)` to create a new message.
 */
export declare const ArchitectureEdgeSchema: GenMessage<ArchitectureEdge>;
/**
 * @generated from message tank.editor.v1.GetArchitectureRequest
 */
export type GetArchitectureRequest = Message<"tank.editor.v1.GetArchitectureRequest"> & {
    /**
     * @generated from field: string channel_id = 1;
     */
    channelId: string;
    /**
     * @generated from field: string repo = 2;
     */
    repo: string;
    /**
     * @generated from field: string ref = 3;
     */
    ref: string;
    /**
     * the unsaved changes to draw over the ref
     *
     * @generated from field: string patch = 4;
     */
    patch: string;
};
/**
 * Describes the message tank.editor.v1.GetArchitectureRequest.
 * Use `create(GetArchitectureRequestSchema)` to create a new message.
 */
export declare const GetArchitectureRequestSchema: GenMessage<GetArchitectureRequest>;
/**
 * @generated from message tank.editor.v1.GetArchitectureResponse
 */
export type GetArchitectureResponse = Message<"tank.editor.v1.GetArchitectureResponse"> & {
    /**
     * @generated from field: repeated tank.editor.v1.ArchitectureNode nodes = 1;
     */
    nodes: ArchitectureNode[];
    /**
     * @generated from field: repeated tank.editor.v1.ArchitectureEdge edges = 2;
     */
    edges: ArchitectureEdge[];
    /**
     * @generated from field: string sha = 3;
     */
    sha: string;
};
/**
 * Describes the message tank.editor.v1.GetArchitectureResponse.
 * Use `create(GetArchitectureResponseSchema)` to create a new message.
 */
export declare const GetArchitectureResponseSchema: GenMessage<GetArchitectureResponse>;
/**
 * @generated from message tank.editor.v1.UndoStep
 */
export type UndoStep = Message<"tank.editor.v1.UndoStep"> & {
    /**
     * "revert_commit" | "redeploy" | "restore_config" | "edit_page" | "reverse_books_entry"
     *
     * @generated from field: string kind = 1;
     */
    kind: string;
    /**
     * @generated from field: string target = 2;
     */
    target: string;
    /**
     * @generated from field: string description = 3;
     */
    description: string;
    /**
     * "planned" | "done" | "failed" | "skipped"
     *
     * @generated from field: string state = 4;
     */
    state: string;
    /**
     * @generated from field: string reason = 5;
     */
    reason: string;
};
/**
 * Describes the message tank.editor.v1.UndoStep.
 * Use `create(UndoStepSchema)` to create a new message.
 */
export declare const UndoStepSchema: GenMessage<UndoStep>;
/**
 * @generated from message tank.editor.v1.PlanOrgUndoRequest
 */
export type PlanOrgUndoRequest = Message<"tank.editor.v1.PlanOrgUndoRequest"> & {
    /**
     * @generated from field: string channel_id = 1;
     */
    channelId: string;
    /**
     * @generated from field: string repo = 2;
     */
    repo: string;
    /**
     * the change to undo, merged or not
     *
     * @generated from field: string sha = 3;
     */
    sha: string;
};
/**
 * Describes the message tank.editor.v1.PlanOrgUndoRequest.
 * Use `create(PlanOrgUndoRequestSchema)` to create a new message.
 */
export declare const PlanOrgUndoRequestSchema: GenMessage<PlanOrgUndoRequest>;
/**
 * @generated from message tank.editor.v1.PlanOrgUndoResponse
 */
export type PlanOrgUndoResponse = Message<"tank.editor.v1.PlanOrgUndoResponse"> & {
    /**
     * @generated from field: string plan_id = 1;
     */
    planId: string;
    /**
     * @generated from field: repeated tank.editor.v1.UndoStep steps = 2;
     */
    steps: UndoStep[];
};
/**
 * Describes the message tank.editor.v1.PlanOrgUndoResponse.
 * Use `create(PlanOrgUndoResponseSchema)` to create a new message.
 */
export declare const PlanOrgUndoResponseSchema: GenMessage<PlanOrgUndoResponse>;
/**
 * @generated from message tank.editor.v1.ApplyOrgUndoRequest
 */
export type ApplyOrgUndoRequest = Message<"tank.editor.v1.ApplyOrgUndoRequest"> & {
    /**
     * @generated from field: string channel_id = 1;
     */
    channelId: string;
    /**
     * @generated from field: string plan_id = 2;
     */
    planId: string;
};
/**
 * Describes the message tank.editor.v1.ApplyOrgUndoRequest.
 * Use `create(ApplyOrgUndoRequestSchema)` to create a new message.
 */
export declare const ApplyOrgUndoRequestSchema: GenMessage<ApplyOrgUndoRequest>;
/**
 * @generated from message tank.editor.v1.ApplyOrgUndoResponse
 */
export type ApplyOrgUndoResponse = Message<"tank.editor.v1.ApplyOrgUndoResponse"> & {
    /**
     * @generated from field: repeated tank.editor.v1.UndoStep steps = 1;
     */
    steps: UndoStep[];
    /**
     * Steps a person must approve (a deploy, a Books entry) go to the thread as approvals.
     *
     * @generated from field: string thread_id = 2;
     */
    threadId: string;
};
/**
 * Describes the message tank.editor.v1.ApplyOrgUndoResponse.
 * Use `create(ApplyOrgUndoResponseSchema)` to create a new message.
 */
export declare const ApplyOrgUndoResponseSchema: GenMessage<ApplyOrgUndoResponse>;
/**
 * @generated from message tank.editor.v1.AcceptanceCheck
 */
export type AcceptanceCheck = Message<"tank.editor.v1.AcceptanceCheck"> & {
    /**
     * @generated from field: string id = 1;
     */
    id: string;
    /**
     * what it proves, in a few words
     *
     * @generated from field: string name = 2;
     */
    name: string;
    /**
     * run from the repository's root; exit 0 is a pass
     *
     * @generated from field: string command = 3;
     */
    command: string;
};
/**
 * Describes the message tank.editor.v1.AcceptanceCheck.
 * Use `create(AcceptanceCheckSchema)` to create a new message.
 */
export declare const AcceptanceCheckSchema: GenMessage<AcceptanceCheck>;
/**
 * @generated from message tank.editor.v1.AcceptanceResult
 */
export type AcceptanceResult = Message<"tank.editor.v1.AcceptanceResult"> & {
    /**
     * @generated from field: string check_id = 1;
     */
    checkId: string;
    /**
     * @generated from field: tank.editor.v1.AcceptanceState state = 2;
     */
    state: AcceptanceState;
    /**
     * @generated from field: int32 exit_code = 3;
     */
    exitCode: number;
    /**
     * the last lines it printed
     *
     * @generated from field: string output_tail = 4;
     */
    outputTail: string;
    /**
     * @generated from field: google.protobuf.Timestamp finished_at = 5;
     */
    finishedAt?: Timestamp;
    /**
     * @generated from field: int64 duration_ms = 6;
     */
    durationMs: bigint;
    /**
     * the commit it ran against
     *
     * @generated from field: string commit_sha = 7;
     */
    commitSha: string;
};
/**
 * Describes the message tank.editor.v1.AcceptanceResult.
 * Use `create(AcceptanceResultSchema)` to create a new message.
 */
export declare const AcceptanceResultSchema: GenMessage<AcceptanceResult>;
/**
 * @generated from message tank.editor.v1.Acceptance
 */
export type Acceptance = Message<"tank.editor.v1.Acceptance"> & {
    /**
     * @generated from field: repeated tank.editor.v1.AcceptanceCheck checks = 1;
     */
    checks: AcceptanceCheck[];
    /**
     * the last run's results, one per check
     *
     * @generated from field: repeated tank.editor.v1.AcceptanceResult last = 2;
     */
    last: AcceptanceResult[];
    /**
     * @generated from field: int32 passed = 3;
     */
    passed: number;
    /**
     * @generated from field: int32 total = 4;
     */
    total: number;
    /**
     * @generated from field: google.protobuf.Timestamp updated_at = 5;
     */
    updatedAt?: Timestamp;
};
/**
 * Describes the message tank.editor.v1.Acceptance.
 * Use `create(AcceptanceSchema)` to create a new message.
 */
export declare const AcceptanceSchema: GenMessage<Acceptance>;
/**
 * @generated from message tank.editor.v1.SetAcceptanceRequest
 */
export type SetAcceptanceRequest = Message<"tank.editor.v1.SetAcceptanceRequest"> & {
    /**
     * @generated from field: string channel_id = 1;
     */
    channelId: string;
    /**
     * @generated from field: string repo = 2;
     */
    repo: string;
    /**
     * @generated from field: string branch = 3;
     */
    branch: string;
    /**
     * @generated from field: repeated tank.editor.v1.AcceptanceCheck checks = 4;
     */
    checks: AcceptanceCheck[];
};
/**
 * Describes the message tank.editor.v1.SetAcceptanceRequest.
 * Use `create(SetAcceptanceRequestSchema)` to create a new message.
 */
export declare const SetAcceptanceRequestSchema: GenMessage<SetAcceptanceRequest>;
/**
 * @generated from message tank.editor.v1.SetAcceptanceResponse
 */
export type SetAcceptanceResponse = Message<"tank.editor.v1.SetAcceptanceResponse"> & {
    /**
     * @generated from field: tank.editor.v1.Acceptance acceptance = 1;
     */
    acceptance?: Acceptance;
};
/**
 * Describes the message tank.editor.v1.SetAcceptanceResponse.
 * Use `create(SetAcceptanceResponseSchema)` to create a new message.
 */
export declare const SetAcceptanceResponseSchema: GenMessage<SetAcceptanceResponse>;
/**
 * @generated from message tank.editor.v1.GetAcceptanceRequest
 */
export type GetAcceptanceRequest = Message<"tank.editor.v1.GetAcceptanceRequest"> & {
    /**
     * @generated from field: string channel_id = 1;
     */
    channelId: string;
    /**
     * @generated from field: string repo = 2;
     */
    repo: string;
    /**
     * @generated from field: string branch = 3;
     */
    branch: string;
};
/**
 * Describes the message tank.editor.v1.GetAcceptanceRequest.
 * Use `create(GetAcceptanceRequestSchema)` to create a new message.
 */
export declare const GetAcceptanceRequestSchema: GenMessage<GetAcceptanceRequest>;
/**
 * @generated from message tank.editor.v1.GetAcceptanceResponse
 */
export type GetAcceptanceResponse = Message<"tank.editor.v1.GetAcceptanceResponse"> & {
    /**
     * @generated from field: tank.editor.v1.Acceptance acceptance = 1;
     */
    acceptance?: Acceptance;
};
/**
 * Describes the message tank.editor.v1.GetAcceptanceResponse.
 * Use `create(GetAcceptanceResponseSchema)` to create a new message.
 */
export declare const GetAcceptanceResponseSchema: GenMessage<GetAcceptanceResponse>;
/**
 * @generated from message tank.editor.v1.RunAcceptanceRequest
 */
export type RunAcceptanceRequest = Message<"tank.editor.v1.RunAcceptanceRequest"> & {
    /**
     * @generated from field: string channel_id = 1;
     */
    channelId: string;
    /**
     * @generated from field: string repo = 2;
     */
    repo: string;
    /**
     * @generated from field: string branch = 3;
     */
    branch: string;
    /**
     * the save that triggered the run, if one
     *
     * @generated from field: string commit_sha = 4;
     */
    commitSha: string;
};
/**
 * Describes the message tank.editor.v1.RunAcceptanceRequest.
 * Use `create(RunAcceptanceRequestSchema)` to create a new message.
 */
export declare const RunAcceptanceRequestSchema: GenMessage<RunAcceptanceRequest>;
/**
 * @generated from message tank.editor.v1.RunAcceptanceResponse
 */
export type RunAcceptanceResponse = Message<"tank.editor.v1.RunAcceptanceResponse"> & {
    /**
     * @generated from field: tank.editor.v1.AcceptanceResult result = 1;
     */
    result?: AcceptanceResult;
    /**
     * Set on the last message: the scoreboard after the run.
     *
     * @generated from field: tank.editor.v1.Acceptance acceptance = 2;
     */
    acceptance?: Acceptance;
};
/**
 * Describes the message tank.editor.v1.RunAcceptanceResponse.
 * Use `create(RunAcceptanceResponseSchema)` to create a new message.
 */
export declare const RunAcceptanceResponseSchema: GenMessage<RunAcceptanceResponse>;
/**
 * @generated from enum tank.editor.v1.InsightKind
 */
export declare enum InsightKind {
    /**
     * @generated from enum value: INSIGHT_KIND_UNSPECIFIED = 0;
     */
    UNSPECIFIED = 0,
    /**
     * a neuron on these lines
     *
     * @generated from enum value: INSIGHT_KIND_KNOWLEDGE = 1;
     */
    KNOWLEDGE = 1,
    /**
     * these lines took production down before
     *
     * @generated from enum value: INSIGHT_KIND_BROKE_PROD = 2;
     */
    BROKE_PROD = 2,
    /**
     * how often code like this was reverted, across workspaces
     *
     * @generated from enum value: INSIGHT_KIND_REGRET = 3;
     */
    REGRET = 3,
    /**
     * live error rate of the lines, from production
     *
     * @generated from enum value: INSIGHT_KIND_PROD_ERRORS = 4;
     */
    PROD_ERRORS = 4,
    /**
     * live production cost of the function
     *
     * @generated from enum value: INSIGHT_KIND_COST = 5;
     */
    COST = 5,
    /**
     * a billing path with past invoice bugs
     *
     * @generated from enum value: INSIGHT_KIND_BOOKS = 6;
     */
    BOOKS = 6,
    /**
     * a security control these lines hold up
     *
     * @generated from enum value: INSIGHT_KIND_SHIELD = 7;
     */
    SHIELD = 7,
    /**
     * what the agent run writing this is costing
     *
     * @generated from enum value: INSIGHT_KIND_SPEND = 8;
     */
    SPEND = 8,
    /**
     * the reader has not touched this in a long while
     *
     * @generated from enum value: INSIGHT_KIND_FORGETTING = 9;
     */
    FORGETTING = 9,
    /**
     * someone considered changing this and decided not to
     *
     * @generated from enum value: INSIGHT_KIND_CONSIDERED = 10;
     */
    CONSIDERED = 10,
    /**
     * a guardrail would refuse this
     *
     * @generated from enum value: INSIGHT_KIND_GUARDRAIL = 11;
     */
    GUARDRAIL = 11,
    /**
     * a failure seen across workspaces, anonymized
     *
     * @generated from enum value: INSIGHT_KIND_FAILURE_PATTERN = 12;
     */
    FAILURE_PATTERN = 12,
    /**
     * a dependency about to break the build
     *
     * @generated from enum value: INSIGHT_KIND_DEPENDENCY = 13;
     */
    DEPENDENCY = 13
}
/**
 * Describes the enum tank.editor.v1.InsightKind.
 */
export declare const InsightKindSchema: GenEnum<InsightKind>;
/**
 * @generated from enum tank.editor.v1.InsightSeverity
 */
export declare enum InsightSeverity {
    /**
     * @generated from enum value: INSIGHT_SEVERITY_UNSPECIFIED = 0;
     */
    UNSPECIFIED = 0,
    /**
     * @generated from enum value: INSIGHT_SEVERITY_INFO = 1;
     */
    INFO = 1,
    /**
     * @generated from enum value: INSIGHT_SEVERITY_WARNING = 2;
     */
    WARNING = 2,
    /**
     * @generated from enum value: INSIGHT_SEVERITY_ERROR = 3;
     */
    ERROR = 3
}
/**
 * Describes the enum tank.editor.v1.InsightSeverity.
 */
export declare const InsightSeveritySchema: GenEnum<InsightSeverity>;
/**
 * @generated from enum tank.editor.v1.BranchSource
 */
export declare enum BranchSource {
    /**
     * @generated from enum value: BRANCH_SOURCE_UNSPECIFIED = 0;
     */
    UNSPECIFIED = 0,
    /**
     * @generated from enum value: BRANCH_SOURCE_ATLAS_DECISION = 1;
     */
    ATLAS_DECISION = 1,
    /**
     * @generated from enum value: BRANCH_SOURCE_BLUEPRINT_FRAME = 2;
     */
    BLUEPRINT_FRAME = 2
}
/**
 * Describes the enum tank.editor.v1.BranchSource.
 */
export declare const BranchSourceSchema: GenEnum<BranchSource>;
/**
 * @generated from enum tank.editor.v1.ReviewerKind
 */
export declare enum ReviewerKind {
    /**
     * @generated from enum value: REVIEWER_KIND_UNSPECIFIED = 0;
     */
    UNSPECIFIED = 0,
    /**
     * against the repo's history and prior incidents
     *
     * @generated from enum value: REVIEWER_KIND_HISTORY = 1;
     */
    HISTORY = 1,
    /**
     * a synthetic reviewer from whoever best catches this class of bug
     *
     * @generated from enum value: REVIEWER_KIND_DREAM_TEAM = 2;
     */
    DREAM_TEAM = 2,
    /**
     * argues the other side of the design on purpose
     *
     * @generated from enum value: REVIEWER_KIND_DEVILS_ADVOCATE = 3;
     */
    DEVILS_ADVOCATE = 3,
    /**
     * reviews as a named contributor would, from their history
     *
     * @generated from enum value: REVIEWER_KIND_GHOST_PAIRER = 4;
     */
    GHOST_PAIRER = 4,
    /**
     * @generated from enum value: REVIEWER_KIND_BOOKS = 5;
     */
    BOOKS = 5,
    /**
     * @generated from enum value: REVIEWER_KIND_SHIELD = 6;
     */
    SHIELD = 6,
    /**
     * @generated from enum value: REVIEWER_KIND_SPEND = 7;
     */
    SPEND = 7
}
/**
 * Describes the enum tank.editor.v1.ReviewerKind.
 */
export declare const ReviewerKindSchema: GenEnum<ReviewerKind>;
/**
 * @generated from enum tank.editor.v1.ChangeDocKind
 */
export declare enum ChangeDocKind {
    /**
     * @generated from enum value: CHANGE_DOC_KIND_UNSPECIFIED = 0;
     */
    UNSPECIFIED = 0,
    /**
     * from the session's activity, not the final diff
     *
     * @generated from enum value: CHANGE_DOC_KIND_COMMIT_MESSAGE = 1;
     */
    COMMIT_MESSAGE = 1,
    /**
     * @generated from enum value: CHANGE_DOC_KIND_PR_FOR_REVIEWER = 2;
     */
    PR_FOR_REVIEWER = 2,
    /**
     * @generated from enum value: CHANGE_DOC_KIND_PR_FOR_FUTURE = 3;
     */
    PR_FOR_FUTURE = 3,
    /**
     * from Atlas and thread context, for one reviewer
     *
     * @generated from enum value: CHANGE_DOC_KIND_PR_FOR_NAMED_REVIEWER = 4;
     */
    PR_FOR_NAMED_REVIEWER = 4,
    /**
     * @generated from enum value: CHANGE_DOC_KIND_ROLLBACK_PLAN = 5;
     */
    ROLLBACK_PLAN = 5,
    /**
     * @generated from enum value: CHANGE_DOC_KIND_RUNBOOK_ENTRY = 6;
     */
    RUNBOOK_ENTRY = 6
}
/**
 * Describes the enum tank.editor.v1.ChangeDocKind.
 */
export declare const ChangeDocKindSchema: GenEnum<ChangeDocKind>;
/**
 * @generated from enum tank.editor.v1.Audience
 */
export declare enum Audience {
    /**
     * read from the person's history with this code
     *
     * @generated from enum value: AUDIENCE_UNSPECIFIED = 0;
     */
    UNSPECIFIED = 0,
    /**
     * @generated from enum value: AUDIENCE_NEWCOMER = 1;
     */
    NEWCOMER = 1,
    /**
     * @generated from enum value: AUDIENCE_SENIOR = 2;
     */
    SENIOR = 2
}
/**
 * Describes the enum tank.editor.v1.Audience.
 */
export declare const AudienceSchema: GenEnum<Audience>;
/**
 * @generated from enum tank.editor.v1.TestSource
 */
export declare enum TestSource {
    /**
     * @generated from enum value: TEST_SOURCE_UNSPECIFIED = 0;
     */
    UNSPECIFIED = 0,
    /**
     * from how the function's callers use it
     *
     * @generated from enum value: TEST_SOURCE_CALLERS = 1;
     */
    CALLERS = 1,
    /**
     * from the shape of its production traffic
     *
     * @generated from enum value: TEST_SOURCE_TRAFFIC = 2;
     */
    TRAFFIC = 2
}
/**
 * Describes the enum tank.editor.v1.TestSource.
 */
export declare const TestSourceSchema: GenEnum<TestSource>;
/**
 * @generated from enum tank.editor.v1.VariantKind
 */
export declare enum VariantKind {
    /**
     * @generated from enum value: VARIANT_KIND_UNSPECIFIED = 0;
     */
    UNSPECIFIED = 0,
    /**
     * @generated from enum value: VARIANT_KIND_SECOND_OPINION = 1;
     */
    SECOND_OPINION = 1,
    /**
     * @generated from enum value: VARIANT_KIND_LOAD_GHOST = 2;
     */
    LOAD_GHOST = 2,
    /**
     * @generated from enum value: VARIANT_KIND_WHAT_IF = 3;
     */
    WHAT_IF = 3
}
/**
 * Describes the enum tank.editor.v1.VariantKind.
 */
export declare const VariantKindSchema: GenEnum<VariantKind>;
/**
 * @generated from enum tank.editor.v1.AcceptanceState
 */
export declare enum AcceptanceState {
    /**
     * @generated from enum value: ACCEPTANCE_STATE_UNSPECIFIED = 0;
     */
    UNSPECIFIED = 0,
    /**
     * @generated from enum value: ACCEPTANCE_STATE_RUNNING = 1;
     */
    RUNNING = 1,
    /**
     * @generated from enum value: ACCEPTANCE_STATE_PASSED = 2;
     */
    PASSED = 2,
    /**
     * @generated from enum value: ACCEPTANCE_STATE_FAILED = 3;
     */
    FAILED = 3,
    /**
     * @generated from enum value: ACCEPTANCE_STATE_TIMED_OUT = 4;
     */
    TIMED_OUT = 4
}
/**
 * Describes the enum tank.editor.v1.AcceptanceState.
 */
export declare const AcceptanceStateSchema: GenEnum<AcceptanceState>;
/**
 * Neural in the Code tab: what TANK's own model adds to the editor beyond VS Code. Every call is
 * scoped like EditorService (channel_id, repo, ref, path) and reads only what the Channel may
 * reach; cross-workspace signals are anonymized before they leave the workspace they came from.
 * Answers carry their sources so the editor can show where a claim came from.
 *
 * --- On the code ---
 *
 * @generated from service tank.editor.v1.EditorNeuralService
 */
export declare const EditorNeuralService: GenService<{
    /**
     * Everything Neural has to say about a file's lines, for the gutter and the inline hints:
     * neurons, "broke prod last time", regret score, live error rate and cost, Books, Shield and
     * Spend flags, the forgetting curve and the considered-and-declined log. kinds filters; empty
     * is every kind.
     *
     * @generated from rpc tank.editor.v1.EditorNeuralService.GetLineInsights
     */
    getLineInsights: {
        methodKind: "unary";
        input: typeof GetLineInsightsRequestSchema;
        output: typeof GetLineInsightsResponseSchema;
    };
    /**
     * The hover card for a symbol: what earlier runs recorded about it, who changed it last and
     * why, and the pull request it came from.
     *
     * @generated from rpc tank.editor.v1.EditorNeuralService.HoverKnowledge
     */
    hoverKnowledge: {
        methodKind: "unary";
        input: typeof HoverKnowledgeRequestSchema;
        output: typeof HoverKnowledgeResponseSchema;
    };
    /**
     * A file's biography: who touched it, why, and what broke each time, from commits, incident
     * write-ups and threads, newest first.
     *
     * @generated from rpc tank.editor.v1.EditorNeuralService.GetFileBiography
     */
    getFileBiography: {
        methodKind: "unary";
        input: typeof GetFileBiographyRequestSchema;
        output: typeof GetFileBiographyResponseSchema;
    };
    /**
     * The workspace's guardrails checked against unsaved content, as the person types, so a push
     * is never the first place a refusal shows up.
     *
     * @generated from rpc tank.editor.v1.EditorNeuralService.LintGuardrails
     */
    lintGuardrails: {
        methodKind: "unary";
        input: typeof LintGuardrailsRequestSchema;
        output: typeof LintGuardrailsResponseSchema;
    };
    /**
     * Live production signals for one handler or query (logs, error rate, cost), read-only from
     * the Channel's infrastructure connections.
     *
     * @generated from rpc tank.editor.v1.EditorNeuralService.GetInfraLens
     */
    getInfraLens: {
        methodKind: "unary";
        input: typeof GetInfraLensRequestSchema;
        output: typeof GetInfraLensResponseSchema;
    };
    /**
     * Records that a person or agent considered changing these lines and decided not to, with why:
     * the collaborative blame log.
     *
     * @generated from rpc tank.editor.v1.EditorNeuralService.RecordConsideredChange
     */
    recordConsideredChange: {
        methodKind: "unary";
        input: typeof RecordConsideredChangeRequestSchema;
        output: typeof RecordConsideredChangeResponseSchema;
    };
    /**
     * Joins the file's co-editing session: the agent's cursor and selections, the hunks it
     * proposes, and the running commentary of who is changing what, until the client goes away.
     *
     * @generated from rpc tank.editor.v1.EditorNeuralService.WatchCoEdit
     */
    watchCoEdit: {
        methodKind: "server_streaming";
        input: typeof WatchCoEditRequestSchema;
        output: typeof WatchCoEditResponseSchema;
    };
    /**
     * Moves the person's own cursor in the session, so the agent works around them.
     *
     * @generated from rpc tank.editor.v1.EditorNeuralService.UpdateCoEditCursor
     */
    updateCoEditCursor: {
        methodKind: "unary";
        input: typeof UpdateCoEditCursorRequestSchema;
        output: typeof UpdateCoEditCursorResponseSchema;
    };
    /**
     * Accepts or rejects one hunk an agent proposed; an accepted hunk is applied to the working
     * copy, a rejected one is withdrawn with the reason given to the agent.
     *
     * @generated from rpc tank.editor.v1.EditorNeuralService.DecideAgentHunk
     */
    decideAgentHunk: {
        methodKind: "unary";
        input: typeof DecideAgentHunkRequestSchema;
        output: typeof DecideAgentHunkResponseSchema;
    };
    /**
     * How a file changed over an agent run, edit by edit, each with the reasoning behind it.
     *
     * @generated from rpc tank.editor.v1.EditorNeuralService.GetRunTimeline
     */
    getRunTimeline: {
        methodKind: "unary";
        input: typeof GetRunTimelineRequestSchema;
        output: typeof GetRunTimelineResponseSchema;
    };
    /**
     * Asks about a selection: the question is posted to the thread, and the answer (from a person
     * or an agent) comes back inline and is kept as a neuron on the code.
     *
     * @generated from rpc tank.editor.v1.EditorNeuralService.AskAboutCode
     */
    askAboutCode: {
        methodKind: "unary";
        input: typeof AskAboutCodeRequestSchema;
        output: typeof AskAboutCodeResponseSchema;
    };
    /**
     * A plain-English command from the palette ("rename this across the repo and update the
     * tests") turned into a plan card in the thread for a person to approve.
     *
     * @generated from rpc tank.editor.v1.EditorNeuralService.PaletteToPlan
     */
    paletteToPlan: {
        methodKind: "unary";
        input: typeof PaletteToPlanRequestSchema;
        output: typeof PaletteToPlanResponseSchema;
    };
    /**
     * An Atlas decision or a Blueprint frame turned into a scoped branch, with the files to open.
     *
     * @generated from rpc tank.editor.v1.EditorNeuralService.BranchFromSource
     */
    branchFromSource: {
        methodKind: "unary";
        input: typeof BranchFromSourceRequestSchema;
        output: typeof BranchFromSourceResponseSchema;
    };
    /**
     * A spoken refactor: the transcript so far in, the diff as it stands back. Called again as the
     * person keeps talking, with the same session_id, so the diff builds as they speak.
     *
     * @generated from rpc tank.editor.v1.EditorNeuralService.VoiceRefactor
     */
    voiceRefactor: {
        methodKind: "unary";
        input: typeof VoiceRefactorRequestSchema;
        output: typeof VoiceRefactorResponseSchema;
    };
    /**
     * Reviews a change before it is saved or pushed: against the repo's history and prior
     * incidents, its blast radius, Books, Shield and Spend, and the reviewers asked for
     * (dream-team, devil's advocate, ghost pairer of a named contributor).
     *
     * @generated from rpc tank.editor.v1.EditorNeuralService.ReviewChange
     */
    reviewChange: {
        methodKind: "unary";
        input: typeof ReviewChangeRequestSchema;
        output: typeof ReviewChangeResponseSchema;
    };
    /**
     * Every workspace, channel and deployed product a change would touch, before it is saved.
     *
     * @generated from rpc tank.editor.v1.EditorNeuralService.GetBlastRadius
     */
    getBlastRadius: {
        methodKind: "unary";
        input: typeof GetBlastRadiusRequestSchema;
        output: typeof GetBlastRadiusResponseSchema;
    };
    /**
     * Writes what goes with a change: the commit message from the session's activity, the two
     * pull request descriptions (for the reviewer, for future-you), one aimed at a named reviewer
     * from Atlas and thread context, the rollback plan and the on-call runbook entry.
     *
     * @generated from rpc tank.editor.v1.EditorNeuralService.DraftChangeDocs
     */
    draftChangeDocs: {
        methodKind: "unary";
        input: typeof DraftChangeDocsRequestSchema;
        output: typeof DraftChangeDocsResponseSchema;
    };
    /**
     * Explains a selection for the reader it is for: a newcomer's walkthrough, or a senior's
     * tradeoffs and the history that shaped it.
     *
     * @generated from rpc tank.editor.v1.EditorNeuralService.ExplainCode
     */
    explainCode: {
        methodKind: "unary";
        input: typeof ExplainCodeRequestSchema;
        output: typeof ExplainCodeResponseSchema;
    };
    /**
     * Rewrites a review comment to keep its technical content and drop anything personal, before
     * it is posted. Also reads a commit message's tone and flags a change pushed in a rush.
     *
     * @generated from rpc tank.editor.v1.EditorNeuralService.ToneCheck
     */
    toneCheck: {
        methodKind: "unary";
        input: typeof ToneCheckRequestSchema;
        output: typeof ToneCheckResponseSchema;
    };
    /**
     * Neural's standing bets on which pull requests will be reverted, and its track record.
     *
     * @generated from rpc tank.editor.v1.EditorNeuralService.GetRevertBets
     */
    getRevertBets: {
        methodKind: "unary";
        input: typeof GetRevertBetsRequestSchema;
        output: typeof GetRevertBetsResponseSchema;
    };
    /**
     * Plain-language narration of what the thread's sandbox is doing, beside the terminal, until
     * the client goes away.
     *
     * @generated from rpc tank.editor.v1.EditorNeuralService.NarrateSandbox
     */
    narrateSandbox: {
        methodKind: "server_streaming";
        input: typeof NarrateSandboxRequestSchema;
        output: typeof NarrateSandboxResponseSchema;
    };
    /**
     * A stack trace explained by walking the commits that touched each frame's lines.
     *
     * @generated from rpc tank.editor.v1.EditorNeuralService.ExplainStackTrace
     */
    explainStackTrace: {
        methodKind: "unary";
        input: typeof ExplainStackTraceRequestSchema;
        output: typeof ExplainStackTraceResponseSchema;
    };
    /**
     * Test cases proposed for a function, from how its callers use it or from the shape of its
     * production traffic.
     *
     * @generated from rpc tank.editor.v1.EditorNeuralService.ProposeTests
     */
    proposeTests: {
        methodKind: "unary";
        input: typeof ProposeTestsRequestSchema;
        output: typeof ProposeTestsResponseSchema;
    };
    /**
     * A function's execution across past runs, for the time-travel debugger's slider.
     *
     * @generated from rpc tank.editor.v1.EditorNeuralService.GetExecutionHistory
     */
    getExecutionHistory: {
        methodKind: "unary";
        input: typeof GetExecutionHistoryRequestSchema;
        output: typeof GetExecutionHistoryResponseSchema;
    };
    /**
     * A parallel sandbox beside the thread's: a second opinion (another approach to the same
     * function, run side by side), a load ghost (the code against tomorrow's expected load) or a
     * what-if (a sketch of the alternate design's diff).
     *
     * @generated from rpc tank.editor.v1.EditorNeuralService.StartVariantSandbox
     */
    startVariantSandbox: {
        methodKind: "unary";
        input: typeof StartVariantSandboxRequestSchema;
        output: typeof StartVariantSandboxResponseSchema;
    };
    /**
     * @generated from rpc tank.editor.v1.EditorNeuralService.GetVariantSandbox
     */
    getVariantSandbox: {
        methodKind: "unary";
        input: typeof GetVariantSandboxRequestSchema;
        output: typeof GetVariantSandboxResponseSchema;
    };
    /**
     * Merge conflicts resolved from both authors' intent (their messages about the change), not
     * their text, and conflicts predicted before either branch is pushed.
     *
     * @generated from rpc tank.editor.v1.EditorNeuralService.ResolveConflicts
     */
    resolveConflicts: {
        methodKind: "unary";
        input: typeof ResolveConflictsRequestSchema;
        output: typeof ResolveConflictsResponseSchema;
    };
    /**
     * @generated from rpc tank.editor.v1.EditorNeuralService.PredictConflicts
     */
    predictConflicts: {
        methodKind: "unary";
        input: typeof PredictConflictsRequestSchema;
        output: typeof PredictConflictsResponseSchema;
    };
    /**
     * Logic in this change that someone already wrote in another repository the Channel reaches,
     * and failure patterns seen across workspaces (anonymized) that this code repeats.
     *
     * @generated from rpc tank.editor.v1.EditorNeuralService.FindSimilarCode
     */
    findSimilarCode: {
        methodKind: "unary";
        input: typeof FindSimilarCodeRequestSchema;
        output: typeof FindSimilarCodeResponseSchema;
    };
    /**
     * The forecast for the repository's dependencies: which are about to break the build, from
     * their own open issues and release candidates.
     *
     * @generated from rpc tank.editor.v1.EditorNeuralService.GetDependencyWeather
     */
    getDependencyWeather: {
        methodKind: "unary";
        input: typeof GetDependencyWeatherRequestSchema;
        output: typeof GetDependencyWeatherResponseSchema;
    };
    /**
     * The living architecture diagram, redrawn from the working copy as it is now.
     *
     * @generated from rpc tank.editor.v1.EditorNeuralService.GetArchitecture
     */
    getArchitecture: {
        methodKind: "unary";
        input: typeof GetArchitectureRequestSchema;
        output: typeof GetArchitectureResponseSchema;
    };
    /**
     * Org-level undo: every downstream effect of a change (a deployed config, a page that
     * describes the old behaviour, a Books entry tied to it), planned, then undone on approval.
     *
     * @generated from rpc tank.editor.v1.EditorNeuralService.PlanOrgUndo
     */
    planOrgUndo: {
        methodKind: "unary";
        input: typeof PlanOrgUndoRequestSchema;
        output: typeof PlanOrgUndoResponseSchema;
    };
    /**
     * @generated from rpc tank.editor.v1.EditorNeuralService.ApplyOrgUndo
     */
    applyOrgUndo: {
        methodKind: "unary";
        input: typeof ApplyOrgUndoRequestSchema;
        output: typeof ApplyOrgUndoResponseSchema;
    };
    /**
     * What "done" means for a branch, written before the code: checks (a command each) the editor
     * runs in the thread's sandbox on every save, kept as a running scoreboard.
     *
     * @generated from rpc tank.editor.v1.EditorNeuralService.SetAcceptance
     */
    setAcceptance: {
        methodKind: "unary";
        input: typeof SetAcceptanceRequestSchema;
        output: typeof SetAcceptanceResponseSchema;
    };
    /**
     * @generated from rpc tank.editor.v1.EditorNeuralService.GetAcceptance
     */
    getAcceptance: {
        methodKind: "unary";
        input: typeof GetAcceptanceRequestSchema;
        output: typeof GetAcceptanceResponseSchema;
    };
    /**
     * Runs every check in the sandbox at the branch's working copy, one result as each finishes.
     *
     * @generated from rpc tank.editor.v1.EditorNeuralService.RunAcceptance
     */
    runAcceptance: {
        methodKind: "server_streaming";
        input: typeof RunAcceptanceRequestSchema;
        output: typeof RunAcceptanceResponseSchema;
    };
}>;

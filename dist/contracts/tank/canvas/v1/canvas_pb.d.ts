import type { GenEnum, GenFile, GenMessage, GenService } from "@bufbuild/protobuf/codegenv1";
import type { Timestamp } from "@bufbuild/protobuf/wkt";
import type { Grant, Invite, Role } from "../../access/v1/access_pb.js";
import type { Message } from "@bufbuild/protobuf";
/**
 * Describes the file tank/canvas/v1/canvas.proto.
 */
export declare const file_tank_canvas_v1_canvas: GenFile;
/**
 * A task block. Today it is backed by a think tank's task candidate: approve or deny it
 * with ThinkTankService.DecideTaskCandidate and candidate_id. Everything but candidate_id
 * is filled in by the server when the page is read, so the page never shows a stale vote.
 *
 * @generated from message tank.canvas.v1.TaskProposal
 */
export type TaskProposal = Message<"tank.canvas.v1.TaskProposal"> & {
    /**
     * @generated from field: string candidate_id = 1;
     */
    candidateId: string;
    /**
     * @generated from field: string title = 2;
     */
    title: string;
    /**
     * @generated from field: string detail = 3;
     */
    detail: string;
    /**
     * @generated from field: string source_quote = 4;
     */
    sourceQuote: string;
    /**
     * @generated from field: tank.canvas.v1.TaskProposalStatus status = 5;
     */
    status: TaskProposalStatus;
    /**
     * who must approve
     *
     * @generated from field: repeated string decider_user_ids = 6;
     */
    deciderUserIds: string[];
    /**
     * @generated from field: repeated string approved_by = 7;
     */
    approvedBy: string[];
    /**
     * @generated from field: repeated string declined_by = 8;
     */
    declinedBy: string[];
    /**
     * set once CREATED
     *
     * @generated from field: string task_id = 9;
     */
    taskId: string;
};
/**
 * Describes the message tank.canvas.v1.TaskProposal.
 * Use `create(TaskProposalSchema)` to create a new message.
 */
export declare const TaskProposalSchema: GenMessage<TaskProposal>;
/**
 * @generated from message tank.canvas.v1.TableRow
 */
export type TableRow = Message<"tank.canvas.v1.TableRow"> & {
    /**
     * @generated from field: repeated string cells = 1;
     */
    cells: string[];
};
/**
 * Describes the message tank.canvas.v1.TableRow.
 * Use `create(TableRowSchema)` to create a new message.
 */
export declare const TableRowSchema: GenMessage<TableRow>;
/**
 * @generated from message tank.canvas.v1.Table
 */
export type Table = Message<"tank.canvas.v1.Table"> & {
    /**
     * @generated from field: repeated string headers = 1;
     */
    headers: string[];
    /**
     * @generated from field: repeated tank.canvas.v1.TableRow rows = 2;
     */
    rows: TableRow[];
};
/**
 * Describes the message tank.canvas.v1.Table.
 * Use `create(TableSchema)` to create a new message.
 */
export declare const TableSchema: GenMessage<Table>;
/**
 * A decision is answerable: what, who, when, why, and what it replaced.
 *
 * @generated from message tank.canvas.v1.Decision
 */
export type Decision = Message<"tank.canvas.v1.Decision"> & {
    /**
     * one sentence, in the present tense
     *
     * @generated from field: string what = 1;
     */
    what: string;
    /**
     * user ids
     *
     * @generated from field: repeated string decided_by = 2;
     */
    decidedBy: string[];
    /**
     * @generated from field: google.protobuf.Timestamp decided_at = 3;
     */
    decidedAt?: Timestamp;
    /**
     * the reason, when one was given
     *
     * @generated from field: string because = 4;
     */
    because: string;
    /**
     * the decision this replaces
     *
     * @generated from field: string supersedes_block_id = 5;
     */
    supersedesBlockId: string;
    /**
     * where it was made
     *
     * @generated from field: string thread_root_id = 6;
     */
    threadRootId: string;
    /**
     * Set when something this decision rested on has since changed.
     *
     * @generated from field: bool needs_revisiting = 7;
     */
    needsRevisiting: boolean;
    /**
     * @generated from field: string revisit_note = 8;
     */
    revisitNote: string;
};
/**
 * Describes the message tank.canvas.v1.Decision.
 * Use `create(DecisionSchema)` to create a new message.
 */
export declare const DecisionSchema: GenMessage<Decision>;
/**
 * A live block is the real number, not a screenshot of it. Values are filled in by
 * the server when the page is read, so a canvas is never stale about its own data.
 *
 * @generated from message tank.canvas.v1.Live
 */
export type Live = Message<"tank.canvas.v1.Live"> & {
    /**
     * books.cash | books.overdue | radar.widget | agent.runs | catalog.product
     *
     * @generated from field: string kind = 1;
     */
    kind: string;
    /**
     * which widget, which product; empty when the kind is enough
     *
     * @generated from field: string ref = 2;
     */
    ref: string;
    /**
     * what to call it on the page
     *
     * @generated from field: string label = 3;
     */
    label: string;
    /**
     * server-filled
     *
     * @generated from field: string value = 4;
     */
    value: string;
    /**
     * server-filled
     *
     * @generated from field: string detail = 5;
     */
    detail: string;
    /**
     * @generated from field: google.protobuf.Timestamp as_of = 6;
     */
    asOf?: Timestamp;
    /**
     * why it could not be read, in a sentence
     *
     * @generated from field: string error = 7;
     */
    error: string;
};
/**
 * Describes the message tank.canvas.v1.Live.
 * Use `create(LiveSchema)` to create a new message.
 */
export declare const LiveSchema: GenMessage<Live>;
/**
 * @generated from message tank.canvas.v1.Block
 */
export type Block = Message<"tank.canvas.v1.Block"> & {
    /**
     * @generated from field: string id = 1;
     */
    id: string;
    /**
     * @generated from field: tank.canvas.v1.BlockKind kind = 2;
     */
    kind: BlockKind;
    /**
     * @generated from field: string text = 3;
     */
    text: string;
    /**
     * nesting for bullets and numbers
     *
     * @generated from field: int32 depth = 4;
     */
    depth: number;
    /**
     * todo
     *
     * @generated from field: bool checked = 5;
     */
    checked: boolean;
    /**
     * code
     *
     * @generated from field: string lang = 6;
     */
    lang: string;
    /**
     * @generated from field: tank.canvas.v1.Decision decision = 7;
     */
    decision?: Decision;
    /**
     * @generated from field: tank.canvas.v1.Live live = 8;
     */
    live?: Live;
    /**
     * the quoted message
     *
     * @generated from field: string message_id = 9;
     */
    messageId: string;
    /**
     * the image
     *
     * @generated from field: string file_id = 10;
     */
    fileId: string;
    /**
     * @generated from field: tank.canvas.v1.Table table = 11;
     */
    table?: Table;
    /**
     * For an image: where to fetch it, filled in by the server when the page is read.
     *
     * @generated from field: string file_url = 12;
     */
    fileUrl: string;
    /**
     * Bumped every time this block is written. Send it back as
     * UpdateBlockRequest.base_rev and the server can tell an edit from a collision.
     *
     * @generated from field: int32 rev = 13;
     */
    rev: number;
    /**
     * People and agents referenced in `text` as "@label". Clients render each "@label"
     * as a link to that person; the server tells a person when they are newly mentioned
     * on a page they can read (notification kind "mention", item_kind "canvas").
     *
     * @generated from field: repeated tank.canvas.v1.BlockMention mentions = 14;
     */
    mentions: BlockMention[];
    /**
     * task
     *
     * @generated from field: tank.canvas.v1.TaskProposal task = 15;
     */
    task?: TaskProposal;
};
/**
 * Describes the message tank.canvas.v1.Block.
 * Use `create(BlockSchema)` to create a new message.
 */
export declare const BlockSchema: GenMessage<Block>;
/**
 * @generated from message tank.canvas.v1.BlockMention
 */
export type BlockMention = Message<"tank.canvas.v1.BlockMention"> & {
    /**
     * @generated from field: string user_id = 1;
     */
    userId: string;
    /**
     * the text after "@", as it appears in Block.text
     *
     * @generated from field: string label = 2;
     */
    label: string;
};
/**
 * Describes the message tank.canvas.v1.BlockMention.
 * Use `create(BlockMentionSchema)` to create a new message.
 */
export declare const BlockMentionSchema: GenMessage<BlockMention>;
/**
 * Where the page came from, and whether it still holds.
 *
 * @generated from message tank.canvas.v1.Source
 */
export type Source = Message<"tank.canvas.v1.Source"> & {
    /**
     * thread | decision | repo | canvas
     *
     * @generated from field: string kind = 1;
     */
    kind: string;
    /**
     * thread root id, decision id, owner/repo, canvas id
     *
     * @generated from field: string ref = 2;
     */
    ref: string;
    /**
     * what to call it
     *
     * @generated from field: string label = 3;
     */
    label: string;
    /**
     * the state of it the page was written from
     *
     * @generated from field: google.protobuf.Timestamp seen_at = 4;
     */
    seenAt?: Timestamp;
    /**
     * @generated from field: bool changed = 5;
     */
    changed: boolean;
    /**
     * "9 messages since", "the decision was replaced"
     *
     * @generated from field: string changed_note = 6;
     */
    changedNote: string;
};
/**
 * Describes the message tank.canvas.v1.Source.
 * Use `create(SourceSchema)` to create a new message.
 */
export declare const SourceSchema: GenMessage<Source>;
/**
 * @generated from message tank.canvas.v1.Canvas
 */
export type Canvas = Message<"tank.canvas.v1.Canvas"> & {
    /**
     * @generated from field: string id = 1;
     */
    id: string;
    /**
     * @generated from field: string workspace_id = 2;
     */
    workspaceId: string;
    /**
     * the Tread it belongs to; empty for workspace-wide
     *
     * @generated from field: string channel_id = 3;
     */
    channelId: string;
    /**
     * @generated from field: string title = 4;
     */
    title: string;
    /**
     * one emoji
     *
     * @generated from field: string icon = 5;
     */
    icon: string;
    /**
     * @generated from field: repeated tank.canvas.v1.Block blocks = 6;
     */
    blocks: Block[];
    /**
     * @generated from field: repeated tank.canvas.v1.Source sources = 7;
     */
    sources: Source[];
    /**
     * 0 is current; 100 is nothing it rests on is still as it was.
     *
     * @generated from field: int32 staleness = 8;
     */
    staleness: number;
    /**
     * What has moved, in a sentence. Empty when the page is current.
     *
     * @generated from field: string staleness_note = 9;
     */
    stalenessNote: string;
    /**
     * @generated from field: string created_by = 10;
     */
    createdBy: string;
    /**
     * @generated from field: google.protobuf.Timestamp created_at = 11;
     */
    createdAt?: Timestamp;
    /**
     * @generated from field: string updated_by = 12;
     */
    updatedBy: string;
    /**
     * @generated from field: google.protobuf.Timestamp updated_at = 13;
     */
    updatedAt?: Timestamp;
    /**
     * @generated from field: int32 version = 14;
     */
    version: number;
    /**
     * Set when the agent wrote or last revised it, so a reader always knows.
     *
     * @generated from field: bool written_by_agent = 15;
     */
    writtenByAgent: boolean;
    /**
     * one line, for lists and search
     *
     * @generated from field: string summary = 16;
     */
    summary: string;
    /**
     * The page this one sits under; empty for a page at the top level.
     *
     * @generated from field: string parent_id = 17;
     */
    parentId: string;
    /**
     * Pages directly under this one, for the reader to walk down.
     *
     * @generated from field: repeated tank.canvas.v1.CanvasSummary children = 18;
     */
    children: CanvasSummary[];
    /**
     * What the caller may do here, so a client can open it read-only.
     *
     * @generated from field: tank.access.v1.Role my_role = 19;
     */
    myRole: Role;
};
/**
 * Describes the message tank.canvas.v1.Canvas.
 * Use `create(CanvasSchema)` to create a new message.
 */
export declare const CanvasSchema: GenMessage<Canvas>;
/**
 * A canvas as it appears in a list: no blocks.
 *
 * @generated from message tank.canvas.v1.CanvasSummary
 */
export type CanvasSummary = Message<"tank.canvas.v1.CanvasSummary"> & {
    /**
     * @generated from field: string id = 1;
     */
    id: string;
    /**
     * @generated from field: string title = 2;
     */
    title: string;
    /**
     * @generated from field: string icon = 3;
     */
    icon: string;
    /**
     * @generated from field: string channel_id = 4;
     */
    channelId: string;
    /**
     * @generated from field: string summary = 5;
     */
    summary: string;
    /**
     * @generated from field: int32 staleness = 6;
     */
    staleness: number;
    /**
     * @generated from field: string staleness_note = 7;
     */
    stalenessNote: string;
    /**
     * @generated from field: google.protobuf.Timestamp updated_at = 8;
     */
    updatedAt?: Timestamp;
    /**
     * @generated from field: string updated_by = 9;
     */
    updatedBy: string;
    /**
     * @generated from field: bool written_by_agent = 10;
     */
    writtenByAgent: boolean;
    /**
     * how many decision blocks it holds
     *
     * @generated from field: int32 decisions = 11;
     */
    decisions: number;
    /**
     * @generated from field: string parent_id = 12;
     */
    parentId: string;
    /**
     * @generated from field: int32 child_count = 13;
     */
    childCount: number;
    /**
     * @generated from field: tank.access.v1.Role my_role = 14;
     */
    myRole: Role;
};
/**
 * Describes the message tank.canvas.v1.CanvasSummary.
 * Use `create(CanvasSummarySchema)` to create a new message.
 */
export declare const CanvasSummarySchema: GenMessage<CanvasSummary>;
/**
 * @generated from message tank.canvas.v1.ListCanvasesRequest
 */
export type ListCanvasesRequest = Message<"tank.canvas.v1.ListCanvasesRequest"> & {
    /**
     * @generated from field: string workspace_id = 1;
     */
    workspaceId: string;
    /**
     * empty for every canvas the caller can read
     *
     * @generated from field: string channel_id = 2;
     */
    channelId: string;
    /**
     * @generated from field: bool stale_only = 3;
     */
    staleOnly: boolean;
    /**
     * Only the pages directly under this one. Set top_level to list the roots.
     *
     * @generated from field: string parent_id = 4;
     */
    parentId: string;
    /**
     * @generated from field: bool top_level = 5;
     */
    topLevel: boolean;
};
/**
 * Describes the message tank.canvas.v1.ListCanvasesRequest.
 * Use `create(ListCanvasesRequestSchema)` to create a new message.
 */
export declare const ListCanvasesRequestSchema: GenMessage<ListCanvasesRequest>;
/**
 * @generated from message tank.canvas.v1.ListCanvasesResponse
 */
export type ListCanvasesResponse = Message<"tank.canvas.v1.ListCanvasesResponse"> & {
    /**
     * @generated from field: repeated tank.canvas.v1.CanvasSummary canvases = 1;
     */
    canvases: CanvasSummary[];
};
/**
 * Describes the message tank.canvas.v1.ListCanvasesResponse.
 * Use `create(ListCanvasesResponseSchema)` to create a new message.
 */
export declare const ListCanvasesResponseSchema: GenMessage<ListCanvasesResponse>;
/**
 * @generated from message tank.canvas.v1.GetCanvasRequest
 */
export type GetCanvasRequest = Message<"tank.canvas.v1.GetCanvasRequest"> & {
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
 * Describes the message tank.canvas.v1.GetCanvasRequest.
 * Use `create(GetCanvasRequestSchema)` to create a new message.
 */
export declare const GetCanvasRequestSchema: GenMessage<GetCanvasRequest>;
/**
 * @generated from message tank.canvas.v1.GetCanvasResponse
 */
export type GetCanvasResponse = Message<"tank.canvas.v1.GetCanvasResponse"> & {
    /**
     * @generated from field: tank.canvas.v1.Canvas canvas = 1;
     */
    canvas?: Canvas;
};
/**
 * Describes the message tank.canvas.v1.GetCanvasResponse.
 * Use `create(GetCanvasResponseSchema)` to create a new message.
 */
export declare const GetCanvasResponseSchema: GenMessage<GetCanvasResponse>;
/**
 * @generated from message tank.canvas.v1.CreateCanvasFromFileRequest
 */
export type CreateCanvasFromFileRequest = Message<"tank.canvas.v1.CreateCanvasFromFileRequest"> & {
    /**
     * @generated from field: string workspace_id = 1;
     */
    workspaceId: string;
    /**
     * @generated from field: string channel_id = 2;
     */
    channelId: string;
    /**
     * @generated from field: string file_id = 3;
     */
    fileId: string;
};
/**
 * Describes the message tank.canvas.v1.CreateCanvasFromFileRequest.
 * Use `create(CreateCanvasFromFileRequestSchema)` to create a new message.
 */
export declare const CreateCanvasFromFileRequestSchema: GenMessage<CreateCanvasFromFileRequest>;
/**
 * @generated from message tank.canvas.v1.CreateCanvasFromFileResponse
 */
export type CreateCanvasFromFileResponse = Message<"tank.canvas.v1.CreateCanvasFromFileResponse"> & {
    /**
     * @generated from field: tank.canvas.v1.Canvas canvas = 1;
     */
    canvas?: Canvas;
};
/**
 * Describes the message tank.canvas.v1.CreateCanvasFromFileResponse.
 * Use `create(CreateCanvasFromFileResponseSchema)` to create a new message.
 */
export declare const CreateCanvasFromFileResponseSchema: GenMessage<CreateCanvasFromFileResponse>;
/**
 * @generated from message tank.canvas.v1.CreateCanvasRequest
 */
export type CreateCanvasRequest = Message<"tank.canvas.v1.CreateCanvasRequest"> & {
    /**
     * @generated from field: string workspace_id = 1;
     */
    workspaceId: string;
    /**
     * @generated from field: string channel_id = 2;
     */
    channelId: string;
    /**
     * @generated from field: string title = 3;
     */
    title: string;
    /**
     * @generated from field: string icon = 4;
     */
    icon: string;
    /**
     * @generated from field: repeated tank.canvas.v1.Block blocks = 5;
     */
    blocks: Block[];
    /**
     * @generated from field: repeated tank.canvas.v1.Source sources = 6;
     */
    sources: Source[];
    /**
     * @generated from field: string parent_id = 7;
     */
    parentId: string;
    /**
     * A starting shape rather than a blank page: see ListTemplates. Ignored when
     * blocks are given.
     *
     * @generated from field: string template = 8;
     */
    template: string;
    /**
     * People invited with it, beyond its Tread. Each must be in the workspace.
     *
     * @generated from field: repeated tank.access.v1.Invite invites = 9;
     */
    invites: Invite[];
    /**
     * The page as Markdown, converted by the server (a plan Neural wrote, added to Atlas).
     * Ignored when blocks are given; an empty title takes the first heading.
     *
     * @generated from field: string markdown = 10;
     */
    markdown: string;
};
/**
 * Describes the message tank.canvas.v1.CreateCanvasRequest.
 * Use `create(CreateCanvasRequestSchema)` to create a new message.
 */
export declare const CreateCanvasRequestSchema: GenMessage<CreateCanvasRequest>;
/**
 * @generated from message tank.canvas.v1.CreateCanvasResponse
 */
export type CreateCanvasResponse = Message<"tank.canvas.v1.CreateCanvasResponse"> & {
    /**
     * @generated from field: tank.canvas.v1.Canvas canvas = 1;
     */
    canvas?: Canvas;
};
/**
 * Describes the message tank.canvas.v1.CreateCanvasResponse.
 * Use `create(CreateCanvasResponseSchema)` to create a new message.
 */
export declare const CreateCanvasResponseSchema: GenMessage<CreateCanvasResponse>;
/**
 * @generated from message tank.canvas.v1.UpdateCanvasRequest
 */
export type UpdateCanvasRequest = Message<"tank.canvas.v1.UpdateCanvasRequest"> & {
    /**
     * @generated from field: string workspace_id = 1;
     */
    workspaceId: string;
    /**
     * @generated from field: string id = 2;
     */
    id: string;
    /**
     * empty leaves it
     *
     * @generated from field: string title = 3;
     */
    title: string;
    /**
     * @generated from field: string icon = 4;
     */
    icon: string;
    /**
     * the whole page; empty leaves the blocks alone
     *
     * @generated from field: repeated tank.canvas.v1.Block blocks = 5;
     */
    blocks: Block[];
    /**
     * true to replace the blocks, even with none
     *
     * @generated from field: bool set_blocks = 6;
     */
    setBlocks: boolean;
    /**
     * @generated from field: repeated tank.canvas.v1.Source sources = 7;
     */
    sources: Source[];
    /**
     * @generated from field: bool set_sources = 8;
     */
    setSources: boolean;
    /**
     * The version the editor last read. A mismatch is refused rather than overwritten.
     *
     * @generated from field: int32 base_version = 9;
     */
    baseVersion: number;
    /**
     * Attach the page to a Tread (or, empty, make it workspace-wide) when set_channel is
     * true: the Tread then offers it beside its composer. The caller must be in that Tread.
     *
     * @generated from field: string channel_id = 10;
     */
    channelId: string;
    /**
     * @generated from field: bool set_channel = 11;
     */
    setChannel: boolean;
};
/**
 * Describes the message tank.canvas.v1.UpdateCanvasRequest.
 * Use `create(UpdateCanvasRequestSchema)` to create a new message.
 */
export declare const UpdateCanvasRequestSchema: GenMessage<UpdateCanvasRequest>;
/**
 * @generated from message tank.canvas.v1.UpdateCanvasResponse
 */
export type UpdateCanvasResponse = Message<"tank.canvas.v1.UpdateCanvasResponse"> & {
    /**
     * @generated from field: tank.canvas.v1.Canvas canvas = 1;
     */
    canvas?: Canvas;
    /**
     * @generated from field: tank.canvas.v1.MentionOutcome mentions = 2;
     */
    mentions?: MentionOutcome;
};
/**
 * Describes the message tank.canvas.v1.UpdateCanvasResponse.
 * Use `create(UpdateCanvasResponseSchema)` to create a new message.
 */
export declare const UpdateCanvasResponseSchema: GenMessage<UpdateCanvasResponse>;
/**
 * Write markdown onto a page as blocks, placed after after_block_id or at the end.
 * How an agent answers on a page what it was asked there.
 *
 * @generated from message tank.canvas.v1.WriteMarkdownRequest
 */
export type WriteMarkdownRequest = Message<"tank.canvas.v1.WriteMarkdownRequest"> & {
    /**
     * @generated from field: string workspace_id = 1;
     */
    workspaceId: string;
    /**
     * @generated from field: string canvas_id = 2;
     */
    canvasId: string;
    /**
     * @generated from field: string markdown = 3;
     */
    markdown: string;
    /**
     * @generated from field: string after_block_id = 4;
     */
    afterBlockId: string;
};
/**
 * Describes the message tank.canvas.v1.WriteMarkdownRequest.
 * Use `create(WriteMarkdownRequestSchema)` to create a new message.
 */
export declare const WriteMarkdownRequestSchema: GenMessage<WriteMarkdownRequest>;
/**
 * @generated from message tank.canvas.v1.WriteMarkdownResponse
 */
export type WriteMarkdownResponse = Message<"tank.canvas.v1.WriteMarkdownResponse"> & {
    /**
     * @generated from field: tank.canvas.v1.Canvas canvas = 1;
     */
    canvas?: Canvas;
    /**
     * @generated from field: int32 written = 2;
     */
    written: number;
};
/**
 * Describes the message tank.canvas.v1.WriteMarkdownResponse.
 * Use `create(WriteMarkdownResponseSchema)` to create a new message.
 */
export declare const WriteMarkdownResponseSchema: GenMessage<WriteMarkdownResponse>;
/**
 * What a write's new mentions led to. A person who cannot open the page was not told,
 * so the writer can offer to share it; an agent mentioned on the page was asked in the
 * page's Tread, which needs the page to have one the writer is in.
 *
 * @generated from message tank.canvas.v1.MentionOutcome
 */
export type MentionOutcome = Message<"tank.canvas.v1.MentionOutcome"> & {
    /**
     * @generated from field: repeated tank.canvas.v1.BlockMention cannot_open = 1;
     */
    cannotOpen: BlockMention[];
    /**
     * @generated from field: string asked_in_channel_id = 2;
     */
    askedInChannelId: string;
    /**
     * @generated from field: bool ask_needs_tread = 3;
     */
    askNeedsTread: boolean;
};
/**
 * Describes the message tank.canvas.v1.MentionOutcome.
 * Use `create(MentionOutcomeSchema)` to create a new message.
 */
export declare const MentionOutcomeSchema: GenMessage<MentionOutcome>;
/**
 * @generated from message tank.canvas.v1.DeleteCanvasRequest
 */
export type DeleteCanvasRequest = Message<"tank.canvas.v1.DeleteCanvasRequest"> & {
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
 * Describes the message tank.canvas.v1.DeleteCanvasRequest.
 * Use `create(DeleteCanvasRequestSchema)` to create a new message.
 */
export declare const DeleteCanvasRequestSchema: GenMessage<DeleteCanvasRequest>;
/**
 * @generated from message tank.canvas.v1.DeleteCanvasResponse
 */
export type DeleteCanvasResponse = Message<"tank.canvas.v1.DeleteCanvasResponse"> & {};
/**
 * Describes the message tank.canvas.v1.DeleteCanvasResponse.
 * Use `create(DeleteCanvasResponseSchema)` to create a new message.
 */
export declare const DeleteCanvasResponseSchema: GenMessage<DeleteCanvasResponse>;
/**
 * Write a page from what was actually said. The thread's decisions and the shape of
 * the conversation become the first draft; a person edits from there.
 * Editing one block does not touch the rest of the page, so two people writing in
 * different places both succeed. This is what a page needs far more often than it
 * needs cursors.
 *
 * @generated from message tank.canvas.v1.UpdateBlockRequest
 */
export type UpdateBlockRequest = Message<"tank.canvas.v1.UpdateBlockRequest"> & {
    /**
     * @generated from field: string workspace_id = 1;
     */
    workspaceId: string;
    /**
     * @generated from field: string canvas_id = 2;
     */
    canvasId: string;
    /**
     * its id names the block; a new id appends
     *
     * @generated from field: tank.canvas.v1.Block block = 3;
     */
    block?: Block;
    /**
     * @generated from field: bool delete = 4;
     */
    delete: boolean;
    /**
     * where a new block goes; empty appends
     *
     * @generated from field: string after_block_id = 5;
     */
    afterBlockId: string;
    /**
     * The rev the editor started from. When it no longer matches, the write is a
     * collision on this one block rather than on the page, and the response says so
     * instead of throwing the typing away. 0 means "do not check".
     *
     * @generated from field: int32 base_rev = 6;
     */
    baseRev: number;
};
/**
 * Describes the message tank.canvas.v1.UpdateBlockRequest.
 * Use `create(UpdateBlockRequestSchema)` to create a new message.
 */
export declare const UpdateBlockRequestSchema: GenMessage<UpdateBlockRequest>;
/**
 * @generated from message tank.canvas.v1.UpdateBlockResponse
 */
export type UpdateBlockResponse = Message<"tank.canvas.v1.UpdateBlockResponse"> & {
    /**
     * @generated from field: tank.canvas.v1.Canvas canvas = 1;
     */
    canvas?: Canvas;
    /**
     * Someone else changed this block while it was being edited. The page comes back
     * with their version in it; `theirs` is that block and `conflict_note` is what to
     * tell the writer. Nothing was overwritten.
     *
     * @generated from field: bool conflict = 2;
     */
    conflict: boolean;
    /**
     * @generated from field: tank.canvas.v1.Block theirs = 3;
     */
    theirs?: Block;
    /**
     * @generated from field: string conflict_note = 4;
     */
    conflictNote: string;
    /**
     * @generated from field: tank.canvas.v1.MentionOutcome mentions = 5;
     */
    mentions?: MentionOutcome;
};
/**
 * Describes the message tank.canvas.v1.UpdateBlockResponse.
 * Use `create(UpdateBlockResponseSchema)` to create a new message.
 */
export declare const UpdateBlockResponseSchema: GenMessage<UpdateBlockResponse>;
/**
 * The decision ledger: every decision block on every page in the workspace, as rows.
 * "What did we decide about X" is a query, not a search, and a decision that has been
 * replaced says so and names its replacement.
 *
 * @generated from message tank.canvas.v1.DecisionRecord
 */
export type DecisionRecord = Message<"tank.canvas.v1.DecisionRecord"> & {
    /**
     * @generated from field: string block_id = 1;
     */
    blockId: string;
    /**
     * @generated from field: string canvas_id = 2;
     */
    canvasId: string;
    /**
     * @generated from field: string canvas_title = 3;
     */
    canvasTitle: string;
    /**
     * @generated from field: string canvas_icon = 4;
     */
    canvasIcon: string;
    /**
     * @generated from field: string what = 5;
     */
    what: string;
    /**
     * @generated from field: repeated string decided_by = 6;
     */
    decidedBy: string[];
    /**
     * @generated from field: google.protobuf.Timestamp decided_at = 7;
     */
    decidedAt?: Timestamp;
    /**
     * @generated from field: string because = 8;
     */
    because: string;
    /**
     * @generated from field: string supersedes_block_id = 9;
     */
    supersedesBlockId: string;
    /**
     * @generated from field: string thread_root_id = 10;
     */
    threadRootId: string;
    /**
     * @generated from field: bool needs_revisiting = 11;
     */
    needsRevisiting: boolean;
    /**
     * @generated from field: string revisit_note = 12;
     */
    revisitNote: string;
    /**
     * Filled in when a later decision names this one as the one it replaces.
     *
     * @generated from field: bool superseded = 13;
     */
    superseded: boolean;
    /**
     * @generated from field: string superseded_by_block_id = 14;
     */
    supersededByBlockId: string;
    /**
     * @generated from field: string superseded_by_what = 15;
     */
    supersededByWhat: string;
    /**
     * @generated from field: google.protobuf.Timestamp superseded_at = 16;
     */
    supersededAt?: Timestamp;
};
/**
 * Describes the message tank.canvas.v1.DecisionRecord.
 * Use `create(DecisionRecordSchema)` to create a new message.
 */
export declare const DecisionRecordSchema: GenMessage<DecisionRecord>;
/**
 * @generated from message tank.canvas.v1.ListDecisionsRequest
 */
export type ListDecisionsRequest = Message<"tank.canvas.v1.ListDecisionsRequest"> & {
    /**
     * @generated from field: string workspace_id = 1;
     */
    workspaceId: string;
    /**
     * free text; empty lists the most recent
     *
     * @generated from field: string query = 2;
     */
    query: string;
    /**
     * default: only what still stands
     *
     * @generated from field: bool include_superseded = 3;
     */
    includeSuperseded: boolean;
    /**
     * one page's decisions; empty is the workspace
     *
     * @generated from field: string canvas_id = 4;
     */
    canvasId: string;
    /**
     * @generated from field: int32 limit = 5;
     */
    limit: number;
};
/**
 * Describes the message tank.canvas.v1.ListDecisionsRequest.
 * Use `create(ListDecisionsRequestSchema)` to create a new message.
 */
export declare const ListDecisionsRequestSchema: GenMessage<ListDecisionsRequest>;
/**
 * @generated from message tank.canvas.v1.ListDecisionsResponse
 */
export type ListDecisionsResponse = Message<"tank.canvas.v1.ListDecisionsResponse"> & {
    /**
     * @generated from field: repeated tank.canvas.v1.DecisionRecord decisions = 1;
     */
    decisions: DecisionRecord[];
};
/**
 * Describes the message tank.canvas.v1.ListDecisionsResponse.
 * Use `create(ListDecisionsResponseSchema)` to create a new message.
 */
export declare const ListDecisionsResponseSchema: GenMessage<ListDecisionsResponse>;
/**
 * @generated from message tank.canvas.v1.Template
 */
export type Template = Message<"tank.canvas.v1.Template"> & {
    /**
     * what to pass as CreateCanvasRequest.template
     *
     * @generated from field: string name = 1;
     */
    name: string;
    /**
     * @generated from field: string title = 2;
     */
    title: string;
    /**
     * @generated from field: string icon = 3;
     */
    icon: string;
    /**
     * one line: when to reach for it
     *
     * @generated from field: string about = 4;
     */
    about: string;
};
/**
 * Describes the message tank.canvas.v1.Template.
 * Use `create(TemplateSchema)` to create a new message.
 */
export declare const TemplateSchema: GenMessage<Template>;
/**
 * @generated from message tank.canvas.v1.ListTemplatesRequest
 */
export type ListTemplatesRequest = Message<"tank.canvas.v1.ListTemplatesRequest"> & {};
/**
 * Describes the message tank.canvas.v1.ListTemplatesRequest.
 * Use `create(ListTemplatesRequestSchema)` to create a new message.
 */
export declare const ListTemplatesRequestSchema: GenMessage<ListTemplatesRequest>;
/**
 * @generated from message tank.canvas.v1.ListTemplatesResponse
 */
export type ListTemplatesResponse = Message<"tank.canvas.v1.ListTemplatesResponse"> & {
    /**
     * @generated from field: repeated tank.canvas.v1.Template templates = 1;
     */
    templates: Template[];
};
/**
 * Describes the message tank.canvas.v1.ListTemplatesResponse.
 * Use `create(ListTemplatesResponseSchema)` to create a new message.
 */
export declare const ListTemplatesResponseSchema: GenMessage<ListTemplatesResponse>;
/**
 * @generated from message tank.canvas.v1.WriteFromThreadRequest
 */
export type WriteFromThreadRequest = Message<"tank.canvas.v1.WriteFromThreadRequest"> & {
    /**
     * @generated from field: string workspace_id = 1;
     */
    workspaceId: string;
    /**
     * @generated from field: string thread_root_id = 2;
     */
    threadRootId: string;
    /**
     * empty lets the server name it from the thread
     *
     * @generated from field: string title = 3;
     */
    title: string;
};
/**
 * Describes the message tank.canvas.v1.WriteFromThreadRequest.
 * Use `create(WriteFromThreadRequestSchema)` to create a new message.
 */
export declare const WriteFromThreadRequestSchema: GenMessage<WriteFromThreadRequest>;
/**
 * @generated from message tank.canvas.v1.WriteFromThreadResponse
 */
export type WriteFromThreadResponse = Message<"tank.canvas.v1.WriteFromThreadResponse"> & {
    /**
     * @generated from field: tank.canvas.v1.Canvas canvas = 1;
     */
    canvas?: Canvas;
};
/**
 * Describes the message tank.canvas.v1.WriteFromThreadResponse.
 * Use `create(WriteFromThreadResponseSchema)` to create a new message.
 */
export declare const WriteFromThreadResponseSchema: GenMessage<WriteFromThreadResponse>;
/**
 * Ask the pages a question and get the passage that answers it.
 *
 * @generated from message tank.canvas.v1.AskRequest
 */
export type AskRequest = Message<"tank.canvas.v1.AskRequest"> & {
    /**
     * @generated from field: string workspace_id = 1;
     */
    workspaceId: string;
    /**
     * @generated from field: string question = 2;
     */
    question: string;
    /**
     * @generated from field: int32 limit = 3;
     */
    limit: number;
};
/**
 * Describes the message tank.canvas.v1.AskRequest.
 * Use `create(AskRequestSchema)` to create a new message.
 */
export declare const AskRequestSchema: GenMessage<AskRequest>;
/**
 * @generated from message tank.canvas.v1.Answer
 */
export type Answer = Message<"tank.canvas.v1.Answer"> & {
    /**
     * @generated from field: string canvas_id = 1;
     */
    canvasId: string;
    /**
     * @generated from field: string title = 2;
     */
    title: string;
    /**
     * @generated from field: string icon = 3;
     */
    icon: string;
    /**
     * the part that answers it
     *
     * @generated from field: string passage = 4;
     */
    passage: string;
    /**
     * @generated from field: string block_id = 5;
     */
    blockId: string;
    /**
     * @generated from field: double score = 6;
     */
    score: number;
    /**
     * How this page was found: "words", "meaning", or "both". A reader deserves to
     * know whether the Vault understood the question or merely matched it.
     *
     * @generated from field: string matched = 7;
     */
    matched: string;
};
/**
 * Describes the message tank.canvas.v1.Answer.
 * Use `create(AnswerSchema)` to create a new message.
 */
export declare const AnswerSchema: GenMessage<Answer>;
/**
 * @generated from message tank.canvas.v1.AskResponse
 */
export type AskResponse = Message<"tank.canvas.v1.AskResponse"> & {
    /**
     * @generated from field: repeated tank.canvas.v1.Answer answers = 1;
     */
    answers: Answer[];
    /**
     * One sentence over the top when the pages agree on an answer.
     *
     * @generated from field: string summary = 2;
     */
    summary: string;
    /**
     * False when the Vault could not be reached and this is words only, so the
     * caller can say so rather than implying the pages were understood.
     *
     * @generated from field: bool semantic = 3;
     */
    semantic: boolean;
};
/**
 * Describes the message tank.canvas.v1.AskResponse.
 * Use `create(AskResponseSchema)` to create a new message.
 */
export declare const AskResponseSchema: GenMessage<AskResponse>;
/**
 * @generated from message tank.canvas.v1.ListCanvasAccessRequest
 */
export type ListCanvasAccessRequest = Message<"tank.canvas.v1.ListCanvasAccessRequest"> & {
    /**
     * @generated from field: string workspace_id = 1;
     */
    workspaceId: string;
    /**
     * @generated from field: string canvas_id = 2;
     */
    canvasId: string;
};
/**
 * Describes the message tank.canvas.v1.ListCanvasAccessRequest.
 * Use `create(ListCanvasAccessRequestSchema)` to create a new message.
 */
export declare const ListCanvasAccessRequestSchema: GenMessage<ListCanvasAccessRequest>;
/**
 * @generated from message tank.canvas.v1.ListCanvasAccessResponse
 */
export type ListCanvasAccessResponse = Message<"tank.canvas.v1.ListCanvasAccessResponse"> & {
    /**
     * @generated from field: repeated tank.access.v1.Grant grants = 1;
     */
    grants: Grant[];
    /**
     * The Tread whose members have it, for the "Everyone in #tread" line; empty when none.
     *
     * @generated from field: string channel_id = 2;
     */
    channelId: string;
};
/**
 * Describes the message tank.canvas.v1.ListCanvasAccessResponse.
 * Use `create(ListCanvasAccessResponseSchema)` to create a new message.
 */
export declare const ListCanvasAccessResponseSchema: GenMessage<ListCanvasAccessResponse>;
/**
 * @generated from message tank.canvas.v1.SetCanvasAccessRequest
 */
export type SetCanvasAccessRequest = Message<"tank.canvas.v1.SetCanvasAccessRequest"> & {
    /**
     * @generated from field: string workspace_id = 1;
     */
    workspaceId: string;
    /**
     * @generated from field: string canvas_id = 2;
     */
    canvasId: string;
    /**
     * @generated from field: string user_id = 3;
     */
    userId: string;
    /**
     * @generated from field: tank.access.v1.Role role = 4;
     */
    role: Role;
};
/**
 * Describes the message tank.canvas.v1.SetCanvasAccessRequest.
 * Use `create(SetCanvasAccessRequestSchema)` to create a new message.
 */
export declare const SetCanvasAccessRequestSchema: GenMessage<SetCanvasAccessRequest>;
/**
 * @generated from message tank.canvas.v1.SetCanvasAccessResponse
 */
export type SetCanvasAccessResponse = Message<"tank.canvas.v1.SetCanvasAccessResponse"> & {
    /**
     * @generated from field: repeated tank.access.v1.Grant grants = 1;
     */
    grants: Grant[];
};
/**
 * Describes the message tank.canvas.v1.SetCanvasAccessResponse.
 * Use `create(SetCanvasAccessResponseSchema)` to create a new message.
 */
export declare const SetCanvasAccessResponseSchema: GenMessage<SetCanvasAccessResponse>;
/**
 * @generated from message tank.canvas.v1.RemoveCanvasAccessRequest
 */
export type RemoveCanvasAccessRequest = Message<"tank.canvas.v1.RemoveCanvasAccessRequest"> & {
    /**
     * @generated from field: string workspace_id = 1;
     */
    workspaceId: string;
    /**
     * @generated from field: string canvas_id = 2;
     */
    canvasId: string;
    /**
     * @generated from field: string user_id = 3;
     */
    userId: string;
};
/**
 * Describes the message tank.canvas.v1.RemoveCanvasAccessRequest.
 * Use `create(RemoveCanvasAccessRequestSchema)` to create a new message.
 */
export declare const RemoveCanvasAccessRequestSchema: GenMessage<RemoveCanvasAccessRequest>;
/**
 * @generated from message tank.canvas.v1.RemoveCanvasAccessResponse
 */
export type RemoveCanvasAccessResponse = Message<"tank.canvas.v1.RemoveCanvasAccessResponse"> & {
    /**
     * @generated from field: repeated tank.access.v1.Grant grants = 1;
     */
    grants: Grant[];
};
/**
 * Describes the message tank.canvas.v1.RemoveCanvasAccessResponse.
 * Use `create(RemoveCanvasAccessResponseSchema)` to create a new message.
 */
export declare const RemoveCanvasAccessResponseSchema: GenMessage<RemoveCanvasAccessResponse>;
/**
 * @generated from enum tank.canvas.v1.BlockKind
 */
export declare enum BlockKind {
    /**
     * @generated from enum value: BLOCK_KIND_UNSPECIFIED = 0;
     */
    UNSPECIFIED = 0,
    /**
     * @generated from enum value: BLOCK_KIND_HEADING = 1;
     */
    HEADING = 1,
    /**
     * @generated from enum value: BLOCK_KIND_TEXT = 2;
     */
    TEXT = 2,
    /**
     * @generated from enum value: BLOCK_KIND_BULLET = 3;
     */
    BULLET = 3,
    /**
     * @generated from enum value: BLOCK_KIND_NUMBER = 4;
     */
    NUMBER = 4,
    /**
     * @generated from enum value: BLOCK_KIND_QUOTE = 5;
     */
    QUOTE = 5,
    /**
     * @generated from enum value: BLOCK_KIND_CODE = 6;
     */
    CODE = 6,
    /**
     * @generated from enum value: BLOCK_KIND_DIVIDER = 7;
     */
    DIVIDER = 7,
    /**
     * @generated from enum value: BLOCK_KIND_TODO = 8;
     */
    TODO = 8,
    /**
     * What the team settled, kept as structure rather than a paragraph.
     *
     * @generated from enum value: BLOCK_KIND_DECISION = 9;
     */
    DECISION = 9,
    /**
     * A real figure from the workspace, current when the page is read.
     *
     * @generated from enum value: BLOCK_KIND_LIVE = 10;
     */
    LIVE = 10,
    /**
     * A message from a thread, quoted with its author.
     *
     * @generated from enum value: BLOCK_KIND_MESSAGE = 11;
     */
    MESSAGE = 11,
    /**
     * @generated from enum value: BLOCK_KIND_IMAGE = 12;
     */
    IMAGE = 12,
    /**
     * Rows and columns, for the things a page is otherwise bad at holding.
     *
     * @generated from enum value: BLOCK_KIND_TABLE = 13;
     */
    TABLE = 13,
    /**
     * A proposed task the people it concerns approve or deny from the page.
     *
     * @generated from enum value: BLOCK_KIND_TASK = 14;
     */
    TASK = 14
}
/**
 * Describes the enum tank.canvas.v1.BlockKind.
 */
export declare const BlockKindSchema: GenEnum<BlockKind>;
/**
 * @generated from enum tank.canvas.v1.TaskProposalStatus
 */
export declare enum TaskProposalStatus {
    /**
     * @generated from enum value: TASK_PROPOSAL_STATUS_UNSPECIFIED = 0;
     */
    UNSPECIFIED = 0,
    /**
     * waiting for everyone who must approve
     *
     * @generated from enum value: TASK_PROPOSAL_STATUS_PROPOSED = 1;
     */
    PROPOSED = 1,
    /**
     * everyone approved; the task is being created
     *
     * @generated from enum value: TASK_PROPOSAL_STATUS_APPROVED = 2;
     */
    APPROVED = 2,
    /**
     * someone denied it; nothing is created
     *
     * @generated from enum value: TASK_PROPOSAL_STATUS_DECLINED = 3;
     */
    DECLINED = 3,
    /**
     * a real task exists; task_id is set
     *
     * @generated from enum value: TASK_PROPOSAL_STATUS_CREATED = 4;
     */
    CREATED = 4
}
/**
 * Describes the enum tank.canvas.v1.TaskProposalStatus.
 */
export declare const TaskProposalStatusSchema: GenEnum<TaskProposalStatus>;
/**
 * @generated from service tank.canvas.v1.CanvasService
 */
export declare const CanvasService: GenService<{
    /**
     * @generated from rpc tank.canvas.v1.CanvasService.ListCanvases
     */
    listCanvases: {
        methodKind: "unary";
        input: typeof ListCanvasesRequestSchema;
        output: typeof ListCanvasesResponseSchema;
    };
    /**
     * @generated from rpc tank.canvas.v1.CanvasService.GetCanvas
     */
    getCanvas: {
        methodKind: "unary";
        input: typeof GetCanvasRequestSchema;
        output: typeof GetCanvasResponseSchema;
    };
    /**
     * @generated from rpc tank.canvas.v1.CanvasService.CreateCanvas
     */
    createCanvas: {
        methodKind: "unary";
        input: typeof CreateCanvasRequestSchema;
        output: typeof CreateCanvasResponseSchema;
    };
    /**
     * A page made from a markdown file somebody sent to the Tread (Robby, 2026-10-31:
     * "when someone uploads a markdown it should offer to add to Atlas for this Tread").
     * The caller must be in the Tread and able to read the file; the page is attached
     * to the Tread and titled from the file's first heading, else its name.
     *
     * @generated from rpc tank.canvas.v1.CanvasService.CreateCanvasFromFile
     */
    createCanvasFromFile: {
        methodKind: "unary";
        input: typeof CreateCanvasFromFileRequestSchema;
        output: typeof CreateCanvasFromFileResponseSchema;
    };
    /**
     * @generated from rpc tank.canvas.v1.CanvasService.UpdateCanvas
     */
    updateCanvas: {
        methodKind: "unary";
        input: typeof UpdateCanvasRequestSchema;
        output: typeof UpdateCanvasResponseSchema;
    };
    /**
     * @generated from rpc tank.canvas.v1.CanvasService.DeleteCanvas
     */
    deleteCanvas: {
        methodKind: "unary";
        input: typeof DeleteCanvasRequestSchema;
        output: typeof DeleteCanvasResponseSchema;
    };
    /**
     * @generated from rpc tank.canvas.v1.CanvasService.WriteFromThread
     */
    writeFromThread: {
        methodKind: "unary";
        input: typeof WriteFromThreadRequestSchema;
        output: typeof WriteFromThreadResponseSchema;
    };
    /**
     * @generated from rpc tank.canvas.v1.CanvasService.Ask
     */
    ask: {
        methodKind: "unary";
        input: typeof AskRequestSchema;
        output: typeof AskResponseSchema;
    };
    /**
     * @generated from rpc tank.canvas.v1.CanvasService.UpdateBlock
     */
    updateBlock: {
        methodKind: "unary";
        input: typeof UpdateBlockRequestSchema;
        output: typeof UpdateBlockResponseSchema;
    };
    /**
     * @generated from rpc tank.canvas.v1.CanvasService.WriteMarkdown
     */
    writeMarkdown: {
        methodKind: "unary";
        input: typeof WriteMarkdownRequestSchema;
        output: typeof WriteMarkdownResponseSchema;
    };
    /**
     * @generated from rpc tank.canvas.v1.CanvasService.ListTemplates
     */
    listTemplates: {
        methodKind: "unary";
        input: typeof ListTemplatesRequestSchema;
        output: typeof ListTemplatesResponseSchema;
    };
    /**
     * @generated from rpc tank.canvas.v1.CanvasService.ListDecisions
     */
    listDecisions: {
        methodKind: "unary";
        input: typeof ListDecisionsRequestSchema;
        output: typeof ListDecisionsResponseSchema;
    };
    /**
     * Who has access and why. Anyone who can open it may ask.
     *
     * @generated from rpc tank.canvas.v1.CanvasService.ListCanvasAccess
     */
    listCanvasAccess: {
        methodKind: "unary";
        input: typeof ListCanvasAccessRequestSchema;
        output: typeof ListCanvasAccessResponseSchema;
    };
    /**
     * Invite somebody or change their role. Managers only.
     *
     * @generated from rpc tank.canvas.v1.CanvasService.SetCanvasAccess
     */
    setCanvasAccess: {
        methodKind: "unary";
        input: typeof SetCanvasAccessRequestSchema;
        output: typeof SetCanvasAccessResponseSchema;
    };
    /**
     * Take an invited person off. The owner, admins and Tread members cannot be removed.
     *
     * @generated from rpc tank.canvas.v1.CanvasService.RemoveCanvasAccess
     */
    removeCanvasAccess: {
        methodKind: "unary";
        input: typeof RemoveCanvasAccessRequestSchema;
        output: typeof RemoveCanvasAccessResponseSchema;
    };
}>;

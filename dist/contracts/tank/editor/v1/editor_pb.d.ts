import type { GenFile, GenMessage, GenService } from "@bufbuild/protobuf/codegenv1";
import type { Timestamp } from "@bufbuild/protobuf/wkt";
import type { Message } from "@bufbuild/protobuf";
/**
 * Describes the file tank/editor/v1/editor.proto.
 */
export declare const file_tank_editor_v1_editor: GenFile;
/**
 * @generated from message tank.editor.v1.Repo
 */
export type Repo = Message<"tank.editor.v1.Repo"> & {
    /**
     * owner/name
     *
     * @generated from field: string name = 1;
     */
    name: string;
    /**
     * @generated from field: string default_branch = 2;
     */
    defaultBranch: string;
    /**
     * the Channel's own repository
     *
     * @generated from field: bool bound = 3;
     */
    bound: boolean;
};
/**
 * Describes the message tank.editor.v1.Repo.
 * Use `create(RepoSchema)` to create a new message.
 */
export declare const RepoSchema: GenMessage<Repo>;
/**
 * @generated from message tank.editor.v1.ListReposRequest
 */
export type ListReposRequest = Message<"tank.editor.v1.ListReposRequest"> & {
    /**
     * @generated from field: string channel_id = 1;
     */
    channelId: string;
};
/**
 * Describes the message tank.editor.v1.ListReposRequest.
 * Use `create(ListReposRequestSchema)` to create a new message.
 */
export declare const ListReposRequestSchema: GenMessage<ListReposRequest>;
/**
 * @generated from message tank.editor.v1.ListReposResponse
 */
export type ListReposResponse = Message<"tank.editor.v1.ListReposResponse"> & {
    /**
     * @generated from field: repeated tank.editor.v1.Repo repos = 1;
     */
    repos: Repo[];
    /**
     * false when the workspace has no code host connected
     *
     * @generated from field: bool connected = 2;
     */
    connected: boolean;
};
/**
 * Describes the message tank.editor.v1.ListReposResponse.
 * Use `create(ListReposResponseSchema)` to create a new message.
 */
export declare const ListReposResponseSchema: GenMessage<ListReposResponse>;
/**
 * @generated from message tank.editor.v1.Branch
 */
export type Branch = Message<"tank.editor.v1.Branch"> & {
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
 * Describes the message tank.editor.v1.Branch.
 * Use `create(BranchSchema)` to create a new message.
 */
export declare const BranchSchema: GenMessage<Branch>;
/**
 * @generated from message tank.editor.v1.ListBranchesRequest
 */
export type ListBranchesRequest = Message<"tank.editor.v1.ListBranchesRequest"> & {
    /**
     * @generated from field: string channel_id = 1;
     */
    channelId: string;
    /**
     * @generated from field: string repo = 2;
     */
    repo: string;
};
/**
 * Describes the message tank.editor.v1.ListBranchesRequest.
 * Use `create(ListBranchesRequestSchema)` to create a new message.
 */
export declare const ListBranchesRequestSchema: GenMessage<ListBranchesRequest>;
/**
 * @generated from message tank.editor.v1.ListBranchesResponse
 */
export type ListBranchesResponse = Message<"tank.editor.v1.ListBranchesResponse"> & {
    /**
     * @generated from field: repeated tank.editor.v1.Branch branches = 1;
     */
    branches: Branch[];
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
 * Describes the message tank.editor.v1.ListBranchesResponse.
 * Use `create(ListBranchesResponseSchema)` to create a new message.
 */
export declare const ListBranchesResponseSchema: GenMessage<ListBranchesResponse>;
/**
 * @generated from message tank.editor.v1.ListFilesRequest
 */
export type ListFilesRequest = Message<"tank.editor.v1.ListFilesRequest"> & {
    /**
     * @generated from field: string channel_id = 1;
     */
    channelId: string;
    /**
     * @generated from field: string repo = 2;
     */
    repo: string;
    /**
     * branch or commit; empty = the default branch
     *
     * @generated from field: string ref = 3;
     */
    ref: string;
};
/**
 * Describes the message tank.editor.v1.ListFilesRequest.
 * Use `create(ListFilesRequestSchema)` to create a new message.
 */
export declare const ListFilesRequestSchema: GenMessage<ListFilesRequest>;
/**
 * @generated from message tank.editor.v1.ListFilesResponse
 */
export type ListFilesResponse = Message<"tank.editor.v1.ListFilesResponse"> & {
    /**
     * @generated from field: string sha = 1;
     */
    sha: string;
    /**
     * @generated from field: repeated string paths = 2;
     */
    paths: string[];
    /**
     * @generated from field: bool truncated = 3;
     */
    truncated: boolean;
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
 * Describes the message tank.editor.v1.ListFilesResponse.
 * Use `create(ListFilesResponseSchema)` to create a new message.
 */
export declare const ListFilesResponseSchema: GenMessage<ListFilesResponse>;
/**
 * @generated from message tank.editor.v1.ReadFileRequest
 */
export type ReadFileRequest = Message<"tank.editor.v1.ReadFileRequest"> & {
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
 * Describes the message tank.editor.v1.ReadFileRequest.
 * Use `create(ReadFileRequestSchema)` to create a new message.
 */
export declare const ReadFileRequestSchema: GenMessage<ReadFileRequest>;
/**
 * @generated from message tank.editor.v1.ReadFileResponse
 */
export type ReadFileResponse = Message<"tank.editor.v1.ReadFileResponse"> & {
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
     * @generated from field: bool truncated = 3;
     */
    truncated: boolean;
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
 * Describes the message tank.editor.v1.ReadFileResponse.
 * Use `create(ReadFileResponseSchema)` to create a new message.
 */
export declare const ReadFileResponseSchema: GenMessage<ReadFileResponse>;
/**
 * @generated from message tank.editor.v1.SearchCodeRequest
 */
export type SearchCodeRequest = Message<"tank.editor.v1.SearchCodeRequest"> & {
    /**
     * @generated from field: string channel_id = 1;
     */
    channelId: string;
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
 * Describes the message tank.editor.v1.SearchCodeRequest.
 * Use `create(SearchCodeRequestSchema)` to create a new message.
 */
export declare const SearchCodeRequestSchema: GenMessage<SearchCodeRequest>;
/**
 * @generated from message tank.editor.v1.SearchHit
 */
export type SearchHit = Message<"tank.editor.v1.SearchHit"> & {
    /**
     * @generated from field: string path = 1;
     */
    path: string;
    /**
     * the matching lines, as the host returned them
     *
     * @generated from field: repeated string fragments = 2;
     */
    fragments: string[];
};
/**
 * Describes the message tank.editor.v1.SearchHit.
 * Use `create(SearchHitSchema)` to create a new message.
 */
export declare const SearchHitSchema: GenMessage<SearchHit>;
/**
 * @generated from message tank.editor.v1.SearchCodeResponse
 */
export type SearchCodeResponse = Message<"tank.editor.v1.SearchCodeResponse"> & {
    /**
     * @generated from field: repeated tank.editor.v1.SearchHit hits = 1;
     */
    hits: SearchHit[];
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
 * Describes the message tank.editor.v1.SearchCodeResponse.
 * Use `create(SearchCodeResponseSchema)` to create a new message.
 */
export declare const SearchCodeResponseSchema: GenMessage<SearchCodeResponse>;
/**
 * @generated from message tank.editor.v1.FileChange
 */
export type FileChange = Message<"tank.editor.v1.FileChange"> & {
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
 * Describes the message tank.editor.v1.FileChange.
 * Use `create(FileChangeSchema)` to create a new message.
 */
export declare const FileChangeSchema: GenMessage<FileChange>;
/**
 * @generated from message tank.editor.v1.SaveFilesRequest
 */
export type SaveFilesRequest = Message<"tank.editor.v1.SaveFilesRequest"> & {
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
     * @generated from field: string message = 4;
     */
    message: string;
    /**
     * @generated from field: repeated tank.editor.v1.FileChange files = 5;
     */
    files: FileChange[];
    /**
     * The branch head the edit was made on; empty = do not check. A branch that has moved
     * (an agent pushed meanwhile) is refused rather than overwritten.
     *
     * @generated from field: string expected_sha = 6;
     */
    expectedSha: string;
};
/**
 * Describes the message tank.editor.v1.SaveFilesRequest.
 * Use `create(SaveFilesRequestSchema)` to create a new message.
 */
export declare const SaveFilesRequestSchema: GenMessage<SaveFilesRequest>;
/**
 * @generated from message tank.editor.v1.SaveFilesResponse
 */
export type SaveFilesResponse = Message<"tank.editor.v1.SaveFilesResponse"> & {
    /**
     * the new commit
     *
     * @generated from field: string sha = 1;
     */
    sha: string;
    /**
     * @generated from field: string branch = 2;
     */
    branch: string;
    /**
     * @generated from field: string base_branch = 3;
     */
    baseBranch: string;
};
/**
 * Describes the message tank.editor.v1.SaveFilesResponse.
 * Use `create(SaveFilesResponseSchema)` to create a new message.
 */
export declare const SaveFilesResponseSchema: GenMessage<SaveFilesResponse>;
/**
 * @generated from message tank.editor.v1.ChangedFile
 */
export type ChangedFile = Message<"tank.editor.v1.ChangedFile"> & {
    /**
     * @generated from field: string path = 1;
     */
    path: string;
    /**
     * "added" | "modified" | "removed" | "renamed"
     *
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
     * unified diff hunk text, empty when the host leaves it out
     *
     * @generated from field: string patch = 5;
     */
    patch: string;
    /**
     * @generated from field: string previous_path = 6;
     */
    previousPath: string;
};
/**
 * Describes the message tank.editor.v1.ChangedFile.
 * Use `create(ChangedFileSchema)` to create a new message.
 */
export declare const ChangedFileSchema: GenMessage<ChangedFile>;
/**
 * @generated from message tank.editor.v1.CompareRequest
 */
export type CompareRequest = Message<"tank.editor.v1.CompareRequest"> & {
    /**
     * @generated from field: string channel_id = 1;
     */
    channelId: string;
    /**
     * @generated from field: string repo = 2;
     */
    repo: string;
    /**
     * @generated from field: string head = 3;
     */
    head: string;
    /**
     * empty = the default branch
     *
     * @generated from field: string base = 4;
     */
    base: string;
};
/**
 * Describes the message tank.editor.v1.CompareRequest.
 * Use `create(CompareRequestSchema)` to create a new message.
 */
export declare const CompareRequestSchema: GenMessage<CompareRequest>;
/**
 * @generated from message tank.editor.v1.CompareResponse
 */
export type CompareResponse = Message<"tank.editor.v1.CompareResponse"> & {
    /**
     * @generated from field: repeated tank.editor.v1.ChangedFile files = 1;
     */
    files: ChangedFile[];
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
 * Describes the message tank.editor.v1.CompareResponse.
 * Use `create(CompareResponseSchema)` to create a new message.
 */
export declare const CompareResponseSchema: GenMessage<CompareResponse>;
/**
 * @generated from message tank.editor.v1.Commit
 */
export type Commit = Message<"tank.editor.v1.Commit"> & {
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
 * Describes the message tank.editor.v1.Commit.
 * Use `create(CommitSchema)` to create a new message.
 */
export declare const CommitSchema: GenMessage<Commit>;
/**
 * @generated from message tank.editor.v1.ListCommitsRequest
 */
export type ListCommitsRequest = Message<"tank.editor.v1.ListCommitsRequest"> & {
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
     * empty = the whole branch
     *
     * @generated from field: string path = 4;
     */
    path: string;
    /**
     * 0 = 30
     *
     * @generated from field: int32 limit = 5;
     */
    limit: number;
};
/**
 * Describes the message tank.editor.v1.ListCommitsRequest.
 * Use `create(ListCommitsRequestSchema)` to create a new message.
 */
export declare const ListCommitsRequestSchema: GenMessage<ListCommitsRequest>;
/**
 * @generated from message tank.editor.v1.ListCommitsResponse
 */
export type ListCommitsResponse = Message<"tank.editor.v1.ListCommitsResponse"> & {
    /**
     * @generated from field: repeated tank.editor.v1.Commit commits = 1;
     */
    commits: Commit[];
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
 * Describes the message tank.editor.v1.ListCommitsResponse.
 * Use `create(ListCommitsResponseSchema)` to create a new message.
 */
export declare const ListCommitsResponseSchema: GenMessage<ListCommitsResponse>;
/**
 * @generated from message tank.editor.v1.BlameRequest
 */
export type BlameRequest = Message<"tank.editor.v1.BlameRequest"> & {
    /**
     * @generated from field: string channel_id = 1;
     */
    channelId: string;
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
 * Describes the message tank.editor.v1.BlameRequest.
 * Use `create(BlameRequestSchema)` to create a new message.
 */
export declare const BlameRequestSchema: GenMessage<BlameRequest>;
/**
 * @generated from message tank.editor.v1.BlameRange
 */
export type BlameRange = Message<"tank.editor.v1.BlameRange"> & {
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
     * @generated from field: tank.editor.v1.Commit commit = 3;
     */
    commit?: Commit;
    /**
     * 1 newest .. 10 oldest
     *
     * @generated from field: int32 age = 4;
     */
    age: number;
};
/**
 * Describes the message tank.editor.v1.BlameRange.
 * Use `create(BlameRangeSchema)` to create a new message.
 */
export declare const BlameRangeSchema: GenMessage<BlameRange>;
/**
 * @generated from message tank.editor.v1.BlameResponse
 */
export type BlameResponse = Message<"tank.editor.v1.BlameResponse"> & {
    /**
     * @generated from field: repeated tank.editor.v1.BlameRange ranges = 1;
     */
    ranges: BlameRange[];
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
 * Describes the message tank.editor.v1.BlameResponse.
 * Use `create(BlameResponseSchema)` to create a new message.
 */
export declare const BlameResponseSchema: GenMessage<BlameResponse>;
/**
 * @generated from message tank.editor.v1.OpenPullRequestRequest
 */
export type OpenPullRequestRequest = Message<"tank.editor.v1.OpenPullRequestRequest"> & {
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
     * @generated from field: string title = 4;
     */
    title: string;
    /**
     * @generated from field: string body = 5;
     */
    body: string;
};
/**
 * Describes the message tank.editor.v1.OpenPullRequestRequest.
 * Use `create(OpenPullRequestRequestSchema)` to create a new message.
 */
export declare const OpenPullRequestRequestSchema: GenMessage<OpenPullRequestRequest>;
/**
 * @generated from message tank.editor.v1.OpenPullRequestResponse
 */
export type OpenPullRequestResponse = Message<"tank.editor.v1.OpenPullRequestResponse"> & {
    /**
     * @generated from field: int32 number = 1;
     */
    number: number;
    /**
     * @generated from field: string url = 2;
     */
    url: string;
    /**
     * the branch already had an open pull request
     *
     * @generated from field: bool existed = 3;
     */
    existed: boolean;
};
/**
 * Describes the message tank.editor.v1.OpenPullRequestResponse.
 * Use `create(OpenPullRequestResponseSchema)` to create a new message.
 */
export declare const OpenPullRequestResponseSchema: GenMessage<OpenPullRequestResponse>;
/**
 * @generated from message tank.editor.v1.Sandbox
 */
export type Sandbox = Message<"tank.editor.v1.Sandbox"> & {
    /**
     * @generated from field: string id = 1;
     */
    id: string;
    /**
     * @generated from field: string repo = 2;
     */
    repo: string;
    /**
     * @generated from field: string branch = 3;
     */
    branch: string;
    /**
     * "starting" | "installing" | "ready" | "stopped" | "failed"
     *
     * @generated from field: string state = 4;
     */
    state: string;
    /**
     * @generated from field: string reason = 5;
     */
    reason: string;
    /**
     * The branch's dev server, once it answers; empty when the repository has none.
     *
     * @generated from field: string preview_url = 6;
     */
    previewUrl: string;
    /**
     * What the sandbox ran to get ready, for the status line: "pnpm install", "go mod download".
     *
     * @generated from field: string setup = 7;
     */
    setup: string;
    /**
     * @generated from field: google.protobuf.Timestamp started_at = 8;
     */
    startedAt?: Timestamp;
};
/**
 * Describes the message tank.editor.v1.Sandbox.
 * Use `create(SandboxSchema)` to create a new message.
 */
export declare const SandboxSchema: GenMessage<Sandbox>;
/**
 * @generated from message tank.editor.v1.OpenSandboxRequest
 */
export type OpenSandboxRequest = Message<"tank.editor.v1.OpenSandboxRequest"> & {
    /**
     * @generated from field: string channel_id = 1;
     */
    channelId: string;
    /**
     * @generated from field: string thread_root_id = 2;
     */
    threadRootId: string;
    /**
     * @generated from field: string repo = 3;
     */
    repo: string;
    /**
     * empty = the default branch
     *
     * @generated from field: string branch = 4;
     */
    branch: string;
};
/**
 * Describes the message tank.editor.v1.OpenSandboxRequest.
 * Use `create(OpenSandboxRequestSchema)` to create a new message.
 */
export declare const OpenSandboxRequestSchema: GenMessage<OpenSandboxRequest>;
/**
 * @generated from message tank.editor.v1.OpenSandboxResponse
 */
export type OpenSandboxResponse = Message<"tank.editor.v1.OpenSandboxResponse"> & {
    /**
     * @generated from field: tank.editor.v1.Sandbox sandbox = 1;
     */
    sandbox?: Sandbox;
    /**
     * "ok" | "denied" | "busy" (the workspace's sandbox cap is reached)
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
 * Describes the message tank.editor.v1.OpenSandboxResponse.
 * Use `create(OpenSandboxResponseSchema)` to create a new message.
 */
export declare const OpenSandboxResponseSchema: GenMessage<OpenSandboxResponse>;
/**
 * @generated from message tank.editor.v1.GetSandboxRequest
 */
export type GetSandboxRequest = Message<"tank.editor.v1.GetSandboxRequest"> & {
    /**
     * @generated from field: string channel_id = 1;
     */
    channelId: string;
    /**
     * @generated from field: string sandbox_id = 2;
     */
    sandboxId: string;
};
/**
 * Describes the message tank.editor.v1.GetSandboxRequest.
 * Use `create(GetSandboxRequestSchema)` to create a new message.
 */
export declare const GetSandboxRequestSchema: GenMessage<GetSandboxRequest>;
/**
 * @generated from message tank.editor.v1.GetSandboxResponse
 */
export type GetSandboxResponse = Message<"tank.editor.v1.GetSandboxResponse"> & {
    /**
     * @generated from field: tank.editor.v1.Sandbox sandbox = 1;
     */
    sandbox?: Sandbox;
};
/**
 * Describes the message tank.editor.v1.GetSandboxResponse.
 * Use `create(GetSandboxResponseSchema)` to create a new message.
 */
export declare const GetSandboxResponseSchema: GenMessage<GetSandboxResponse>;
/**
 * @generated from message tank.editor.v1.StopSandboxRequest
 */
export type StopSandboxRequest = Message<"tank.editor.v1.StopSandboxRequest"> & {
    /**
     * @generated from field: string channel_id = 1;
     */
    channelId: string;
    /**
     * @generated from field: string sandbox_id = 2;
     */
    sandboxId: string;
};
/**
 * Describes the message tank.editor.v1.StopSandboxRequest.
 * Use `create(StopSandboxRequestSchema)` to create a new message.
 */
export declare const StopSandboxRequestSchema: GenMessage<StopSandboxRequest>;
/**
 * @generated from message tank.editor.v1.StopSandboxResponse
 */
export type StopSandboxResponse = Message<"tank.editor.v1.StopSandboxResponse"> & {};
/**
 * Describes the message tank.editor.v1.StopSandboxResponse.
 * Use `create(StopSandboxResponseSchema)` to create a new message.
 */
export declare const StopSandboxResponseSchema: GenMessage<StopSandboxResponse>;
/**
 * @generated from message tank.editor.v1.OpenTerminalRequest
 */
export type OpenTerminalRequest = Message<"tank.editor.v1.OpenTerminalRequest"> & {
    /**
     * @generated from field: string channel_id = 1;
     */
    channelId: string;
    /**
     * @generated from field: string sandbox_id = 2;
     */
    sandboxId: string;
    /**
     * @generated from field: uint32 cols = 3;
     */
    cols: number;
    /**
     * @generated from field: uint32 rows = 4;
     */
    rows: number;
    /**
     * set to re-attach to a terminal opened before
     *
     * @generated from field: string terminal_id = 5;
     */
    terminalId: string;
};
/**
 * Describes the message tank.editor.v1.OpenTerminalRequest.
 * Use `create(OpenTerminalRequestSchema)` to create a new message.
 */
export declare const OpenTerminalRequestSchema: GenMessage<OpenTerminalRequest>;
/**
 * @generated from message tank.editor.v1.OpenTerminalResponse
 */
export type OpenTerminalResponse = Message<"tank.editor.v1.OpenTerminalResponse"> & {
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
 * Describes the message tank.editor.v1.OpenTerminalResponse.
 * Use `create(OpenTerminalResponseSchema)` to create a new message.
 */
export declare const OpenTerminalResponseSchema: GenMessage<OpenTerminalResponse>;
/**
 * @generated from message tank.editor.v1.WriteTerminalRequest
 */
export type WriteTerminalRequest = Message<"tank.editor.v1.WriteTerminalRequest"> & {
    /**
     * @generated from field: string channel_id = 1;
     */
    channelId: string;
    /**
     * @generated from field: string sandbox_id = 2;
     */
    sandboxId: string;
    /**
     * @generated from field: string terminal_id = 3;
     */
    terminalId: string;
    /**
     * @generated from field: bytes data = 4;
     */
    data: Uint8Array;
    /**
     * Set together to resize; zero leaves the size alone.
     *
     * @generated from field: uint32 cols = 5;
     */
    cols: number;
    /**
     * @generated from field: uint32 rows = 6;
     */
    rows: number;
};
/**
 * Describes the message tank.editor.v1.WriteTerminalRequest.
 * Use `create(WriteTerminalRequestSchema)` to create a new message.
 */
export declare const WriteTerminalRequestSchema: GenMessage<WriteTerminalRequest>;
/**
 * @generated from message tank.editor.v1.WriteTerminalResponse
 */
export type WriteTerminalResponse = Message<"tank.editor.v1.WriteTerminalResponse"> & {};
/**
 * Describes the message tank.editor.v1.WriteTerminalResponse.
 * Use `create(WriteTerminalResponseSchema)` to create a new message.
 */
export declare const WriteTerminalResponseSchema: GenMessage<WriteTerminalResponse>;
/**
 * @generated from message tank.editor.v1.SandboxTool
 */
export type SandboxTool = Message<"tank.editor.v1.SandboxTool"> & {
    /**
     * "lsp" | "dap"
     *
     * @generated from field: string protocol = 1;
     */
    protocol: string;
    /**
     * The editor's language id: "typescript", "go", "python".
     *
     * @generated from field: string language = 2;
     */
    language: string;
    /**
     * What runs, for the status line: "typescript-language-server", "gopls", "dlv dap".
     *
     * @generated from field: string command = 3;
     */
    command: string;
    /**
     * The editor languages one session serves: a TypeScript server answers JavaScript too.
     *
     * @generated from field: repeated string languages = 4;
     */
    languages: string[];
};
/**
 * Describes the message tank.editor.v1.SandboxTool.
 * Use `create(SandboxToolSchema)` to create a new message.
 */
export declare const SandboxToolSchema: GenMessage<SandboxTool>;
/**
 * @generated from message tank.editor.v1.ListSandboxToolsRequest
 */
export type ListSandboxToolsRequest = Message<"tank.editor.v1.ListSandboxToolsRequest"> & {
    /**
     * @generated from field: string channel_id = 1;
     */
    channelId: string;
    /**
     * @generated from field: string sandbox_id = 2;
     */
    sandboxId: string;
};
/**
 * Describes the message tank.editor.v1.ListSandboxToolsRequest.
 * Use `create(ListSandboxToolsRequestSchema)` to create a new message.
 */
export declare const ListSandboxToolsRequestSchema: GenMessage<ListSandboxToolsRequest>;
/**
 * @generated from message tank.editor.v1.ListSandboxToolsResponse
 */
export type ListSandboxToolsResponse = Message<"tank.editor.v1.ListSandboxToolsResponse"> & {
    /**
     * @generated from field: repeated tank.editor.v1.SandboxTool tools = 1;
     */
    tools: SandboxTool[];
    /**
     * Where the repository sits in the sandbox, as a file URI: the root of every document URI.
     *
     * @generated from field: string root_uri = 2;
     */
    rootUri: string;
};
/**
 * Describes the message tank.editor.v1.ListSandboxToolsResponse.
 * Use `create(ListSandboxToolsResponseSchema)` to create a new message.
 */
export declare const ListSandboxToolsResponseSchema: GenMessage<ListSandboxToolsResponse>;
/**
 * @generated from message tank.editor.v1.OpenToolSessionRequest
 */
export type OpenToolSessionRequest = Message<"tank.editor.v1.OpenToolSessionRequest"> & {
    /**
     * @generated from field: string channel_id = 1;
     */
    channelId: string;
    /**
     * @generated from field: string sandbox_id = 2;
     */
    sandboxId: string;
    /**
     * "lsp" | "dap"
     *
     * @generated from field: string protocol = 3;
     */
    protocol: string;
    /**
     * @generated from field: string language = 4;
     */
    language: string;
    /**
     * set to re-attach to a session opened before
     *
     * @generated from field: string session_id = 5;
     */
    sessionId: string;
};
/**
 * Describes the message tank.editor.v1.OpenToolSessionRequest.
 * Use `create(OpenToolSessionRequestSchema)` to create a new message.
 */
export declare const OpenToolSessionRequestSchema: GenMessage<OpenToolSessionRequest>;
/**
 * @generated from message tank.editor.v1.OpenToolSessionResponse
 */
export type OpenToolSessionResponse = Message<"tank.editor.v1.OpenToolSessionResponse"> & {
    /**
     * @generated from field: string session_id = 1;
     */
    sessionId: string;
    /**
     * One JSON-RPC message, without its Content-Length header.
     *
     * @generated from field: string message = 2;
     */
    message: string;
    /**
     * On the first response: "ok" | "unavailable" (no such tool here). Last: "exited".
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
 * Describes the message tank.editor.v1.OpenToolSessionResponse.
 * Use `create(OpenToolSessionResponseSchema)` to create a new message.
 */
export declare const OpenToolSessionResponseSchema: GenMessage<OpenToolSessionResponse>;
/**
 * @generated from message tank.editor.v1.SendToolMessageRequest
 */
export type SendToolMessageRequest = Message<"tank.editor.v1.SendToolMessageRequest"> & {
    /**
     * @generated from field: string channel_id = 1;
     */
    channelId: string;
    /**
     * @generated from field: string sandbox_id = 2;
     */
    sandboxId: string;
    /**
     * @generated from field: string session_id = 3;
     */
    sessionId: string;
    /**
     * @generated from field: string message = 4;
     */
    message: string;
};
/**
 * Describes the message tank.editor.v1.SendToolMessageRequest.
 * Use `create(SendToolMessageRequestSchema)` to create a new message.
 */
export declare const SendToolMessageRequestSchema: GenMessage<SendToolMessageRequest>;
/**
 * @generated from message tank.editor.v1.SendToolMessageResponse
 */
export type SendToolMessageResponse = Message<"tank.editor.v1.SendToolMessageResponse"> & {};
/**
 * Describes the message tank.editor.v1.SendToolMessageResponse.
 * Use `create(SendToolMessageResponseSchema)` to create a new message.
 */
export declare const SendToolMessageResponseSchema: GenMessage<SendToolMessageResponse>;
/**
 * The code editor that sits beside a thread's Workbench. A person reads and writes the
 * repositories their Channel may reach, through TANK: no token of theirs is ever involved,
 * the default branch is never written, and every write names who made it.
 *
 * @generated from service tank.editor.v1.EditorService
 */
export declare const EditorService: GenService<{
    /**
     * The repositories this Channel may open in the editor, its bound one first.
     *
     * @generated from rpc tank.editor.v1.EditorService.ListRepos
     */
    listRepos: {
        methodKind: "unary";
        input: typeof ListReposRequestSchema;
        output: typeof ListReposResponseSchema;
    };
    /**
     * @generated from rpc tank.editor.v1.EditorService.ListBranches
     */
    listBranches: {
        methodKind: "unary";
        input: typeof ListBranchesRequestSchema;
        output: typeof ListBranchesResponseSchema;
    };
    /**
     * Every file path of a repository at a ref.
     *
     * @generated from rpc tank.editor.v1.EditorService.ListFiles
     */
    listFiles: {
        methodKind: "unary";
        input: typeof ListFilesRequestSchema;
        output: typeof ListFilesResponseSchema;
    };
    /**
     * @generated from rpc tank.editor.v1.EditorService.ReadFile
     */
    readFile: {
        methodKind: "unary";
        input: typeof ReadFileRequestSchema;
        output: typeof ReadFileResponseSchema;
    };
    /**
     * Text search across a repository's default branch.
     *
     * @generated from rpc tank.editor.v1.EditorService.SearchCode
     */
    searchCode: {
        methodKind: "unary";
        input: typeof SearchCodeRequestSchema;
        output: typeof SearchCodeResponseSchema;
    };
    /**
     * Writes (and deletes) files on a branch in one commit, creating the branch from the
     * default branch when it does not exist. Refused for the default branch, and refused
     * with FailedPrecondition when the branch moved past expected_sha.
     *
     * @generated from rpc tank.editor.v1.EditorService.SaveFiles
     */
    saveFiles: {
        methodKind: "unary";
        input: typeof SaveFilesRequestSchema;
        output: typeof SaveFilesResponseSchema;
    };
    /**
     * What a branch changes against its base: files and their patches.
     *
     * @generated from rpc tank.editor.v1.EditorService.Compare
     */
    compare: {
        methodKind: "unary";
        input: typeof CompareRequestSchema;
        output: typeof CompareResponseSchema;
    };
    /**
     * A branch's history, or one file's.
     *
     * @generated from rpc tank.editor.v1.EditorService.ListCommits
     */
    listCommits: {
        methodKind: "unary";
        input: typeof ListCommitsRequestSchema;
        output: typeof ListCommitsResponseSchema;
    };
    /**
     * Who last changed each line of one file: the gutter's blame.
     *
     * @generated from rpc tank.editor.v1.EditorService.Blame
     */
    blame: {
        methodKind: "unary";
        input: typeof BlameRequestSchema;
        output: typeof BlameResponseSchema;
    };
    /**
     * Opens (or finds the open) pull request from a branch into the default branch.
     *
     * @generated from rpc tank.editor.v1.EditorService.OpenPullRequest
     */
    openPullRequest: {
        methodKind: "unary";
        input: typeof OpenPullRequestRequestSchema;
        output: typeof OpenPullRequestResponseSchema;
    };
    /**
     * The thread's sandbox: the repository at a branch with its dependencies installed, a
     * terminal into it and the branch's dev server as a live preview. One per thread and
     * person; opening it again finds the one already running. It stops itself when idle.
     *
     * @generated from rpc tank.editor.v1.EditorService.OpenSandbox
     */
    openSandbox: {
        methodKind: "unary";
        input: typeof OpenSandboxRequestSchema;
        output: typeof OpenSandboxResponseSchema;
    };
    /**
     * @generated from rpc tank.editor.v1.EditorService.GetSandbox
     */
    getSandbox: {
        methodKind: "unary";
        input: typeof GetSandboxRequestSchema;
        output: typeof GetSandboxResponseSchema;
    };
    /**
     * @generated from rpc tank.editor.v1.EditorService.StopSandbox
     */
    stopSandbox: {
        methodKind: "unary";
        input: typeof StopSandboxRequestSchema;
        output: typeof StopSandboxResponseSchema;
    };
    /**
     * A shell in the sandbox, its output as it comes. The first message names the terminal;
     * opening with that name again re-attaches and replays what it printed recently.
     *
     * @generated from rpc tank.editor.v1.EditorService.OpenTerminal
     */
    openTerminal: {
        methodKind: "server_streaming";
        input: typeof OpenTerminalRequestSchema;
        output: typeof OpenTerminalResponseSchema;
    };
    /**
     * Keys typed into a terminal, or its new size.
     *
     * @generated from rpc tank.editor.v1.EditorService.WriteTerminal
     */
    writeTerminal: {
        methodKind: "unary";
        input: typeof WriteTerminalRequestSchema;
        output: typeof WriteTerminalResponseSchema;
    };
    /**
     * The language servers and debug adapters the sandbox can run for its repository.
     *
     * @generated from rpc tank.editor.v1.EditorService.ListSandboxTools
     */
    listSandboxTools: {
        methodKind: "unary";
        input: typeof ListSandboxToolsRequestSchema;
        output: typeof ListSandboxToolsResponseSchema;
    };
    /**
     * A language server (LSP) or debug adapter (DAP) in the sandbox: its JSON-RPC messages as
     * they come, one per response. The first names the session and says whether it started;
     * opening with that name again re-attaches to it.
     *
     * @generated from rpc tank.editor.v1.EditorService.OpenToolSession
     */
    openToolSession: {
        methodKind: "server_streaming";
        input: typeof OpenToolSessionRequestSchema;
        output: typeof OpenToolSessionResponseSchema;
    };
    /**
     * One JSON-RPC message to a tool session.
     *
     * @generated from rpc tank.editor.v1.EditorService.SendToolMessage
     */
    sendToolMessage: {
        methodKind: "unary";
        input: typeof SendToolMessageRequestSchema;
        output: typeof SendToolMessageResponseSchema;
    };
}>;

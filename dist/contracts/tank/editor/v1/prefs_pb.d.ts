import type { GenEnum, GenFile, GenMessage, GenService } from "@bufbuild/protobuf/codegenv1";
import type { Timestamp } from "@bufbuild/protobuf/wkt";
import type { Message } from "@bufbuild/protobuf";
/**
 * Describes the file tank/editor/v1/prefs.proto.
 */
export declare const file_tank_editor_v1_prefs: GenFile;
/**
 * @generated from message tank.editor.v1.EditorSettings
 */
export type EditorSettings = Message<"tank.editor.v1.EditorSettings"> & {
    /**
     * The settings as the editor writes them (VS Code's settings.json shape), JSON.
     *
     * @generated from field: string settings_json = 1;
     */
    settingsJson: string;
    /**
     * The keybindings (VS Code's keybindings.json shape), JSON.
     *
     * @generated from field: string keybindings_json = 2;
     */
    keybindingsJson: string;
    /**
     * Bumped by every save; a save names the version it was made on.
     *
     * @generated from field: int64 version = 3;
     */
    version: bigint;
    /**
     * @generated from field: google.protobuf.Timestamp updated_at = 4;
     */
    updatedAt?: Timestamp;
    /**
     * Which device saved last, as the client named itself ("web", "ios", "desktop").
     *
     * @generated from field: string updated_by_device = 5;
     */
    updatedByDevice: string;
};
/**
 * Describes the message tank.editor.v1.EditorSettings.
 * Use `create(EditorSettingsSchema)` to create a new message.
 */
export declare const EditorSettingsSchema: GenMessage<EditorSettings>;
/**
 * @generated from message tank.editor.v1.GetEditorSettingsRequest
 */
export type GetEditorSettingsRequest = Message<"tank.editor.v1.GetEditorSettingsRequest"> & {};
/**
 * Describes the message tank.editor.v1.GetEditorSettingsRequest.
 * Use `create(GetEditorSettingsRequestSchema)` to create a new message.
 */
export declare const GetEditorSettingsRequestSchema: GenMessage<GetEditorSettingsRequest>;
/**
 * @generated from message tank.editor.v1.GetEditorSettingsResponse
 */
export type GetEditorSettingsResponse = Message<"tank.editor.v1.GetEditorSettingsResponse"> & {
    /**
     * empty JSON and version 0 for a person who never saved
     *
     * @generated from field: tank.editor.v1.EditorSettings settings = 1;
     */
    settings?: EditorSettings;
};
/**
 * Describes the message tank.editor.v1.GetEditorSettingsResponse.
 * Use `create(GetEditorSettingsResponseSchema)` to create a new message.
 */
export declare const GetEditorSettingsResponseSchema: GenMessage<GetEditorSettingsResponse>;
/**
 * @generated from message tank.editor.v1.SaveEditorSettingsRequest
 */
export type SaveEditorSettingsRequest = Message<"tank.editor.v1.SaveEditorSettingsRequest"> & {
    /**
     * @generated from field: string settings_json = 1;
     */
    settingsJson: string;
    /**
     * @generated from field: string keybindings_json = 2;
     */
    keybindingsJson: string;
    /**
     * 0 = do not check
     *
     * @generated from field: int64 expected_version = 3;
     */
    expectedVersion: bigint;
    /**
     * @generated from field: string device = 4;
     */
    device: string;
};
/**
 * Describes the message tank.editor.v1.SaveEditorSettingsRequest.
 * Use `create(SaveEditorSettingsRequestSchema)` to create a new message.
 */
export declare const SaveEditorSettingsRequestSchema: GenMessage<SaveEditorSettingsRequest>;
/**
 * @generated from message tank.editor.v1.SaveEditorSettingsResponse
 */
export type SaveEditorSettingsResponse = Message<"tank.editor.v1.SaveEditorSettingsResponse"> & {
    /**
     * @generated from field: tank.editor.v1.EditorSettings settings = 1;
     */
    settings?: EditorSettings;
};
/**
 * Describes the message tank.editor.v1.SaveEditorSettingsResponse.
 * Use `create(SaveEditorSettingsResponseSchema)` to create a new message.
 */
export declare const SaveEditorSettingsResponseSchema: GenMessage<SaveEditorSettingsResponse>;
/**
 * @generated from message tank.editor.v1.Extension
 */
export type Extension = Message<"tank.editor.v1.Extension"> & {
    /**
     * namespace.name, as Open VSX names it
     *
     * @generated from field: string id = 1;
     */
    id: string;
    /**
     * @generated from field: string display_name = 2;
     */
    displayName: string;
    /**
     * @generated from field: string description = 3;
     */
    description: string;
    /**
     * @generated from field: string version = 4;
     */
    version: string;
    /**
     * @generated from field: string publisher = 5;
     */
    publisher: string;
    /**
     * @generated from field: string icon_url = 6;
     */
    iconUrl: string;
    /**
     * @generated from field: int64 downloads = 7;
     */
    downloads: bigint;
    /**
     * the contribution kinds it carries
     *
     * @generated from field: repeated string contributes = 8;
     */
    contributes: string[];
    /**
     * its publisher is verified on Open VSX
     *
     * @generated from field: bool verified = 9;
     */
    verified: boolean;
};
/**
 * Describes the message tank.editor.v1.Extension.
 * Use `create(ExtensionSchema)` to create a new message.
 */
export declare const ExtensionSchema: GenMessage<Extension>;
/**
 * @generated from message tank.editor.v1.InstalledExtension
 */
export type InstalledExtension = Message<"tank.editor.v1.InstalledExtension"> & {
    /**
     * @generated from field: tank.editor.v1.Extension extension = 1;
     */
    extension?: Extension;
    /**
     * @generated from field: google.protobuf.Timestamp installed_at = 2;
     */
    installedAt?: Timestamp;
    /**
     * @generated from field: bool enabled = 3;
     */
    enabled: boolean;
};
/**
 * Describes the message tank.editor.v1.InstalledExtension.
 * Use `create(InstalledExtensionSchema)` to create a new message.
 */
export declare const InstalledExtensionSchema: GenMessage<InstalledExtension>;
/**
 * @generated from message tank.editor.v1.SearchExtensionsRequest
 */
export type SearchExtensionsRequest = Message<"tank.editor.v1.SearchExtensionsRequest"> & {
    /**
     * @generated from field: string query = 1;
     */
    query: string;
    /**
     * one kind to narrow to; empty = any the editor runs
     *
     * @generated from field: string contributes = 2;
     */
    contributes: string;
    /**
     * @generated from field: int32 limit = 3;
     */
    limit: number;
};
/**
 * Describes the message tank.editor.v1.SearchExtensionsRequest.
 * Use `create(SearchExtensionsRequestSchema)` to create a new message.
 */
export declare const SearchExtensionsRequestSchema: GenMessage<SearchExtensionsRequest>;
/**
 * @generated from message tank.editor.v1.SearchExtensionsResponse
 */
export type SearchExtensionsResponse = Message<"tank.editor.v1.SearchExtensionsResponse"> & {
    /**
     * @generated from field: repeated tank.editor.v1.Extension extensions = 1;
     */
    extensions: Extension[];
    /**
     * @generated from field: int32 total = 2;
     */
    total: number;
    /**
     * "ok" | "unavailable" when the registry did not answer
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
 * Describes the message tank.editor.v1.SearchExtensionsResponse.
 * Use `create(SearchExtensionsResponseSchema)` to create a new message.
 */
export declare const SearchExtensionsResponseSchema: GenMessage<SearchExtensionsResponse>;
/**
 * @generated from message tank.editor.v1.ListInstalledExtensionsRequest
 */
export type ListInstalledExtensionsRequest = Message<"tank.editor.v1.ListInstalledExtensionsRequest"> & {};
/**
 * Describes the message tank.editor.v1.ListInstalledExtensionsRequest.
 * Use `create(ListInstalledExtensionsRequestSchema)` to create a new message.
 */
export declare const ListInstalledExtensionsRequestSchema: GenMessage<ListInstalledExtensionsRequest>;
/**
 * @generated from message tank.editor.v1.ListInstalledExtensionsResponse
 */
export type ListInstalledExtensionsResponse = Message<"tank.editor.v1.ListInstalledExtensionsResponse"> & {
    /**
     * @generated from field: repeated tank.editor.v1.InstalledExtension extensions = 1;
     */
    extensions: InstalledExtension[];
};
/**
 * Describes the message tank.editor.v1.ListInstalledExtensionsResponse.
 * Use `create(ListInstalledExtensionsResponseSchema)` to create a new message.
 */
export declare const ListInstalledExtensionsResponseSchema: GenMessage<ListInstalledExtensionsResponse>;
/**
 * @generated from message tank.editor.v1.InstallExtensionRequest
 */
export type InstallExtensionRequest = Message<"tank.editor.v1.InstallExtensionRequest"> & {
    /**
     * @generated from field: string id = 1;
     */
    id: string;
    /**
     * empty = the latest
     *
     * @generated from field: string version = 2;
     */
    version: string;
    /**
     * @generated from field: bool enabled = 3;
     */
    enabled: boolean;
};
/**
 * Describes the message tank.editor.v1.InstallExtensionRequest.
 * Use `create(InstallExtensionRequestSchema)` to create a new message.
 */
export declare const InstallExtensionRequestSchema: GenMessage<InstallExtensionRequest>;
/**
 * @generated from message tank.editor.v1.InstallExtensionResponse
 */
export type InstallExtensionResponse = Message<"tank.editor.v1.InstallExtensionResponse"> & {
    /**
     * @generated from field: tank.editor.v1.InstalledExtension extension = 1;
     */
    extension?: InstalledExtension;
    /**
     * Parts of the package the editor will not run (an extension's code), left out, as the
     * person is told.
     *
     * @generated from field: repeated string skipped = 2;
     */
    skipped: string[];
};
/**
 * Describes the message tank.editor.v1.InstallExtensionResponse.
 * Use `create(InstallExtensionResponseSchema)` to create a new message.
 */
export declare const InstallExtensionResponseSchema: GenMessage<InstallExtensionResponse>;
/**
 * @generated from message tank.editor.v1.UninstallExtensionRequest
 */
export type UninstallExtensionRequest = Message<"tank.editor.v1.UninstallExtensionRequest"> & {
    /**
     * @generated from field: string id = 1;
     */
    id: string;
};
/**
 * Describes the message tank.editor.v1.UninstallExtensionRequest.
 * Use `create(UninstallExtensionRequestSchema)` to create a new message.
 */
export declare const UninstallExtensionRequestSchema: GenMessage<UninstallExtensionRequest>;
/**
 * @generated from message tank.editor.v1.UninstallExtensionResponse
 */
export type UninstallExtensionResponse = Message<"tank.editor.v1.UninstallExtensionResponse"> & {};
/**
 * Describes the message tank.editor.v1.UninstallExtensionResponse.
 * Use `create(UninstallExtensionResponseSchema)` to create a new message.
 */
export declare const UninstallExtensionResponseSchema: GenMessage<UninstallExtensionResponse>;
/**
 * @generated from message tank.editor.v1.ExtensionContribution
 */
export type ExtensionContribution = Message<"tank.editor.v1.ExtensionContribution"> & {
    /**
     * @generated from field: string kind = 1;
     */
    kind: string;
    /**
     * the theme's name, the grammar's language
     *
     * @generated from field: string label = 2;
     */
    label: string;
    /**
     * grammars, snippets and language configuration
     *
     * @generated from field: string language_id = 3;
     */
    languageId: string;
    /**
     * a grammar's root scope, e.g. source.rust
     *
     * @generated from field: string scope_name = 4;
     */
    scopeName: string;
    /**
     * themes: "vs" | "vs-dark" | "hc-black" | "hc-light"
     *
     * @generated from field: string ui_theme = 5;
     */
    uiTheme: string;
    /**
     * the contributed file as packaged
     *
     * @generated from field: bytes content = 6;
     */
    content: Uint8Array;
    /**
     * where it sits in the package
     *
     * @generated from field: string path = 7;
     */
    path: string;
};
/**
 * Describes the message tank.editor.v1.ExtensionContribution.
 * Use `create(ExtensionContributionSchema)` to create a new message.
 */
export declare const ExtensionContributionSchema: GenMessage<ExtensionContribution>;
/**
 * @generated from message tank.editor.v1.GetExtensionContributionsRequest
 */
export type GetExtensionContributionsRequest = Message<"tank.editor.v1.GetExtensionContributionsRequest"> & {
    /**
     * @generated from field: string id = 1;
     */
    id: string;
};
/**
 * Describes the message tank.editor.v1.GetExtensionContributionsRequest.
 * Use `create(GetExtensionContributionsRequestSchema)` to create a new message.
 */
export declare const GetExtensionContributionsRequestSchema: GenMessage<GetExtensionContributionsRequest>;
/**
 * @generated from message tank.editor.v1.GetExtensionContributionsResponse
 */
export type GetExtensionContributionsResponse = Message<"tank.editor.v1.GetExtensionContributionsResponse"> & {
    /**
     * @generated from field: repeated tank.editor.v1.ExtensionContribution contributions = 1;
     */
    contributions: ExtensionContribution[];
    /**
     * @generated from field: string version = 2;
     */
    version: string;
};
/**
 * Describes the message tank.editor.v1.GetExtensionContributionsResponse.
 * Use `create(GetExtensionContributionsResponseSchema)` to create a new message.
 */
export declare const GetExtensionContributionsResponseSchema: GenMessage<GetExtensionContributionsResponse>;
/**
 * @generated from message tank.editor.v1.ReviewComment
 */
export type ReviewComment = Message<"tank.editor.v1.ReviewComment"> & {
    /**
     * @generated from field: string id = 1;
     */
    id: string;
    /**
     * @generated from field: string path = 2;
     */
    path: string;
    /**
     * in the new file; on a removed line, its line in the old one with old = true
     *
     * @generated from field: int32 line = 3;
     */
    line: number;
    /**
     * @generated from field: bool old = 4;
     */
    old: boolean;
    /**
     * @generated from field: string body = 5;
     */
    body: string;
    /**
     * a spoken comment's recording
     *
     * @generated from field: string audio_file_id = 6;
     */
    audioFileId: string;
    /**
     * @generated from field: string author = 7;
     */
    author: string;
    /**
     * @generated from field: google.protobuf.Timestamp created_at = 8;
     */
    createdAt?: Timestamp;
    /**
     * already on the code host with a submitted review
     *
     * @generated from field: bool posted = 9;
     */
    posted: boolean;
};
/**
 * Describes the message tank.editor.v1.ReviewComment.
 * Use `create(ReviewCommentSchema)` to create a new message.
 */
export declare const ReviewCommentSchema: GenMessage<ReviewComment>;
/**
 * @generated from message tank.editor.v1.ReviewHunk
 */
export type ReviewHunk = Message<"tank.editor.v1.ReviewHunk"> & {
    /**
     * stable for the pull request's head
     *
     * @generated from field: string id = 1;
     */
    id: string;
    /**
     * @generated from field: string path = 2;
     */
    path: string;
    /**
     * the @@ line
     *
     * @generated from field: string header = 3;
     */
    header: string;
    /**
     * the hunk's lines, as unified diff
     *
     * @generated from field: string patch = 4;
     */
    patch: string;
    /**
     * @generated from field: int32 old_start = 5;
     */
    oldStart: number;
    /**
     * @generated from field: int32 new_start = 6;
     */
    newStart: number;
    /**
     * @generated from field: string mark = 7;
     */
    mark: string;
    /**
     * @generated from field: repeated tank.editor.v1.ReviewComment comments = 8;
     */
    comments: ReviewComment[];
};
/**
 * Describes the message tank.editor.v1.ReviewHunk.
 * Use `create(ReviewHunkSchema)` to create a new message.
 */
export declare const ReviewHunkSchema: GenMessage<ReviewHunk>;
/**
 * @generated from message tank.editor.v1.ListReviewHunksRequest
 */
export type ListReviewHunksRequest = Message<"tank.editor.v1.ListReviewHunksRequest"> & {
    /**
     * @generated from field: string channel_id = 1;
     */
    channelId: string;
    /**
     * @generated from field: string repo = 2;
     */
    repo: string;
    /**
     * @generated from field: int32 pull_request = 3;
     */
    pullRequest: number;
};
/**
 * Describes the message tank.editor.v1.ListReviewHunksRequest.
 * Use `create(ListReviewHunksRequestSchema)` to create a new message.
 */
export declare const ListReviewHunksRequestSchema: GenMessage<ListReviewHunksRequest>;
/**
 * @generated from message tank.editor.v1.ListReviewHunksResponse
 */
export type ListReviewHunksResponse = Message<"tank.editor.v1.ListReviewHunksResponse"> & {
    /**
     * @generated from field: repeated tank.editor.v1.ReviewHunk hunks = 1;
     */
    hunks: ReviewHunk[];
    /**
     * @generated from field: string head_sha = 2;
     */
    headSha: string;
    /**
     * @generated from field: string title = 3;
     */
    title: string;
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
 * Describes the message tank.editor.v1.ListReviewHunksResponse.
 * Use `create(ListReviewHunksResponseSchema)` to create a new message.
 */
export declare const ListReviewHunksResponseSchema: GenMessage<ListReviewHunksResponse>;
/**
 * @generated from message tank.editor.v1.MarkHunkRequest
 */
export type MarkHunkRequest = Message<"tank.editor.v1.MarkHunkRequest"> & {
    /**
     * @generated from field: string channel_id = 1;
     */
    channelId: string;
    /**
     * @generated from field: string repo = 2;
     */
    repo: string;
    /**
     * @generated from field: int32 pull_request = 3;
     */
    pullRequest: number;
    /**
     * @generated from field: string hunk_id = 4;
     */
    hunkId: string;
    /**
     * @generated from field: string mark = 5;
     */
    mark: string;
};
/**
 * Describes the message tank.editor.v1.MarkHunkRequest.
 * Use `create(MarkHunkRequestSchema)` to create a new message.
 */
export declare const MarkHunkRequestSchema: GenMessage<MarkHunkRequest>;
/**
 * @generated from message tank.editor.v1.MarkHunkResponse
 */
export type MarkHunkResponse = Message<"tank.editor.v1.MarkHunkResponse"> & {};
/**
 * Describes the message tank.editor.v1.MarkHunkResponse.
 * Use `create(MarkHunkResponseSchema)` to create a new message.
 */
export declare const MarkHunkResponseSchema: GenMessage<MarkHunkResponse>;
/**
 * @generated from message tank.editor.v1.AddReviewCommentRequest
 */
export type AddReviewCommentRequest = Message<"tank.editor.v1.AddReviewCommentRequest"> & {
    /**
     * @generated from field: string channel_id = 1;
     */
    channelId: string;
    /**
     * @generated from field: string repo = 2;
     */
    repo: string;
    /**
     * @generated from field: int32 pull_request = 3;
     */
    pullRequest: number;
    /**
     * @generated from field: string hunk_id = 4;
     */
    hunkId: string;
    /**
     * @generated from field: int32 line = 5;
     */
    line: number;
    /**
     * @generated from field: bool old = 6;
     */
    old: boolean;
    /**
     * may be empty for a spoken comment
     *
     * @generated from field: string body = 7;
     */
    body: string;
    /**
     * @generated from field: string audio_file_id = 8;
     */
    audioFileId: string;
};
/**
 * Describes the message tank.editor.v1.AddReviewCommentRequest.
 * Use `create(AddReviewCommentRequestSchema)` to create a new message.
 */
export declare const AddReviewCommentRequestSchema: GenMessage<AddReviewCommentRequest>;
/**
 * @generated from message tank.editor.v1.AddReviewCommentResponse
 */
export type AddReviewCommentResponse = Message<"tank.editor.v1.AddReviewCommentResponse"> & {
    /**
     * body is the transcript for a spoken comment
     *
     * @generated from field: tank.editor.v1.ReviewComment comment = 1;
     */
    comment?: ReviewComment;
};
/**
 * Describes the message tank.editor.v1.AddReviewCommentResponse.
 * Use `create(AddReviewCommentResponseSchema)` to create a new message.
 */
export declare const AddReviewCommentResponseSchema: GenMessage<AddReviewCommentResponse>;
/**
 * @generated from message tank.editor.v1.SubmitReviewRequest
 */
export type SubmitReviewRequest = Message<"tank.editor.v1.SubmitReviewRequest"> & {
    /**
     * @generated from field: string channel_id = 1;
     */
    channelId: string;
    /**
     * @generated from field: string repo = 2;
     */
    repo: string;
    /**
     * @generated from field: int32 pull_request = 3;
     */
    pullRequest: number;
    /**
     * @generated from field: tank.editor.v1.ReviewVerdict verdict = 4;
     */
    verdict: ReviewVerdict;
    /**
     * @generated from field: string body = 5;
     */
    body: string;
    /**
     * The head the person reviewed, from ListReviewHunksResponse; the review is refused
     * when the pull request has moved past it.
     *
     * @generated from field: string head_sha = 6;
     */
    headSha: string;
};
/**
 * Describes the message tank.editor.v1.SubmitReviewRequest.
 * Use `create(SubmitReviewRequestSchema)` to create a new message.
 */
export declare const SubmitReviewRequestSchema: GenMessage<SubmitReviewRequest>;
/**
 * @generated from message tank.editor.v1.SubmitReviewResponse
 */
export type SubmitReviewResponse = Message<"tank.editor.v1.SubmitReviewResponse"> & {
    /**
     * the review on the code host
     *
     * @generated from field: string url = 1;
     */
    url: string;
    /**
     * @generated from field: int32 comments_posted = 2;
     */
    commentsPosted: number;
};
/**
 * Describes the message tank.editor.v1.SubmitReviewResponse.
 * Use `create(SubmitReviewResponseSchema)` to create a new message.
 */
export declare const SubmitReviewResponseSchema: GenMessage<SubmitReviewResponse>;
/**
 * @generated from enum tank.editor.v1.ReviewVerdict
 */
export declare enum ReviewVerdict {
    /**
     * @generated from enum value: REVIEW_VERDICT_UNSPECIFIED = 0;
     */
    UNSPECIFIED = 0,
    /**
     * @generated from enum value: REVIEW_VERDICT_COMMENT = 1;
     */
    COMMENT = 1,
    /**
     * @generated from enum value: REVIEW_VERDICT_APPROVE = 2;
     */
    APPROVE = 2,
    /**
     * @generated from enum value: REVIEW_VERDICT_REQUEST_CHANGES = 3;
     */
    REQUEST_CHANGES = 3
}
/**
 * Describes the enum tank.editor.v1.ReviewVerdict.
 */
export declare const ReviewVerdictSchema: GenEnum<ReviewVerdict>;
/**
 * What a person carries from one editor to the next: their settings, their keybindings and the
 * extensions they installed. Held per person (not per workspace or device), so the Code tab on
 * the web, the phone and the desktop app opens the same way everywhere they sign in.
 *
 * @generated from service tank.editor.v1.EditorPrefsService
 */
export declare const EditorPrefsService: GenService<{
    /**
     * @generated from rpc tank.editor.v1.EditorPrefsService.GetEditorSettings
     */
    getEditorSettings: {
        methodKind: "unary";
        input: typeof GetEditorSettingsRequestSchema;
        output: typeof GetEditorSettingsResponseSchema;
    };
    /**
     * Replaces the person's settings and keybindings. Refused with FailedPrecondition when
     * expected_version is set and another device saved since, so two editors never silently
     * overwrite each other; the editor reads again and merges.
     *
     * @generated from rpc tank.editor.v1.EditorPrefsService.SaveEditorSettings
     */
    saveEditorSettings: {
        methodKind: "unary";
        input: typeof SaveEditorSettingsRequestSchema;
        output: typeof SaveEditorSettingsResponseSchema;
    };
    /**
     * Searches the Open VSX registry. Only extensions the web editor can run are offered: those
     * that contribute themes, grammars, snippets or language configuration, never code.
     *
     * @generated from rpc tank.editor.v1.EditorPrefsService.SearchExtensions
     */
    searchExtensions: {
        methodKind: "unary";
        input: typeof SearchExtensionsRequestSchema;
        output: typeof SearchExtensionsResponseSchema;
    };
    /**
     * @generated from rpc tank.editor.v1.EditorPrefsService.ListInstalledExtensions
     */
    listInstalledExtensions: {
        methodKind: "unary";
        input: typeof ListInstalledExtensionsRequestSchema;
        output: typeof ListInstalledExtensionsResponseSchema;
    };
    /**
     * Installs (or moves to another version of) an extension for this person. TANK fetches the
     * package from Open VSX, checks its signature and keeps only its declarative contributions.
     *
     * @generated from rpc tank.editor.v1.EditorPrefsService.InstallExtension
     */
    installExtension: {
        methodKind: "unary";
        input: typeof InstallExtensionRequestSchema;
        output: typeof InstallExtensionResponseSchema;
    };
    /**
     * @generated from rpc tank.editor.v1.EditorPrefsService.UninstallExtension
     */
    uninstallExtension: {
        methodKind: "unary";
        input: typeof UninstallExtensionRequestSchema;
        output: typeof UninstallExtensionResponseSchema;
    };
    /**
     * The contributed files of an installed extension (a theme's JSON, a TextMate grammar, a
     * snippets file), as the editor loads them.
     *
     * @generated from rpc tank.editor.v1.EditorPrefsService.GetExtensionContributions
     */
    getExtensionContributions: {
        methodKind: "unary";
        input: typeof GetExtensionContributionsRequestSchema;
        output: typeof GetExtensionContributionsResponseSchema;
    };
}>;
/**
 * A pull request reviewed from the Code tab, built for a phone: one hunk at a time, swiped
 * through, with a typed or spoken comment on any line.
 *
 * @generated from service tank.editor.v1.CodeReviewService
 */
export declare const CodeReviewService: GenService<{
    /**
     * The pull request's change cut into hunks, in reading order, each with what the person has
     * already said about it.
     *
     * @generated from rpc tank.editor.v1.CodeReviewService.ListReviewHunks
     */
    listReviewHunks: {
        methodKind: "unary";
        input: typeof ListReviewHunksRequestSchema;
        output: typeof ListReviewHunksResponseSchema;
    };
    /**
     * Marks a hunk looked at (swiped right) or wanting changes (swiped left).
     *
     * @generated from rpc tank.editor.v1.CodeReviewService.MarkHunk
     */
    markHunk: {
        methodKind: "unary";
        input: typeof MarkHunkRequestSchema;
        output: typeof MarkHunkResponseSchema;
    };
    /**
     * A comment on a line of a hunk. A spoken comment names its recording; TANK transcribes it
     * and keeps the recording beside the text.
     *
     * @generated from rpc tank.editor.v1.CodeReviewService.AddReviewComment
     */
    addReviewComment: {
        methodKind: "unary";
        input: typeof AddReviewCommentRequestSchema;
        output: typeof AddReviewCommentResponseSchema;
    };
    /**
     * Posts the person's review (approve, request changes or comment) with every comment they
     * left, on the pull request on the code host.
     *
     * @generated from rpc tank.editor.v1.CodeReviewService.SubmitReview
     */
    submitReview: {
        methodKind: "unary";
        input: typeof SubmitReviewRequestSchema;
        output: typeof SubmitReviewResponseSchema;
    };
}>;

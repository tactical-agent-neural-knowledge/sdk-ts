import type { GenFile, GenMessage, GenService } from "@bufbuild/protobuf/codegenv1";
import type { Timestamp } from "@bufbuild/protobuf/wkt";
import type { Attachment } from "../../ai/v1/ai_pb.js";
import type { Message } from "@bufbuild/protobuf";
/**
 * Describes the file tank/neural/v1/neural.proto.
 */
export declare const file_tank_neural_v1_neural: GenFile;
/**
 * An API key as its workspace sees it. The secret is shown once, when it is made.
 *
 * @generated from message tank.neural.v1.ApiKey
 */
export type ApiKey = Message<"tank.neural.v1.ApiKey"> & {
    /**
     * @generated from field: string id = 1;
     */
    id: string;
    /**
     * @generated from field: string name = 2;
     */
    name: string;
    /**
     * The key's last four characters, so a person can tell keys apart.
     *
     * @generated from field: string last4 = 3;
     */
    last4: string;
    /**
     * @generated from field: google.protobuf.Timestamp created_at = 4;
     */
    createdAt?: Timestamp;
    /**
     * Unset when the key has never been used.
     *
     * @generated from field: google.protobuf.Timestamp last_used_at = 5;
     */
    lastUsedAt?: Timestamp;
    /**
     * @generated from field: string created_by = 6;
     */
    createdBy: string;
    /**
     * Calls a minute this key may make. 0 = the default (60).
     *
     * @generated from field: int32 calls_per_minute = 7;
     */
    callsPerMinute: number;
};
/**
 * Describes the message tank.neural.v1.ApiKey.
 * Use `create(ApiKeySchema)` to create a new message.
 */
export declare const ApiKeySchema: GenMessage<ApiKey>;
/**
 * @generated from message tank.neural.v1.ListApiKeysRequest
 */
export type ListApiKeysRequest = Message<"tank.neural.v1.ListApiKeysRequest"> & {
    /**
     * @generated from field: string workspace_id = 1;
     */
    workspaceId: string;
};
/**
 * Describes the message tank.neural.v1.ListApiKeysRequest.
 * Use `create(ListApiKeysRequestSchema)` to create a new message.
 */
export declare const ListApiKeysRequestSchema: GenMessage<ListApiKeysRequest>;
/**
 * @generated from message tank.neural.v1.ListApiKeysResponse
 */
export type ListApiKeysResponse = Message<"tank.neural.v1.ListApiKeysResponse"> & {
    /**
     * @generated from field: repeated tank.neural.v1.ApiKey keys = 1;
     */
    keys: ApiKey[];
};
/**
 * Describes the message tank.neural.v1.ListApiKeysResponse.
 * Use `create(ListApiKeysResponseSchema)` to create a new message.
 */
export declare const ListApiKeysResponseSchema: GenMessage<ListApiKeysResponse>;
/**
 * @generated from message tank.neural.v1.CreateApiKeyRequest
 */
export type CreateApiKeyRequest = Message<"tank.neural.v1.CreateApiKeyRequest"> & {
    /**
     * @generated from field: string workspace_id = 1;
     */
    workspaceId: string;
    /**
     * @generated from field: string name = 2;
     */
    name: string;
    /**
     * Calls a minute the key may make; 0 = the default (60). For a caller that runs an agent loop.
     *
     * @generated from field: int32 calls_per_minute = 3;
     */
    callsPerMinute: number;
};
/**
 * Describes the message tank.neural.v1.CreateApiKeyRequest.
 * Use `create(CreateApiKeyRequestSchema)` to create a new message.
 */
export declare const CreateApiKeyRequestSchema: GenMessage<CreateApiKeyRequest>;
/**
 * @generated from message tank.neural.v1.CreateApiKeyResponse
 */
export type CreateApiKeyResponse = Message<"tank.neural.v1.CreateApiKeyResponse"> & {
    /**
     * @generated from field: tank.neural.v1.ApiKey key = 1;
     */
    key?: ApiKey;
    /**
     * The key itself, returned this once and never again. Empty when a run made the key.
     *
     * @generated from field: string secret = 2;
     */
    secret: string;
    /**
     * Set instead of secret when the tank agent made the key for the person who asked: the
     * secret is sealed for that person and copied by them, once, through RevealApiKey. It never
     * passes through the agent (the Lockbox rule).
     *
     * @generated from field: string reveal_id = 3;
     */
    revealId: string;
};
/**
 * Describes the message tank.neural.v1.CreateApiKeyResponse.
 * Use `create(CreateApiKeyResponseSchema)` to create a new message.
 */
export declare const CreateApiKeyResponseSchema: GenMessage<CreateApiKeyResponse>;
/**
 * The key an agent made, for the person who asked for it: only that person, signed in, and
 * only once; a reveal expires after a day.
 *
 * @generated from message tank.neural.v1.RevealApiKeyRequest
 */
export type RevealApiKeyRequest = Message<"tank.neural.v1.RevealApiKeyRequest"> & {
    /**
     * @generated from field: string reveal_id = 1;
     */
    revealId: string;
};
/**
 * Describes the message tank.neural.v1.RevealApiKeyRequest.
 * Use `create(RevealApiKeyRequestSchema)` to create a new message.
 */
export declare const RevealApiKeyRequestSchema: GenMessage<RevealApiKeyRequest>;
/**
 * @generated from message tank.neural.v1.RevealApiKeyResponse
 */
export type RevealApiKeyResponse = Message<"tank.neural.v1.RevealApiKeyResponse"> & {
    /**
     * @generated from field: string secret = 1;
     */
    secret: string;
};
/**
 * Describes the message tank.neural.v1.RevealApiKeyResponse.
 * Use `create(RevealApiKeyResponseSchema)` to create a new message.
 */
export declare const RevealApiKeyResponseSchema: GenMessage<RevealApiKeyResponse>;
/**
 * @generated from message tank.neural.v1.RevokeApiKeyRequest
 */
export type RevokeApiKeyRequest = Message<"tank.neural.v1.RevokeApiKeyRequest"> & {
    /**
     * @generated from field: string workspace_id = 1;
     */
    workspaceId: string;
    /**
     * @generated from field: string key_id = 2;
     */
    keyId: string;
};
/**
 * Describes the message tank.neural.v1.RevokeApiKeyRequest.
 * Use `create(RevokeApiKeyRequestSchema)` to create a new message.
 */
export declare const RevokeApiKeyRequestSchema: GenMessage<RevokeApiKeyRequest>;
/**
 * @generated from message tank.neural.v1.RevokeApiKeyResponse
 */
export type RevokeApiKeyResponse = Message<"tank.neural.v1.RevokeApiKeyResponse"> & {};
/**
 * Describes the message tank.neural.v1.RevokeApiKeyResponse.
 * Use `create(RevokeApiKeyResponseSchema)` to create a new message.
 */
export declare const RevokeApiKeyResponseSchema: GenMessage<RevokeApiKeyResponse>;
/**
 * One key's use on one day (UTC).
 *
 * @generated from message tank.neural.v1.UsageDay
 */
export type UsageDay = Message<"tank.neural.v1.UsageDay"> & {
    /**
     * 2026-11-03
     *
     * @generated from field: string day = 1;
     */
    day: string;
    /**
     * @generated from field: string key_id = 2;
     */
    keyId: string;
    /**
     * @generated from field: int64 requests = 3;
     */
    requests: bigint;
    /**
     * @generated from field: int64 input_tokens = 4;
     */
    inputTokens: bigint;
    /**
     * @generated from field: int64 output_tokens = 5;
     */
    outputTokens: bigint;
    /**
     * @generated from field: double charge_usd = 6;
     */
    chargeUsd: number;
    /**
     * empty = calls that named none
     *
     * @generated from field: string application = 7;
     */
    application: string;
    /**
     * What the calls were: "chat" (recorded calls included) or "embed". Embeddings count input
     * tokens only.
     *
     * @generated from field: string kind = 8;
     */
    kind: string;
};
/**
 * Describes the message tank.neural.v1.UsageDay.
 * Use `create(UsageDaySchema)` to create a new message.
 */
export declare const UsageDaySchema: GenMessage<UsageDay>;
/**
 * @generated from message tank.neural.v1.GetApiUsageRequest
 */
export type GetApiUsageRequest = Message<"tank.neural.v1.GetApiUsageRequest"> & {
    /**
     * @generated from field: string workspace_id = 1;
     */
    workspaceId: string;
};
/**
 * Describes the message tank.neural.v1.GetApiUsageRequest.
 * Use `create(GetApiUsageRequestSchema)` to create a new message.
 */
export declare const GetApiUsageRequestSchema: GenMessage<GetApiUsageRequest>;
/**
 * This month's use of the workspace's keys, by day and key, and the totals.
 *
 * @generated from message tank.neural.v1.GetApiUsageResponse
 */
export type GetApiUsageResponse = Message<"tank.neural.v1.GetApiUsageResponse"> & {
    /**
     * @generated from field: repeated tank.neural.v1.UsageDay days = 1;
     */
    days: UsageDay[];
    /**
     * @generated from field: int64 requests = 2;
     */
    requests: bigint;
    /**
     * @generated from field: int64 input_tokens = 3;
     */
    inputTokens: bigint;
    /**
     * @generated from field: int64 output_tokens = 4;
     */
    outputTokens: bigint;
    /**
     * @generated from field: double charge_usd = 5;
     */
    chargeUsd: number;
};
/**
 * Describes the message tank.neural.v1.GetApiUsageResponse.
 * Use `create(GetApiUsageResponseSchema)` to create a new message.
 */
export declare const GetApiUsageResponseSchema: GenMessage<GetApiUsageResponse>;
/**
 * One turn of a conversation the caller keeps.
 *
 * @generated from message tank.neural.v1.ChatMessage
 */
export type ChatMessage = Message<"tank.neural.v1.ChatMessage"> & {
    /**
     * "user", "assistant" or "tool" (the result of a tool call the assistant made).
     *
     * @generated from field: string role = 1;
     */
    role: string;
    /**
     * @generated from field: string text = 2;
     */
    text: string;
    /**
     * Pictures and text files travel as bytes; a video is uploaded first (FilesService
     * CreateUpload / CompleteUpload, with the same key) and named by file_id.
     *
     * @generated from field: repeated tank.ai.v1.Attachment attachments = 3;
     */
    attachments: Attachment[];
    /**
     * On an assistant turn: the tool calls it made, so the caller can send the history back.
     *
     * @generated from field: repeated tank.neural.v1.ToolCall tool_calls = 4;
     */
    toolCalls: ToolCall[];
    /**
     * On a "tool" turn: the id of the ToolCall this text is the result of.
     *
     * @generated from field: string tool_call_id = 5;
     */
    toolCallId: string;
};
/**
 * Describes the message tank.neural.v1.ChatMessage.
 * Use `create(ChatMessageSchema)` to create a new message.
 */
export declare const ChatMessageSchema: GenMessage<ChatMessage>;
/**
 * A tool the caller offers the model. The caller runs it; Neural only asks for it.
 *
 * @generated from message tank.neural.v1.ToolSpec
 */
export type ToolSpec = Message<"tank.neural.v1.ToolSpec"> & {
    /**
     * letters, digits, _ and -, at most 64
     *
     * @generated from field: string name = 1;
     */
    name: string;
    /**
     * @generated from field: string description = 2;
     */
    description: string;
    /**
     * A JSON Schema (an object) for the arguments, as JSON text.
     *
     * @generated from field: string input_schema = 3;
     */
    inputSchema: string;
};
/**
 * Describes the message tank.neural.v1.ToolSpec.
 * Use `create(ToolSpecSchema)` to create a new message.
 */
export declare const ToolSpecSchema: GenMessage<ToolSpec>;
/**
 * One call the model asks the caller to make.
 *
 * @generated from message tank.neural.v1.ToolCall
 */
export type ToolCall = Message<"tank.neural.v1.ToolCall"> & {
    /**
     * @generated from field: string id = 1;
     */
    id: string;
    /**
     * @generated from field: string name = 2;
     */
    name: string;
    /**
     * JSON text, valid against the tool's input_schema
     *
     * @generated from field: string arguments = 3;
     */
    arguments: string;
};
/**
 * Describes the message tank.neural.v1.ToolCall.
 * Use `create(ToolCallSchema)` to create a new message.
 */
export declare const ToolCallSchema: GenMessage<ToolCall>;
/**
 * @generated from message tank.neural.v1.ToolChoice
 */
export type ToolChoice = Message<"tank.neural.v1.ToolChoice"> & {
    /**
     * "auto" (default), "any" (some tool must be called), "none" or "tool" (the one named).
     *
     * @generated from field: string mode = 1;
     */
    mode: string;
    /**
     * @generated from field: string name = 2;
     */
    name: string;
};
/**
 * Describes the message tank.neural.v1.ToolChoice.
 * Use `create(ToolChoiceSchema)` to create a new message.
 */
export declare const ToolChoiceSchema: GenMessage<ToolChoice>;
/**
 * @generated from message tank.neural.v1.ChatRequest
 */
export type ChatRequest = Message<"tank.neural.v1.ChatRequest"> & {
    /**
     * Oldest first; the last is the caller's new message.
     *
     * @generated from field: repeated tank.neural.v1.ChatMessage messages = 1;
     */
    messages: ChatMessage[];
    /**
     * The caller's own instructions, after TANK's.
     *
     * @generated from field: string instructions = 2;
     */
    instructions: string;
    /**
     * Look the question up in TANK's own web index first, and cite what was used.
     *
     * @generated from field: bool look_up = 3;
     */
    lookUp: boolean;
    /**
     * The application this call comes from, for the caller's own bookkeeping: Spend shows what
     * each application cost. Optional; at most 64 characters, printable text.
     *
     * @generated from field: string application = 4;
     */
    application: string;
    /**
     * Tools the model may call. Their schemas count as input tokens.
     *
     * @generated from field: repeated tank.neural.v1.ToolSpec tools = 5;
     */
    tools: ToolSpec[];
    /**
     * @generated from field: tank.neural.v1.ToolChoice tool_choice = 6;
     */
    toolChoice?: ToolChoice;
    /**
     * At most this many output tokens; 0 = the server's own limit.
     *
     * @generated from field: int32 max_tokens = 7;
     */
    maxTokens: number;
    /**
     * 0 to 1; unset = the server's own.
     *
     * @generated from field: optional double temperature = 8;
     */
    temperature?: number;
    /**
     * @generated from field: repeated string stop_sequences = 9;
     */
    stopSequences: string[];
    /**
     * A JSON Schema the reply must follow, as JSON text; the reply is then one JSON object.
     *
     * @generated from field: string response_schema = 10;
     */
    responseSchema: string;
    /**
     * HTTP route only: false answers with one JSON object instead of a stream. Unset = stream.
     *
     * @generated from field: optional bool stream = 11;
     */
    stream?: boolean;
};
/**
 * Describes the message tank.neural.v1.ChatRequest.
 * Use `create(ChatRequestSchema)` to create a new message.
 */
export declare const ChatRequestSchema: GenMessage<ChatRequest>;
/**
 * @generated from message tank.neural.v1.ChatDone
 */
export type ChatDone = Message<"tank.neural.v1.ChatDone"> & {
    /**
     * the reply's id, as it appears in usage
     *
     * @generated from field: string id = 1;
     */
    id: string;
    /**
     * "end_turn", "tool_use" (the reply is tool calls to run), "max_tokens" or "stop_sequence".
     *
     * @generated from field: string stop_reason = 2;
     */
    stopReason: string;
    /**
     * @generated from field: int32 input_tokens = 3;
     */
    inputTokens: number;
    /**
     * @generated from field: int32 output_tokens = 4;
     */
    outputTokens: number;
    /**
     * @generated from field: double charge_usd = 5;
     */
    chargeUsd: number;
};
/**
 * Describes the message tank.neural.v1.ChatDone.
 * Use `create(ChatDoneSchema)` to create a new message.
 */
export declare const ChatDoneSchema: GenMessage<ChatDone>;
/**
 * @generated from message tank.neural.v1.ChatResponse
 */
export type ChatResponse = Message<"tank.neural.v1.ChatResponse"> & {
    /**
     * @generated from oneof tank.neural.v1.ChatResponse.event
     */
    event: {
        /**
         * the next piece of the reply's text
         *
         * @generated from field: string delta = 1;
         */
        value: string;
        case: "delta";
    } | {
        /**
         * last
         *
         * @generated from field: tank.neural.v1.ChatDone done = 2;
         */
        value: ChatDone;
        case: "done";
    } | {
        /**
         * the model asks for a tool; done follows with stop_reason "tool_use"
         *
         * @generated from field: tank.neural.v1.ToolCall tool_call = 3;
         */
        value: ToolCall;
        case: "toolCall";
    } | {
        case: undefined;
        value?: undefined;
    };
};
/**
 * Describes the message tank.neural.v1.ChatResponse.
 * Use `create(ChatResponseSchema)` to create a new message.
 */
export declare const ChatResponseSchema: GenMessage<ChatResponse>;
/**
 * The whole reply when a call asked for stream: false (HTTP route only).
 *
 * @generated from message tank.neural.v1.ChatResult
 */
export type ChatResult = Message<"tank.neural.v1.ChatResult"> & {
    /**
     * @generated from field: string text = 1;
     */
    text: string;
    /**
     * @generated from field: repeated tank.neural.v1.ToolCall tool_calls = 2;
     */
    toolCalls: ToolCall[];
    /**
     * @generated from field: tank.neural.v1.ChatDone done = 3;
     */
    done?: ChatDone;
};
/**
 * Describes the message tank.neural.v1.ChatResult.
 * Use `create(ChatResultSchema)` to create a new message.
 */
export declare const ChatResultSchema: GenMessage<ChatResult>;
/**
 * Embeddings (Robby, 2026-12-17): vectors for a caller's own search, from Amazon Titan Text
 * Embeddings v2 on Bedrock, the one exception to TANK's own models. Callers name it
 * "neural-embed-1". Vectors are normalized, so cosine and dot product rank the same. Charged on
 * input tokens only, under the key and the application, and stopped at the monthly cap.
 * Changing the model behind a name means every caller embeds its corpus again, so a new model
 * gets a new name.
 *
 * @generated from message tank.neural.v1.EmbedRequest
 */
export type EmbedRequest = Message<"tank.neural.v1.EmbedRequest"> & {
    /**
     * 1 to 96 texts, each at most 20000 characters. Empty texts are refused.
     *
     * @generated from field: repeated string inputs = 1;
     */
    inputs: string[];
    /**
     * "neural-embed-1" (default when empty).
     *
     * @generated from field: string model = 2;
     */
    model: string;
    /**
     * 256, 512 or 1024; 0 = 1024.
     *
     * @generated from field: int32 dimensions = 3;
     */
    dimensions: number;
    /**
     * "document" (default) for what is stored, "query" for what is searched with.
     *
     * @generated from field: string input_type = 4;
     */
    inputType: string;
    /**
     * As in ChatRequest: for the caller's own bookkeeping, at most 64 characters.
     *
     * @generated from field: string application = 5;
     */
    application: string;
};
/**
 * Describes the message tank.neural.v1.EmbedRequest.
 * Use `create(EmbedRequestSchema)` to create a new message.
 */
export declare const EmbedRequestSchema: GenMessage<EmbedRequest>;
/**
 * One input's vector.
 *
 * @generated from message tank.neural.v1.Embedding
 */
export type Embedding = Message<"tank.neural.v1.Embedding"> & {
    /**
     * the input's position in EmbedRequest.inputs
     *
     * @generated from field: int32 index = 1;
     */
    index: number;
    /**
     * @generated from field: repeated float values = 2;
     */
    values: number[];
};
/**
 * Describes the message tank.neural.v1.Embedding.
 * Use `create(EmbeddingSchema)` to create a new message.
 */
export declare const EmbeddingSchema: GenMessage<Embedding>;
/**
 * @generated from message tank.neural.v1.EmbedResponse
 */
export type EmbedResponse = Message<"tank.neural.v1.EmbedResponse"> & {
    /**
     * One per input, in the order of inputs.
     *
     * @generated from field: repeated tank.neural.v1.Embedding data = 1;
     */
    data: Embedding[];
    /**
     * @generated from field: string model = 2;
     */
    model: string;
    /**
     * @generated from field: int32 input_tokens = 3;
     */
    inputTokens: number;
    /**
     * @generated from field: double charge_usd = 4;
     */
    chargeUsd: number;
};
/**
 * Describes the message tank.neural.v1.EmbedResponse.
 * Use `create(EmbedResponseSchema)` to create a new message.
 */
export declare const EmbedResponseSchema: GenMessage<EmbedResponse>;
/**
 * A recorded call (Robby, 2026-12-10): a voice or video call a developer's own project already
 * records, uploaded with the same key (FilesService CreateUpload / CompleteUpload) and named by
 * file_id. TANK's own hearing model writes it out, and Neural writes a summary and the todos the
 * people in it agreed to. Hearing up to three hours takes minutes, so StartCall answers at once
 * and GetCall is asked until the call is "done" or "failed". Every stage is charged to the
 * workspace at the Neural API's rate: the transcript as input tokens, and the summary and todos
 * by their tokens, each recorded under the key and the application.
 *
 * @generated from message tank.neural.v1.StartCallRequest
 */
export type StartCallRequest = Message<"tank.neural.v1.StartCallRequest"> & {
    /**
     * An uploaded audio or video file: mp3, m4a, wav, ogg, webm or mp4, up to 150 MB and 3 hours.
     *
     * @generated from field: string file_id = 1;
     */
    fileId: string;
    /**
     * A hint for the hearing model ("en", "es"); empty = it works it out.
     *
     * @generated from field: string language = 2;
     */
    language: string;
    /**
     * As on ChatRequest: Spend shows what each application cost. At most 64 characters.
     *
     * @generated from field: string application = 3;
     */
    application: string;
    /**
     * What the call was about, the names of the people in it: read with the transcript. Optional.
     *
     * @generated from field: string instructions = 4;
     */
    instructions: string;
    /**
     * Only the transcript: no summary and no todos are written (and none are charged).
     *
     * @generated from field: bool transcript_only = 5;
     */
    transcriptOnly: boolean;
    /**
     * Moments (Robby, 2026-12-11): what to pull out of the recording, as the developer names it.
     * A goal or a foul in a game's commentary, a claim or a sponsor read in a podcast, a headline
     * in a newscast, a decision in a meeting, an identity check or a refund offered in a support
     * call. Each comes back in Call.moments at the second it was said, quoted from the transcript;
     * a kind with none (a support call where nobody checked identity) is simply not there. At most
     * 20 kinds; empty = none.
     *
     * @generated from field: repeated tank.neural.v1.CallMomentKind moments = 6;
     */
    moments: CallMomentKind[];
    /**
     * No todos are written (and none are charged): for a recording nobody agrees anything in.
     *
     * @generated from field: bool skip_todos = 7;
     */
    skipTodos: boolean;
};
/**
 * Describes the message tank.neural.v1.StartCallRequest.
 * Use `create(StartCallRequestSchema)` to create a new message.
 */
export declare const StartCallRequestSchema: GenMessage<StartCallRequest>;
/**
 * One kind of moment to pull out of a recording.
 *
 * @generated from message tank.neural.v1.CallMomentKind
 */
export type CallMomentKind = Message<"tank.neural.v1.CallMomentKind"> & {
    /**
     * How each moment of this kind is named in Call.moments: lower case letters, digits and "_",
     * at most 40 ("goal", "guest_claim", "headline").
     *
     * @generated from field: string name = 1;
     */
    name: string;
    /**
     * What counts as one, in a sentence for the model ("a goal scored by either team, including
     * own goals"). At most 300 characters.
     *
     * @generated from field: string description = 2;
     */
    description: string;
    /**
     * What to fill in for each moment, named as name is ("team", "player", "score", "minute"). At
     * most 12. A field the recording does not say is left out of CallMoment.fields.
     *
     * @generated from field: repeated string fields = 3;
     */
    fields: string[];
};
/**
 * Describes the message tank.neural.v1.CallMomentKind.
 * Use `create(CallMomentKindSchema)` to create a new message.
 */
export declare const CallMomentKindSchema: GenMessage<CallMomentKind>;
/**
 * One moment pulled out of a recording.
 *
 * @generated from message tank.neural.v1.CallMoment
 */
export type CallMoment = Message<"tank.neural.v1.CallMoment"> & {
    /**
     * The CallMomentKind's name.
     *
     * @generated from field: string kind = 1;
     */
    kind: string;
    /**
     * The moment in a few words ("Saka scores, Arsenal lead 2-1").
     *
     * @generated from field: string text = 2;
     */
    text: string;
    /**
     * The second of the recording the quote begins in.
     *
     * @generated from field: double at_seconds = 3;
     */
    atSeconds: number;
    /**
     * The kind's fields the recording says, by name.
     *
     * @generated from field: map<string, string> fields = 4;
     */
    fields: {
        [key: string]: string;
    };
    /**
     * Copied word for word from the transcript: a moment without one is dropped.
     *
     * @generated from field: string quote = 5;
     */
    quote: string;
    /**
     * Said as a guess, a rumour or a maybe ("that looks like it might be offside") rather than as
     * what happened.
     *
     * @generated from field: bool hedged = 6;
     */
    hedged: boolean;
};
/**
 * Describes the message tank.neural.v1.CallMoment.
 * Use `create(CallMomentSchema)` to create a new message.
 */
export declare const CallMomentSchema: GenMessage<CallMoment>;
/**
 * @generated from message tank.neural.v1.StartCallResponse
 */
export type StartCallResponse = Message<"tank.neural.v1.StartCallResponse"> & {
    /**
     * @generated from field: tank.neural.v1.Call call = 1;
     */
    call?: Call;
};
/**
 * Describes the message tank.neural.v1.StartCallResponse.
 * Use `create(StartCallResponseSchema)` to create a new message.
 */
export declare const StartCallResponseSchema: GenMessage<StartCallResponse>;
/**
 * @generated from message tank.neural.v1.GetCallRequest
 */
export type GetCallRequest = Message<"tank.neural.v1.GetCallRequest"> & {
    /**
     * @generated from field: string call_id = 1;
     */
    callId: string;
};
/**
 * Describes the message tank.neural.v1.GetCallRequest.
 * Use `create(GetCallRequestSchema)` to create a new message.
 */
export declare const GetCallRequestSchema: GenMessage<GetCallRequest>;
/**
 * @generated from message tank.neural.v1.GetCallResponse
 */
export type GetCallResponse = Message<"tank.neural.v1.GetCallResponse"> & {
    /**
     * @generated from field: tank.neural.v1.Call call = 1;
     */
    call?: Call;
};
/**
 * Describes the message tank.neural.v1.GetCallResponse.
 * Use `create(GetCallResponseSchema)` to create a new message.
 */
export declare const GetCallResponseSchema: GenMessage<GetCallResponse>;
/**
 * One stretch of the call and what was said in it.
 *
 * @generated from message tank.neural.v1.CallSegment
 */
export type CallSegment = Message<"tank.neural.v1.CallSegment"> & {
    /**
     * @generated from field: double start_seconds = 1;
     */
    startSeconds: number;
    /**
     * @generated from field: double end_seconds = 2;
     */
    endSeconds: number;
    /**
     * @generated from field: string text = 3;
     */
    text: string;
};
/**
 * Describes the message tank.neural.v1.CallSegment.
 * Use `create(CallSegmentSchema)` to create a new message.
 */
export declare const CallSegmentSchema: GenMessage<CallSegment>;
/**
 * One thing somebody in the call agreed to do.
 *
 * @generated from message tank.neural.v1.CallTodo
 */
export type CallTodo = Message<"tank.neural.v1.CallTodo"> & {
    /**
     * @generated from field: string text = 1;
     */
    text: string;
    /**
     * Who agreed to it, as the call names them; empty when it does not say.
     *
     * @generated from field: string owner = 2;
     */
    owner: string;
    /**
     * When it is due, as the call says it ("Friday", "by the 12th"); empty when it does not say.
     *
     * @generated from field: string due = 3;
     */
    due: string;
    /**
     * Copied word for word from the transcript: a todo without one is dropped.
     *
     * @generated from field: string quote = 4;
     */
    quote: string;
};
/**
 * Describes the message tank.neural.v1.CallTodo.
 * Use `create(CallTodoSchema)` to create a new message.
 */
export declare const CallTodoSchema: GenMessage<CallTodo>;
/**
 * @generated from message tank.neural.v1.Call
 */
export type Call = Message<"tank.neural.v1.Call"> & {
    /**
     * @generated from field: string id = 1;
     */
    id: string;
    /**
     * "hearing", "summarizing", "done" or "failed".
     *
     * @generated from field: string status = 2;
     */
    status: string;
    /**
     * Why it failed, in a sentence for the developer; set only when status is "failed".
     *
     * @generated from field: string error = 3;
     */
    error: string;
    /**
     * @generated from field: string file_id = 4;
     */
    fileId: string;
    /**
     * @generated from field: string application = 5;
     */
    application: string;
    /**
     * @generated from field: double duration_seconds = 6;
     */
    durationSeconds: number;
    /**
     * The whole transcript, then the same words in timed pieces.
     *
     * @generated from field: string transcript = 7;
     */
    transcript: string;
    /**
     * @generated from field: repeated tank.neural.v1.CallSegment segments = 8;
     */
    segments: CallSegment[];
    /**
     * A few lines on what was discussed and agreed.
     *
     * @generated from field: string summary = 9;
     */
    summary: string;
    /**
     * @generated from field: repeated tank.neural.v1.CallTodo todos = 10;
     */
    todos: CallTodo[];
    /**
     * What the call has cost so far, every stage together.
     *
     * @generated from field: int32 input_tokens = 11;
     */
    inputTokens: number;
    /**
     * @generated from field: int32 output_tokens = 12;
     */
    outputTokens: number;
    /**
     * @generated from field: double charge_usd = 13;
     */
    chargeUsd: number;
    /**
     * @generated from field: google.protobuf.Timestamp created_at = 14;
     */
    createdAt?: Timestamp;
    /**
     * Unset until the call is done or failed.
     *
     * @generated from field: google.protobuf.Timestamp finished_at = 15;
     */
    finishedAt?: Timestamp;
    /**
     * The moments StartCallRequest.moments asked for, in the order they were said.
     *
     * @generated from field: repeated tank.neural.v1.CallMoment moments = 16;
     */
    moments: CallMoment[];
};
/**
 * Describes the message tank.neural.v1.Call.
 * Use `create(CallSchema)` to create a new message.
 */
export declare const CallSchema: GenMessage<Call>;
/**
 * Managing keys: a workspace's owners and admins, signed in, or a run of the tank agent whose
 * requester is one (checked at every call).
 *
 * @generated from service tank.neural.v1.NeuralKeyService
 */
export declare const NeuralKeyService: GenService<{
    /**
     * @generated from rpc tank.neural.v1.NeuralKeyService.ListApiKeys
     */
    listApiKeys: {
        methodKind: "unary";
        input: typeof ListApiKeysRequestSchema;
        output: typeof ListApiKeysResponseSchema;
    };
    /**
     * @generated from rpc tank.neural.v1.NeuralKeyService.CreateApiKey
     */
    createApiKey: {
        methodKind: "unary";
        input: typeof CreateApiKeyRequestSchema;
        output: typeof CreateApiKeyResponseSchema;
    };
    /**
     * @generated from rpc tank.neural.v1.NeuralKeyService.RevokeApiKey
     */
    revokeApiKey: {
        methodKind: "unary";
        input: typeof RevokeApiKeyRequestSchema;
        output: typeof RevokeApiKeyResponseSchema;
    };
    /**
     * @generated from rpc tank.neural.v1.NeuralKeyService.GetApiUsage
     */
    getApiUsage: {
        methodKind: "unary";
        input: typeof GetApiUsageRequestSchema;
        output: typeof GetApiUsageResponseSchema;
    };
    /**
     * @generated from rpc tank.neural.v1.NeuralKeyService.RevealApiKey
     */
    revealApiKey: {
        methodKind: "unary";
        input: typeof RevealApiKeyRequestSchema;
        output: typeof RevealApiKeyResponseSchema;
    };
}>;
/**
 * Called with an API key: "Authorization: Bearer <key>".
 *
 * @generated from service tank.neural.v1.NeuralService
 */
export declare const NeuralService: GenService<{
    /**
     * @generated from rpc tank.neural.v1.NeuralService.Chat
     */
    chat: {
        methodKind: "server_streaming";
        input: typeof ChatRequestSchema;
        output: typeof ChatResponseSchema;
    };
    /**
     * A recorded call: its transcript, a summary and todos (StartCall, then GetCall until done).
     *
     * @generated from rpc tank.neural.v1.NeuralService.StartCall
     */
    startCall: {
        methodKind: "unary";
        input: typeof StartCallRequestSchema;
        output: typeof StartCallResponseSchema;
    };
    /**
     * @generated from rpc tank.neural.v1.NeuralService.GetCall
     */
    getCall: {
        methodKind: "unary";
        input: typeof GetCallRequestSchema;
        output: typeof GetCallResponseSchema;
    };
    /**
     * Needs a key with the neural:embed scope. Also served as POST /neural/v1/embeddings in
     * OpenAI's request and response shape.
     *
     * @generated from rpc tank.neural.v1.NeuralService.Embed
     */
    embed: {
        methodKind: "unary";
        input: typeof EmbedRequestSchema;
        output: typeof EmbedResponseSchema;
    };
}>;

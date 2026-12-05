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
}>;

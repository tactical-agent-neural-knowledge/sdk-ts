import type { GenFile, GenMessage, GenService } from "@bufbuild/protobuf/codegenv1";
import type { Timestamp } from "@bufbuild/protobuf/wkt";
import type { Message } from "@bufbuild/protobuf";
/**
 * Describes the file tank/assets/v1/people.proto.
 */
export declare const file_tank_assets_v1_people: GenFile;
/**
 * What a person agreed to, in one workspace.
 *
 * @generated from message tank.assets.v1.PeopleConsent
 */
export type PeopleConsent = Message<"tank.assets.v1.PeopleConsent"> & {
    /**
     * @generated from field: string workspace_id = 1;
     */
    workspaceId: string;
    /**
     * @generated from field: string user_id = 2;
     */
    userId: string;
    /**
     * face | voice
     *
     * @generated from field: string kind = 3;
     */
    kind: string;
    /**
     * The words they agreed to, exactly as shown (CONSENT_STATEMENT_* on the server).
     *
     * @generated from field: string statement = 4;
     */
    statement: string;
    /**
     * @generated from field: string statement_version = 5;
     */
    statementVersion: string;
    /**
     * @generated from field: google.protobuf.Timestamp granted_at = 6;
     */
    grantedAt?: Timestamp;
    /**
     * enrolling | ready | failed
     *
     * @generated from field: string state = 7;
     */
    state: string;
    /**
     * @generated from field: string error = 8;
     */
    error: string;
    /**
     * Faces: how many reference photos are held. Voices: seconds of sample held.
     *
     * @generated from field: int32 samples = 9;
     */
    samples: number;
};
/**
 * Describes the message tank.assets.v1.PeopleConsent.
 * Use `create(PeopleConsentSchema)` to create a new message.
 */
export declare const PeopleConsentSchema: GenMessage<PeopleConsent>;
/**
 * @generated from message tank.assets.v1.GetMyConsentRequest
 */
export type GetMyConsentRequest = Message<"tank.assets.v1.GetMyConsentRequest"> & {
    /**
     * @generated from field: string workspace_id = 1;
     */
    workspaceId: string;
};
/**
 * Describes the message tank.assets.v1.GetMyConsentRequest.
 * Use `create(GetMyConsentRequestSchema)` to create a new message.
 */
export declare const GetMyConsentRequestSchema: GenMessage<GetMyConsentRequest>;
/**
 * @generated from message tank.assets.v1.GetMyConsentResponse
 */
export type GetMyConsentResponse = Message<"tank.assets.v1.GetMyConsentResponse"> & {
    /**
     * Only kinds the person agreed to and has not withdrawn.
     *
     * @generated from field: repeated tank.assets.v1.PeopleConsent consents = 1;
     */
    consents: PeopleConsent[];
    /**
     * The statements to show before agreeing.
     *
     * @generated from field: string face_statement = 2;
     */
    faceStatement: string;
    /**
     * @generated from field: string voice_statement = 3;
     */
    voiceStatement: string;
    /**
     * @generated from field: string statement_version = 4;
     */
    statementVersion: string;
};
/**
 * Describes the message tank.assets.v1.GetMyConsentResponse.
 * Use `create(GetMyConsentResponseSchema)` to create a new message.
 */
export declare const GetMyConsentResponseSchema: GenMessage<GetMyConsentResponse>;
/**
 * Agree for yourself, with the photos of your own face (one to five, files.v1 file ids).
 *
 * @generated from message tank.assets.v1.EnrollMyFaceRequest
 */
export type EnrollMyFaceRequest = Message<"tank.assets.v1.EnrollMyFaceRequest"> & {
    /**
     * @generated from field: string workspace_id = 1;
     */
    workspaceId: string;
    /**
     * @generated from field: repeated string file_ids = 2;
     */
    fileIds: string[];
    /**
     * Must equal the statement version the person was shown.
     *
     * @generated from field: string statement_version = 3;
     */
    statementVersion: string;
};
/**
 * Describes the message tank.assets.v1.EnrollMyFaceRequest.
 * Use `create(EnrollMyFaceRequestSchema)` to create a new message.
 */
export declare const EnrollMyFaceRequestSchema: GenMessage<EnrollMyFaceRequest>;
/**
 * @generated from message tank.assets.v1.EnrollMyFaceResponse
 */
export type EnrollMyFaceResponse = Message<"tank.assets.v1.EnrollMyFaceResponse"> & {
    /**
     * @generated from field: tank.assets.v1.PeopleConsent consent = 1;
     */
    consent?: PeopleConsent;
};
/**
 * Describes the message tank.assets.v1.EnrollMyFaceResponse.
 * Use `create(EnrollMyFaceResponseSchema)` to create a new message.
 */
export declare const EnrollMyFaceResponseSchema: GenMessage<EnrollMyFaceResponse>;
/**
 * Agree for yourself with a recording of you reading the voice statement aloud (a files.v1
 * audio or video file). The server checks the recording says the statement before keeping it.
 *
 * @generated from message tank.assets.v1.EnrollMyVoiceRequest
 */
export type EnrollMyVoiceRequest = Message<"tank.assets.v1.EnrollMyVoiceRequest"> & {
    /**
     * @generated from field: string workspace_id = 1;
     */
    workspaceId: string;
    /**
     * @generated from field: string file_id = 2;
     */
    fileId: string;
    /**
     * @generated from field: string statement_version = 3;
     */
    statementVersion: string;
};
/**
 * Describes the message tank.assets.v1.EnrollMyVoiceRequest.
 * Use `create(EnrollMyVoiceRequestSchema)` to create a new message.
 */
export declare const EnrollMyVoiceRequestSchema: GenMessage<EnrollMyVoiceRequest>;
/**
 * @generated from message tank.assets.v1.EnrollMyVoiceResponse
 */
export type EnrollMyVoiceResponse = Message<"tank.assets.v1.EnrollMyVoiceResponse"> & {
    /**
     * @generated from field: tank.assets.v1.PeopleConsent consent = 1;
     */
    consent?: PeopleConsent;
};
/**
 * Describes the message tank.assets.v1.EnrollMyVoiceResponse.
 * Use `create(EnrollMyVoiceResponseSchema)` to create a new message.
 */
export declare const EnrollMyVoiceResponseSchema: GenMessage<EnrollMyVoiceResponse>;
/**
 * Take it back: the face or voice sample and every match made from it are deleted.
 *
 * @generated from message tank.assets.v1.WithdrawConsentRequest
 */
export type WithdrawConsentRequest = Message<"tank.assets.v1.WithdrawConsentRequest"> & {
    /**
     * @generated from field: string workspace_id = 1;
     */
    workspaceId: string;
    /**
     * face | voice
     *
     * @generated from field: string kind = 2;
     */
    kind: string;
};
/**
 * Describes the message tank.assets.v1.WithdrawConsentRequest.
 * Use `create(WithdrawConsentRequestSchema)` to create a new message.
 */
export declare const WithdrawConsentRequestSchema: GenMessage<WithdrawConsentRequest>;
/**
 * @generated from message tank.assets.v1.WithdrawConsentResponse
 */
export type WithdrawConsentResponse = Message<"tank.assets.v1.WithdrawConsentResponse"> & {};
/**
 * Describes the message tank.assets.v1.WithdrawConsentResponse.
 * Use `create(WithdrawConsentResponseSchema)` to create a new message.
 */
export declare const WithdrawConsentResponseSchema: GenMessage<WithdrawConsentResponse>;
/**
 * Members who have opted in, so "find Dana" and "in Dana's voice" can only name them.
 *
 * @generated from message tank.assets.v1.ListConsentingPeopleRequest
 */
export type ListConsentingPeopleRequest = Message<"tank.assets.v1.ListConsentingPeopleRequest"> & {
    /**
     * @generated from field: string workspace_id = 1;
     */
    workspaceId: string;
    /**
     * face | voice
     *
     * @generated from field: string kind = 2;
     */
    kind: string;
};
/**
 * Describes the message tank.assets.v1.ListConsentingPeopleRequest.
 * Use `create(ListConsentingPeopleRequestSchema)` to create a new message.
 */
export declare const ListConsentingPeopleRequestSchema: GenMessage<ListConsentingPeopleRequest>;
/**
 * @generated from message tank.assets.v1.ConsentingPerson
 */
export type ConsentingPerson = Message<"tank.assets.v1.ConsentingPerson"> & {
    /**
     * @generated from field: string user_id = 1;
     */
    userId: string;
    /**
     * @generated from field: string display_name = 2;
     */
    displayName: string;
    /**
     * @generated from field: string avatar_url = 3;
     */
    avatarUrl: string;
};
/**
 * Describes the message tank.assets.v1.ConsentingPerson.
 * Use `create(ConsentingPersonSchema)` to create a new message.
 */
export declare const ConsentingPersonSchema: GenMessage<ConsentingPerson>;
/**
 * @generated from message tank.assets.v1.ListConsentingPeopleResponse
 */
export type ListConsentingPeopleResponse = Message<"tank.assets.v1.ListConsentingPeopleResponse"> & {
    /**
     * @generated from field: repeated tank.assets.v1.ConsentingPerson people = 1;
     */
    people: ConsentingPerson[];
};
/**
 * Describes the message tank.assets.v1.ListConsentingPeopleResponse.
 * Use `create(ListConsentingPeopleResponseSchema)` to create a new message.
 */
export declare const ListConsentingPeopleResponseSchema: GenMessage<ListConsentingPeopleResponse>;
/**
 * One stretch of an asset where an opted-in person is on screen.
 *
 * @generated from message tank.assets.v1.PersonAppearance
 */
export type PersonAppearance = Message<"tank.assets.v1.PersonAppearance"> & {
    /**
     * @generated from field: string asset_id = 1;
     */
    assetId: string;
    /**
     * @generated from field: string user_id = 2;
     */
    userId: string;
    /**
     * @generated from field: string display_name = 3;
     */
    displayName: string;
    /**
     * @generated from field: int64 start_ms = 4;
     */
    startMs: bigint;
    /**
     * @generated from field: int64 end_ms = 5;
     */
    endMs: bigint;
    /**
     * 0 to 100.
     *
     * @generated from field: float confidence = 6;
     */
    confidence: number;
    /**
     * @generated from field: string asset_title = 7;
     */
    assetTitle: string;
    /**
     * @generated from field: string poster_url = 8;
     */
    posterUrl: string;
};
/**
 * Describes the message tank.assets.v1.PersonAppearance.
 * Use `create(PersonAppearanceSchema)` to create a new message.
 */
export declare const PersonAppearanceSchema: GenMessage<PersonAppearance>;
/**
 * Look for opted-in people in a video or picture. Runs in the background.
 *
 * @generated from message tank.assets.v1.ScanAssetForPeopleRequest
 */
export type ScanAssetForPeopleRequest = Message<"tank.assets.v1.ScanAssetForPeopleRequest"> & {
    /**
     * @generated from field: string asset_id = 1;
     */
    assetId: string;
};
/**
 * Describes the message tank.assets.v1.ScanAssetForPeopleRequest.
 * Use `create(ScanAssetForPeopleRequestSchema)` to create a new message.
 */
export declare const ScanAssetForPeopleRequestSchema: GenMessage<ScanAssetForPeopleRequest>;
/**
 * @generated from message tank.assets.v1.ScanAssetForPeopleResponse
 */
export type ScanAssetForPeopleResponse = Message<"tank.assets.v1.ScanAssetForPeopleResponse"> & {
    /**
     * queued | running | done | failed
     *
     * @generated from field: string state = 1;
     */
    state: string;
};
/**
 * Describes the message tank.assets.v1.ScanAssetForPeopleResponse.
 * Use `create(ScanAssetForPeopleResponseSchema)` to create a new message.
 */
export declare const ScanAssetForPeopleResponseSchema: GenMessage<ScanAssetForPeopleResponse>;
/**
 * @generated from message tank.assets.v1.ListPeopleInAssetRequest
 */
export type ListPeopleInAssetRequest = Message<"tank.assets.v1.ListPeopleInAssetRequest"> & {
    /**
     * @generated from field: string asset_id = 1;
     */
    assetId: string;
};
/**
 * Describes the message tank.assets.v1.ListPeopleInAssetRequest.
 * Use `create(ListPeopleInAssetRequestSchema)` to create a new message.
 */
export declare const ListPeopleInAssetRequestSchema: GenMessage<ListPeopleInAssetRequest>;
/**
 * @generated from message tank.assets.v1.ListPeopleInAssetResponse
 */
export type ListPeopleInAssetResponse = Message<"tank.assets.v1.ListPeopleInAssetResponse"> & {
    /**
     * queued | running | done | failed | never
     *
     * @generated from field: string scan_state = 1;
     */
    scanState: string;
    /**
     * @generated from field: string scan_error = 2;
     */
    scanError: string;
    /**
     * @generated from field: repeated tank.assets.v1.PersonAppearance appearances = 3;
     */
    appearances: PersonAppearance[];
};
/**
 * Describes the message tank.assets.v1.ListPeopleInAssetResponse.
 * Use `create(ListPeopleInAssetResponseSchema)` to create a new message.
 */
export declare const ListPeopleInAssetResponseSchema: GenMessage<ListPeopleInAssetResponse>;
/**
 * "Show me every clip with Dana": only a person who opted in can be found.
 *
 * @generated from message tank.assets.v1.FindPersonRequest
 */
export type FindPersonRequest = Message<"tank.assets.v1.FindPersonRequest"> & {
    /**
     * @generated from field: string workspace_id = 1;
     */
    workspaceId: string;
    /**
     * @generated from field: string user_id = 2;
     */
    userId: string;
    /**
     * @generated from field: string channel_id = 3;
     */
    channelId: string;
    /**
     * @generated from field: int32 limit = 4;
     */
    limit: number;
};
/**
 * Describes the message tank.assets.v1.FindPersonRequest.
 * Use `create(FindPersonRequestSchema)` to create a new message.
 */
export declare const FindPersonRequestSchema: GenMessage<FindPersonRequest>;
/**
 * @generated from message tank.assets.v1.FindPersonResponse
 */
export type FindPersonResponse = Message<"tank.assets.v1.FindPersonResponse"> & {
    /**
     * @generated from field: repeated tank.assets.v1.PersonAppearance appearances = 1;
     */
    appearances: PersonAppearance[];
};
/**
 * Describes the message tank.assets.v1.FindPersonResponse.
 * Use `create(FindPersonResponseSchema)` to create a new message.
 */
export declare const FindPersonResponseSchema: GenMessage<FindPersonResponse>;
/**
 * @generated from message tank.assets.v1.Voice
 */
export type Voice = Message<"tank.assets.v1.Voice"> & {
    /**
     * @generated from field: string id = 1;
     */
    id: string;
    /**
     * @generated from field: string name = 2;
     */
    name: string;
    /**
     * stock | person
     *
     * @generated from field: string kind = 3;
     */
    kind: string;
    /**
     * For stock voices: the language and accent, e.g. en-US.
     *
     * @generated from field: string language = 4;
     */
    language: string;
    /**
     * female | male | neutral; empty for a person.
     *
     * @generated from field: string gender = 5;
     */
    gender: string;
    /**
     * For a person's own voice.
     *
     * @generated from field: string user_id = 6;
     */
    userId: string;
};
/**
 * Describes the message tank.assets.v1.Voice.
 * Use `create(VoiceSchema)` to create a new message.
 */
export declare const VoiceSchema: GenMessage<Voice>;
/**
 * @generated from message tank.assets.v1.ListVoicesRequest
 */
export type ListVoicesRequest = Message<"tank.assets.v1.ListVoicesRequest"> & {
    /**
     * @generated from field: string workspace_id = 1;
     */
    workspaceId: string;
};
/**
 * Describes the message tank.assets.v1.ListVoicesRequest.
 * Use `create(ListVoicesRequestSchema)` to create a new message.
 */
export declare const ListVoicesRequestSchema: GenMessage<ListVoicesRequest>;
/**
 * @generated from message tank.assets.v1.ListVoicesResponse
 */
export type ListVoicesResponse = Message<"tank.assets.v1.ListVoicesResponse"> & {
    /**
     * @generated from field: repeated tank.assets.v1.Voice voices = 1;
     */
    voices: Voice[];
    /**
     * Empty when copying a person's voice is available; otherwise why not.
     *
     * @generated from field: string person_voices_unavailable = 2;
     */
    personVoicesUnavailable: string;
};
/**
 * Describes the message tank.assets.v1.ListVoicesResponse.
 * Use `create(ListVoicesResponseSchema)` to create a new message.
 */
export declare const ListVoicesResponseSchema: GenMessage<ListVoicesResponse>;
/**
 * Speak a script as a new audio asset in Keyframe.
 *
 * @generated from message tank.assets.v1.NarrateRequest
 */
export type NarrateRequest = Message<"tank.assets.v1.NarrateRequest"> & {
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
    /**
     * @generated from field: string voice_id = 4;
     */
    voiceId: string;
    /**
     * @generated from field: string title = 5;
     */
    title: string;
};
/**
 * Describes the message tank.assets.v1.NarrateRequest.
 * Use `create(NarrateRequestSchema)` to create a new message.
 */
export declare const NarrateRequestSchema: GenMessage<NarrateRequest>;
/**
 * @generated from message tank.assets.v1.NarrateResponse
 */
export type NarrateResponse = Message<"tank.assets.v1.NarrateResponse"> & {
    /**
     * @generated from field: string asset_id = 1;
     */
    assetId: string;
    /**
     * @generated from field: int64 duration_ms = 2;
     */
    durationMs: bigint;
};
/**
 * Describes the message tank.assets.v1.NarrateResponse.
 * Use `create(NarrateResponseSchema)` to create a new message.
 */
export declare const NarrateResponseSchema: GenMessage<NarrateResponse>;
/**
 * Re-speak a stretch of an asset's speech in the speaker's own voice and make a new version.
 *
 * @generated from message tank.assets.v1.FixWordsRequest
 */
export type FixWordsRequest = Message<"tank.assets.v1.FixWordsRequest"> & {
    /**
     * @generated from field: string asset_id = 1;
     */
    assetId: string;
    /**
     * @generated from field: int64 start_ms = 2;
     */
    startMs: bigint;
    /**
     * @generated from field: int64 end_ms = 3;
     */
    endMs: bigint;
    /**
     * @generated from field: string text = 4;
     */
    text: string;
    /**
     * The person speaking; must have their own voice consent on file.
     *
     * @generated from field: string speaker_user_id = 5;
     */
    speakerUserId: string;
};
/**
 * Describes the message tank.assets.v1.FixWordsRequest.
 * Use `create(FixWordsRequestSchema)` to create a new message.
 */
export declare const FixWordsRequestSchema: GenMessage<FixWordsRequest>;
/**
 * @generated from message tank.assets.v1.FixWordsResponse
 */
export type FixWordsResponse = Message<"tank.assets.v1.FixWordsResponse"> & {
    /**
     * The new version's asset.
     *
     * @generated from field: string asset_id = 1;
     */
    assetId: string;
};
/**
 * Describes the message tank.assets.v1.FixWordsResponse.
 * Use `create(FixWordsResponseSchema)` to create a new message.
 */
export declare const FixWordsResponseSchema: GenMessage<FixWordsResponse>;
/**
 * @generated from service tank.assets.v1.PeopleService
 */
export declare const PeopleService: GenService<{
    /**
     * @generated from rpc tank.assets.v1.PeopleService.GetMyConsent
     */
    getMyConsent: {
        methodKind: "unary";
        input: typeof GetMyConsentRequestSchema;
        output: typeof GetMyConsentResponseSchema;
    };
    /**
     * @generated from rpc tank.assets.v1.PeopleService.EnrollMyFace
     */
    enrollMyFace: {
        methodKind: "unary";
        input: typeof EnrollMyFaceRequestSchema;
        output: typeof EnrollMyFaceResponseSchema;
    };
    /**
     * @generated from rpc tank.assets.v1.PeopleService.EnrollMyVoice
     */
    enrollMyVoice: {
        methodKind: "unary";
        input: typeof EnrollMyVoiceRequestSchema;
        output: typeof EnrollMyVoiceResponseSchema;
    };
    /**
     * @generated from rpc tank.assets.v1.PeopleService.WithdrawConsent
     */
    withdrawConsent: {
        methodKind: "unary";
        input: typeof WithdrawConsentRequestSchema;
        output: typeof WithdrawConsentResponseSchema;
    };
    /**
     * @generated from rpc tank.assets.v1.PeopleService.ListConsentingPeople
     */
    listConsentingPeople: {
        methodKind: "unary";
        input: typeof ListConsentingPeopleRequestSchema;
        output: typeof ListConsentingPeopleResponseSchema;
    };
    /**
     * @generated from rpc tank.assets.v1.PeopleService.ScanAssetForPeople
     */
    scanAssetForPeople: {
        methodKind: "unary";
        input: typeof ScanAssetForPeopleRequestSchema;
        output: typeof ScanAssetForPeopleResponseSchema;
    };
    /**
     * @generated from rpc tank.assets.v1.PeopleService.ListPeopleInAsset
     */
    listPeopleInAsset: {
        methodKind: "unary";
        input: typeof ListPeopleInAssetRequestSchema;
        output: typeof ListPeopleInAssetResponseSchema;
    };
    /**
     * @generated from rpc tank.assets.v1.PeopleService.FindPerson
     */
    findPerson: {
        methodKind: "unary";
        input: typeof FindPersonRequestSchema;
        output: typeof FindPersonResponseSchema;
    };
    /**
     * @generated from rpc tank.assets.v1.PeopleService.ListVoices
     */
    listVoices: {
        methodKind: "unary";
        input: typeof ListVoicesRequestSchema;
        output: typeof ListVoicesResponseSchema;
    };
    /**
     * @generated from rpc tank.assets.v1.PeopleService.Narrate
     */
    narrate: {
        methodKind: "unary";
        input: typeof NarrateRequestSchema;
        output: typeof NarrateResponseSchema;
    };
    /**
     * @generated from rpc tank.assets.v1.PeopleService.FixWords
     */
    fixWords: {
        methodKind: "unary";
        input: typeof FixWordsRequestSchema;
        output: typeof FixWordsResponseSchema;
    };
}>;

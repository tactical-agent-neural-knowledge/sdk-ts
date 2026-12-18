import type { GenEnum, GenFile, GenMessage, GenService } from "@bufbuild/protobuf/codegenv1";
import type { Timestamp } from "@bufbuild/protobuf/wkt";
import type { BoardObject } from "../../board/v1/board_pb.js";
import type { Message } from "@bufbuild/protobuf";
/**
 * Describes the file tank/thinktank/v1/thinktank.proto.
 */
export declare const file_tank_thinktank_v1_thinktank: GenFile;
/**
 * @generated from message tank.thinktank.v1.ThinkTankParticipant
 */
export type ThinkTankParticipant = Message<"tank.thinktank.v1.ThinkTankParticipant"> & {
    /**
     * @generated from field: string user_id = 1;
     */
    userId: string;
    /**
     * @generated from field: google.protobuf.Timestamp joined_at = 2;
     */
    joinedAt?: Timestamp;
    /**
     * microphone muted / no audio track published
     *
     * @generated from field: bool muted = 3;
     */
    muted: boolean;
    /**
     * camera published
     *
     * @generated from field: bool video_on = 4;
     */
    videoOn: boolean;
    /**
     * screen share published
     *
     * @generated from field: bool sharing = 5;
     */
    sharing: boolean;
    /**
     * @generated from field: bool hand_raised = 6;
     */
    handRaised: boolean;
    /**
     * @generated from field: bool is_host = 7;
     */
    isHost: boolean;
    /**
     * a guest from outside the workspace (user_id empty)
     *
     * @generated from field: string guest_id = 8;
     */
    guestId: string;
    /**
     * a guest's name as they gave it
     *
     * @generated from field: string name = 9;
     */
    name: string;
};
/**
 * Describes the message tank.thinktank.v1.ThinkTankParticipant.
 * Use `create(ThinkTankParticipantSchema)` to create a new message.
 */
export declare const ThinkTankParticipantSchema: GenMessage<ThinkTankParticipant>;
/**
 * @generated from message tank.thinktank.v1.ThinkTank
 */
export type ThinkTank = Message<"tank.thinktank.v1.ThinkTank"> & {
    /**
     * @generated from field: string id = 1;
     */
    id: string;
    /**
     * @generated from field: string workspace_id = 2;
     */
    workspaceId: string;
    /**
     * the DM or channel it was started from; empty for a meeting with guests
     *
     * @generated from field: string channel_id = 3;
     */
    channelId: string;
    /**
     * @generated from field: string title = 4;
     */
    title: string;
    /**
     * @generated from field: string room_name = 5;
     */
    roomName: string;
    /**
     * @generated from field: string started_by = 6;
     */
    startedBy: string;
    /**
     * @generated from field: tank.thinktank.v1.ThinkTankState state = 7;
     */
    state: ThinkTankState;
    /**
     * @generated from field: google.protobuf.Timestamp started_at = 8;
     */
    startedAt?: Timestamp;
    /**
     * set only once ended
     *
     * @generated from field: google.protobuf.Timestamp ended_at = 9;
     */
    endedAt?: Timestamp;
    /**
     * currently connected
     *
     * @generated from field: repeated tank.thinktank.v1.ThinkTankParticipant participants = 10;
     */
    participants: ThinkTankParticipant[];
    /**
     * host locked the room: nobody new may join
     *
     * @generated from field: bool locked = 11;
     */
    locked: boolean;
    /**
     * the meeting's recording; state NONE when never started
     *
     * @generated from field: tank.thinktank.v1.Recording recording = 12;
     */
    recording?: Recording;
    /**
     * the host invited Neural into the meeting
     *
     * @generated from field: bool neural_enabled = 13;
     */
    neuralEnabled: boolean;
    /**
     * the ScheduledThinkTank this was started from; empty for instant ones
     *
     * @generated from field: string scheduled_id = 14;
     */
    scheduledId: string;
    /**
     * the calendar event it runs for, when it has guests
     *
     * @generated from field: string calendar_event_id = 15;
     */
    calendarEventId: string;
    /**
     * for hosts: guests waiting to be let in
     *
     * @generated from field: repeated tank.thinktank.v1.LobbyGuest lobby = 16;
     */
    lobby: LobbyGuest[];
    /**
     * Neural hears the meeting live whenever it is in it, recorded or not. Lines heard while
     * nobody records are held in memory for the live layers and never saved. Every client shows
     * "Neural is listening" to everyone in the room, guests too, while this is true.
     *
     * @generated from field: bool neural_listening = 17;
     */
    neuralListening: boolean;
    /**
     * a Blueprint board open on the stage; empty when none
     *
     * @generated from field: tank.thinktank.v1.SharedBoard shared_board = 18;
     */
    sharedBoard?: SharedBoard;
    /**
     * the meeting's agenda and how far the talk has come
     *
     * @generated from field: repeated tank.thinktank.v1.AgendaItem agenda = 19;
     */
    agenda: AgendaItem[];
    /**
     * A guest from outside the workspace is in the room: backgrounds switch to the workspace's
     * client-safe set and anything internal behind people is blurred.
     *
     * @generated from field: bool client_safe = 20;
     */
    clientSafe: boolean;
    /**
     * a Library clip playing for everyone; empty when none
     *
     * @generated from field: tank.thinktank.v1.SharedAsset shared_asset = 21;
     */
    sharedAsset?: SharedAsset;
};
/**
 * Describes the message tank.thinktank.v1.ThinkTank.
 * Use `create(ThinkTankSchema)` to create a new message.
 */
export declare const ThinkTankSchema: GenMessage<ThinkTank>;
/**
 * A Blueprint board (a design, a whiteboard or a live app frame) open on the call's stage in
 * place of a screen share. Everyone in the meeting is inside it at once, with their own
 * pointer (BoardPointer on the realtime stream); people in the workspace edit it, guests only
 * see it.
 *
 * @generated from message tank.thinktank.v1.SharedBoard
 */
export type SharedBoard = Message<"tank.thinktank.v1.SharedBoard"> & {
    /**
     * @generated from field: string board_id = 1;
     */
    boardId: string;
    /**
     * the frame it opens on; empty for the whole board
     *
     * @generated from field: string frame_id = 2;
     */
    frameId: string;
    /**
     * @generated from field: string shared_by = 3;
     */
    sharedBy: string;
    /**
     * @generated from field: google.protobuf.Timestamp shared_at = 4;
     */
    sharedAt?: Timestamp;
    /**
     * @generated from field: string title = 5;
     */
    title: string;
};
/**
 * Describes the message tank.thinktank.v1.SharedBoard.
 * Use `create(SharedBoardSchema)` to create a new message.
 */
export declare const SharedBoardSchema: GenMessage<SharedBoard>;
/**
 * A Library asset (a cut or a clip) on the call's stage, played in step for everyone (Neural
 * joins the edit as a voice, 2026-12-18). The playhead is position_ms at moved_at, moving
 * when playing; anyone in the workspace may move it, and Neural moves it when asked
 * "Neural, pull up where she mentions the budget". Guests only watch.
 *
 * @generated from message tank.thinktank.v1.SharedAsset
 */
export type SharedAsset = Message<"tank.thinktank.v1.SharedAsset"> & {
    /**
     * @generated from field: string asset_id = 1;
     */
    assetId: string;
    /**
     * @generated from field: string title = 2;
     */
    title: string;
    /**
     * @generated from field: string shared_by = 3;
     */
    sharedBy: string;
    /**
     * @generated from field: google.protobuf.Timestamp shared_at = 4;
     */
    sharedAt?: Timestamp;
    /**
     * @generated from field: int64 position_ms = 5;
     */
    positionMs: bigint;
    /**
     * @generated from field: bool playing = 6;
     */
    playing: boolean;
    /**
     * @generated from field: google.protobuf.Timestamp moved_at = 7;
     */
    movedAt?: Timestamp;
    /**
     * a user id; empty when Neural moved it
     *
     * @generated from field: string moved_by = 8;
     */
    movedBy: string;
    /**
     * What Neural said when it moved the playhead ("She mentions the budget at 1:42"); empty
     * when a person moved it.
     *
     * @generated from field: string neural_note = 9;
     */
    neuralNote: string;
    /**
     * @generated from field: int64 duration_ms = 10;
     */
    durationMs: bigint;
};
/**
 * Describes the message tank.thinktank.v1.SharedAsset.
 * Use `create(SharedAssetSchema)` to create a new message.
 */
export declare const SharedAssetSchema: GenMessage<SharedAsset>;
/**
 * @generated from message tank.thinktank.v1.AgendaItem
 */
export type AgendaItem = Message<"tank.thinktank.v1.AgendaItem"> & {
    /**
     * @generated from field: string id = 1;
     */
    id: string;
    /**
     * @generated from field: string title = 2;
     */
    title: string;
    /**
     * time set aside for it; 0 when none
     *
     * @generated from field: int32 minutes = 3;
     */
    minutes: number;
    /**
     * @generated from field: tank.thinktank.v1.AgendaItemState state = 4;
     */
    state: AgendaItemState;
    /**
     * when it became current
     *
     * @generated from field: google.protobuf.Timestamp started_at = 5;
     */
    startedAt?: Timestamp;
    /**
     * @generated from field: google.protobuf.Timestamp done_at = 6;
     */
    doneAt?: Timestamp;
};
/**
 * Describes the message tank.thinktank.v1.AgendaItem.
 * Use `create(AgendaItemSchema)` to create a new message.
 */
export declare const AgendaItemSchema: GenMessage<AgendaItem>;
/**
 * @generated from message tank.thinktank.v1.LobbyGuest
 */
export type LobbyGuest = Message<"tank.thinktank.v1.LobbyGuest"> & {
    /**
     * @generated from field: string guest_id = 1;
     */
    guestId: string;
    /**
     * the name they gave at the door
     *
     * @generated from field: string name = 2;
     */
    name: string;
    /**
     * the address they were invited at
     *
     * @generated from field: string email = 3;
     */
    email: string;
    /**
     * @generated from field: tank.thinktank.v1.GuestState state = 4;
     */
    state: GuestState;
    /**
     * @generated from field: google.protobuf.Timestamp asked_at = 5;
     */
    askedAt?: Timestamp;
};
/**
 * Describes the message tank.thinktank.v1.LobbyGuest.
 * Use `create(LobbyGuestSchema)` to create a new message.
 */
export declare const LobbyGuestSchema: GenMessage<LobbyGuest>;
/**
 * Host only. Lets a waiting guest in, or turns them away.
 *
 * @generated from message tank.thinktank.v1.AdmitGuestRequest
 */
export type AdmitGuestRequest = Message<"tank.thinktank.v1.AdmitGuestRequest"> & {
    /**
     * @generated from field: string think_tank_id = 1;
     */
    thinkTankId: string;
    /**
     * @generated from field: string guest_id = 2;
     */
    guestId: string;
    /**
     * @generated from field: bool admit = 3;
     */
    admit: boolean;
};
/**
 * Describes the message tank.thinktank.v1.AdmitGuestRequest.
 * Use `create(AdmitGuestRequestSchema)` to create a new message.
 */
export declare const AdmitGuestRequestSchema: GenMessage<AdmitGuestRequest>;
/**
 * @generated from message tank.thinktank.v1.AdmitGuestResponse
 */
export type AdmitGuestResponse = Message<"tank.thinktank.v1.AdmitGuestResponse"> & {
    /**
     * @generated from field: tank.thinktank.v1.LobbyGuest guest = 1;
     */
    guest?: LobbyGuest;
};
/**
 * Describes the message tank.thinktank.v1.AdmitGuestResponse.
 * Use `create(AdmitGuestResponseSchema)` to create a new message.
 */
export declare const AdmitGuestResponseSchema: GenMessage<AdmitGuestResponse>;
/**
 * @generated from message tank.thinktank.v1.StartThinkTankRequest
 */
export type StartThinkTankRequest = Message<"tank.thinktank.v1.StartThinkTankRequest"> & {
    /**
     * @generated from field: string channel_id = 1;
     */
    channelId: string;
    /**
     * optional; defaults to the conversation name
     *
     * @generated from field: string title = 2;
     */
    title: string;
    /**
     * @generated from field: bool audio_only = 3;
     */
    audioOnly: boolean;
    /**
     * start a ScheduledThinkTank; the rest of its fields come from it
     *
     * @generated from field: string scheduled_id = 4;
     */
    scheduledId: string;
};
/**
 * Describes the message tank.thinktank.v1.StartThinkTankRequest.
 * Use `create(StartThinkTankRequestSchema)` to create a new message.
 */
export declare const StartThinkTankRequestSchema: GenMessage<StartThinkTankRequest>;
/**
 * @generated from message tank.thinktank.v1.StartThinkTankResponse
 */
export type StartThinkTankResponse = Message<"tank.thinktank.v1.StartThinkTankResponse"> & {
    /**
     * @generated from field: tank.thinktank.v1.ThinkTank think_tank = 1;
     */
    thinkTank?: ThinkTank;
    /**
     * LiveKit server URL (wss://)
     *
     * @generated from field: string url = 2;
     */
    url: string;
    /**
     * short-lived room token for the caller
     *
     * @generated from field: string token = 3;
     */
    token: string;
    /**
     * @generated from field: google.protobuf.Timestamp expires_at = 4;
     */
    expiresAt?: Timestamp;
};
/**
 * Describes the message tank.thinktank.v1.StartThinkTankResponse.
 * Use `create(StartThinkTankResponseSchema)` to create a new message.
 */
export declare const StartThinkTankResponseSchema: GenMessage<StartThinkTankResponse>;
/**
 * @generated from message tank.thinktank.v1.JoinThinkTankRequest
 */
export type JoinThinkTankRequest = Message<"tank.thinktank.v1.JoinThinkTankRequest"> & {
    /**
     * @generated from field: string think_tank_id = 1;
     */
    thinkTankId: string;
    /**
     * the token may publish only a microphone track
     *
     * @generated from field: bool audio_only = 2;
     */
    audioOnly: boolean;
};
/**
 * Describes the message tank.thinktank.v1.JoinThinkTankRequest.
 * Use `create(JoinThinkTankRequestSchema)` to create a new message.
 */
export declare const JoinThinkTankRequestSchema: GenMessage<JoinThinkTankRequest>;
/**
 * @generated from message tank.thinktank.v1.JoinThinkTankResponse
 */
export type JoinThinkTankResponse = Message<"tank.thinktank.v1.JoinThinkTankResponse"> & {
    /**
     * @generated from field: string url = 1;
     */
    url: string;
    /**
     * @generated from field: string token = 2;
     */
    token: string;
    /**
     * @generated from field: google.protobuf.Timestamp expires_at = 3;
     */
    expiresAt?: Timestamp;
    /**
     * @generated from field: tank.thinktank.v1.ThinkTank think_tank = 4;
     */
    thinkTank?: ThinkTank;
};
/**
 * Describes the message tank.thinktank.v1.JoinThinkTankResponse.
 * Use `create(JoinThinkTankResponseSchema)` to create a new message.
 */
export declare const JoinThinkTankResponseSchema: GenMessage<JoinThinkTankResponse>;
/**
 * @generated from message tank.thinktank.v1.LeaveThinkTankRequest
 */
export type LeaveThinkTankRequest = Message<"tank.thinktank.v1.LeaveThinkTankRequest"> & {
    /**
     * @generated from field: string think_tank_id = 1;
     */
    thinkTankId: string;
};
/**
 * Describes the message tank.thinktank.v1.LeaveThinkTankRequest.
 * Use `create(LeaveThinkTankRequestSchema)` to create a new message.
 */
export declare const LeaveThinkTankRequestSchema: GenMessage<LeaveThinkTankRequest>;
/**
 * @generated from message tank.thinktank.v1.LeaveThinkTankResponse
 */
export type LeaveThinkTankResponse = Message<"tank.thinktank.v1.LeaveThinkTankResponse"> & {};
/**
 * Describes the message tank.thinktank.v1.LeaveThinkTankResponse.
 * Use `create(LeaveThinkTankResponseSchema)` to create a new message.
 */
export declare const LeaveThinkTankResponseSchema: GenMessage<LeaveThinkTankResponse>;
/**
 * Host only: ends the meeting for everyone.
 *
 * @generated from message tank.thinktank.v1.EndThinkTankRequest
 */
export type EndThinkTankRequest = Message<"tank.thinktank.v1.EndThinkTankRequest"> & {
    /**
     * @generated from field: string think_tank_id = 1;
     */
    thinkTankId: string;
};
/**
 * Describes the message tank.thinktank.v1.EndThinkTankRequest.
 * Use `create(EndThinkTankRequestSchema)` to create a new message.
 */
export declare const EndThinkTankRequestSchema: GenMessage<EndThinkTankRequest>;
/**
 * @generated from message tank.thinktank.v1.EndThinkTankResponse
 */
export type EndThinkTankResponse = Message<"tank.thinktank.v1.EndThinkTankResponse"> & {
    /**
     * @generated from field: tank.thinktank.v1.ThinkTank think_tank = 1;
     */
    thinkTank?: ThinkTank;
};
/**
 * Describes the message tank.thinktank.v1.EndThinkTankResponse.
 * Use `create(EndThinkTankResponseSchema)` to create a new message.
 */
export declare const EndThinkTankResponseSchema: GenMessage<EndThinkTankResponse>;
/**
 * @generated from message tank.thinktank.v1.GetThinkTankRequest
 */
export type GetThinkTankRequest = Message<"tank.thinktank.v1.GetThinkTankRequest"> & {
    /**
     * @generated from field: string think_tank_id = 1;
     */
    thinkTankId: string;
};
/**
 * Describes the message tank.thinktank.v1.GetThinkTankRequest.
 * Use `create(GetThinkTankRequestSchema)` to create a new message.
 */
export declare const GetThinkTankRequestSchema: GenMessage<GetThinkTankRequest>;
/**
 * @generated from message tank.thinktank.v1.GetThinkTankResponse
 */
export type GetThinkTankResponse = Message<"tank.thinktank.v1.GetThinkTankResponse"> & {
    /**
     * @generated from field: tank.thinktank.v1.ThinkTank think_tank = 1;
     */
    thinkTank?: ThinkTank;
};
/**
 * Describes the message tank.thinktank.v1.GetThinkTankResponse.
 * Use `create(GetThinkTankResponseSchema)` to create a new message.
 */
export declare const GetThinkTankResponseSchema: GenMessage<GetThinkTankResponse>;
/**
 * The channel's live think tank, if any.
 *
 * @generated from message tank.thinktank.v1.GetActiveThinkTankRequest
 */
export type GetActiveThinkTankRequest = Message<"tank.thinktank.v1.GetActiveThinkTankRequest"> & {
    /**
     * @generated from field: string channel_id = 1;
     */
    channelId: string;
};
/**
 * Describes the message tank.thinktank.v1.GetActiveThinkTankRequest.
 * Use `create(GetActiveThinkTankRequestSchema)` to create a new message.
 */
export declare const GetActiveThinkTankRequestSchema: GenMessage<GetActiveThinkTankRequest>;
/**
 * @generated from message tank.thinktank.v1.GetActiveThinkTankResponse
 */
export type GetActiveThinkTankResponse = Message<"tank.thinktank.v1.GetActiveThinkTankResponse"> & {
    /**
     * @generated from field: tank.thinktank.v1.ThinkTank think_tank = 1;
     */
    thinkTank?: ThinkTank;
};
/**
 * Describes the message tank.thinktank.v1.GetActiveThinkTankResponse.
 * Use `create(GetActiveThinkTankResponseSchema)` to create a new message.
 */
export declare const GetActiveThinkTankResponseSchema: GenMessage<GetActiveThinkTankResponse>;
/**
 * @generated from message tank.thinktank.v1.ListActiveThinkTanksRequest
 */
export type ListActiveThinkTanksRequest = Message<"tank.thinktank.v1.ListActiveThinkTanksRequest"> & {
    /**
     * @generated from field: string workspace_id = 1;
     */
    workspaceId: string;
};
/**
 * Describes the message tank.thinktank.v1.ListActiveThinkTanksRequest.
 * Use `create(ListActiveThinkTanksRequestSchema)` to create a new message.
 */
export declare const ListActiveThinkTanksRequestSchema: GenMessage<ListActiveThinkTanksRequest>;
/**
 * @generated from message tank.thinktank.v1.ListActiveThinkTanksResponse
 */
export type ListActiveThinkTanksResponse = Message<"tank.thinktank.v1.ListActiveThinkTanksResponse"> & {
    /**
     * @generated from field: repeated tank.thinktank.v1.ThinkTank think_tanks = 1;
     */
    thinkTanks: ThinkTank[];
};
/**
 * Describes the message tank.thinktank.v1.ListActiveThinkTanksResponse.
 * Use `create(ListActiveThinkTanksResponseSchema)` to create a new message.
 */
export declare const ListActiveThinkTanksResponseSchema: GenMessage<ListActiveThinkTanksResponse>;
/**
 * Self-reported media state, mirrored so every client can render roster icons.
 *
 * @generated from message tank.thinktank.v1.SetParticipantStateRequest
 */
export type SetParticipantStateRequest = Message<"tank.thinktank.v1.SetParticipantStateRequest"> & {
    /**
     * @generated from field: string think_tank_id = 1;
     */
    thinkTankId: string;
    /**
     * @generated from field: optional bool muted = 2;
     */
    muted?: boolean;
    /**
     * @generated from field: optional bool video_on = 3;
     */
    videoOn?: boolean;
    /**
     * @generated from field: optional bool sharing = 4;
     */
    sharing?: boolean;
    /**
     * @generated from field: optional bool hand_raised = 5;
     */
    handRaised?: boolean;
};
/**
 * Describes the message tank.thinktank.v1.SetParticipantStateRequest.
 * Use `create(SetParticipantStateRequestSchema)` to create a new message.
 */
export declare const SetParticipantStateRequestSchema: GenMessage<SetParticipantStateRequest>;
/**
 * @generated from message tank.thinktank.v1.SetParticipantStateResponse
 */
export type SetParticipantStateResponse = Message<"tank.thinktank.v1.SetParticipantStateResponse"> & {};
/**
 * Describes the message tank.thinktank.v1.SetParticipantStateResponse.
 * Use `create(SetParticipantStateResponseSchema)` to create a new message.
 */
export declare const SetParticipantStateResponseSchema: GenMessage<SetParticipantStateResponse>;
/**
 * Host controls.
 *
 * @generated from message tank.thinktank.v1.MuteParticipantRequest
 */
export type MuteParticipantRequest = Message<"tank.thinktank.v1.MuteParticipantRequest"> & {
    /**
     * @generated from field: string think_tank_id = 1;
     */
    thinkTankId: string;
    /**
     * @generated from field: string user_id = 2;
     */
    userId: string;
};
/**
 * Describes the message tank.thinktank.v1.MuteParticipantRequest.
 * Use `create(MuteParticipantRequestSchema)` to create a new message.
 */
export declare const MuteParticipantRequestSchema: GenMessage<MuteParticipantRequest>;
/**
 * @generated from message tank.thinktank.v1.MuteParticipantResponse
 */
export type MuteParticipantResponse = Message<"tank.thinktank.v1.MuteParticipantResponse"> & {};
/**
 * Describes the message tank.thinktank.v1.MuteParticipantResponse.
 * Use `create(MuteParticipantResponseSchema)` to create a new message.
 */
export declare const MuteParticipantResponseSchema: GenMessage<MuteParticipantResponse>;
/**
 * @generated from message tank.thinktank.v1.RemoveParticipantRequest
 */
export type RemoveParticipantRequest = Message<"tank.thinktank.v1.RemoveParticipantRequest"> & {
    /**
     * @generated from field: string think_tank_id = 1;
     */
    thinkTankId: string;
    /**
     * @generated from field: string user_id = 2;
     */
    userId: string;
};
/**
 * Describes the message tank.thinktank.v1.RemoveParticipantRequest.
 * Use `create(RemoveParticipantRequestSchema)` to create a new message.
 */
export declare const RemoveParticipantRequestSchema: GenMessage<RemoveParticipantRequest>;
/**
 * @generated from message tank.thinktank.v1.RemoveParticipantResponse
 */
export type RemoveParticipantResponse = Message<"tank.thinktank.v1.RemoveParticipantResponse"> & {};
/**
 * Describes the message tank.thinktank.v1.RemoveParticipantResponse.
 * Use `create(RemoveParticipantResponseSchema)` to create a new message.
 */
export declare const RemoveParticipantResponseSchema: GenMessage<RemoveParticipantResponse>;
/**
 * @generated from message tank.thinktank.v1.SetLockedRequest
 */
export type SetLockedRequest = Message<"tank.thinktank.v1.SetLockedRequest"> & {
    /**
     * @generated from field: string think_tank_id = 1;
     */
    thinkTankId: string;
    /**
     * @generated from field: bool locked = 2;
     */
    locked: boolean;
};
/**
 * Describes the message tank.thinktank.v1.SetLockedRequest.
 * Use `create(SetLockedRequestSchema)` to create a new message.
 */
export declare const SetLockedRequestSchema: GenMessage<SetLockedRequest>;
/**
 * @generated from message tank.thinktank.v1.SetLockedResponse
 */
export type SetLockedResponse = Message<"tank.thinktank.v1.SetLockedResponse"> & {
    /**
     * @generated from field: tank.thinktank.v1.ThinkTank think_tank = 1;
     */
    thinkTank?: ThinkTank;
};
/**
 * Describes the message tank.thinktank.v1.SetLockedResponse.
 * Use `create(SetLockedResponseSchema)` to create a new message.
 */
export declare const SetLockedResponseSchema: GenMessage<SetLockedResponse>;
/**
 * @generated from message tank.thinktank.v1.PromoteHostRequest
 */
export type PromoteHostRequest = Message<"tank.thinktank.v1.PromoteHostRequest"> & {
    /**
     * @generated from field: string think_tank_id = 1;
     */
    thinkTankId: string;
    /**
     * @generated from field: string user_id = 2;
     */
    userId: string;
};
/**
 * Describes the message tank.thinktank.v1.PromoteHostRequest.
 * Use `create(PromoteHostRequestSchema)` to create a new message.
 */
export declare const PromoteHostRequestSchema: GenMessage<PromoteHostRequest>;
/**
 * @generated from message tank.thinktank.v1.PromoteHostResponse
 */
export type PromoteHostResponse = Message<"tank.thinktank.v1.PromoteHostResponse"> & {};
/**
 * Describes the message tank.thinktank.v1.PromoteHostResponse.
 * Use `create(PromoteHostResponseSchema)` to create a new message.
 */
export declare const PromoteHostResponseSchema: GenMessage<PromoteHostResponse>;
/**
 * Think Tanks are a paid add-on. enabled=false means the workspace may only
 * use the free audio-only tier (audio_only_free) or none at all.
 *
 * @generated from message tank.thinktank.v1.GetEntitlementRequest
 */
export type GetEntitlementRequest = Message<"tank.thinktank.v1.GetEntitlementRequest"> & {
    /**
     * @generated from field: string workspace_id = 1;
     */
    workspaceId: string;
};
/**
 * Describes the message tank.thinktank.v1.GetEntitlementRequest.
 * Use `create(GetEntitlementRequestSchema)` to create a new message.
 */
export declare const GetEntitlementRequestSchema: GenMessage<GetEntitlementRequest>;
/**
 * @generated from message tank.thinktank.v1.GetEntitlementResponse
 */
export type GetEntitlementResponse = Message<"tank.thinktank.v1.GetEntitlementResponse"> & {
    /**
     * @generated from field: bool enabled = 1;
     */
    enabled: boolean;
    /**
     * @generated from field: bool audio_only_free = 2;
     */
    audioOnlyFree: boolean;
    /**
     * 0 = unmetered
     *
     * @generated from field: int64 included_minutes = 3;
     */
    includedMinutes: bigint;
    /**
     * this billing period
     *
     * @generated from field: int64 used_minutes = 4;
     */
    usedMinutes: bigint;
};
/**
 * Describes the message tank.thinktank.v1.GetEntitlementResponse.
 * Use `create(GetEntitlementResponseSchema)` to create a new message.
 */
export declare const GetEntitlementResponseSchema: GenMessage<GetEntitlementResponse>;
/**
 * @generated from message tank.thinktank.v1.Recording
 */
export type Recording = Message<"tank.thinktank.v1.Recording"> & {
    /**
     * @generated from field: tank.thinktank.v1.RecordingState state = 1;
     */
    state: RecordingState;
    /**
     * @generated from field: string started_by = 2;
     */
    startedBy: string;
    /**
     * @generated from field: google.protobuf.Timestamp started_at = 3;
     */
    startedAt?: Timestamp;
    /**
     * set once stopped
     *
     * @generated from field: google.protobuf.Timestamp stopped_at = 4;
     */
    stoppedAt?: Timestamp;
    /**
     * set once stopped
     *
     * @generated from field: int64 duration_seconds = 5;
     */
    durationSeconds: bigint;
    /**
     * Set when a step was not run, e.g. the workspace has no agent time left for the
     * task proposal or the transcript summary. Empty otherwise.
     *
     * @generated from field: string skipped_reason = 6;
     */
    skippedReason: string;
    /**
     * set when state is FAILED
     *
     * @generated from field: string failure_reason = 7;
     */
    failureReason: string;
    /**
     * The Atlas page the meeting's notes were written to once the recording was processed:
     * in the think tank's channel, or the participants' conversation when it has none. A
     * meeting with guests has neither: its page belongs to its calendar event, shared with its
     * workspace attendees only.
     *
     * @generated from field: string canvas_id = 8;
     */
    canvasId: string;
    /**
     * Neural's summary of the meeting, a few short lines, once the transcript is processed.
     *
     * @generated from field: repeated string summary = 9;
     */
    summary: string[];
    /**
     * The follow-ups the people in the meeting took on themselves, once the transcript is
     * processed. Unlike task candidates, these are not work for an agent and need no approval.
     *
     * @generated from field: repeated tank.thinktank.v1.MeetingTodo todos = 10;
     */
    todos: MeetingTodo[];
    /**
     * the key moments cut from the recording
     *
     * @generated from field: tank.thinktank.v1.HighlightReel highlights = 11;
     */
    highlights?: HighlightReel;
};
/**
 * Describes the message tank.thinktank.v1.Recording.
 * Use `create(RecordingSchema)` to create a new message.
 */
export declare const RecordingSchema: GenMessage<Recording>;
/**
 * @generated from message tank.thinktank.v1.HighlightClip
 */
export type HighlightClip = Message<"tank.thinktank.v1.HighlightClip"> & {
    /**
     * @generated from field: string id = 1;
     */
    id: string;
    /**
     * @generated from field: tank.thinktank.v1.HighlightKind kind = 2;
     */
    kind: HighlightKind;
    /**
     * offset into the recording
     *
     * @generated from field: int64 start_ms = 3;
     */
    startMs: bigint;
    /**
     * @generated from field: int64 end_ms = 4;
     */
    endMs: bigint;
    /**
     * a verbatim substring of the transcript
     *
     * @generated from field: string quote = 5;
     */
    quote: string;
    /**
     * @generated from field: string speaker_user_id = 6;
     */
    speakerUserId: string;
    /**
     * @generated from field: string speaker_guest_id = 7;
     */
    speakerGuestId: string;
    /**
     * @generated from field: string speaker_name = 8;
     */
    speakerName: string;
};
/**
 * Describes the message tank.thinktank.v1.HighlightClip.
 * Use `create(HighlightClipSchema)` to create a new message.
 */
export declare const HighlightClipSchema: GenMessage<HighlightClip>;
/**
 * @generated from message tank.thinktank.v1.HighlightReel
 */
export type HighlightReel = Message<"tank.thinktank.v1.HighlightReel"> & {
    /**
     * @generated from field: tank.thinktank.v1.HighlightReelState state = 1;
     */
    state: HighlightReelState;
    /**
     * signed, short-lived; set when READY
     *
     * @generated from field: string url = 2;
     */
    url: string;
    /**
     * @generated from field: int64 duration_ms = 3;
     */
    durationMs: bigint;
    /**
     * @generated from field: repeated tank.thinktank.v1.HighlightClip clips = 4;
     */
    clips: HighlightClip[];
    /**
     * @generated from field: string failure_reason = 5;
     */
    failureReason: string;
};
/**
 * Describes the message tank.thinktank.v1.HighlightReel.
 * Use `create(HighlightReelSchema)` to create a new message.
 */
export declare const HighlightReelSchema: GenMessage<HighlightReel>;
/**
 * MeetingTodo is one thing a person in the meeting said they would do.
 *
 * @generated from message tank.thinktank.v1.MeetingTodo
 */
export type MeetingTodo = Message<"tank.thinktank.v1.MeetingTodo"> & {
    /**
     * @generated from field: string text = 1;
     */
    text: string;
    /**
     * empty when the owner could not be matched to a participant
     *
     * @generated from field: string owner_user_id = 2;
     */
    ownerUserId: string;
    /**
     * as the transcript names them; empty when nobody was named
     *
     * @generated from field: string owner_name = 3;
     */
    ownerName: string;
};
/**
 * Describes the message tank.thinktank.v1.MeetingTodo.
 * Use `create(MeetingTodoSchema)` to create a new message.
 */
export declare const MeetingTodoSchema: GenMessage<MeetingTodo>;
/**
 * @generated from message tank.thinktank.v1.TranscriptSegment
 */
export type TranscriptSegment = Message<"tank.thinktank.v1.TranscriptSegment"> & {
    /**
     * @generated from field: string id = 1;
     */
    id: string;
    /**
     * empty when the speaker could not be matched to a participant, or is a guest
     *
     * @generated from field: string speaker_user_id = 2;
     */
    speakerUserId: string;
    /**
     * @generated from field: string speaker_name = 3;
     */
    speakerName: string;
    /**
     * offset from the start of the recording
     *
     * @generated from field: int64 start_ms = 4;
     */
    startMs: bigint;
    /**
     * @generated from field: int64 end_ms = 5;
     */
    endMs: bigint;
    /**
     * @generated from field: string text = 6;
     */
    text: string;
    /**
     * the guest who spoke, for a guest from outside the workspace
     *
     * @generated from field: string speaker_guest_id = 7;
     */
    speakerGuestId: string;
    /**
     * The words as the hearing model heard them, with their times and how sure it was; empty for a
     * line heard before words were kept, or once somebody fixed the line.
     *
     * @generated from field: repeated tank.thinktank.v1.TranscriptWord words = 8;
     */
    words: TranscriptWord[];
    /**
     * somebody fixed this line by hand (FixTranscript)
     *
     * @generated from field: bool fixed = 9;
     */
    fixed: boolean;
};
/**
 * Describes the message tank.thinktank.v1.TranscriptSegment.
 * Use `create(TranscriptSegmentSchema)` to create a new message.
 */
export declare const TranscriptSegmentSchema: GenMessage<TranscriptSegment>;
/**
 * One word of a recorded line. Clients underline an unsure word and offer to fix it.
 *
 * @generated from message tank.thinktank.v1.TranscriptWord
 */
export type TranscriptWord = Message<"tank.thinktank.v1.TranscriptWord"> & {
    /**
     * @generated from field: string text = 1;
     */
    text: string;
    /**
     * offset from the start of the recording
     *
     * @generated from field: int64 start_ms = 2;
     */
    startMs: bigint;
    /**
     * @generated from field: int64 end_ms = 3;
     */
    endMs: bigint;
    /**
     * 0 to 1
     *
     * @generated from field: float confidence = 4;
     */
    confidence: number;
    /**
     * the server's judgement; clients underline these
     *
     * @generated from field: bool unsure = 5;
     */
    unsure: boolean;
};
/**
 * Describes the message tank.thinktank.v1.TranscriptWord.
 * Use `create(TranscriptWordSchema)` to create a new message.
 */
export declare const TranscriptWordSchema: GenMessage<TranscriptWord>;
/**
 * A person in the meeting fixes what a line says. The line as heard and as fixed are kept, which
 * is how TANK measures and improves its hearing; the text must be a fix, not a new line.
 *
 * @generated from message tank.thinktank.v1.FixTranscriptRequest
 */
export type FixTranscriptRequest = Message<"tank.thinktank.v1.FixTranscriptRequest"> & {
    /**
     * @generated from field: string think_tank_id = 1;
     */
    thinkTankId: string;
    /**
     * @generated from field: string segment_id = 2;
     */
    segmentId: string;
    /**
     * @generated from field: string text = 3;
     */
    text: string;
};
/**
 * Describes the message tank.thinktank.v1.FixTranscriptRequest.
 * Use `create(FixTranscriptRequestSchema)` to create a new message.
 */
export declare const FixTranscriptRequestSchema: GenMessage<FixTranscriptRequest>;
/**
 * @generated from message tank.thinktank.v1.FixTranscriptResponse
 */
export type FixTranscriptResponse = Message<"tank.thinktank.v1.FixTranscriptResponse"> & {
    /**
     * @generated from field: tank.thinktank.v1.TranscriptSegment segment = 1;
     */
    segment?: TranscriptSegment;
};
/**
 * Describes the message tank.thinktank.v1.FixTranscriptResponse.
 * Use `create(FixTranscriptResponseSchema)` to create a new message.
 */
export declare const FixTranscriptResponseSchema: GenMessage<FixTranscriptResponse>;
/**
 * @generated from message tank.thinktank.v1.TaskApproval
 */
export type TaskApproval = Message<"tank.thinktank.v1.TaskApproval"> & {
    /**
     * @generated from field: string user_id = 1;
     */
    userId: string;
    /**
     * @generated from field: tank.thinktank.v1.TaskCandidateDecision decision = 2;
     */
    decision: TaskCandidateDecision;
    /**
     * @generated from field: google.protobuf.Timestamp decided_at = 3;
     */
    decidedAt?: Timestamp;
};
/**
 * Describes the message tank.thinktank.v1.TaskApproval.
 * Use `create(TaskApprovalSchema)` to create a new message.
 */
export declare const TaskApprovalSchema: GenMessage<TaskApproval>;
/**
 * @generated from message tank.thinktank.v1.TaskCandidate
 */
export type TaskCandidate = Message<"tank.thinktank.v1.TaskCandidate"> & {
    /**
     * @generated from field: string id = 1;
     */
    id: string;
    /**
     * @generated from field: string think_tank_id = 2;
     */
    thinkTankId: string;
    /**
     * @generated from field: string title = 3;
     */
    title: string;
    /**
     * @generated from field: string detail = 4;
     */
    detail: string;
    /**
     * a verbatim substring of the transcript
     *
     * @generated from field: string source_quote = 5;
     */
    sourceQuote: string;
    /**
     * @generated from field: tank.thinktank.v1.TaskCandidateStatus status = 6;
     */
    status: TaskCandidateStatus;
    /**
     * @generated from field: repeated tank.thinktank.v1.TaskApproval approvals = 7;
     */
    approvals: TaskApproval[];
    /**
     * set once CREATED
     *
     * @generated from field: string task_id = 8;
     */
    taskId: string;
    /**
     * everyone who was in the meeting; all must approve
     *
     * @generated from field: repeated string attendee_user_ids = 9;
     */
    attendeeUserIds: string[];
};
/**
 * Describes the message tank.thinktank.v1.TaskCandidate.
 * Use `create(TaskCandidateSchema)` to create a new message.
 */
export declare const TaskCandidateSchema: GenMessage<TaskCandidate>;
/**
 * @generated from message tank.thinktank.v1.StartRecordingRequest
 */
export type StartRecordingRequest = Message<"tank.thinktank.v1.StartRecordingRequest"> & {
    /**
     * @generated from field: string think_tank_id = 1;
     */
    thinkTankId: string;
};
/**
 * Describes the message tank.thinktank.v1.StartRecordingRequest.
 * Use `create(StartRecordingRequestSchema)` to create a new message.
 */
export declare const StartRecordingRequestSchema: GenMessage<StartRecordingRequest>;
/**
 * @generated from message tank.thinktank.v1.StartRecordingResponse
 */
export type StartRecordingResponse = Message<"tank.thinktank.v1.StartRecordingResponse"> & {
    /**
     * @generated from field: tank.thinktank.v1.Recording recording = 1;
     */
    recording?: Recording;
};
/**
 * Describes the message tank.thinktank.v1.StartRecordingResponse.
 * Use `create(StartRecordingResponseSchema)` to create a new message.
 */
export declare const StartRecordingResponseSchema: GenMessage<StartRecordingResponse>;
/**
 * Host only. Stopping ends the egress; the transcript is produced after LiveKit reports it.
 *
 * @generated from message tank.thinktank.v1.StopRecordingRequest
 */
export type StopRecordingRequest = Message<"tank.thinktank.v1.StopRecordingRequest"> & {
    /**
     * @generated from field: string think_tank_id = 1;
     */
    thinkTankId: string;
};
/**
 * Describes the message tank.thinktank.v1.StopRecordingRequest.
 * Use `create(StopRecordingRequestSchema)` to create a new message.
 */
export declare const StopRecordingRequestSchema: GenMessage<StopRecordingRequest>;
/**
 * @generated from message tank.thinktank.v1.StopRecordingResponse
 */
export type StopRecordingResponse = Message<"tank.thinktank.v1.StopRecordingResponse"> & {
    /**
     * @generated from field: tank.thinktank.v1.Recording recording = 1;
     */
    recording?: Recording;
};
/**
 * Describes the message tank.thinktank.v1.StopRecordingResponse.
 * Use `create(StopRecordingResponseSchema)` to create a new message.
 */
export declare const StopRecordingResponseSchema: GenMessage<StopRecordingResponse>;
/**
 * @generated from message tank.thinktank.v1.GetRecordingRequest
 */
export type GetRecordingRequest = Message<"tank.thinktank.v1.GetRecordingRequest"> & {
    /**
     * @generated from field: string think_tank_id = 1;
     */
    thinkTankId: string;
};
/**
 * Describes the message tank.thinktank.v1.GetRecordingRequest.
 * Use `create(GetRecordingRequestSchema)` to create a new message.
 */
export declare const GetRecordingRequestSchema: GenMessage<GetRecordingRequest>;
/**
 * @generated from message tank.thinktank.v1.GetRecordingResponse
 */
export type GetRecordingResponse = Message<"tank.thinktank.v1.GetRecordingResponse"> & {
    /**
     * @generated from field: tank.thinktank.v1.Recording recording = 1;
     */
    recording?: Recording;
};
/**
 * Describes the message tank.thinktank.v1.GetRecordingResponse.
 * Use `create(GetRecordingResponseSchema)` to create a new message.
 */
export declare const GetRecordingResponseSchema: GenMessage<GetRecordingResponse>;
/**
 * Attendees of the meeting only. While recording it holds the live lines so far.
 *
 * @generated from message tank.thinktank.v1.ListTranscriptRequest
 */
export type ListTranscriptRequest = Message<"tank.thinktank.v1.ListTranscriptRequest"> & {
    /**
     * @generated from field: string think_tank_id = 1;
     */
    thinkTankId: string;
};
/**
 * Describes the message tank.thinktank.v1.ListTranscriptRequest.
 * Use `create(ListTranscriptRequestSchema)` to create a new message.
 */
export declare const ListTranscriptRequestSchema: GenMessage<ListTranscriptRequest>;
/**
 * @generated from message tank.thinktank.v1.ListTranscriptResponse
 */
export type ListTranscriptResponse = Message<"tank.thinktank.v1.ListTranscriptResponse"> & {
    /**
     * @generated from field: repeated tank.thinktank.v1.TranscriptSegment segments = 1;
     */
    segments: TranscriptSegment[];
};
/**
 * Describes the message tank.thinktank.v1.ListTranscriptResponse.
 * Use `create(ListTranscriptResponseSchema)` to create a new message.
 */
export declare const ListTranscriptResponseSchema: GenMessage<ListTranscriptResponse>;
/**
 * @generated from message tank.thinktank.v1.ListTaskCandidatesRequest
 */
export type ListTaskCandidatesRequest = Message<"tank.thinktank.v1.ListTaskCandidatesRequest"> & {
    /**
     * @generated from field: string think_tank_id = 1;
     */
    thinkTankId: string;
};
/**
 * Describes the message tank.thinktank.v1.ListTaskCandidatesRequest.
 * Use `create(ListTaskCandidatesRequestSchema)` to create a new message.
 */
export declare const ListTaskCandidatesRequestSchema: GenMessage<ListTaskCandidatesRequest>;
/**
 * @generated from message tank.thinktank.v1.ListTaskCandidatesResponse
 */
export type ListTaskCandidatesResponse = Message<"tank.thinktank.v1.ListTaskCandidatesResponse"> & {
    /**
     * @generated from field: repeated tank.thinktank.v1.TaskCandidate candidates = 1;
     */
    candidates: TaskCandidate[];
};
/**
 * Describes the message tank.thinktank.v1.ListTaskCandidatesResponse.
 * Use `create(ListTaskCandidatesResponseSchema)` to create a new message.
 */
export declare const ListTaskCandidatesResponseSchema: GenMessage<ListTaskCandidatesResponse>;
/**
 * Each attendee approves or declines once. Nothing is created until every attendee
 * has approved; a single decline marks the candidate DECLINED.
 *
 * @generated from message tank.thinktank.v1.DecideTaskCandidateRequest
 */
export type DecideTaskCandidateRequest = Message<"tank.thinktank.v1.DecideTaskCandidateRequest"> & {
    /**
     * @generated from field: string task_candidate_id = 1;
     */
    taskCandidateId: string;
    /**
     * @generated from field: tank.thinktank.v1.TaskCandidateDecision decision = 2;
     */
    decision: TaskCandidateDecision;
};
/**
 * Describes the message tank.thinktank.v1.DecideTaskCandidateRequest.
 * Use `create(DecideTaskCandidateRequestSchema)` to create a new message.
 */
export declare const DecideTaskCandidateRequestSchema: GenMessage<DecideTaskCandidateRequest>;
/**
 * @generated from message tank.thinktank.v1.DecideTaskCandidateResponse
 */
export type DecideTaskCandidateResponse = Message<"tank.thinktank.v1.DecideTaskCandidateResponse"> & {
    /**
     * @generated from field: tank.thinktank.v1.TaskCandidate candidate = 1;
     */
    candidate?: TaskCandidate;
};
/**
 * Describes the message tank.thinktank.v1.DecideTaskCandidateResponse.
 * Use `create(DecideTaskCandidateResponseSchema)` to create a new message.
 */
export declare const DecideTaskCandidateResponseSchema: GenMessage<DecideTaskCandidateResponse>;
/**
 * Host only. Neural joins (or leaves) the meeting. Turning it on needs agent time.
 *
 * @generated from message tank.thinktank.v1.SetNeuralRequest
 */
export type SetNeuralRequest = Message<"tank.thinktank.v1.SetNeuralRequest"> & {
    /**
     * @generated from field: string think_tank_id = 1;
     */
    thinkTankId: string;
    /**
     * @generated from field: bool enabled = 2;
     */
    enabled: boolean;
};
/**
 * Describes the message tank.thinktank.v1.SetNeuralRequest.
 * Use `create(SetNeuralRequestSchema)` to create a new message.
 */
export declare const SetNeuralRequestSchema: GenMessage<SetNeuralRequest>;
/**
 * @generated from message tank.thinktank.v1.SetNeuralResponse
 */
export type SetNeuralResponse = Message<"tank.thinktank.v1.SetNeuralResponse"> & {
    /**
     * @generated from field: tank.thinktank.v1.ThinkTank think_tank = 1;
     */
    thinkTank?: ThinkTank;
};
/**
 * Describes the message tank.thinktank.v1.SetNeuralResponse.
 * Use `create(SetNeuralResponseSchema)` to create a new message.
 */
export declare const SetNeuralResponseSchema: GenMessage<SetNeuralResponse>;
/**
 * A think tank planned for later. Everyone in the conversation sees it; the host starts it.
 *
 * @generated from message tank.thinktank.v1.ScheduledThinkTank
 */
export type ScheduledThinkTank = Message<"tank.thinktank.v1.ScheduledThinkTank"> & {
    /**
     * @generated from field: string id = 1;
     */
    id: string;
    /**
     * @generated from field: string workspace_id = 2;
     */
    workspaceId: string;
    /**
     * @generated from field: string channel_id = 3;
     */
    channelId: string;
    /**
     * @generated from field: string title = 4;
     */
    title: string;
    /**
     * @generated from field: string created_by = 5;
     */
    createdBy: string;
    /**
     * @generated from field: google.protobuf.Timestamp scheduled_at = 6;
     */
    scheduledAt?: Timestamp;
    /**
     * set once someone started it
     *
     * @generated from field: string think_tank_id = 7;
     */
    thinkTankId: string;
};
/**
 * Describes the message tank.thinktank.v1.ScheduledThinkTank.
 * Use `create(ScheduledThinkTankSchema)` to create a new message.
 */
export declare const ScheduledThinkTankSchema: GenMessage<ScheduledThinkTank>;
/**
 * @generated from message tank.thinktank.v1.ScheduleThinkTankRequest
 */
export type ScheduleThinkTankRequest = Message<"tank.thinktank.v1.ScheduleThinkTankRequest"> & {
    /**
     * @generated from field: string channel_id = 1;
     */
    channelId: string;
    /**
     * @generated from field: string title = 2;
     */
    title: string;
    /**
     * must be in the future
     *
     * @generated from field: google.protobuf.Timestamp scheduled_at = 3;
     */
    scheduledAt?: Timestamp;
};
/**
 * Describes the message tank.thinktank.v1.ScheduleThinkTankRequest.
 * Use `create(ScheduleThinkTankRequestSchema)` to create a new message.
 */
export declare const ScheduleThinkTankRequestSchema: GenMessage<ScheduleThinkTankRequest>;
/**
 * @generated from message tank.thinktank.v1.ScheduleThinkTankResponse
 */
export type ScheduleThinkTankResponse = Message<"tank.thinktank.v1.ScheduleThinkTankResponse"> & {
    /**
     * @generated from field: tank.thinktank.v1.ScheduledThinkTank scheduled = 1;
     */
    scheduled?: ScheduledThinkTank;
};
/**
 * Describes the message tank.thinktank.v1.ScheduleThinkTankResponse.
 * Use `create(ScheduleThinkTankResponseSchema)` to create a new message.
 */
export declare const ScheduleThinkTankResponseSchema: GenMessage<ScheduleThinkTankResponse>;
/**
 * Upcoming, not-yet-started think tanks in the workspace the caller can see.
 *
 * @generated from message tank.thinktank.v1.ListScheduledThinkTanksRequest
 */
export type ListScheduledThinkTanksRequest = Message<"tank.thinktank.v1.ListScheduledThinkTanksRequest"> & {
    /**
     * @generated from field: string workspace_id = 1;
     */
    workspaceId: string;
};
/**
 * Describes the message tank.thinktank.v1.ListScheduledThinkTanksRequest.
 * Use `create(ListScheduledThinkTanksRequestSchema)` to create a new message.
 */
export declare const ListScheduledThinkTanksRequestSchema: GenMessage<ListScheduledThinkTanksRequest>;
/**
 * @generated from message tank.thinktank.v1.ListScheduledThinkTanksResponse
 */
export type ListScheduledThinkTanksResponse = Message<"tank.thinktank.v1.ListScheduledThinkTanksResponse"> & {
    /**
     * @generated from field: repeated tank.thinktank.v1.ScheduledThinkTank scheduled = 1;
     */
    scheduled: ScheduledThinkTank[];
};
/**
 * Describes the message tank.thinktank.v1.ListScheduledThinkTanksResponse.
 * Use `create(ListScheduledThinkTanksResponseSchema)` to create a new message.
 */
export declare const ListScheduledThinkTanksResponseSchema: GenMessage<ListScheduledThinkTanksResponse>;
/**
 * @generated from message tank.thinktank.v1.CancelScheduledThinkTankRequest
 */
export type CancelScheduledThinkTankRequest = Message<"tank.thinktank.v1.CancelScheduledThinkTankRequest"> & {
    /**
     * @generated from field: string scheduled_id = 1;
     */
    scheduledId: string;
};
/**
 * Describes the message tank.thinktank.v1.CancelScheduledThinkTankRequest.
 * Use `create(CancelScheduledThinkTankRequestSchema)` to create a new message.
 */
export declare const CancelScheduledThinkTankRequestSchema: GenMessage<CancelScheduledThinkTankRequest>;
/**
 * @generated from message tank.thinktank.v1.CancelScheduledThinkTankResponse
 */
export type CancelScheduledThinkTankResponse = Message<"tank.thinktank.v1.CancelScheduledThinkTankResponse"> & {};
/**
 * Describes the message tank.thinktank.v1.CancelScheduledThinkTankResponse.
 * Use `create(CancelScheduledThinkTankResponseSchema)` to create a new message.
 */
export declare const CancelScheduledThinkTankResponseSchema: GenMessage<CancelScheduledThinkTankResponse>;
/**
 * Reactions are momentary: the server fans one out to the room and stores nothing.
 *
 * @generated from message tank.thinktank.v1.SendReactionRequest
 */
export type SendReactionRequest = Message<"tank.thinktank.v1.SendReactionRequest"> & {
    /**
     * @generated from field: string think_tank_id = 1;
     */
    thinkTankId: string;
    /**
     * @generated from field: string emoji = 2;
     */
    emoji: string;
};
/**
 * Describes the message tank.thinktank.v1.SendReactionRequest.
 * Use `create(SendReactionRequestSchema)` to create a new message.
 */
export declare const SendReactionRequestSchema: GenMessage<SendReactionRequest>;
/**
 * @generated from message tank.thinktank.v1.SendReactionResponse
 */
export type SendReactionResponse = Message<"tank.thinktank.v1.SendReactionResponse"> & {};
/**
 * Describes the message tank.thinktank.v1.SendReactionResponse.
 * Use `create(SendReactionResponseSchema)` to create a new message.
 */
export declare const SendReactionResponseSchema: GenMessage<SendReactionResponse>;
/**
 * Live captions. Each caller sends what their own microphone said; the server fans it out to
 * the room and keeps the final lines only while the meeting is being recorded.
 *
 * @generated from message tank.thinktank.v1.Caption
 */
export type Caption = Message<"tank.thinktank.v1.Caption"> & {
    /**
     * @generated from field: string id = 1;
     */
    id: string;
    /**
     * @generated from field: string speaker_user_id = 2;
     */
    speakerUserId: string;
    /**
     * @generated from field: string text = 3;
     */
    text: string;
    /**
     * false while the line is still being revised
     *
     * @generated from field: bool final = 4;
     */
    final: boolean;
    /**
     * @generated from field: google.protobuf.Timestamp at = 5;
     */
    at?: Timestamp;
};
/**
 * Describes the message tank.thinktank.v1.Caption.
 * Use `create(CaptionSchema)` to create a new message.
 */
export declare const CaptionSchema: GenMessage<Caption>;
/**
 * @generated from message tank.thinktank.v1.SendCaptionRequest
 */
export type SendCaptionRequest = Message<"tank.thinktank.v1.SendCaptionRequest"> & {
    /**
     * @generated from field: string think_tank_id = 1;
     */
    thinkTankId: string;
    /**
     * @generated from field: string text = 2;
     */
    text: string;
    /**
     * @generated from field: bool final = 3;
     */
    final: boolean;
    /**
     * @generated from field: string caption_id = 4;
     */
    captionId: string;
};
/**
 * Describes the message tank.thinktank.v1.SendCaptionRequest.
 * Use `create(SendCaptionRequestSchema)` to create a new message.
 */
export declare const SendCaptionRequestSchema: GenMessage<SendCaptionRequest>;
/**
 * @generated from message tank.thinktank.v1.SendCaptionResponse
 */
export type SendCaptionResponse = Message<"tank.thinktank.v1.SendCaptionResponse"> & {};
/**
 * Describes the message tank.thinktank.v1.SendCaptionResponse.
 * Use `create(SendCaptionResponseSchema)` to create a new message.
 */
export declare const SendCaptionResponseSchema: GenMessage<SendCaptionResponse>;
/**
 * Live transcription, only while the meeting is being recorded. Each caller sends a few
 * seconds of their own microphone at a time; the server transcribes it, stores the line
 * under that caller and fans it out as think_tank.transcript.appended. New lines feed the
 * task proposal as the meeting goes, so attendees can approve or decline during the call.
 *
 * @generated from message tank.thinktank.v1.SendLiveAudioRequest
 */
export type SendLiveAudioRequest = Message<"tank.thinktank.v1.SendLiveAudioRequest"> & {
    /**
     * @generated from field: string think_tank_id = 1;
     */
    thinkTankId: string;
    /**
     * at most 1 MiB, about 30 seconds
     *
     * @generated from field: bytes audio = 2;
     */
    audio: Uint8Array;
    /**
     * audio/webm, audio/ogg, audio/mp4, audio/wav
     *
     * @generated from field: string mime_type = 3;
     */
    mimeType: string;
    /**
     * when the chunk began, on the caller's clock
     *
     * @generated from field: google.protobuf.Timestamp started_at = 4;
     */
    startedAt?: Timestamp;
};
/**
 * Describes the message tank.thinktank.v1.SendLiveAudioRequest.
 * Use `create(SendLiveAudioRequestSchema)` to create a new message.
 */
export declare const SendLiveAudioRequestSchema: GenMessage<SendLiveAudioRequest>;
/**
 * segment is empty when the chunk held no speech.
 *
 * @generated from message tank.thinktank.v1.SendLiveAudioResponse
 */
export type SendLiveAudioResponse = Message<"tank.thinktank.v1.SendLiveAudioResponse"> & {
    /**
     * @generated from field: tank.thinktank.v1.TranscriptSegment segment = 1;
     */
    segment?: TranscriptSegment;
};
/**
 * Describes the message tank.thinktank.v1.SendLiveAudioResponse.
 * Use `create(SendLiveAudioResponseSchema)` to create a new message.
 */
export declare const SendLiveAudioResponseSchema: GenMessage<SendLiveAudioResponse>;
/**
 * Polls and Q&A. A poll is created by the host; Q&A is open to every attendee.
 *
 * @generated from message tank.thinktank.v1.PollOption
 */
export type PollOption = Message<"tank.thinktank.v1.PollOption"> & {
    /**
     * @generated from field: string id = 1;
     */
    id: string;
    /**
     * @generated from field: string text = 2;
     */
    text: string;
    /**
     * @generated from field: int64 votes = 3;
     */
    votes: bigint;
};
/**
 * Describes the message tank.thinktank.v1.PollOption.
 * Use `create(PollOptionSchema)` to create a new message.
 */
export declare const PollOptionSchema: GenMessage<PollOption>;
/**
 * @generated from message tank.thinktank.v1.Poll
 */
export type Poll = Message<"tank.thinktank.v1.Poll"> & {
    /**
     * @generated from field: string id = 1;
     */
    id: string;
    /**
     * @generated from field: string think_tank_id = 2;
     */
    thinkTankId: string;
    /**
     * @generated from field: string question = 3;
     */
    question: string;
    /**
     * @generated from field: repeated tank.thinktank.v1.PollOption options = 4;
     */
    options: PollOption[];
    /**
     * @generated from field: bool multiple = 5;
     */
    multiple: boolean;
    /**
     * @generated from field: bool closed = 6;
     */
    closed: boolean;
    /**
     * what the caller voted for
     *
     * @generated from field: repeated string my_option_ids = 7;
     */
    myOptionIds: string[];
    /**
     * @generated from field: google.protobuf.Timestamp created_at = 8;
     */
    createdAt?: Timestamp;
};
/**
 * Describes the message tank.thinktank.v1.Poll.
 * Use `create(PollSchema)` to create a new message.
 */
export declare const PollSchema: GenMessage<Poll>;
/**
 * @generated from message tank.thinktank.v1.CreatePollRequest
 */
export type CreatePollRequest = Message<"tank.thinktank.v1.CreatePollRequest"> & {
    /**
     * @generated from field: string think_tank_id = 1;
     */
    thinkTankId: string;
    /**
     * @generated from field: string question = 2;
     */
    question: string;
    /**
     * @generated from field: repeated string options = 3;
     */
    options: string[];
    /**
     * @generated from field: bool multiple = 4;
     */
    multiple: boolean;
};
/**
 * Describes the message tank.thinktank.v1.CreatePollRequest.
 * Use `create(CreatePollRequestSchema)` to create a new message.
 */
export declare const CreatePollRequestSchema: GenMessage<CreatePollRequest>;
/**
 * @generated from message tank.thinktank.v1.CreatePollResponse
 */
export type CreatePollResponse = Message<"tank.thinktank.v1.CreatePollResponse"> & {
    /**
     * @generated from field: tank.thinktank.v1.Poll poll = 1;
     */
    poll?: Poll;
};
/**
 * Describes the message tank.thinktank.v1.CreatePollResponse.
 * Use `create(CreatePollResponseSchema)` to create a new message.
 */
export declare const CreatePollResponseSchema: GenMessage<CreatePollResponse>;
/**
 * @generated from message tank.thinktank.v1.VotePollRequest
 */
export type VotePollRequest = Message<"tank.thinktank.v1.VotePollRequest"> & {
    /**
     * @generated from field: string poll_id = 1;
     */
    pollId: string;
    /**
     * @generated from field: repeated string option_ids = 2;
     */
    optionIds: string[];
};
/**
 * Describes the message tank.thinktank.v1.VotePollRequest.
 * Use `create(VotePollRequestSchema)` to create a new message.
 */
export declare const VotePollRequestSchema: GenMessage<VotePollRequest>;
/**
 * @generated from message tank.thinktank.v1.VotePollResponse
 */
export type VotePollResponse = Message<"tank.thinktank.v1.VotePollResponse"> & {
    /**
     * @generated from field: tank.thinktank.v1.Poll poll = 1;
     */
    poll?: Poll;
};
/**
 * Describes the message tank.thinktank.v1.VotePollResponse.
 * Use `create(VotePollResponseSchema)` to create a new message.
 */
export declare const VotePollResponseSchema: GenMessage<VotePollResponse>;
/**
 * @generated from message tank.thinktank.v1.ClosePollRequest
 */
export type ClosePollRequest = Message<"tank.thinktank.v1.ClosePollRequest"> & {
    /**
     * @generated from field: string poll_id = 1;
     */
    pollId: string;
};
/**
 * Describes the message tank.thinktank.v1.ClosePollRequest.
 * Use `create(ClosePollRequestSchema)` to create a new message.
 */
export declare const ClosePollRequestSchema: GenMessage<ClosePollRequest>;
/**
 * @generated from message tank.thinktank.v1.ClosePollResponse
 */
export type ClosePollResponse = Message<"tank.thinktank.v1.ClosePollResponse"> & {
    /**
     * @generated from field: tank.thinktank.v1.Poll poll = 1;
     */
    poll?: Poll;
};
/**
 * Describes the message tank.thinktank.v1.ClosePollResponse.
 * Use `create(ClosePollResponseSchema)` to create a new message.
 */
export declare const ClosePollResponseSchema: GenMessage<ClosePollResponse>;
/**
 * @generated from message tank.thinktank.v1.ListPollsRequest
 */
export type ListPollsRequest = Message<"tank.thinktank.v1.ListPollsRequest"> & {
    /**
     * @generated from field: string think_tank_id = 1;
     */
    thinkTankId: string;
};
/**
 * Describes the message tank.thinktank.v1.ListPollsRequest.
 * Use `create(ListPollsRequestSchema)` to create a new message.
 */
export declare const ListPollsRequestSchema: GenMessage<ListPollsRequest>;
/**
 * @generated from message tank.thinktank.v1.ListPollsResponse
 */
export type ListPollsResponse = Message<"tank.thinktank.v1.ListPollsResponse"> & {
    /**
     * @generated from field: repeated tank.thinktank.v1.Poll polls = 1;
     */
    polls: Poll[];
};
/**
 * Describes the message tank.thinktank.v1.ListPollsResponse.
 * Use `create(ListPollsResponseSchema)` to create a new message.
 */
export declare const ListPollsResponseSchema: GenMessage<ListPollsResponse>;
/**
 * @generated from message tank.thinktank.v1.Question
 */
export type Question = Message<"tank.thinktank.v1.Question"> & {
    /**
     * @generated from field: string id = 1;
     */
    id: string;
    /**
     * @generated from field: string think_tank_id = 2;
     */
    thinkTankId: string;
    /**
     * @generated from field: string asked_by = 3;
     */
    askedBy: string;
    /**
     * @generated from field: string text = 4;
     */
    text: string;
    /**
     * @generated from field: int64 upvotes = 5;
     */
    upvotes: bigint;
    /**
     * @generated from field: bool upvoted_by_me = 6;
     */
    upvotedByMe: boolean;
    /**
     * @generated from field: bool answered = 7;
     */
    answered: boolean;
    /**
     * @generated from field: google.protobuf.Timestamp asked_at = 8;
     */
    askedAt?: Timestamp;
};
/**
 * Describes the message tank.thinktank.v1.Question.
 * Use `create(QuestionSchema)` to create a new message.
 */
export declare const QuestionSchema: GenMessage<Question>;
/**
 * @generated from message tank.thinktank.v1.AskQuestionRequest
 */
export type AskQuestionRequest = Message<"tank.thinktank.v1.AskQuestionRequest"> & {
    /**
     * @generated from field: string think_tank_id = 1;
     */
    thinkTankId: string;
    /**
     * @generated from field: string text = 2;
     */
    text: string;
};
/**
 * Describes the message tank.thinktank.v1.AskQuestionRequest.
 * Use `create(AskQuestionRequestSchema)` to create a new message.
 */
export declare const AskQuestionRequestSchema: GenMessage<AskQuestionRequest>;
/**
 * @generated from message tank.thinktank.v1.AskQuestionResponse
 */
export type AskQuestionResponse = Message<"tank.thinktank.v1.AskQuestionResponse"> & {
    /**
     * @generated from field: tank.thinktank.v1.Question question = 1;
     */
    question?: Question;
};
/**
 * Describes the message tank.thinktank.v1.AskQuestionResponse.
 * Use `create(AskQuestionResponseSchema)` to create a new message.
 */
export declare const AskQuestionResponseSchema: GenMessage<AskQuestionResponse>;
/**
 * @generated from message tank.thinktank.v1.UpvoteQuestionRequest
 */
export type UpvoteQuestionRequest = Message<"tank.thinktank.v1.UpvoteQuestionRequest"> & {
    /**
     * @generated from field: string question_id = 1;
     */
    questionId: string;
    /**
     * @generated from field: bool upvote = 2;
     */
    upvote: boolean;
};
/**
 * Describes the message tank.thinktank.v1.UpvoteQuestionRequest.
 * Use `create(UpvoteQuestionRequestSchema)` to create a new message.
 */
export declare const UpvoteQuestionRequestSchema: GenMessage<UpvoteQuestionRequest>;
/**
 * @generated from message tank.thinktank.v1.UpvoteQuestionResponse
 */
export type UpvoteQuestionResponse = Message<"tank.thinktank.v1.UpvoteQuestionResponse"> & {
    /**
     * @generated from field: tank.thinktank.v1.Question question = 1;
     */
    question?: Question;
};
/**
 * Describes the message tank.thinktank.v1.UpvoteQuestionResponse.
 * Use `create(UpvoteQuestionResponseSchema)` to create a new message.
 */
export declare const UpvoteQuestionResponseSchema: GenMessage<UpvoteQuestionResponse>;
/**
 * @generated from message tank.thinktank.v1.MarkQuestionAnsweredRequest
 */
export type MarkQuestionAnsweredRequest = Message<"tank.thinktank.v1.MarkQuestionAnsweredRequest"> & {
    /**
     * @generated from field: string question_id = 1;
     */
    questionId: string;
    /**
     * @generated from field: bool answered = 2;
     */
    answered: boolean;
};
/**
 * Describes the message tank.thinktank.v1.MarkQuestionAnsweredRequest.
 * Use `create(MarkQuestionAnsweredRequestSchema)` to create a new message.
 */
export declare const MarkQuestionAnsweredRequestSchema: GenMessage<MarkQuestionAnsweredRequest>;
/**
 * @generated from message tank.thinktank.v1.MarkQuestionAnsweredResponse
 */
export type MarkQuestionAnsweredResponse = Message<"tank.thinktank.v1.MarkQuestionAnsweredResponse"> & {
    /**
     * @generated from field: tank.thinktank.v1.Question question = 1;
     */
    question?: Question;
};
/**
 * Describes the message tank.thinktank.v1.MarkQuestionAnsweredResponse.
 * Use `create(MarkQuestionAnsweredResponseSchema)` to create a new message.
 */
export declare const MarkQuestionAnsweredResponseSchema: GenMessage<MarkQuestionAnsweredResponse>;
/**
 * @generated from message tank.thinktank.v1.ListQuestionsRequest
 */
export type ListQuestionsRequest = Message<"tank.thinktank.v1.ListQuestionsRequest"> & {
    /**
     * @generated from field: string think_tank_id = 1;
     */
    thinkTankId: string;
};
/**
 * Describes the message tank.thinktank.v1.ListQuestionsRequest.
 * Use `create(ListQuestionsRequestSchema)` to create a new message.
 */
export declare const ListQuestionsRequestSchema: GenMessage<ListQuestionsRequest>;
/**
 * @generated from message tank.thinktank.v1.ListQuestionsResponse
 */
export type ListQuestionsResponse = Message<"tank.thinktank.v1.ListQuestionsResponse"> & {
    /**
     * @generated from field: repeated tank.thinktank.v1.Question questions = 1;
     */
    questions: Question[];
};
/**
 * Describes the message tank.thinktank.v1.ListQuestionsResponse.
 * Use `create(ListQuestionsResponseSchema)` to create a new message.
 */
export declare const ListQuestionsResponseSchema: GenMessage<ListQuestionsResponse>;
/**
 * Breakout rooms: sub-rooms of the meeting. The host assigns people; each person gets a token for
 * their room from JoinBreakout and returns to the main room with LeaveBreakout.
 *
 * @generated from message tank.thinktank.v1.BreakoutRoom
 */
export type BreakoutRoom = Message<"tank.thinktank.v1.BreakoutRoom"> & {
    /**
     * @generated from field: string id = 1;
     */
    id: string;
    /**
     * @generated from field: string think_tank_id = 2;
     */
    thinkTankId: string;
    /**
     * @generated from field: string name = 3;
     */
    name: string;
    /**
     * @generated from field: string room_name = 4;
     */
    roomName: string;
    /**
     * assigned to this room
     *
     * @generated from field: repeated string user_ids = 5;
     */
    userIds: string[];
};
/**
 * Describes the message tank.thinktank.v1.BreakoutRoom.
 * Use `create(BreakoutRoomSchema)` to create a new message.
 */
export declare const BreakoutRoomSchema: GenMessage<BreakoutRoom>;
/**
 * @generated from message tank.thinktank.v1.CreateBreakoutsRequest
 */
export type CreateBreakoutsRequest = Message<"tank.thinktank.v1.CreateBreakoutsRequest"> & {
    /**
     * @generated from field: string think_tank_id = 1;
     */
    thinkTankId: string;
    /**
     * id and room_name are ignored; user_ids assigns people
     *
     * @generated from field: repeated tank.thinktank.v1.BreakoutRoom rooms = 2;
     */
    rooms: BreakoutRoom[];
};
/**
 * Describes the message tank.thinktank.v1.CreateBreakoutsRequest.
 * Use `create(CreateBreakoutsRequestSchema)` to create a new message.
 */
export declare const CreateBreakoutsRequestSchema: GenMessage<CreateBreakoutsRequest>;
/**
 * @generated from message tank.thinktank.v1.CreateBreakoutsResponse
 */
export type CreateBreakoutsResponse = Message<"tank.thinktank.v1.CreateBreakoutsResponse"> & {
    /**
     * @generated from field: repeated tank.thinktank.v1.BreakoutRoom rooms = 1;
     */
    rooms: BreakoutRoom[];
};
/**
 * Describes the message tank.thinktank.v1.CreateBreakoutsResponse.
 * Use `create(CreateBreakoutsResponseSchema)` to create a new message.
 */
export declare const CreateBreakoutsResponseSchema: GenMessage<CreateBreakoutsResponse>;
/**
 * @generated from message tank.thinktank.v1.CloseBreakoutsRequest
 */
export type CloseBreakoutsRequest = Message<"tank.thinktank.v1.CloseBreakoutsRequest"> & {
    /**
     * @generated from field: string think_tank_id = 1;
     */
    thinkTankId: string;
};
/**
 * Describes the message tank.thinktank.v1.CloseBreakoutsRequest.
 * Use `create(CloseBreakoutsRequestSchema)` to create a new message.
 */
export declare const CloseBreakoutsRequestSchema: GenMessage<CloseBreakoutsRequest>;
/**
 * @generated from message tank.thinktank.v1.CloseBreakoutsResponse
 */
export type CloseBreakoutsResponse = Message<"tank.thinktank.v1.CloseBreakoutsResponse"> & {};
/**
 * Describes the message tank.thinktank.v1.CloseBreakoutsResponse.
 * Use `create(CloseBreakoutsResponseSchema)` to create a new message.
 */
export declare const CloseBreakoutsResponseSchema: GenMessage<CloseBreakoutsResponse>;
/**
 * @generated from message tank.thinktank.v1.ListBreakoutsRequest
 */
export type ListBreakoutsRequest = Message<"tank.thinktank.v1.ListBreakoutsRequest"> & {
    /**
     * @generated from field: string think_tank_id = 1;
     */
    thinkTankId: string;
};
/**
 * Describes the message tank.thinktank.v1.ListBreakoutsRequest.
 * Use `create(ListBreakoutsRequestSchema)` to create a new message.
 */
export declare const ListBreakoutsRequestSchema: GenMessage<ListBreakoutsRequest>;
/**
 * @generated from message tank.thinktank.v1.ListBreakoutsResponse
 */
export type ListBreakoutsResponse = Message<"tank.thinktank.v1.ListBreakoutsResponse"> & {
    /**
     * @generated from field: repeated tank.thinktank.v1.BreakoutRoom rooms = 1;
     */
    rooms: BreakoutRoom[];
};
/**
 * Describes the message tank.thinktank.v1.ListBreakoutsResponse.
 * Use `create(ListBreakoutsResponseSchema)` to create a new message.
 */
export declare const ListBreakoutsResponseSchema: GenMessage<ListBreakoutsResponse>;
/**
 * @generated from message tank.thinktank.v1.JoinBreakoutRequest
 */
export type JoinBreakoutRequest = Message<"tank.thinktank.v1.JoinBreakoutRequest"> & {
    /**
     * @generated from field: string breakout_id = 1;
     */
    breakoutId: string;
};
/**
 * Describes the message tank.thinktank.v1.JoinBreakoutRequest.
 * Use `create(JoinBreakoutRequestSchema)` to create a new message.
 */
export declare const JoinBreakoutRequestSchema: GenMessage<JoinBreakoutRequest>;
/**
 * @generated from message tank.thinktank.v1.JoinBreakoutResponse
 */
export type JoinBreakoutResponse = Message<"tank.thinktank.v1.JoinBreakoutResponse"> & {
    /**
     * @generated from field: string url = 1;
     */
    url: string;
    /**
     * @generated from field: string token = 2;
     */
    token: string;
    /**
     * @generated from field: google.protobuf.Timestamp expires_at = 3;
     */
    expiresAt?: Timestamp;
    /**
     * @generated from field: tank.thinktank.v1.BreakoutRoom room = 4;
     */
    room?: BreakoutRoom;
};
/**
 * Describes the message tank.thinktank.v1.JoinBreakoutResponse.
 * Use `create(JoinBreakoutResponseSchema)` to create a new message.
 */
export declare const JoinBreakoutResponseSchema: GenMessage<JoinBreakoutResponse>;
/**
 * A whiteboard is a Blueprint board linked to the meeting; everyone in it can open the same one.
 *
 * @generated from message tank.thinktank.v1.OpenWhiteboardRequest
 */
export type OpenWhiteboardRequest = Message<"tank.thinktank.v1.OpenWhiteboardRequest"> & {
    /**
     * @generated from field: string think_tank_id = 1;
     */
    thinkTankId: string;
};
/**
 * Describes the message tank.thinktank.v1.OpenWhiteboardRequest.
 * Use `create(OpenWhiteboardRequestSchema)` to create a new message.
 */
export declare const OpenWhiteboardRequestSchema: GenMessage<OpenWhiteboardRequest>;
/**
 * @generated from message tank.thinktank.v1.OpenWhiteboardResponse
 */
export type OpenWhiteboardResponse = Message<"tank.thinktank.v1.OpenWhiteboardResponse"> & {
    /**
     * @generated from field: string board_id = 1;
     */
    boardId: string;
    /**
     * @generated from field: string workspace_id = 2;
     */
    workspaceId: string;
};
/**
 * Describes the message tank.thinktank.v1.OpenWhiteboardResponse.
 * Use `create(OpenWhiteboardResponseSchema)` to create a new message.
 */
export declare const OpenWhiteboardResponseSchema: GenMessage<OpenWhiteboardResponse>;
/**
 * @generated from message tank.thinktank.v1.CalendarConnection
 */
export type CalendarConnection = Message<"tank.thinktank.v1.CalendarConnection"> & {
    /**
     * @generated from field: string id = 1;
     */
    id: string;
    /**
     * @generated from field: tank.thinktank.v1.CalendarProvider provider = 2;
     */
    provider: CalendarProvider;
    /**
     * @generated from field: string account_email = 3;
     */
    accountEmail: string;
    /**
     * @generated from field: google.protobuf.Timestamp connected_at = 4;
     */
    connectedAt?: Timestamp;
    /**
     * @generated from field: google.protobuf.Timestamp last_synced_at = 5;
     */
    lastSyncedAt?: Timestamp;
};
/**
 * Describes the message tank.thinktank.v1.CalendarConnection.
 * Use `create(CalendarConnectionSchema)` to create a new message.
 */
export declare const CalendarConnectionSchema: GenMessage<CalendarConnection>;
/**
 * workspace_id is the TANK calendar the provider's busy times come into.
 *
 * @generated from message tank.thinktank.v1.StartCalendarConnectRequest
 */
export type StartCalendarConnectRequest = Message<"tank.thinktank.v1.StartCalendarConnectRequest"> & {
    /**
     * @generated from field: tank.thinktank.v1.CalendarProvider provider = 1;
     */
    provider: CalendarProvider;
    /**
     * @generated from field: string return_to = 2;
     */
    returnTo: string;
    /**
     * @generated from field: string workspace_id = 3;
     */
    workspaceId: string;
};
/**
 * Describes the message tank.thinktank.v1.StartCalendarConnectRequest.
 * Use `create(StartCalendarConnectRequestSchema)` to create a new message.
 */
export declare const StartCalendarConnectRequestSchema: GenMessage<StartCalendarConnectRequest>;
/**
 * @generated from message tank.thinktank.v1.StartCalendarConnectResponse
 */
export type StartCalendarConnectResponse = Message<"tank.thinktank.v1.StartCalendarConnectResponse"> & {
    /**
     * @generated from field: string url = 1;
     */
    url: string;
};
/**
 * Describes the message tank.thinktank.v1.StartCalendarConnectResponse.
 * Use `create(StartCalendarConnectResponseSchema)` to create a new message.
 */
export declare const StartCalendarConnectResponseSchema: GenMessage<StartCalendarConnectResponse>;
/**
 * What a guest's link opens, with no sign-in: the token in the link is the only credential,
 * good for one meeting until a day after it ends.
 *
 * @generated from message tank.thinktank.v1.GetGuestInviteRequest
 */
export type GetGuestInviteRequest = Message<"tank.thinktank.v1.GetGuestInviteRequest"> & {
    /**
     * @generated from field: string token = 1;
     */
    token: string;
};
/**
 * Describes the message tank.thinktank.v1.GetGuestInviteRequest.
 * Use `create(GetGuestInviteRequestSchema)` to create a new message.
 */
export declare const GetGuestInviteRequestSchema: GenMessage<GetGuestInviteRequest>;
/**
 * @generated from message tank.thinktank.v1.GetGuestInviteResponse
 */
export type GetGuestInviteResponse = Message<"tank.thinktank.v1.GetGuestInviteResponse"> & {
    /**
     * @generated from field: string title = 1;
     */
    title: string;
    /**
     * @generated from field: google.protobuf.Timestamp starts_at = 2;
     */
    startsAt?: Timestamp;
    /**
     * @generated from field: google.protobuf.Timestamp ends_at = 3;
     */
    endsAt?: Timestamp;
    /**
     * @generated from field: string organizer_name = 4;
     */
    organizerName: string;
    /**
     * @generated from field: string workspace_name = 5;
     */
    workspaceName: string;
    /**
     * a host is in the room
     *
     * @generated from field: bool started = 6;
     */
    started: boolean;
    /**
     * @generated from field: bool ended = 7;
     */
    ended: boolean;
    /**
     * the name the guest was invited under, to fill the form
     *
     * @generated from field: string name = 8;
     */
    name: string;
    /**
     * @generated from field: tank.thinktank.v1.GuestState state = 9;
     */
    state: GuestState;
};
/**
 * Describes the message tank.thinktank.v1.GetGuestInviteResponse.
 * Use `create(GetGuestInviteResponseSchema)` to create a new message.
 */
export declare const GetGuestInviteResponseSchema: GenMessage<GetGuestInviteResponse>;
/**
 * The guest gives a name and waits in the lobby.
 *
 * @generated from message tank.thinktank.v1.AskToJoinRequest
 */
export type AskToJoinRequest = Message<"tank.thinktank.v1.AskToJoinRequest"> & {
    /**
     * @generated from field: string token = 1;
     */
    token: string;
    /**
     * @generated from field: string name = 2;
     */
    name: string;
};
/**
 * Describes the message tank.thinktank.v1.AskToJoinRequest.
 * Use `create(AskToJoinRequestSchema)` to create a new message.
 */
export declare const AskToJoinRequestSchema: GenMessage<AskToJoinRequest>;
/**
 * @generated from message tank.thinktank.v1.AskToJoinResponse
 */
export type AskToJoinResponse = Message<"tank.thinktank.v1.AskToJoinResponse"> & {
    /**
     * @generated from field: tank.thinktank.v1.GuestState state = 1;
     */
    state: GuestState;
};
/**
 * Describes the message tank.thinktank.v1.AskToJoinResponse.
 * Use `create(AskToJoinResponseSchema)` to create a new message.
 */
export declare const AskToJoinResponseSchema: GenMessage<AskToJoinResponse>;
/**
 * Polled by a waiting guest. Once admitted, carries the room token.
 *
 * @generated from message tank.thinktank.v1.GetAdmissionRequest
 */
export type GetAdmissionRequest = Message<"tank.thinktank.v1.GetAdmissionRequest"> & {
    /**
     * @generated from field: string token = 1;
     */
    token: string;
    /**
     * @generated from field: bool audio_only = 2;
     */
    audioOnly: boolean;
};
/**
 * Describes the message tank.thinktank.v1.GetAdmissionRequest.
 * Use `create(GetAdmissionRequestSchema)` to create a new message.
 */
export declare const GetAdmissionRequestSchema: GenMessage<GetAdmissionRequest>;
/**
 * @generated from message tank.thinktank.v1.GetAdmissionResponse
 */
export type GetAdmissionResponse = Message<"tank.thinktank.v1.GetAdmissionResponse"> & {
    /**
     * @generated from field: tank.thinktank.v1.GuestState state = 1;
     */
    state: GuestState;
    /**
     * @generated from field: string url = 2;
     */
    url: string;
    /**
     * @generated from field: string token = 3;
     */
    token: string;
    /**
     * @generated from field: google.protobuf.Timestamp expires_at = 4;
     */
    expiresAt?: Timestamp;
    /**
     * @generated from field: string think_tank_id = 5;
     */
    thinkTankId: string;
    /**
     * the meeting is being recorded: an admitted guest sends its audio for the live transcript
     *
     * @generated from field: bool recording = 6;
     */
    recording: boolean;
};
/**
 * Describes the message tank.thinktank.v1.GetAdmissionResponse.
 * Use `create(GetAdmissionResponseSchema)` to create a new message.
 */
export declare const GetAdmissionResponseSchema: GenMessage<GetAdmissionResponse>;
/**
 * An admitted guest's microphone while the meeting is recorded, for the live transcript,
 * as SendLiveAudio is for people in the workspace.
 *
 * @generated from message tank.thinktank.v1.SendGuestLiveAudioRequest
 */
export type SendGuestLiveAudioRequest = Message<"tank.thinktank.v1.SendGuestLiveAudioRequest"> & {
    /**
     * @generated from field: string token = 1;
     */
    token: string;
    /**
     * @generated from field: bytes audio = 2;
     */
    audio: Uint8Array;
    /**
     * @generated from field: string mime_type = 3;
     */
    mimeType: string;
    /**
     * @generated from field: google.protobuf.Timestamp started_at = 4;
     */
    startedAt?: Timestamp;
};
/**
 * Describes the message tank.thinktank.v1.SendGuestLiveAudioRequest.
 * Use `create(SendGuestLiveAudioRequestSchema)` to create a new message.
 */
export declare const SendGuestLiveAudioRequestSchema: GenMessage<SendGuestLiveAudioRequest>;
/**
 * @generated from message tank.thinktank.v1.SendGuestLiveAudioResponse
 */
export type SendGuestLiveAudioResponse = Message<"tank.thinktank.v1.SendGuestLiveAudioResponse"> & {
    /**
     * @generated from field: tank.thinktank.v1.TranscriptSegment segment = 1;
     */
    segment?: TranscriptSegment;
};
/**
 * Describes the message tank.thinktank.v1.SendGuestLiveAudioResponse.
 * Use `create(SendGuestLiveAudioResponseSchema)` to create a new message.
 */
export declare const SendGuestLiveAudioResponseSchema: GenMessage<SendGuestLiveAudioResponse>;
/**
 * An admitted guest's view of the board open on the stage: read only, polled while it is
 * open. version moves whenever anyone edits it, so an unchanged board costs one small reply.
 *
 * @generated from message tank.thinktank.v1.GetGuestSharedBoardRequest
 */
export type GetGuestSharedBoardRequest = Message<"tank.thinktank.v1.GetGuestSharedBoardRequest"> & {
    /**
     * @generated from field: string token = 1;
     */
    token: string;
    /**
     * @generated from field: int64 since_version = 2;
     */
    sinceVersion: bigint;
};
/**
 * Describes the message tank.thinktank.v1.GetGuestSharedBoardRequest.
 * Use `create(GetGuestSharedBoardRequestSchema)` to create a new message.
 */
export declare const GetGuestSharedBoardRequestSchema: GenMessage<GetGuestSharedBoardRequest>;
/**
 * @generated from message tank.thinktank.v1.GetGuestSharedBoardResponse
 */
export type GetGuestSharedBoardResponse = Message<"tank.thinktank.v1.GetGuestSharedBoardResponse"> & {
    /**
     * empty when no board is open
     *
     * @generated from field: tank.thinktank.v1.SharedBoard shared_board = 1;
     */
    sharedBoard?: SharedBoard;
    /**
     * @generated from field: int64 version = 2;
     */
    version: bigint;
    /**
     * false: objects is empty and the last one stands
     *
     * @generated from field: bool changed = 3;
     */
    changed: boolean;
    /**
     * @generated from field: repeated tank.board.v1.BoardObject objects = 4;
     */
    objects: BoardObject[];
    /**
     * everyone's pointer in it now
     *
     * @generated from field: repeated tank.thinktank.v1.BoardPresence pointers = 5;
     */
    pointers: BoardPresence[];
};
/**
 * Describes the message tank.thinktank.v1.GetGuestSharedBoardResponse.
 * Use `create(GetGuestSharedBoardResponseSchema)` to create a new message.
 */
export declare const GetGuestSharedBoardResponseSchema: GenMessage<GetGuestSharedBoardResponse>;
/**
 * An admitted guest's view of the Library clip on the stage: watch only, polled while the
 * meeting runs. A guest cannot read the Library, so the reply carries the clip's own signed
 * playback, and server_time lets the guest place the playhead without trusting its clock.
 *
 * @generated from message tank.thinktank.v1.GetGuestSharedAssetRequest
 */
export type GetGuestSharedAssetRequest = Message<"tank.thinktank.v1.GetGuestSharedAssetRequest"> & {
    /**
     * @generated from field: string token = 1;
     */
    token: string;
};
/**
 * Describes the message tank.thinktank.v1.GetGuestSharedAssetRequest.
 * Use `create(GetGuestSharedAssetRequestSchema)` to create a new message.
 */
export declare const GetGuestSharedAssetRequestSchema: GenMessage<GetGuestSharedAssetRequest>;
/**
 * @generated from message tank.thinktank.v1.GetGuestSharedAssetResponse
 */
export type GetGuestSharedAssetResponse = Message<"tank.thinktank.v1.GetGuestSharedAssetResponse"> & {
    /**
     * empty when no clip is on the stage
     *
     * @generated from field: tank.thinktank.v1.SharedAsset shared_asset = 1;
     */
    sharedAsset?: SharedAsset;
    /**
     * signed HLS, short-lived; ask again before expires_at
     *
     * @generated from field: string playback_url = 2;
     */
    playbackUrl: string;
    /**
     * @generated from field: string thumbnail_url = 3;
     */
    thumbnailUrl: string;
    /**
     * when playback_url stops working
     *
     * @generated from field: google.protobuf.Timestamp expires_at = 4;
     */
    expiresAt?: Timestamp;
    /**
     * @generated from field: google.protobuf.Timestamp server_time = 5;
     */
    serverTime?: Timestamp;
};
/**
 * Describes the message tank.thinktank.v1.GetGuestSharedAssetResponse.
 * Use `create(GetGuestSharedAssetResponseSchema)` to create a new message.
 */
export declare const GetGuestSharedAssetResponseSchema: GenMessage<GetGuestSharedAssetResponse>;
/**
 * @generated from message tank.thinktank.v1.BoardPresence
 */
export type BoardPresence = Message<"tank.thinktank.v1.BoardPresence"> & {
    /**
     * @generated from field: string user_id = 1;
     */
    userId: string;
    /**
     * @generated from field: string guest_id = 2;
     */
    guestId: string;
    /**
     * @generated from field: string name = 3;
     */
    name: string;
    /**
     * board coordinates
     *
     * @generated from field: double x = 4;
     */
    x: number;
    /**
     * @generated from field: double y = 5;
     */
    y: number;
};
/**
 * Describes the message tank.thinktank.v1.BoardPresence.
 * Use `create(BoardPresenceSchema)` to create a new message.
 */
export declare const BoardPresenceSchema: GenMessage<BoardPresence>;
/**
 * @generated from message tank.thinktank.v1.Background
 */
export type Background = Message<"tank.thinktank.v1.Background"> & {
    /**
     * @generated from field: string id = 1;
     */
    id: string;
    /**
     * @generated from field: string workspace_id = 2;
     */
    workspaceId: string;
    /**
     * @generated from field: string name = 3;
     */
    name: string;
    /**
     * @generated from field: tank.thinktank.v1.BackgroundKind kind = 4;
     */
    kind: BackgroundKind;
    /**
     * signed, short-lived
     *
     * @generated from field: string url = 5;
     */
    url: string;
    /**
     * @generated from field: string thumbnail_url = 6;
     */
    thumbnailUrl: string;
    /**
     * the workspace's own set, shared with everyone in it
     *
     * @generated from field: bool brand = 7;
     */
    brand: boolean;
    /**
     * fit to show an outside guest
     *
     * @generated from field: bool client_safe = 8;
     */
    clientSafe: boolean;
    /**
     * @generated from field: string created_by = 9;
     */
    createdBy: string;
    /**
     * what it was generated from; empty for an upload
     *
     * @generated from field: string prompt = 10;
     */
    prompt: string;
    /**
     * @generated from field: google.protobuf.Timestamp created_at = 11;
     */
    createdAt?: Timestamp;
};
/**
 * Describes the message tank.thinktank.v1.Background.
 * Use `create(BackgroundSchema)` to create a new message.
 */
export declare const BackgroundSchema: GenMessage<Background>;
/**
 * One person's choice, kept across meetings and devices.
 *
 * @generated from message tank.thinktank.v1.BackgroundSettings
 */
export type BackgroundSettings = Message<"tank.thinktank.v1.BackgroundSettings"> & {
    /**
     * @generated from field: tank.thinktank.v1.BackgroundMode mode = 1;
     */
    mode: BackgroundMode;
    /**
     * 0..100
     *
     * @generated from field: int32 blur_strength = 2;
     */
    blurStrength: number;
    /**
     * for IMAGE and VIDEO
     *
     * @generated from field: string background_id = 3;
     */
    backgroundId: string;
    /**
     * 0..100: even, warm light on the face
     *
     * @generated from field: int32 studio_light = 4;
     */
    studioLight: number;
    /**
     * 0..100
     *
     * @generated from field: int32 skin_smoothing = 5;
     */
    skinSmoothing: number;
    /**
     * blur clutter, keep a whiteboard or screen behind sharp
     *
     * @generated from field: bool auto_tidy = 6;
     */
    autoTidy: boolean;
    /**
     * blur a second person, a screen or a document in frame
     *
     * @generated from field: bool privacy_guard = 7;
     */
    privacyGuard: boolean;
    /**
     * read a real whiteboard behind the person into the notes
     *
     * @generated from field: bool whiteboard_keeper = 8;
     */
    whiteboardKeeper: boolean;
    /**
     * thumbs, clap, palm-up mute and pointing from the camera
     *
     * @generated from field: bool gestures = 9;
     */
    gestures: boolean;
    /**
     * let the room's tone shift light and colour temperature
     *
     * @generated from field: bool mood_lighting = 10;
     */
    moodLighting: boolean;
};
/**
 * Describes the message tank.thinktank.v1.BackgroundSettings.
 * Use `create(BackgroundSettingsSchema)` to create a new message.
 */
export declare const BackgroundSettingsSchema: GenMessage<BackgroundSettings>;
/**
 * @generated from message tank.thinktank.v1.GetBackgroundSettingsRequest
 */
export type GetBackgroundSettingsRequest = Message<"tank.thinktank.v1.GetBackgroundSettingsRequest"> & {};
/**
 * Describes the message tank.thinktank.v1.GetBackgroundSettingsRequest.
 * Use `create(GetBackgroundSettingsRequestSchema)` to create a new message.
 */
export declare const GetBackgroundSettingsRequestSchema: GenMessage<GetBackgroundSettingsRequest>;
/**
 * @generated from message tank.thinktank.v1.GetBackgroundSettingsResponse
 */
export type GetBackgroundSettingsResponse = Message<"tank.thinktank.v1.GetBackgroundSettingsResponse"> & {
    /**
     * @generated from field: tank.thinktank.v1.BackgroundSettings settings = 1;
     */
    settings?: BackgroundSettings;
};
/**
 * Describes the message tank.thinktank.v1.GetBackgroundSettingsResponse.
 * Use `create(GetBackgroundSettingsResponseSchema)` to create a new message.
 */
export declare const GetBackgroundSettingsResponseSchema: GenMessage<GetBackgroundSettingsResponse>;
/**
 * @generated from message tank.thinktank.v1.SetBackgroundSettingsRequest
 */
export type SetBackgroundSettingsRequest = Message<"tank.thinktank.v1.SetBackgroundSettingsRequest"> & {
    /**
     * @generated from field: tank.thinktank.v1.BackgroundSettings settings = 1;
     */
    settings?: BackgroundSettings;
};
/**
 * Describes the message tank.thinktank.v1.SetBackgroundSettingsRequest.
 * Use `create(SetBackgroundSettingsRequestSchema)` to create a new message.
 */
export declare const SetBackgroundSettingsRequestSchema: GenMessage<SetBackgroundSettingsRequest>;
/**
 * @generated from message tank.thinktank.v1.SetBackgroundSettingsResponse
 */
export type SetBackgroundSettingsResponse = Message<"tank.thinktank.v1.SetBackgroundSettingsResponse"> & {
    /**
     * @generated from field: tank.thinktank.v1.BackgroundSettings settings = 1;
     */
    settings?: BackgroundSettings;
};
/**
 * Describes the message tank.thinktank.v1.SetBackgroundSettingsResponse.
 * Use `create(SetBackgroundSettingsResponseSchema)` to create a new message.
 */
export declare const SetBackgroundSettingsResponseSchema: GenMessage<SetBackgroundSettingsResponse>;
/**
 * The caller's own backgrounds and the workspace's brand set. client_safe_only narrows it to
 * what may be shown to a guest.
 *
 * @generated from message tank.thinktank.v1.ListBackgroundsRequest
 */
export type ListBackgroundsRequest = Message<"tank.thinktank.v1.ListBackgroundsRequest"> & {
    /**
     * @generated from field: string workspace_id = 1;
     */
    workspaceId: string;
    /**
     * @generated from field: bool client_safe_only = 2;
     */
    clientSafeOnly: boolean;
};
/**
 * Describes the message tank.thinktank.v1.ListBackgroundsRequest.
 * Use `create(ListBackgroundsRequestSchema)` to create a new message.
 */
export declare const ListBackgroundsRequestSchema: GenMessage<ListBackgroundsRequest>;
/**
 * @generated from message tank.thinktank.v1.ListBackgroundsResponse
 */
export type ListBackgroundsResponse = Message<"tank.thinktank.v1.ListBackgroundsResponse"> & {
    /**
     * @generated from field: repeated tank.thinktank.v1.Background backgrounds = 1;
     */
    backgrounds: Background[];
};
/**
 * Describes the message tank.thinktank.v1.ListBackgroundsResponse.
 * Use `create(ListBackgroundsResponseSchema)` to create a new message.
 */
export declare const ListBackgroundsResponseSchema: GenMessage<ListBackgroundsResponse>;
/**
 * An image (png, jpeg, webp, at most 8 MiB) or a looping clip (mp4, webm, at most 25 MiB,
 * 30 seconds). brand and client_safe need a workspace admin.
 *
 * @generated from message tank.thinktank.v1.UploadBackgroundRequest
 */
export type UploadBackgroundRequest = Message<"tank.thinktank.v1.UploadBackgroundRequest"> & {
    /**
     * @generated from field: string workspace_id = 1;
     */
    workspaceId: string;
    /**
     * @generated from field: string name = 2;
     */
    name: string;
    /**
     * @generated from field: bytes data = 3;
     */
    data: Uint8Array;
    /**
     * @generated from field: string mime_type = 4;
     */
    mimeType: string;
    /**
     * @generated from field: bool brand = 5;
     */
    brand: boolean;
    /**
     * @generated from field: bool client_safe = 6;
     */
    clientSafe: boolean;
};
/**
 * Describes the message tank.thinktank.v1.UploadBackgroundRequest.
 * Use `create(UploadBackgroundRequestSchema)` to create a new message.
 */
export declare const UploadBackgroundRequestSchema: GenMessage<UploadBackgroundRequest>;
/**
 * @generated from message tank.thinktank.v1.UploadBackgroundResponse
 */
export type UploadBackgroundResponse = Message<"tank.thinktank.v1.UploadBackgroundResponse"> & {
    /**
     * @generated from field: tank.thinktank.v1.Background background = 1;
     */
    background?: Background;
};
/**
 * Describes the message tank.thinktank.v1.UploadBackgroundResponse.
 * Use `create(UploadBackgroundResponseSchema)` to create a new message.
 */
export declare const UploadBackgroundResponseSchema: GenMessage<UploadBackgroundResponse>;
/**
 * @generated from message tank.thinktank.v1.DeleteBackgroundRequest
 */
export type DeleteBackgroundRequest = Message<"tank.thinktank.v1.DeleteBackgroundRequest"> & {
    /**
     * @generated from field: string background_id = 1;
     */
    backgroundId: string;
};
/**
 * Describes the message tank.thinktank.v1.DeleteBackgroundRequest.
 * Use `create(DeleteBackgroundRequestSchema)` to create a new message.
 */
export declare const DeleteBackgroundRequestSchema: GenMessage<DeleteBackgroundRequest>;
/**
 * @generated from message tank.thinktank.v1.DeleteBackgroundResponse
 */
export type DeleteBackgroundResponse = Message<"tank.thinktank.v1.DeleteBackgroundResponse"> & {};
/**
 * Describes the message tank.thinktank.v1.DeleteBackgroundResponse.
 * Use `create(DeleteBackgroundResponseSchema)` to create a new message.
 */
export declare const DeleteBackgroundResponseSchema: GenMessage<DeleteBackgroundResponse>;
/**
 * "A calm library", "our launch-day stage": Neural makes a picture from the words, in the
 * workspace's brand colours when brand is set. Needs agent time.
 *
 * @generated from message tank.thinktank.v1.GenerateBackgroundRequest
 */
export type GenerateBackgroundRequest = Message<"tank.thinktank.v1.GenerateBackgroundRequest"> & {
    /**
     * @generated from field: string workspace_id = 1;
     */
    workspaceId: string;
    /**
     * @generated from field: string prompt = 2;
     */
    prompt: string;
    /**
     * @generated from field: bool brand = 3;
     */
    brand: boolean;
};
/**
 * Describes the message tank.thinktank.v1.GenerateBackgroundRequest.
 * Use `create(GenerateBackgroundRequestSchema)` to create a new message.
 */
export declare const GenerateBackgroundRequestSchema: GenMessage<GenerateBackgroundRequest>;
/**
 * @generated from message tank.thinktank.v1.GenerateBackgroundResponse
 */
export type GenerateBackgroundResponse = Message<"tank.thinktank.v1.GenerateBackgroundResponse"> & {
    /**
     * @generated from field: tank.thinktank.v1.Background background = 1;
     */
    background?: Background;
};
/**
 * Describes the message tank.thinktank.v1.GenerateBackgroundResponse.
 * Use `create(GenerateBackgroundResponseSchema)` to create a new message.
 */
export declare const GenerateBackgroundResponseSchema: GenMessage<GenerateBackgroundResponse>;
/**
 * The live layers Neural keeps while it listens: drawn by each viewer's own client over the
 * tiles, never into anyone's video or the recording.
 *
 * @generated from message tank.thinktank.v1.SpeakerPoint
 */
export type SpeakerPoint = Message<"tank.thinktank.v1.SpeakerPoint"> & {
    /**
     * @generated from field: string user_id = 1;
     */
    userId: string;
    /**
     * @generated from field: string guest_id = 2;
     */
    guestId: string;
    /**
     * @generated from field: string name = 3;
     */
    name: string;
    /**
     * the person's title in the workspace; empty for a guest
     *
     * @generated from field: string role = 4;
     */
    role: string;
    /**
     * the point they are making now, a few words
     *
     * @generated from field: string point = 5;
     */
    point: string;
    /**
     * @generated from field: google.protobuf.Timestamp at = 6;
     */
    at?: Timestamp;
};
/**
 * Describes the message tank.thinktank.v1.SpeakerPoint.
 * Use `create(SpeakerPointSchema)` to create a new message.
 */
export declare const SpeakerPointSchema: GenMessage<SpeakerPoint>;
/**
 * Something in the workspace the speaker just talked about, shown behind them.
 *
 * @generated from message tank.thinktank.v1.ContextCard
 */
export type ContextCard = Message<"tank.thinktank.v1.ContextCard"> & {
    /**
     * @generated from field: string id = 1;
     */
    id: string;
    /**
     * @generated from field: tank.thinktank.v1.ContextKind kind = 2;
     */
    kind: ContextKind;
    /**
     * the page, task or board
     *
     * @generated from field: string ref_id = 3;
     */
    refId: string;
    /**
     * @generated from field: string title = 4;
     */
    title: string;
    /**
     * the passage that matched, a few lines
     *
     * @generated from field: string excerpt = 5;
     */
    excerpt: string;
    /**
     * a picture of it when it has one (a chart)
     *
     * @generated from field: string image_url = 6;
     */
    imageUrl: string;
    /**
     * @generated from field: string speaker_user_id = 7;
     */
    speakerUserId: string;
    /**
     * @generated from field: string speaker_guest_id = 8;
     */
    speakerGuestId: string;
    /**
     * what was said that pulled it up
     *
     * @generated from field: string phrase = 9;
     */
    phrase: string;
    /**
     * @generated from field: google.protobuf.Timestamp at = 10;
     */
    at?: Timestamp;
    /**
     * Only for people who may open it: guests and members without access never get the card.
     *
     * @generated from field: repeated string visible_to = 11;
     */
    visibleTo: string[];
};
/**
 * Describes the message tank.thinktank.v1.ContextCard.
 * Use `create(ContextCardSchema)` to create a new message.
 */
export declare const ContextCardSchema: GenMessage<ContextCard>;
/**
 * The room's tone, from the transcript and the silences.
 *
 * @generated from message tank.thinktank.v1.Mood
 */
export type Mood = Message<"tank.thinktank.v1.Mood"> & {
    /**
     * 0..100
     *
     * @generated from field: int32 energy = 1;
     */
    energy: number;
    /**
     * a word: focused, tense, upbeat, flat
     *
     * @generated from field: string tone = 2;
     */
    tone: string;
    /**
     * since anyone last spoke
     *
     * @generated from field: int32 quiet_seconds = 3;
     */
    quietSeconds: number;
    /**
     * for hosts only: a suggestion when the room has gone flat
     *
     * @generated from field: string nudge = 4;
     */
    nudge: string;
    /**
     * -100 (cooler) .. 100 (warmer), for mood lighting
     *
     * @generated from field: int32 warmth = 5;
     */
    warmth: number;
};
/**
 * Describes the message tank.thinktank.v1.Mood.
 * Use `create(MoodSchema)` to create a new message.
 */
export declare const MoodSchema: GenMessage<Mood>;
/**
 * @generated from message tank.thinktank.v1.LiveLayers
 */
export type LiveLayers = Message<"tank.thinktank.v1.LiveLayers"> & {
    /**
     * @generated from field: string think_tank_id = 1;
     */
    thinkTankId: string;
    /**
     * @generated from field: repeated tank.thinktank.v1.SpeakerPoint speakers = 2;
     */
    speakers: SpeakerPoint[];
    /**
     * newest last; for the caller only
     *
     * @generated from field: repeated tank.thinktank.v1.ContextCard context = 3;
     */
    context: ContextCard[];
    /**
     * @generated from field: repeated tank.thinktank.v1.AgendaItem agenda = 4;
     */
    agenda: AgendaItem[];
    /**
     * @generated from field: tank.thinktank.v1.Mood mood = 5;
     */
    mood?: Mood;
    /**
     * proposed in the last minutes, behind who said it
     *
     * @generated from field: repeated tank.thinktank.v1.TaskCandidate ribbon = 6;
     */
    ribbon: TaskCandidate[];
};
/**
 * Describes the message tank.thinktank.v1.LiveLayers.
 * Use `create(LiveLayersSchema)` to create a new message.
 */
export declare const LiveLayersSchema: GenMessage<LiveLayers>;
/**
 * For someone who joins late or reconnects; changes arrive as think_tank.layers.changed.
 *
 * @generated from message tank.thinktank.v1.GetLiveLayersRequest
 */
export type GetLiveLayersRequest = Message<"tank.thinktank.v1.GetLiveLayersRequest"> & {
    /**
     * @generated from field: string think_tank_id = 1;
     */
    thinkTankId: string;
};
/**
 * Describes the message tank.thinktank.v1.GetLiveLayersRequest.
 * Use `create(GetLiveLayersRequestSchema)` to create a new message.
 */
export declare const GetLiveLayersRequestSchema: GenMessage<GetLiveLayersRequest>;
/**
 * @generated from message tank.thinktank.v1.GetLiveLayersResponse
 */
export type GetLiveLayersResponse = Message<"tank.thinktank.v1.GetLiveLayersResponse"> & {
    /**
     * @generated from field: tank.thinktank.v1.LiveLayers layers = 1;
     */
    layers?: LiveLayers;
};
/**
 * Describes the message tank.thinktank.v1.GetLiveLayersResponse.
 * Use `create(GetLiveLayersResponseSchema)` to create a new message.
 */
export declare const GetLiveLayersResponseSchema: GenMessage<GetLiveLayersResponse>;
/**
 * Host only. Replaces the agenda; ids may be empty for new items.
 *
 * @generated from message tank.thinktank.v1.SetAgendaRequest
 */
export type SetAgendaRequest = Message<"tank.thinktank.v1.SetAgendaRequest"> & {
    /**
     * @generated from field: string think_tank_id = 1;
     */
    thinkTankId: string;
    /**
     * @generated from field: repeated tank.thinktank.v1.AgendaItem items = 2;
     */
    items: AgendaItem[];
};
/**
 * Describes the message tank.thinktank.v1.SetAgendaRequest.
 * Use `create(SetAgendaRequestSchema)` to create a new message.
 */
export declare const SetAgendaRequestSchema: GenMessage<SetAgendaRequest>;
/**
 * @generated from message tank.thinktank.v1.SetAgendaResponse
 */
export type SetAgendaResponse = Message<"tank.thinktank.v1.SetAgendaResponse"> & {
    /**
     * @generated from field: tank.thinktank.v1.ThinkTank think_tank = 1;
     */
    thinkTank?: ThinkTank;
};
/**
 * Describes the message tank.thinktank.v1.SetAgendaResponse.
 * Use `create(SetAgendaResponseSchema)` to create a new message.
 */
export declare const SetAgendaResponseSchema: GenMessage<SetAgendaResponse>;
/**
 * Each viewer's own subtitles language (BCP 47, e.g. "es"); empty turns them off. Lines in
 * another language arrive as think_tank.translated on the caller's own subject.
 *
 * @generated from message tank.thinktank.v1.SetSubtitlesLanguageRequest
 */
export type SetSubtitlesLanguageRequest = Message<"tank.thinktank.v1.SetSubtitlesLanguageRequest"> & {
    /**
     * @generated from field: string think_tank_id = 1;
     */
    thinkTankId: string;
    /**
     * @generated from field: string language = 2;
     */
    language: string;
};
/**
 * Describes the message tank.thinktank.v1.SetSubtitlesLanguageRequest.
 * Use `create(SetSubtitlesLanguageRequestSchema)` to create a new message.
 */
export declare const SetSubtitlesLanguageRequestSchema: GenMessage<SetSubtitlesLanguageRequest>;
/**
 * @generated from message tank.thinktank.v1.SetSubtitlesLanguageResponse
 */
export type SetSubtitlesLanguageResponse = Message<"tank.thinktank.v1.SetSubtitlesLanguageResponse"> & {};
/**
 * Describes the message tank.thinktank.v1.SetSubtitlesLanguageResponse.
 * Use `create(SetSubtitlesLanguageResponseSchema)` to create a new message.
 */
export declare const SetSubtitlesLanguageResponseSchema: GenMessage<SetSubtitlesLanguageResponse>;
/**
 * @generated from message tank.thinktank.v1.TranslatedLine
 */
export type TranslatedLine = Message<"tank.thinktank.v1.TranslatedLine"> & {
    /**
     * @generated from field: string segment_id = 1;
     */
    segmentId: string;
    /**
     * @generated from field: string speaker_user_id = 2;
     */
    speakerUserId: string;
    /**
     * @generated from field: string speaker_guest_id = 3;
     */
    speakerGuestId: string;
    /**
     * @generated from field: string speaker_name = 4;
     */
    speakerName: string;
    /**
     * @generated from field: string language = 5;
     */
    language: string;
    /**
     * @generated from field: string text = 6;
     */
    text: string;
};
/**
 * Describes the message tank.thinktank.v1.TranslatedLine.
 * Use `create(TranslatedLineSchema)` to create a new message.
 */
export declare const TranslatedLineSchema: GenMessage<TranslatedLine>;
/**
 * A still of the whiteboard behind the caller, taken on their device when it changes. Neural
 * reads it into the meeting's notes.
 *
 * @generated from message tank.thinktank.v1.SendWhiteboardSnapshotRequest
 */
export type SendWhiteboardSnapshotRequest = Message<"tank.thinktank.v1.SendWhiteboardSnapshotRequest"> & {
    /**
     * @generated from field: string think_tank_id = 1;
     */
    thinkTankId: string;
    /**
     * @generated from field: bytes image = 2;
     */
    image: Uint8Array;
    /**
     * @generated from field: string mime_type = 3;
     */
    mimeType: string;
};
/**
 * Describes the message tank.thinktank.v1.SendWhiteboardSnapshotRequest.
 * Use `create(SendWhiteboardSnapshotRequestSchema)` to create a new message.
 */
export declare const SendWhiteboardSnapshotRequestSchema: GenMessage<SendWhiteboardSnapshotRequest>;
/**
 * @generated from message tank.thinktank.v1.SendWhiteboardSnapshotResponse
 */
export type SendWhiteboardSnapshotResponse = Message<"tank.thinktank.v1.SendWhiteboardSnapshotResponse"> & {
    /**
     * @generated from field: string text = 1;
     */
    text: string;
};
/**
 * Describes the message tank.thinktank.v1.SendWhiteboardSnapshotResponse.
 * Use `create(SendWhiteboardSnapshotResponseSchema)` to create a new message.
 */
export declare const SendWhiteboardSnapshotResponseSchema: GenMessage<SendWhiteboardSnapshotResponse>;
/**
 * A still of the screen the caller is sharing, sent about every ten seconds while they share.
 * TANK's own vision model reads the words on it so the call is heard spelling them the way the
 * screen does. The picture is never stored; only the person sharing may send one.
 *
 * @generated from message tank.thinktank.v1.SendScreenFrameRequest
 */
export type SendScreenFrameRequest = Message<"tank.thinktank.v1.SendScreenFrameRequest"> & {
    /**
     * @generated from field: string think_tank_id = 1;
     */
    thinkTankId: string;
    /**
     * JPEG, PNG or WebP, at most 2 MB
     *
     * @generated from field: bytes image = 2;
     */
    image: Uint8Array;
    /**
     * @generated from field: string mime_type = 3;
     */
    mimeType: string;
};
/**
 * Describes the message tank.thinktank.v1.SendScreenFrameRequest.
 * Use `create(SendScreenFrameRequestSchema)` to create a new message.
 */
export declare const SendScreenFrameRequestSchema: GenMessage<SendScreenFrameRequest>;
/**
 * @generated from message tank.thinktank.v1.SendScreenFrameResponse
 */
export type SendScreenFrameResponse = Message<"tank.thinktank.v1.SendScreenFrameResponse"> & {
    /**
     * false when a frame was read moments ago or the vision model is away
     *
     * @generated from field: bool read = 1;
     */
    read: boolean;
};
/**
 * Describes the message tank.thinktank.v1.SendScreenFrameResponse.
 * Use `create(SendScreenFrameResponseSchema)` to create a new message.
 */
export declare const SendScreenFrameResponseSchema: GenMessage<SendScreenFrameResponse>;
/**
 * Open a Blueprint board on the stage, replacing any board already there. Ends nobody's screen share.
 *
 * @generated from message tank.thinktank.v1.ShareBoardRequest
 */
export type ShareBoardRequest = Message<"tank.thinktank.v1.ShareBoardRequest"> & {
    /**
     * @generated from field: string think_tank_id = 1;
     */
    thinkTankId: string;
    /**
     * @generated from field: string board_id = 2;
     */
    boardId: string;
    /**
     * @generated from field: string frame_id = 3;
     */
    frameId: string;
};
/**
 * Describes the message tank.thinktank.v1.ShareBoardRequest.
 * Use `create(ShareBoardRequestSchema)` to create a new message.
 */
export declare const ShareBoardRequestSchema: GenMessage<ShareBoardRequest>;
/**
 * @generated from message tank.thinktank.v1.ShareBoardResponse
 */
export type ShareBoardResponse = Message<"tank.thinktank.v1.ShareBoardResponse"> & {
    /**
     * @generated from field: tank.thinktank.v1.ThinkTank think_tank = 1;
     */
    thinkTank?: ThinkTank;
};
/**
 * Describes the message tank.thinktank.v1.ShareBoardResponse.
 * Use `create(ShareBoardResponseSchema)` to create a new message.
 */
export declare const ShareBoardResponseSchema: GenMessage<ShareBoardResponse>;
/**
 * The person who shared it, or a host.
 *
 * @generated from message tank.thinktank.v1.StopSharingBoardRequest
 */
export type StopSharingBoardRequest = Message<"tank.thinktank.v1.StopSharingBoardRequest"> & {
    /**
     * @generated from field: string think_tank_id = 1;
     */
    thinkTankId: string;
};
/**
 * Describes the message tank.thinktank.v1.StopSharingBoardRequest.
 * Use `create(StopSharingBoardRequestSchema)` to create a new message.
 */
export declare const StopSharingBoardRequestSchema: GenMessage<StopSharingBoardRequest>;
/**
 * @generated from message tank.thinktank.v1.StopSharingBoardResponse
 */
export type StopSharingBoardResponse = Message<"tank.thinktank.v1.StopSharingBoardResponse"> & {
    /**
     * @generated from field: tank.thinktank.v1.ThinkTank think_tank = 1;
     */
    thinkTank?: ThinkTank;
};
/**
 * Describes the message tank.thinktank.v1.StopSharingBoardResponse.
 * Use `create(StopSharingBoardResponseSchema)` to create a new message.
 */
export declare const StopSharingBoardResponseSchema: GenMessage<StopSharingBoardResponse>;
/**
 * Put a Library asset on the stage, replacing any asset already there, paused at the start.
 * The asset must be in a channel the person can see.
 *
 * @generated from message tank.thinktank.v1.ShareAssetRequest
 */
export type ShareAssetRequest = Message<"tank.thinktank.v1.ShareAssetRequest"> & {
    /**
     * @generated from field: string think_tank_id = 1;
     */
    thinkTankId: string;
    /**
     * @generated from field: string asset_id = 2;
     */
    assetId: string;
};
/**
 * Describes the message tank.thinktank.v1.ShareAssetRequest.
 * Use `create(ShareAssetRequestSchema)` to create a new message.
 */
export declare const ShareAssetRequestSchema: GenMessage<ShareAssetRequest>;
/**
 * @generated from message tank.thinktank.v1.ShareAssetResponse
 */
export type ShareAssetResponse = Message<"tank.thinktank.v1.ShareAssetResponse"> & {
    /**
     * @generated from field: tank.thinktank.v1.ThinkTank think_tank = 1;
     */
    thinkTank?: ThinkTank;
};
/**
 * Describes the message tank.thinktank.v1.ShareAssetResponse.
 * Use `create(ShareAssetResponseSchema)` to create a new message.
 */
export declare const ShareAssetResponseSchema: GenMessage<ShareAssetResponse>;
/**
 * The person who shared it, or a host.
 *
 * @generated from message tank.thinktank.v1.StopSharingAssetRequest
 */
export type StopSharingAssetRequest = Message<"tank.thinktank.v1.StopSharingAssetRequest"> & {
    /**
     * @generated from field: string think_tank_id = 1;
     */
    thinkTankId: string;
};
/**
 * Describes the message tank.thinktank.v1.StopSharingAssetRequest.
 * Use `create(StopSharingAssetRequestSchema)` to create a new message.
 */
export declare const StopSharingAssetRequestSchema: GenMessage<StopSharingAssetRequest>;
/**
 * @generated from message tank.thinktank.v1.StopSharingAssetResponse
 */
export type StopSharingAssetResponse = Message<"tank.thinktank.v1.StopSharingAssetResponse"> & {
    /**
     * @generated from field: tank.thinktank.v1.ThinkTank think_tank = 1;
     */
    thinkTank?: ThinkTank;
};
/**
 * Describes the message tank.thinktank.v1.StopSharingAssetResponse.
 * Use `create(StopSharingAssetResponseSchema)` to create a new message.
 */
export declare const StopSharingAssetResponseSchema: GenMessage<StopSharingAssetResponse>;
/**
 * Move or pause the shared playhead for everyone.
 *
 * @generated from message tank.thinktank.v1.SeekSharedAssetRequest
 */
export type SeekSharedAssetRequest = Message<"tank.thinktank.v1.SeekSharedAssetRequest"> & {
    /**
     * @generated from field: string think_tank_id = 1;
     */
    thinkTankId: string;
    /**
     * @generated from field: int64 position_ms = 2;
     */
    positionMs: bigint;
    /**
     * @generated from field: bool playing = 3;
     */
    playing: boolean;
};
/**
 * Describes the message tank.thinktank.v1.SeekSharedAssetRequest.
 * Use `create(SeekSharedAssetRequestSchema)` to create a new message.
 */
export declare const SeekSharedAssetRequestSchema: GenMessage<SeekSharedAssetRequest>;
/**
 * @generated from message tank.thinktank.v1.SeekSharedAssetResponse
 */
export type SeekSharedAssetResponse = Message<"tank.thinktank.v1.SeekSharedAssetResponse"> & {
    /**
     * @generated from field: tank.thinktank.v1.ThinkTank think_tank = 1;
     */
    thinkTank?: ThinkTank;
};
/**
 * Describes the message tank.thinktank.v1.SeekSharedAssetResponse.
 * Use `create(SeekSharedAssetResponseSchema)` to create a new message.
 */
export declare const SeekSharedAssetResponseSchema: GenMessage<SeekSharedAssetResponse>;
/**
 * Ask Neural for a moment in the shared asset ("where she mentions the budget"). Neural
 * answers from the asset's transcript and shot log and moves the playhead there for
 * everyone; found is false, and the playhead stays, when nothing in the asset matches.
 * The same happens when someone says "Neural, pull up ..." in the call with Neural on.
 *
 * @generated from message tank.thinktank.v1.AskSharedAssetRequest
 */
export type AskSharedAssetRequest = Message<"tank.thinktank.v1.AskSharedAssetRequest"> & {
    /**
     * @generated from field: string think_tank_id = 1;
     */
    thinkTankId: string;
    /**
     * @generated from field: string question = 2;
     */
    question: string;
};
/**
 * Describes the message tank.thinktank.v1.AskSharedAssetRequest.
 * Use `create(AskSharedAssetRequestSchema)` to create a new message.
 */
export declare const AskSharedAssetRequestSchema: GenMessage<AskSharedAssetRequest>;
/**
 * @generated from message tank.thinktank.v1.AskSharedAssetResponse
 */
export type AskSharedAssetResponse = Message<"tank.thinktank.v1.AskSharedAssetResponse"> & {
    /**
     * @generated from field: tank.thinktank.v1.ThinkTank think_tank = 1;
     */
    thinkTank?: ThinkTank;
    /**
     * @generated from field: bool found = 2;
     */
    found: boolean;
    /**
     * @generated from field: string answer = 3;
     */
    answer: string;
};
/**
 * Describes the message tank.thinktank.v1.AskSharedAssetResponse.
 * Use `create(AskSharedAssetResponseSchema)` to create a new message.
 */
export declare const AskSharedAssetResponseSchema: GenMessage<AskSharedAssetResponse>;
/**
 * When the call ends, each tile turns into that person's card before the window closes.
 *
 * @generated from message tank.thinktank.v1.RecapCard
 */
export type RecapCard = Message<"tank.thinktank.v1.RecapCard"> & {
    /**
     * @generated from field: string user_id = 1;
     */
    userId: string;
    /**
     * @generated from field: string guest_id = 2;
     */
    guestId: string;
    /**
     * @generated from field: string name = 3;
     */
    name: string;
    /**
     * their points, a few short lines
     *
     * @generated from field: repeated string said = 4;
     */
    said: string[];
    /**
     * what they took on
     *
     * @generated from field: repeated tank.thinktank.v1.MeetingTodo todos = 5;
     */
    todos: MeetingTodo[];
};
/**
 * Describes the message tank.thinktank.v1.RecapCard.
 * Use `create(RecapCardSchema)` to create a new message.
 */
export declare const RecapCardSchema: GenMessage<RecapCard>;
/**
 * @generated from message tank.thinktank.v1.GetRecapRequest
 */
export type GetRecapRequest = Message<"tank.thinktank.v1.GetRecapRequest"> & {
    /**
     * @generated from field: string think_tank_id = 1;
     */
    thinkTankId: string;
};
/**
 * Describes the message tank.thinktank.v1.GetRecapRequest.
 * Use `create(GetRecapRequestSchema)` to create a new message.
 */
export declare const GetRecapRequestSchema: GenMessage<GetRecapRequest>;
/**
 * @generated from message tank.thinktank.v1.GetRecapResponse
 */
export type GetRecapResponse = Message<"tank.thinktank.v1.GetRecapResponse"> & {
    /**
     * @generated from field: repeated tank.thinktank.v1.RecapCard cards = 1;
     */
    cards: RecapCard[];
    /**
     * @generated from field: repeated string summary = 2;
     */
    summary: string[];
};
/**
 * Describes the message tank.thinktank.v1.GetRecapResponse.
 * Use `create(GetRecapResponseSchema)` to create a new message.
 */
export declare const GetRecapResponseSchema: GenMessage<GetRecapResponse>;
/**
 * @generated from message tank.thinktank.v1.ListCalendarConnectionsRequest
 */
export type ListCalendarConnectionsRequest = Message<"tank.thinktank.v1.ListCalendarConnectionsRequest"> & {
    /**
     * @generated from field: string workspace_id = 1;
     */
    workspaceId: string;
};
/**
 * Describes the message tank.thinktank.v1.ListCalendarConnectionsRequest.
 * Use `create(ListCalendarConnectionsRequestSchema)` to create a new message.
 */
export declare const ListCalendarConnectionsRequestSchema: GenMessage<ListCalendarConnectionsRequest>;
/**
 * @generated from message tank.thinktank.v1.ListCalendarConnectionsResponse
 */
export type ListCalendarConnectionsResponse = Message<"tank.thinktank.v1.ListCalendarConnectionsResponse"> & {
    /**
     * @generated from field: repeated tank.thinktank.v1.CalendarConnection connections = 1;
     */
    connections: CalendarConnection[];
};
/**
 * Describes the message tank.thinktank.v1.ListCalendarConnectionsResponse.
 * Use `create(ListCalendarConnectionsResponseSchema)` to create a new message.
 */
export declare const ListCalendarConnectionsResponseSchema: GenMessage<ListCalendarConnectionsResponse>;
/**
 * @generated from message tank.thinktank.v1.DisconnectCalendarRequest
 */
export type DisconnectCalendarRequest = Message<"tank.thinktank.v1.DisconnectCalendarRequest"> & {
    /**
     * @generated from field: string connection_id = 1;
     */
    connectionId: string;
};
/**
 * Describes the message tank.thinktank.v1.DisconnectCalendarRequest.
 * Use `create(DisconnectCalendarRequestSchema)` to create a new message.
 */
export declare const DisconnectCalendarRequestSchema: GenMessage<DisconnectCalendarRequest>;
/**
 * @generated from message tank.thinktank.v1.DisconnectCalendarResponse
 */
export type DisconnectCalendarResponse = Message<"tank.thinktank.v1.DisconnectCalendarResponse"> & {};
/**
 * Describes the message tank.thinktank.v1.DisconnectCalendarResponse.
 * Use `create(DisconnectCalendarResponseSchema)` to create a new message.
 */
export declare const DisconnectCalendarResponseSchema: GenMessage<DisconnectCalendarResponse>;
/**
 * A Think Tank is a video meeting (LiveKit room tt-{workspace_id}-{id}) that
 * replaces Huddles. It is started from a DM or a channel ("tread") and every
 * member of that conversation is alerted.
 *
 * @generated from enum tank.thinktank.v1.ThinkTankState
 */
export declare enum ThinkTankState {
    /**
     * @generated from enum value: THINK_TANK_STATE_UNSPECIFIED = 0;
     */
    UNSPECIFIED = 0,
    /**
     * @generated from enum value: THINK_TANK_STATE_LIVE = 1;
     */
    LIVE = 1,
    /**
     * @generated from enum value: THINK_TANK_STATE_ENDED = 2;
     */
    ENDED = 2
}
/**
 * Describes the enum tank.thinktank.v1.ThinkTankState.
 */
export declare const ThinkTankStateSchema: GenEnum<ThinkTankState>;
/**
 * @generated from enum tank.thinktank.v1.AgendaItemState
 */
export declare enum AgendaItemState {
    /**
     * @generated from enum value: AGENDA_ITEM_STATE_UNSPECIFIED = 0;
     */
    UNSPECIFIED = 0,
    /**
     * @generated from enum value: AGENDA_ITEM_STATE_PENDING = 1;
     */
    PENDING = 1,
    /**
     * what the talk is on now
     *
     * @generated from enum value: AGENDA_ITEM_STATE_CURRENT = 2;
     */
    CURRENT = 2,
    /**
     * Neural heard it covered, or the host ticked it
     *
     * @generated from enum value: AGENDA_ITEM_STATE_DONE = 3;
     */
    DONE = 3
}
/**
 * Describes the enum tank.thinktank.v1.AgendaItemState.
 */
export declare const AgendaItemStateSchema: GenEnum<AgendaItemState>;
/**
 * A guest's place at the door of a meeting.
 *
 * @generated from enum tank.thinktank.v1.GuestState
 */
export declare enum GuestState {
    /**
     * @generated from enum value: GUEST_STATE_UNSPECIFIED = 0;
     */
    UNSPECIFIED = 0,
    /**
     * has the link, has not asked to come in
     *
     * @generated from enum value: GUEST_STATE_INVITED = 1;
     */
    INVITED = 1,
    /**
     * in the lobby
     *
     * @generated from enum value: GUEST_STATE_WAITING = 2;
     */
    WAITING = 2,
    /**
     * the host let them in
     *
     * @generated from enum value: GUEST_STATE_ADMITTED = 3;
     */
    ADMITTED = 3,
    /**
     * the host turned them away
     *
     * @generated from enum value: GUEST_STATE_DENIED = 4;
     */
    DENIED = 4
}
/**
 * Describes the enum tank.thinktank.v1.GuestState.
 */
export declare const GuestStateSchema: GenEnum<GuestState>;
/**
 * Recording lifecycle of a think tank. Only a recorded meeting is ever transcribed.
 *
 * @generated from enum tank.thinktank.v1.RecordingState
 */
export declare enum RecordingState {
    /**
     * @generated from enum value: RECORDING_STATE_UNSPECIFIED = 0;
     */
    UNSPECIFIED = 0,
    /**
     * never recorded
     *
     * @generated from enum value: RECORDING_STATE_NONE = 1;
     */
    NONE = 1,
    /**
     * a host started it and the egress is running
     *
     * @generated from enum value: RECORDING_STATE_RECORDING = 2;
     */
    RECORDING = 2,
    /**
     * stopped; transcript being produced
     *
     * @generated from enum value: RECORDING_STATE_PROCESSING = 3;
     */
    PROCESSING = 3,
    /**
     * transcript written; task candidates follow
     *
     * @generated from enum value: RECORDING_STATE_READY = 4;
     */
    READY = 4,
    /**
     * see failure_reason
     *
     * @generated from enum value: RECORDING_STATE_FAILED = 5;
     */
    FAILED = 5
}
/**
 * Describes the enum tank.thinktank.v1.RecordingState.
 */
export declare const RecordingStateSchema: GenEnum<RecordingState>;
/**
 * The recording's key moments (decisions and tasks), cut into one short clip once it is
 * processed. Each clip shows its transcript quote behind the person who said it.
 *
 * @generated from enum tank.thinktank.v1.HighlightReelState
 */
export declare enum HighlightReelState {
    /**
     * @generated from enum value: HIGHLIGHT_REEL_STATE_UNSPECIFIED = 0;
     */
    UNSPECIFIED = 0,
    /**
     * @generated from enum value: HIGHLIGHT_REEL_STATE_PROCESSING = 1;
     */
    PROCESSING = 1,
    /**
     * @generated from enum value: HIGHLIGHT_REEL_STATE_READY = 2;
     */
    READY = 2,
    /**
     * @generated from enum value: HIGHLIGHT_REEL_STATE_FAILED = 3;
     */
    FAILED = 3,
    /**
     * nothing worth cutting was said
     *
     * @generated from enum value: HIGHLIGHT_REEL_STATE_NONE = 4;
     */
    NONE = 4
}
/**
 * Describes the enum tank.thinktank.v1.HighlightReelState.
 */
export declare const HighlightReelStateSchema: GenEnum<HighlightReelState>;
/**
 * @generated from enum tank.thinktank.v1.HighlightKind
 */
export declare enum HighlightKind {
    /**
     * @generated from enum value: HIGHLIGHT_KIND_UNSPECIFIED = 0;
     */
    UNSPECIFIED = 0,
    /**
     * @generated from enum value: HIGHLIGHT_KIND_DECISION = 1;
     */
    DECISION = 1,
    /**
     * @generated from enum value: HIGHLIGHT_KIND_TASK = 2;
     */
    TASK = 2,
    /**
     * @generated from enum value: HIGHLIGHT_KIND_TODO = 3;
     */
    TODO = 3
}
/**
 * Describes the enum tank.thinktank.v1.HighlightKind.
 */
export declare const HighlightKindSchema: GenEnum<HighlightKind>;
/**
 * @generated from enum tank.thinktank.v1.TaskCandidateStatus
 */
export declare enum TaskCandidateStatus {
    /**
     * @generated from enum value: TASK_CANDIDATE_STATUS_UNSPECIFIED = 0;
     */
    UNSPECIFIED = 0,
    /**
     * waiting for every attendee to approve
     *
     * @generated from enum value: TASK_CANDIDATE_STATUS_PROPOSED = 1;
     */
    PROPOSED = 1,
    /**
     * every attendee approved; the task is being created
     *
     * @generated from enum value: TASK_CANDIDATE_STATUS_APPROVED = 2;
     */
    APPROVED = 2,
    /**
     * any attendee declined; nothing is created
     *
     * @generated from enum value: TASK_CANDIDATE_STATUS_DECLINED = 3;
     */
    DECLINED = 3,
    /**
     * a real task exists; task_id is set
     *
     * @generated from enum value: TASK_CANDIDATE_STATUS_CREATED = 4;
     */
    CREATED = 4
}
/**
 * Describes the enum tank.thinktank.v1.TaskCandidateStatus.
 */
export declare const TaskCandidateStatusSchema: GenEnum<TaskCandidateStatus>;
/**
 * @generated from enum tank.thinktank.v1.TaskCandidateDecision
 */
export declare enum TaskCandidateDecision {
    /**
     * @generated from enum value: TASK_CANDIDATE_DECISION_UNSPECIFIED = 0;
     */
    UNSPECIFIED = 0,
    /**
     * @generated from enum value: TASK_CANDIDATE_DECISION_APPROVE = 1;
     */
    APPROVE = 1,
    /**
     * @generated from enum value: TASK_CANDIDATE_DECISION_DECLINE = 2;
     */
    DECLINE = 2
}
/**
 * Describes the enum tank.thinktank.v1.TaskCandidateDecision.
 */
export declare const TaskCandidateDecisionSchema: GenEnum<TaskCandidateDecision>;
/**
 * Two-way calendar sync with Google or Outlook.
 *
 * @generated from enum tank.thinktank.v1.CalendarProvider
 */
export declare enum CalendarProvider {
    /**
     * @generated from enum value: CALENDAR_PROVIDER_UNSPECIFIED = 0;
     */
    UNSPECIFIED = 0,
    /**
     * @generated from enum value: CALENDAR_PROVIDER_GOOGLE = 1;
     */
    GOOGLE = 1,
    /**
     * @generated from enum value: CALENDAR_PROVIDER_OUTLOOK = 2;
     */
    OUTLOOK = 2
}
/**
 * Describes the enum tank.thinktank.v1.CalendarProvider.
 */
export declare const CalendarProviderSchema: GenEnum<CalendarProvider>;
/**
 * Backgrounds. Every effect runs on the caller's own device before the video leaves it; the
 * server only keeps the pictures and each person's choice.
 *
 * @generated from enum tank.thinktank.v1.BackgroundMode
 */
export declare enum BackgroundMode {
    /**
     * @generated from enum value: BACKGROUND_MODE_UNSPECIFIED = 0;
     */
    UNSPECIFIED = 0,
    /**
     * @generated from enum value: BACKGROUND_MODE_NONE = 1;
     */
    NONE = 1,
    /**
     * @generated from enum value: BACKGROUND_MODE_BLUR = 2;
     */
    BLUR = 2,
    /**
     * a still from the library
     *
     * @generated from enum value: BACKGROUND_MODE_IMAGE = 3;
     */
    IMAGE = 3,
    /**
     * a looping clip from the library
     *
     * @generated from enum value: BACKGROUND_MODE_VIDEO = 4;
     */
    VIDEO = 4,
    /**
     * What Neural pulls up as the person talks (an Atlas page, chart or task) stands behind
     * them; blur until there is something to show.
     *
     * @generated from enum value: BACKGROUND_MODE_CONTEXT = 5;
     */
    CONTEXT = 5
}
/**
 * Describes the enum tank.thinktank.v1.BackgroundMode.
 */
export declare const BackgroundModeSchema: GenEnum<BackgroundMode>;
/**
 * @generated from enum tank.thinktank.v1.BackgroundKind
 */
export declare enum BackgroundKind {
    /**
     * @generated from enum value: BACKGROUND_KIND_UNSPECIFIED = 0;
     */
    UNSPECIFIED = 0,
    /**
     * @generated from enum value: BACKGROUND_KIND_IMAGE = 1;
     */
    IMAGE = 1,
    /**
     * @generated from enum value: BACKGROUND_KIND_VIDEO = 2;
     */
    VIDEO = 2
}
/**
 * Describes the enum tank.thinktank.v1.BackgroundKind.
 */
export declare const BackgroundKindSchema: GenEnum<BackgroundKind>;
/**
 * @generated from enum tank.thinktank.v1.ContextKind
 */
export declare enum ContextKind {
    /**
     * @generated from enum value: CONTEXT_KIND_UNSPECIFIED = 0;
     */
    UNSPECIFIED = 0,
    /**
     * an Atlas page
     *
     * @generated from enum value: CONTEXT_KIND_PAGE = 1;
     */
    PAGE = 1,
    /**
     * @generated from enum value: CONTEXT_KIND_TASK = 2;
     */
    TASK = 2,
    /**
     * a chart on an Atlas page or a board
     *
     * @generated from enum value: CONTEXT_KIND_CHART = 3;
     */
    CHART = 3,
    /**
     * @generated from enum value: CONTEXT_KIND_BOARD = 4;
     */
    BOARD = 4
}
/**
 * Describes the enum tank.thinktank.v1.ContextKind.
 */
export declare const ContextKindSchema: GenEnum<ContextKind>;
/**
 * @generated from service tank.thinktank.v1.ThinkTankService
 */
export declare const ThinkTankService: GenService<{
    /**
     * @generated from rpc tank.thinktank.v1.ThinkTankService.StartThinkTank
     */
    startThinkTank: {
        methodKind: "unary";
        input: typeof StartThinkTankRequestSchema;
        output: typeof StartThinkTankResponseSchema;
    };
    /**
     * @generated from rpc tank.thinktank.v1.ThinkTankService.JoinThinkTank
     */
    joinThinkTank: {
        methodKind: "unary";
        input: typeof JoinThinkTankRequestSchema;
        output: typeof JoinThinkTankResponseSchema;
    };
    /**
     * @generated from rpc tank.thinktank.v1.ThinkTankService.LeaveThinkTank
     */
    leaveThinkTank: {
        methodKind: "unary";
        input: typeof LeaveThinkTankRequestSchema;
        output: typeof LeaveThinkTankResponseSchema;
    };
    /**
     * @generated from rpc tank.thinktank.v1.ThinkTankService.EndThinkTank
     */
    endThinkTank: {
        methodKind: "unary";
        input: typeof EndThinkTankRequestSchema;
        output: typeof EndThinkTankResponseSchema;
    };
    /**
     * @generated from rpc tank.thinktank.v1.ThinkTankService.GetThinkTank
     */
    getThinkTank: {
        methodKind: "unary";
        input: typeof GetThinkTankRequestSchema;
        output: typeof GetThinkTankResponseSchema;
    };
    /**
     * @generated from rpc tank.thinktank.v1.ThinkTankService.GetActiveThinkTank
     */
    getActiveThinkTank: {
        methodKind: "unary";
        input: typeof GetActiveThinkTankRequestSchema;
        output: typeof GetActiveThinkTankResponseSchema;
    };
    /**
     * @generated from rpc tank.thinktank.v1.ThinkTankService.ListActiveThinkTanks
     */
    listActiveThinkTanks: {
        methodKind: "unary";
        input: typeof ListActiveThinkTanksRequestSchema;
        output: typeof ListActiveThinkTanksResponseSchema;
    };
    /**
     * @generated from rpc tank.thinktank.v1.ThinkTankService.SetParticipantState
     */
    setParticipantState: {
        methodKind: "unary";
        input: typeof SetParticipantStateRequestSchema;
        output: typeof SetParticipantStateResponseSchema;
    };
    /**
     * @generated from rpc tank.thinktank.v1.ThinkTankService.MuteParticipant
     */
    muteParticipant: {
        methodKind: "unary";
        input: typeof MuteParticipantRequestSchema;
        output: typeof MuteParticipantResponseSchema;
    };
    /**
     * @generated from rpc tank.thinktank.v1.ThinkTankService.RemoveParticipant
     */
    removeParticipant: {
        methodKind: "unary";
        input: typeof RemoveParticipantRequestSchema;
        output: typeof RemoveParticipantResponseSchema;
    };
    /**
     * @generated from rpc tank.thinktank.v1.ThinkTankService.SetLocked
     */
    setLocked: {
        methodKind: "unary";
        input: typeof SetLockedRequestSchema;
        output: typeof SetLockedResponseSchema;
    };
    /**
     * @generated from rpc tank.thinktank.v1.ThinkTankService.PromoteHost
     */
    promoteHost: {
        methodKind: "unary";
        input: typeof PromoteHostRequestSchema;
        output: typeof PromoteHostResponseSchema;
    };
    /**
     * @generated from rpc tank.thinktank.v1.ThinkTankService.AdmitGuest
     */
    admitGuest: {
        methodKind: "unary";
        input: typeof AdmitGuestRequestSchema;
        output: typeof AdmitGuestResponseSchema;
    };
    /**
     * @generated from rpc tank.thinktank.v1.ThinkTankService.GetEntitlement
     */
    getEntitlement: {
        methodKind: "unary";
        input: typeof GetEntitlementRequestSchema;
        output: typeof GetEntitlementResponseSchema;
    };
    /**
     * @generated from rpc tank.thinktank.v1.ThinkTankService.StartRecording
     */
    startRecording: {
        methodKind: "unary";
        input: typeof StartRecordingRequestSchema;
        output: typeof StartRecordingResponseSchema;
    };
    /**
     * @generated from rpc tank.thinktank.v1.ThinkTankService.StopRecording
     */
    stopRecording: {
        methodKind: "unary";
        input: typeof StopRecordingRequestSchema;
        output: typeof StopRecordingResponseSchema;
    };
    /**
     * @generated from rpc tank.thinktank.v1.ThinkTankService.GetRecording
     */
    getRecording: {
        methodKind: "unary";
        input: typeof GetRecordingRequestSchema;
        output: typeof GetRecordingResponseSchema;
    };
    /**
     * @generated from rpc tank.thinktank.v1.ThinkTankService.ListTranscript
     */
    listTranscript: {
        methodKind: "unary";
        input: typeof ListTranscriptRequestSchema;
        output: typeof ListTranscriptResponseSchema;
    };
    /**
     * @generated from rpc tank.thinktank.v1.ThinkTankService.FixTranscript
     */
    fixTranscript: {
        methodKind: "unary";
        input: typeof FixTranscriptRequestSchema;
        output: typeof FixTranscriptResponseSchema;
    };
    /**
     * @generated from rpc tank.thinktank.v1.ThinkTankService.SendScreenFrame
     */
    sendScreenFrame: {
        methodKind: "unary";
        input: typeof SendScreenFrameRequestSchema;
        output: typeof SendScreenFrameResponseSchema;
    };
    /**
     * @generated from rpc tank.thinktank.v1.ThinkTankService.ListTaskCandidates
     */
    listTaskCandidates: {
        methodKind: "unary";
        input: typeof ListTaskCandidatesRequestSchema;
        output: typeof ListTaskCandidatesResponseSchema;
    };
    /**
     * @generated from rpc tank.thinktank.v1.ThinkTankService.DecideTaskCandidate
     */
    decideTaskCandidate: {
        methodKind: "unary";
        input: typeof DecideTaskCandidateRequestSchema;
        output: typeof DecideTaskCandidateResponseSchema;
    };
    /**
     * @generated from rpc tank.thinktank.v1.ThinkTankService.SetNeural
     */
    setNeural: {
        methodKind: "unary";
        input: typeof SetNeuralRequestSchema;
        output: typeof SetNeuralResponseSchema;
    };
    /**
     * @generated from rpc tank.thinktank.v1.ThinkTankService.ScheduleThinkTank
     */
    scheduleThinkTank: {
        methodKind: "unary";
        input: typeof ScheduleThinkTankRequestSchema;
        output: typeof ScheduleThinkTankResponseSchema;
    };
    /**
     * @generated from rpc tank.thinktank.v1.ThinkTankService.ListScheduledThinkTanks
     */
    listScheduledThinkTanks: {
        methodKind: "unary";
        input: typeof ListScheduledThinkTanksRequestSchema;
        output: typeof ListScheduledThinkTanksResponseSchema;
    };
    /**
     * @generated from rpc tank.thinktank.v1.ThinkTankService.CancelScheduledThinkTank
     */
    cancelScheduledThinkTank: {
        methodKind: "unary";
        input: typeof CancelScheduledThinkTankRequestSchema;
        output: typeof CancelScheduledThinkTankResponseSchema;
    };
    /**
     * @generated from rpc tank.thinktank.v1.ThinkTankService.SendReaction
     */
    sendReaction: {
        methodKind: "unary";
        input: typeof SendReactionRequestSchema;
        output: typeof SendReactionResponseSchema;
    };
    /**
     * @generated from rpc tank.thinktank.v1.ThinkTankService.SendCaption
     */
    sendCaption: {
        methodKind: "unary";
        input: typeof SendCaptionRequestSchema;
        output: typeof SendCaptionResponseSchema;
    };
    /**
     * @generated from rpc tank.thinktank.v1.ThinkTankService.SendLiveAudio
     */
    sendLiveAudio: {
        methodKind: "unary";
        input: typeof SendLiveAudioRequestSchema;
        output: typeof SendLiveAudioResponseSchema;
    };
    /**
     * @generated from rpc tank.thinktank.v1.ThinkTankService.CreatePoll
     */
    createPoll: {
        methodKind: "unary";
        input: typeof CreatePollRequestSchema;
        output: typeof CreatePollResponseSchema;
    };
    /**
     * @generated from rpc tank.thinktank.v1.ThinkTankService.VotePoll
     */
    votePoll: {
        methodKind: "unary";
        input: typeof VotePollRequestSchema;
        output: typeof VotePollResponseSchema;
    };
    /**
     * @generated from rpc tank.thinktank.v1.ThinkTankService.ClosePoll
     */
    closePoll: {
        methodKind: "unary";
        input: typeof ClosePollRequestSchema;
        output: typeof ClosePollResponseSchema;
    };
    /**
     * @generated from rpc tank.thinktank.v1.ThinkTankService.ListPolls
     */
    listPolls: {
        methodKind: "unary";
        input: typeof ListPollsRequestSchema;
        output: typeof ListPollsResponseSchema;
    };
    /**
     * @generated from rpc tank.thinktank.v1.ThinkTankService.AskQuestion
     */
    askQuestion: {
        methodKind: "unary";
        input: typeof AskQuestionRequestSchema;
        output: typeof AskQuestionResponseSchema;
    };
    /**
     * @generated from rpc tank.thinktank.v1.ThinkTankService.UpvoteQuestion
     */
    upvoteQuestion: {
        methodKind: "unary";
        input: typeof UpvoteQuestionRequestSchema;
        output: typeof UpvoteQuestionResponseSchema;
    };
    /**
     * @generated from rpc tank.thinktank.v1.ThinkTankService.MarkQuestionAnswered
     */
    markQuestionAnswered: {
        methodKind: "unary";
        input: typeof MarkQuestionAnsweredRequestSchema;
        output: typeof MarkQuestionAnsweredResponseSchema;
    };
    /**
     * @generated from rpc tank.thinktank.v1.ThinkTankService.ListQuestions
     */
    listQuestions: {
        methodKind: "unary";
        input: typeof ListQuestionsRequestSchema;
        output: typeof ListQuestionsResponseSchema;
    };
    /**
     * @generated from rpc tank.thinktank.v1.ThinkTankService.CreateBreakouts
     */
    createBreakouts: {
        methodKind: "unary";
        input: typeof CreateBreakoutsRequestSchema;
        output: typeof CreateBreakoutsResponseSchema;
    };
    /**
     * @generated from rpc tank.thinktank.v1.ThinkTankService.CloseBreakouts
     */
    closeBreakouts: {
        methodKind: "unary";
        input: typeof CloseBreakoutsRequestSchema;
        output: typeof CloseBreakoutsResponseSchema;
    };
    /**
     * @generated from rpc tank.thinktank.v1.ThinkTankService.ListBreakouts
     */
    listBreakouts: {
        methodKind: "unary";
        input: typeof ListBreakoutsRequestSchema;
        output: typeof ListBreakoutsResponseSchema;
    };
    /**
     * @generated from rpc tank.thinktank.v1.ThinkTankService.JoinBreakout
     */
    joinBreakout: {
        methodKind: "unary";
        input: typeof JoinBreakoutRequestSchema;
        output: typeof JoinBreakoutResponseSchema;
    };
    /**
     * @generated from rpc tank.thinktank.v1.ThinkTankService.OpenWhiteboard
     */
    openWhiteboard: {
        methodKind: "unary";
        input: typeof OpenWhiteboardRequestSchema;
        output: typeof OpenWhiteboardResponseSchema;
    };
    /**
     * @generated from rpc tank.thinktank.v1.ThinkTankService.StartCalendarConnect
     */
    startCalendarConnect: {
        methodKind: "unary";
        input: typeof StartCalendarConnectRequestSchema;
        output: typeof StartCalendarConnectResponseSchema;
    };
    /**
     * @generated from rpc tank.thinktank.v1.ThinkTankService.ListCalendarConnections
     */
    listCalendarConnections: {
        methodKind: "unary";
        input: typeof ListCalendarConnectionsRequestSchema;
        output: typeof ListCalendarConnectionsResponseSchema;
    };
    /**
     * @generated from rpc tank.thinktank.v1.ThinkTankService.DisconnectCalendar
     */
    disconnectCalendar: {
        methodKind: "unary";
        input: typeof DisconnectCalendarRequestSchema;
        output: typeof DisconnectCalendarResponseSchema;
    };
    /**
     * @generated from rpc tank.thinktank.v1.ThinkTankService.GetBackgroundSettings
     */
    getBackgroundSettings: {
        methodKind: "unary";
        input: typeof GetBackgroundSettingsRequestSchema;
        output: typeof GetBackgroundSettingsResponseSchema;
    };
    /**
     * @generated from rpc tank.thinktank.v1.ThinkTankService.SetBackgroundSettings
     */
    setBackgroundSettings: {
        methodKind: "unary";
        input: typeof SetBackgroundSettingsRequestSchema;
        output: typeof SetBackgroundSettingsResponseSchema;
    };
    /**
     * @generated from rpc tank.thinktank.v1.ThinkTankService.ListBackgrounds
     */
    listBackgrounds: {
        methodKind: "unary";
        input: typeof ListBackgroundsRequestSchema;
        output: typeof ListBackgroundsResponseSchema;
    };
    /**
     * @generated from rpc tank.thinktank.v1.ThinkTankService.UploadBackground
     */
    uploadBackground: {
        methodKind: "unary";
        input: typeof UploadBackgroundRequestSchema;
        output: typeof UploadBackgroundResponseSchema;
    };
    /**
     * @generated from rpc tank.thinktank.v1.ThinkTankService.DeleteBackground
     */
    deleteBackground: {
        methodKind: "unary";
        input: typeof DeleteBackgroundRequestSchema;
        output: typeof DeleteBackgroundResponseSchema;
    };
    /**
     * @generated from rpc tank.thinktank.v1.ThinkTankService.GenerateBackground
     */
    generateBackground: {
        methodKind: "unary";
        input: typeof GenerateBackgroundRequestSchema;
        output: typeof GenerateBackgroundResponseSchema;
    };
    /**
     * @generated from rpc tank.thinktank.v1.ThinkTankService.GetLiveLayers
     */
    getLiveLayers: {
        methodKind: "unary";
        input: typeof GetLiveLayersRequestSchema;
        output: typeof GetLiveLayersResponseSchema;
    };
    /**
     * @generated from rpc tank.thinktank.v1.ThinkTankService.SetAgenda
     */
    setAgenda: {
        methodKind: "unary";
        input: typeof SetAgendaRequestSchema;
        output: typeof SetAgendaResponseSchema;
    };
    /**
     * @generated from rpc tank.thinktank.v1.ThinkTankService.SetSubtitlesLanguage
     */
    setSubtitlesLanguage: {
        methodKind: "unary";
        input: typeof SetSubtitlesLanguageRequestSchema;
        output: typeof SetSubtitlesLanguageResponseSchema;
    };
    /**
     * @generated from rpc tank.thinktank.v1.ThinkTankService.SendWhiteboardSnapshot
     */
    sendWhiteboardSnapshot: {
        methodKind: "unary";
        input: typeof SendWhiteboardSnapshotRequestSchema;
        output: typeof SendWhiteboardSnapshotResponseSchema;
    };
    /**
     * @generated from rpc tank.thinktank.v1.ThinkTankService.ShareBoard
     */
    shareBoard: {
        methodKind: "unary";
        input: typeof ShareBoardRequestSchema;
        output: typeof ShareBoardResponseSchema;
    };
    /**
     * @generated from rpc tank.thinktank.v1.ThinkTankService.StopSharingBoard
     */
    stopSharingBoard: {
        methodKind: "unary";
        input: typeof StopSharingBoardRequestSchema;
        output: typeof StopSharingBoardResponseSchema;
    };
    /**
     * @generated from rpc tank.thinktank.v1.ThinkTankService.ShareAsset
     */
    shareAsset: {
        methodKind: "unary";
        input: typeof ShareAssetRequestSchema;
        output: typeof ShareAssetResponseSchema;
    };
    /**
     * @generated from rpc tank.thinktank.v1.ThinkTankService.StopSharingAsset
     */
    stopSharingAsset: {
        methodKind: "unary";
        input: typeof StopSharingAssetRequestSchema;
        output: typeof StopSharingAssetResponseSchema;
    };
    /**
     * @generated from rpc tank.thinktank.v1.ThinkTankService.SeekSharedAsset
     */
    seekSharedAsset: {
        methodKind: "unary";
        input: typeof SeekSharedAssetRequestSchema;
        output: typeof SeekSharedAssetResponseSchema;
    };
    /**
     * @generated from rpc tank.thinktank.v1.ThinkTankService.AskSharedAsset
     */
    askSharedAsset: {
        methodKind: "unary";
        input: typeof AskSharedAssetRequestSchema;
        output: typeof AskSharedAssetResponseSchema;
    };
    /**
     * @generated from rpc tank.thinktank.v1.ThinkTankService.GetRecap
     */
    getRecap: {
        methodKind: "unary";
        input: typeof GetRecapRequestSchema;
        output: typeof GetRecapResponseSchema;
    };
}>;
/**
 * For guests from outside the workspace, who have no account and no session: every call
 * takes the token from their emailed link.
 *
 * @generated from service tank.thinktank.v1.GuestService
 */
export declare const GuestService: GenService<{
    /**
     * @generated from rpc tank.thinktank.v1.GuestService.GetGuestInvite
     */
    getGuestInvite: {
        methodKind: "unary";
        input: typeof GetGuestInviteRequestSchema;
        output: typeof GetGuestInviteResponseSchema;
    };
    /**
     * @generated from rpc tank.thinktank.v1.GuestService.AskToJoin
     */
    askToJoin: {
        methodKind: "unary";
        input: typeof AskToJoinRequestSchema;
        output: typeof AskToJoinResponseSchema;
    };
    /**
     * @generated from rpc tank.thinktank.v1.GuestService.GetAdmission
     */
    getAdmission: {
        methodKind: "unary";
        input: typeof GetAdmissionRequestSchema;
        output: typeof GetAdmissionResponseSchema;
    };
    /**
     * @generated from rpc tank.thinktank.v1.GuestService.SendGuestLiveAudio
     */
    sendGuestLiveAudio: {
        methodKind: "unary";
        input: typeof SendGuestLiveAudioRequestSchema;
        output: typeof SendGuestLiveAudioResponseSchema;
    };
    /**
     * @generated from rpc tank.thinktank.v1.GuestService.GetGuestSharedBoard
     */
    getGuestSharedBoard: {
        methodKind: "unary";
        input: typeof GetGuestSharedBoardRequestSchema;
        output: typeof GetGuestSharedBoardResponseSchema;
    };
    /**
     * @generated from rpc tank.thinktank.v1.GuestService.GetGuestSharedAsset
     */
    getGuestSharedAsset: {
        methodKind: "unary";
        input: typeof GetGuestSharedAssetRequestSchema;
        output: typeof GetGuestSharedAssetResponseSchema;
    };
}>;

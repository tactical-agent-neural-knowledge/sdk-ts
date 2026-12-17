import type { GenEnum, GenFile, GenMessage, GenService } from "@bufbuild/protobuf/codegenv1";
import type { Timestamp } from "@bufbuild/protobuf/wkt";
import type { Message } from "@bufbuild/protobuf";
/**
 * Describes the file tank/channel/v1/connections.proto.
 */
export declare const file_tank_channel_v1_connections: GenFile;
/**
 * @generated from message tank.channel.v1.ChannelConnection
 */
export type ChannelConnection = Message<"tank.channel.v1.ChannelConnection"> & {
    /**
     * @generated from field: string id = 1;
     */
    id: string;
    /**
     * @generated from field: string channel_id = 2;
     */
    channelId: string;
    /**
     * @generated from field: string channel_name = 3;
     */
    channelName: string;
    /**
     * @generated from field: string host_workspace_id = 4;
     */
    hostWorkspaceId: string;
    /**
     * @generated from field: string host_workspace_name = 5;
     */
    hostWorkspaceName: string;
    /**
     * Empty while an email invite waits for someone to sign in and create their workspace.
     *
     * @generated from field: string guest_workspace_id = 6;
     */
    guestWorkspaceId: string;
    /**
     * @generated from field: string guest_workspace_name = 7;
     */
    guestWorkspaceName: string;
    /**
     * @generated from field: tank.channel.v1.ConnectionRole role = 8;
     */
    role: ConnectionRole;
    /**
     * @generated from field: tank.channel.v1.ConnectionStatus status = 9;
     */
    status: ConnectionStatus;
    /**
     * @generated from field: string invited_by = 10;
     */
    invitedBy: string;
    /**
     * @generated from field: string invited_email = 11;
     */
    invitedEmail: string;
    /**
     * Every member of the guest workspace joins, now and later, when true; otherwise only member_ids.
     *
     * @generated from field: bool all_members = 12;
     */
    allMembers: boolean;
    /**
     * @generated from field: repeated string member_ids = 13;
     */
    memberIds: string[];
    /**
     * @generated from field: google.protobuf.Timestamp created_at = 14;
     */
    createdAt?: Timestamp;
    /**
     * @generated from field: google.protobuf.Timestamp accepted_at = 15;
     */
    acceptedAt?: Timestamp;
    /**
     * @generated from field: google.protobuf.Timestamp revoked_at = 16;
     */
    revokedAt?: Timestamp;
};
/**
 * Describes the message tank.channel.v1.ChannelConnection.
 * Use `create(ChannelConnectionSchema)` to create a new message.
 */
export declare const ChannelConnectionSchema: GenMessage<ChannelConnection>;
/**
 * A host admin connects a workspace into one of the host's channels. Name the guest either
 * by workspace_id (an existing workspace whose admin then accepts) or by email (a person who
 * has no workspace yet: their first sign-in creates a light workspace for their company).
 *
 * @generated from message tank.channel.v1.ConnectWorkspaceRequest
 */
export type ConnectWorkspaceRequest = Message<"tank.channel.v1.ConnectWorkspaceRequest"> & {
    /**
     * @generated from field: string channel_id = 1;
     */
    channelId: string;
    /**
     * @generated from field: string guest_workspace_id = 2;
     */
    guestWorkspaceId: string;
    /**
     * @generated from field: string email = 3;
     */
    email: string;
    /**
     * @generated from field: tank.channel.v1.ConnectionRole role = 4;
     */
    role: ConnectionRole;
};
/**
 * Describes the message tank.channel.v1.ConnectWorkspaceRequest.
 * Use `create(ConnectWorkspaceRequestSchema)` to create a new message.
 */
export declare const ConnectWorkspaceRequestSchema: GenMessage<ConnectWorkspaceRequest>;
/**
 * @generated from message tank.channel.v1.ConnectWorkspaceResponse
 */
export type ConnectWorkspaceResponse = Message<"tank.channel.v1.ConnectWorkspaceResponse"> & {
    /**
     * @generated from field: tank.channel.v1.ChannelConnection connection = 1;
     */
    connection?: ChannelConnection;
};
/**
 * Describes the message tank.channel.v1.ConnectWorkspaceResponse.
 * Use `create(ConnectWorkspaceResponseSchema)` to create a new message.
 */
export declare const ConnectWorkspaceResponseSchema: GenMessage<ConnectWorkspaceResponse>;
/**
 * A guest admin accepts and picks who joins: everyone, or the listed members.
 *
 * @generated from message tank.channel.v1.AcceptConnectionRequest
 */
export type AcceptConnectionRequest = Message<"tank.channel.v1.AcceptConnectionRequest"> & {
    /**
     * @generated from field: string connection_id = 1;
     */
    connectionId: string;
    /**
     * @generated from field: bool all_members = 2;
     */
    allMembers: boolean;
    /**
     * @generated from field: repeated string member_ids = 3;
     */
    memberIds: string[];
};
/**
 * Describes the message tank.channel.v1.AcceptConnectionRequest.
 * Use `create(AcceptConnectionRequestSchema)` to create a new message.
 */
export declare const AcceptConnectionRequestSchema: GenMessage<AcceptConnectionRequest>;
/**
 * @generated from message tank.channel.v1.AcceptConnectionResponse
 */
export type AcceptConnectionResponse = Message<"tank.channel.v1.AcceptConnectionResponse"> & {
    /**
     * @generated from field: tank.channel.v1.ChannelConnection connection = 1;
     */
    connection?: ChannelConnection;
};
/**
 * Describes the message tank.channel.v1.AcceptConnectionResponse.
 * Use `create(AcceptConnectionResponseSchema)` to create a new message.
 */
export declare const AcceptConnectionResponseSchema: GenMessage<AcceptConnectionResponse>;
/**
 * @generated from message tank.channel.v1.DeclineConnectionRequest
 */
export type DeclineConnectionRequest = Message<"tank.channel.v1.DeclineConnectionRequest"> & {
    /**
     * @generated from field: string connection_id = 1;
     */
    connectionId: string;
};
/**
 * Describes the message tank.channel.v1.DeclineConnectionRequest.
 * Use `create(DeclineConnectionRequestSchema)` to create a new message.
 */
export declare const DeclineConnectionRequestSchema: GenMessage<DeclineConnectionRequest>;
/**
 * @generated from message tank.channel.v1.DeclineConnectionResponse
 */
export type DeclineConnectionResponse = Message<"tank.channel.v1.DeclineConnectionResponse"> & {
    /**
     * @generated from field: tank.channel.v1.ChannelConnection connection = 1;
     */
    connection?: ChannelConnection;
};
/**
 * Describes the message tank.channel.v1.DeclineConnectionResponse.
 * Use `create(DeclineConnectionResponseSchema)` to create a new message.
 */
export declare const DeclineConnectionResponseSchema: GenMessage<DeclineConnectionResponse>;
/**
 * Change who of the guest's people are in the channel (guest admin) or the role (host admin).
 *
 * @generated from message tank.channel.v1.UpdateConnectionRequest
 */
export type UpdateConnectionRequest = Message<"tank.channel.v1.UpdateConnectionRequest"> & {
    /**
     * @generated from field: string connection_id = 1;
     */
    connectionId: string;
    /**
     * @generated from field: tank.channel.v1.ConnectionRole role = 2;
     */
    role: ConnectionRole;
    /**
     * @generated from field: bool all_members = 3;
     */
    allMembers: boolean;
    /**
     * @generated from field: repeated string member_ids = 4;
     */
    memberIds: string[];
    /**
     * Which of the fields above to apply: "role", "members".
     *
     * @generated from field: repeated string fields = 5;
     */
    fields: string[];
};
/**
 * Describes the message tank.channel.v1.UpdateConnectionRequest.
 * Use `create(UpdateConnectionRequestSchema)` to create a new message.
 */
export declare const UpdateConnectionRequestSchema: GenMessage<UpdateConnectionRequest>;
/**
 * @generated from message tank.channel.v1.UpdateConnectionResponse
 */
export type UpdateConnectionResponse = Message<"tank.channel.v1.UpdateConnectionResponse"> & {
    /**
     * @generated from field: tank.channel.v1.ChannelConnection connection = 1;
     */
    connection?: ChannelConnection;
};
/**
 * Describes the message tank.channel.v1.UpdateConnectionResponse.
 * Use `create(UpdateConnectionResponseSchema)` to create a new message.
 */
export declare const UpdateConnectionResponseSchema: GenMessage<UpdateConnectionResponse>;
/**
 * Either side's admin ends the connection. Access ends at once; content stays with the host.
 *
 * @generated from message tank.channel.v1.RevokeConnectionRequest
 */
export type RevokeConnectionRequest = Message<"tank.channel.v1.RevokeConnectionRequest"> & {
    /**
     * @generated from field: string connection_id = 1;
     */
    connectionId: string;
};
/**
 * Describes the message tank.channel.v1.RevokeConnectionRequest.
 * Use `create(RevokeConnectionRequestSchema)` to create a new message.
 */
export declare const RevokeConnectionRequestSchema: GenMessage<RevokeConnectionRequest>;
/**
 * @generated from message tank.channel.v1.RevokeConnectionResponse
 */
export type RevokeConnectionResponse = Message<"tank.channel.v1.RevokeConnectionResponse"> & {
    /**
     * @generated from field: tank.channel.v1.ChannelConnection connection = 1;
     */
    connection?: ChannelConnection;
};
/**
 * Describes the message tank.channel.v1.RevokeConnectionResponse.
 * Use `create(RevokeConnectionResponseSchema)` to create a new message.
 */
export declare const RevokeConnectionResponseSchema: GenMessage<RevokeConnectionResponse>;
/**
 * The connections the caller's workspace hosts (channel_id narrows to one channel) and those
 * it is a guest in, pending ones included, so an admin sees what waits on them.
 *
 * @generated from message tank.channel.v1.ListConnectionsRequest
 */
export type ListConnectionsRequest = Message<"tank.channel.v1.ListConnectionsRequest"> & {
    /**
     * @generated from field: string workspace_id = 1;
     */
    workspaceId: string;
    /**
     * @generated from field: string channel_id = 2;
     */
    channelId: string;
};
/**
 * Describes the message tank.channel.v1.ListConnectionsRequest.
 * Use `create(ListConnectionsRequestSchema)` to create a new message.
 */
export declare const ListConnectionsRequestSchema: GenMessage<ListConnectionsRequest>;
/**
 * @generated from message tank.channel.v1.ListConnectionsResponse
 */
export type ListConnectionsResponse = Message<"tank.channel.v1.ListConnectionsResponse"> & {
    /**
     * @generated from field: repeated tank.channel.v1.ChannelConnection hosted = 1;
     */
    hosted: ChannelConnection[];
    /**
     * @generated from field: repeated tank.channel.v1.ChannelConnection guest_of = 2;
     */
    guestOf: ChannelConnection[];
};
/**
 * Describes the message tank.channel.v1.ListConnectionsResponse.
 * Use `create(ListConnectionsResponseSchema)` to create a new message.
 */
export declare const ListConnectionsResponseSchema: GenMessage<ListConnectionsResponse>;
/**
 * @generated from enum tank.channel.v1.ConnectionRole
 */
export declare enum ConnectionRole {
    /**
     * @generated from enum value: CONNECTION_ROLE_UNSPECIFIED = 0;
     */
    UNSPECIFIED = 0,
    /**
     * read messages and files
     *
     * @generated from enum value: CONNECTION_ROLE_VIEW = 1;
     */
    VIEW = 1,
    /**
     * post, upload, tag
     *
     * @generated from enum value: CONNECTION_ROLE_CONTRIBUTE = 2;
     */
    CONTRIBUTE = 2,
    /**
     * also invite more of their own people, ask for a breakout
     *
     * @generated from enum value: CONNECTION_ROLE_MANAGE = 3;
     */
    MANAGE = 3
}
/**
 * Describes the enum tank.channel.v1.ConnectionRole.
 */
export declare const ConnectionRoleSchema: GenEnum<ConnectionRole>;
/**
 * @generated from enum tank.channel.v1.ConnectionStatus
 */
export declare enum ConnectionStatus {
    /**
     * @generated from enum value: CONNECTION_STATUS_UNSPECIFIED = 0;
     */
    UNSPECIFIED = 0,
    /**
     * @generated from enum value: CONNECTION_STATUS_PENDING = 1;
     */
    PENDING = 1,
    /**
     * @generated from enum value: CONNECTION_STATUS_ACTIVE = 2;
     */
    ACTIVE = 2,
    /**
     * @generated from enum value: CONNECTION_STATUS_REVOKED = 3;
     */
    REVOKED = 3,
    /**
     * @generated from enum value: CONNECTION_STATUS_DECLINED = 4;
     */
    DECLINED = 4
}
/**
 * Describes the enum tank.channel.v1.ConnectionStatus.
 */
export declare const ConnectionStatusSchema: GenEnum<ConnectionStatus>;
/**
 * @generated from service tank.channel.v1.ChannelConnectionService
 */
export declare const ChannelConnectionService: GenService<{
    /**
     * @generated from rpc tank.channel.v1.ChannelConnectionService.ConnectWorkspace
     */
    connectWorkspace: {
        methodKind: "unary";
        input: typeof ConnectWorkspaceRequestSchema;
        output: typeof ConnectWorkspaceResponseSchema;
    };
    /**
     * @generated from rpc tank.channel.v1.ChannelConnectionService.AcceptConnection
     */
    acceptConnection: {
        methodKind: "unary";
        input: typeof AcceptConnectionRequestSchema;
        output: typeof AcceptConnectionResponseSchema;
    };
    /**
     * @generated from rpc tank.channel.v1.ChannelConnectionService.DeclineConnection
     */
    declineConnection: {
        methodKind: "unary";
        input: typeof DeclineConnectionRequestSchema;
        output: typeof DeclineConnectionResponseSchema;
    };
    /**
     * @generated from rpc tank.channel.v1.ChannelConnectionService.UpdateConnection
     */
    updateConnection: {
        methodKind: "unary";
        input: typeof UpdateConnectionRequestSchema;
        output: typeof UpdateConnectionResponseSchema;
    };
    /**
     * @generated from rpc tank.channel.v1.ChannelConnectionService.RevokeConnection
     */
    revokeConnection: {
        methodKind: "unary";
        input: typeof RevokeConnectionRequestSchema;
        output: typeof RevokeConnectionResponseSchema;
    };
    /**
     * @generated from rpc tank.channel.v1.ChannelConnectionService.ListConnections
     */
    listConnections: {
        methodKind: "unary";
        input: typeof ListConnectionsRequestSchema;
        output: typeof ListConnectionsResponseSchema;
    };
}>;

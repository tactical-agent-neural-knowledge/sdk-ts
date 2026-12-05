import type { GenFile, GenMessage } from "@bufbuild/protobuf/codegenv1";
import type { Timestamp } from "@bufbuild/protobuf/wkt";
import type { Message } from "@bufbuild/protobuf";
/**
 * Describes the file tank/apps/v1/apps.proto.
 */
export declare const file_tank_apps_v1_apps: GenFile;
/**
 * @generated from message tank.apps.v1.App
 */
export type App = Message<"tank.apps.v1.App"> & {
    /**
     * The product's slug.
     *
     * @generated from field: string id = 1;
     */
    id: string;
    /**
     * @generated from field: string name = 2;
     */
    name: string;
    /**
     * What the app lets Neural read, in the app's words.
     *
     * @generated from field: string description = 3;
     */
    description: string;
    /**
     * Served by the app itself.
     *
     * @generated from field: string logo_url = 4;
     */
    logoUrl: string;
    /**
     * The app's public address.
     *
     * @generated from field: string url = 5;
     */
    url: string;
    /**
     * The workspace that built it, by name.
     *
     * @generated from field: string maker = 6;
     */
    maker: string;
    /**
     * The app needs the person to sign in to it before Neural can read it (tank.yaml
     * neural_app.login). Its tools then answer for that person's account.
     *
     * @generated from field: bool requires_login = 7;
     */
    requiresLogin: boolean;
    /**
     * How a conversation looks once this app is connected to it (tank.yaml neural_app.theme).
     * Absent when the app published none: the conversation keeps Neural's own look.
     *
     * @generated from field: tank.apps.v1.Theme theme = 8;
     */
    theme?: Theme;
    /**
     * The things this app lets a person connect on their own (tank.yaml
     * neural_app.connections), e.g. "Discharge instructions". Neural offers one "Connect
     * <app name> <thing>" entry for each. Empty: the app is connected whole, as before.
     *
     * @generated from field: repeated tank.apps.v1.Connection connections = 9;
     */
    connections: Connection[];
};
/**
 * Describes the message tank.apps.v1.App.
 * Use `create(AppSchema)` to create a new message.
 */
export declare const AppSchema: GenMessage<App>;
/**
 * Connection is one thing a published app exposes, and the tools that read it. Connecting it
 * to a conversation gives the model those tools of the app and no others. The control plane
 * has already checked that every tool exists on the app's MCP server.
 *
 * @generated from message tank.apps.v1.Connection
 */
export type Connection = Message<"tank.apps.v1.Connection"> & {
    /**
     * What the thing is, in the app's words: "Discharge instructions". Unique within the app.
     *
     * @generated from field: string name = 1;
     */
    name: string;
    /**
     * One line on what it holds, shown under the entry in the attach menu.
     *
     * @generated from field: string description = 2;
     */
    description: string;
    /**
     * The MCP tools that read it (Tool.name); the only tools a conversation connected this way
     * may call.
     *
     * @generated from field: repeated string tools = 3;
     */
    tools: string[];
};
/**
 * Describes the message tank.apps.v1.Connection.
 * Use `create(ConnectionSchema)` to create a new message.
 */
export declare const ConnectionSchema: GenMessage<Connection>;
/**
 * Theme is the look an app publishes with itself. The control plane has already checked it
 * (hex colors, contrast against the light and dark surfaces); a client still clamps what it
 * draws so an app can never make a conversation unreadable.
 *
 * @generated from message tank.apps.v1.Theme
 */
export type Theme = Message<"tank.apps.v1.Theme"> & {
    /**
     * Brand color as #rrggbb. Fills, links and the send button in light mode.
     *
     * @generated from field: string accent = 1;
     */
    accent: string;
    /**
     * The same color for dark mode as #rrggbb; empty means derive it from accent.
     *
     * @generated from field: string accent_dark = 2;
     */
    accentDark: string;
    /**
     * One line shown under the app's name in the conversation header, at most 60 characters.
     *
     * @generated from field: string tagline = 3;
     */
    tagline: string;
};
/**
 * Describes the message tank.apps.v1.Theme.
 * Use `create(ThemeSchema)` to create a new message.
 */
export declare const ThemeSchema: GenMessage<Theme>;
/**
 * AppAccount is the person's sign-in to an app that requires one. TANK keeps the app's token
 * for them (encrypted, in the control plane); Neural never sees it.
 *
 * @generated from message tank.apps.v1.AppAccount
 */
export type AppAccount = Message<"tank.apps.v1.AppAccount"> & {
    /**
     * @generated from field: string app_id = 1;
     */
    appId: string;
    /**
     * @generated from field: bool signed_in = 2;
     */
    signedIn: boolean;
    /**
     * How the app names the account ("robby@ketchell.dev"), from the app.
     *
     * @generated from field: string account_label = 3;
     */
    accountLabel: string;
    /**
     * @generated from field: google.protobuf.Timestamp signed_in_at = 4;
     */
    signedInAt?: Timestamp;
};
/**
 * Describes the message tank.apps.v1.AppAccount.
 * Use `create(AppAccountSchema)` to create a new message.
 */
export declare const AppAccountSchema: GenMessage<AppAccount>;
/**
 * One thing an app lets Neural read: an MCP tool.
 *
 * @generated from message tank.apps.v1.Tool
 */
export type Tool = Message<"tank.apps.v1.Tool"> & {
    /**
     * @generated from field: string name = 1;
     */
    name: string;
    /**
     * @generated from field: string description = 2;
     */
    description: string;
    /**
     * The tool's input JSON schema, as the app declared it.
     *
     * @generated from field: string input_schema_json = 3;
     */
    inputSchemaJson: string;
    /**
     * Set when the tool is something Neural can offer to do on its own, from what is connected
     * (the kit's _meta "chat.tank/offer"). An offered tool is called with the person's position
     * as {"latitude": <number>, "longitude": <number>}, so its schema must take those two.
     *
     * @generated from field: tank.apps.v1.Offer offer = 4;
     */
    offer?: Offer;
};
/**
 * Describes the message tank.apps.v1.Tool.
 * Use `create(ToolSchema)` to create a new message.
 */
export declare const ToolSchema: GenMessage<Tool>;
/**
 * Offer is how a tool asks Neural to offer it (Robby, 2026-11-11: "Want me to display the
 * wind over your camera so you can see the direction it is coming from?").
 *
 * @generated from message tank.apps.v1.Offer
 */
export type Offer = Message<"tank.apps.v1.Offer"> & {
    /**
     * The offer as Neural says it, a question the person answers by tapping it.
     *
     * @generated from field: string text = 1;
     */
    text: string;
    /**
     * What the conversation must have for the offer to make sense: "camera" (a phone camera
     * connected), "location" (a position from a connected device). Unknown needs are never met.
     *
     * @generated from field: repeated string needs = 2;
     */
    needs: string[];
    /**
     * What the overlay it draws is called, shown on the camera with the app's name: "Wind".
     *
     * @generated from field: string title = 3;
     */
    title: string;
};
/**
 * Describes the message tank.apps.v1.Offer.
 * Use `create(OfferSchema)` to create a new message.
 */
export declare const OfferSchema: GenMessage<Offer>;
/**
 * Mark is one thing drawn over the person's camera, placed by compass bearing. The phone
 * turns it against its own compass, so it stays where it belongs as the person pans.
 *
 * @generated from message tank.apps.v1.Mark
 */
export type Mark = Message<"tank.apps.v1.Mark"> & {
    /**
     * "from": something arriving from the bearing (wind, rain). "at": something that sits at
     * the bearing (the sunset, a place). "badge": a reading with no direction.
     *
     * @generated from field: string kind = 1;
     */
    kind: string;
    /**
     * Degrees clockwise from true north, [0, 360). Ignored for a badge.
     *
     * @generated from field: double bearing = 2;
     */
    bearing: number;
    /**
     * Short, shown large: "14 km/h".
     *
     * @generated from field: string label = 3;
     */
    label: string;
    /**
     * Shown under the label: "Gusts 25 km/h".
     *
     * @generated from field: string detail = 4;
     */
    detail: string;
    /**
     * Degrees above the horizon, for something in the sky; 0 on the horizon.
     *
     * @generated from field: double elevation = 5;
     */
    elevation: number;
    /**
     * Kind "box": a rectangle on a screen or picture rather than a compass bearing (a webpage's
     * button, a spot on a camera still), as fractions of the image's width and height (0..1).
     *
     * @generated from field: double x = 6;
     */
    x: number;
    /**
     * @generated from field: double y = 7;
     */
    y: number;
    /**
     * @generated from field: double w = 8;
     */
    w: number;
    /**
     * @generated from field: double h = 9;
     */
    h: number;
};
/**
 * Describes the message tank.apps.v1.Mark.
 * Use `create(MarkSchema)` to create a new message.
 */
export declare const MarkSchema: GenMessage<Mark>;
/**
 * Where a result came from, for the citation.
 *
 * @generated from message tank.apps.v1.Source
 */
export type Source = Message<"tank.apps.v1.Source"> & {
    /**
     * @generated from field: string title = 1;
     */
    title: string;
    /**
     * @generated from field: string url = 2;
     */
    url: string;
};
/**
 * Describes the message tank.apps.v1.Source.
 * Use `create(SourceSchema)` to create a new message.
 */
export declare const SourceSchema: GenMessage<Source>;
/**
 * @generated from message tank.apps.v1.ListAppsRequest
 */
export type ListAppsRequest = Message<"tank.apps.v1.ListAppsRequest"> & {
    /**
     * Matches name and description; empty lists every published app.
     *
     * @generated from field: string query = 1;
     */
    query: string;
};
/**
 * Describes the message tank.apps.v1.ListAppsRequest.
 * Use `create(ListAppsRequestSchema)` to create a new message.
 */
export declare const ListAppsRequestSchema: GenMessage<ListAppsRequest>;
/**
 * @generated from message tank.apps.v1.ListAppsResponse
 */
export type ListAppsResponse = Message<"tank.apps.v1.ListAppsResponse"> & {
    /**
     * @generated from field: repeated tank.apps.v1.App apps = 1;
     */
    apps: App[];
};
/**
 * Describes the message tank.apps.v1.ListAppsResponse.
 * Use `create(ListAppsResponseSchema)` to create a new message.
 */
export declare const ListAppsResponseSchema: GenMessage<ListAppsResponse>;
/**
 * @generated from message tank.apps.v1.GetToolsRequest
 */
export type GetToolsRequest = Message<"tank.apps.v1.GetToolsRequest"> & {
    /**
     * @generated from field: string app_id = 1;
     */
    appId: string;
};
/**
 * Describes the message tank.apps.v1.GetToolsRequest.
 * Use `create(GetToolsRequestSchema)` to create a new message.
 */
export declare const GetToolsRequestSchema: GenMessage<GetToolsRequest>;
/**
 * @generated from message tank.apps.v1.GetToolsResponse
 */
export type GetToolsResponse = Message<"tank.apps.v1.GetToolsResponse"> & {
    /**
     * @generated from field: tank.apps.v1.App app = 1;
     */
    app?: App;
    /**
     * @generated from field: repeated tank.apps.v1.Tool tools = 2;
     */
    tools: Tool[];
};
/**
 * Describes the message tank.apps.v1.GetToolsResponse.
 * Use `create(GetToolsResponseSchema)` to create a new message.
 */
export declare const GetToolsResponseSchema: GenMessage<GetToolsResponse>;
/**
 * Calls one tool. Carries nothing about the person, workspace or conversation by design.
 *
 * @generated from message tank.apps.v1.CallToolRequest
 */
export type CallToolRequest = Message<"tank.apps.v1.CallToolRequest"> & {
    /**
     * @generated from field: string app_id = 1;
     */
    appId: string;
    /**
     * @generated from field: string tool = 2;
     */
    tool: string;
    /**
     * @generated from field: string arguments_json = 3;
     */
    argumentsJson: string;
    /**
     * For an app that requires login: whose account the call is made with. The control plane
     * attaches that person's token; without one the call is refused with "sign in".
     *
     * @generated from field: string user_id = 4;
     */
    userId: string;
};
/**
 * Describes the message tank.apps.v1.CallToolRequest.
 * Use `create(CallToolRequestSchema)` to create a new message.
 */
export declare const CallToolRequestSchema: GenMessage<CallToolRequest>;
/**
 * @generated from message tank.apps.v1.CallToolResponse
 */
export type CallToolResponse = Message<"tank.apps.v1.CallToolResponse"> & {
    /**
     * At most 8 KB; longer results are cut and say so.
     *
     * @generated from field: string text = 1;
     */
    text: string;
    /**
     * @generated from field: repeated tank.apps.v1.Source sources = 2;
     */
    sources: Source[];
    /**
     * @generated from field: bool is_error = 3;
     */
    isError: boolean;
    /**
     * What the result draws over the camera (the kit's _meta "chat.tank/marks"), at most 12.
     *
     * @generated from field: repeated tank.apps.v1.Mark marks = 4;
     */
    marks: Mark[];
    /**
     * The app requires login and the person has no working sign-in to it (never signed in,
     * signed out, or the app ended it). is_error is set and text says "<App> needs you to sign
     * in."; a client offers Sign in (StartAppLogin) rather than showing it as a failure.
     *
     * @generated from field: bool needs_login = 5;
     */
    needsLogin: boolean;
    /**
     * What the result shows in the conversation besides its text (the kit's _meta
     * "chat.tank/parts" and MCP image parts), at most 6. The text stays the model's summary of
     * them; a client draws each part under the app's name and treats it as untrusted.
     *
     * @generated from field: repeated tank.apps.v1.Part parts = 6;
     */
    parts: Part[];
};
/**
 * Describes the message tank.apps.v1.CallToolResponse.
 * Use `create(CallToolResponseSchema)` to create a new message.
 */
export declare const CallToolResponseSchema: GenMessage<CallToolResponse>;
/**
 * Part is one visual an app returns: media, a chart, SVG, a sandboxed interactive page, actions
 * or a map. TANK checks every part before it is stored (types, sizes, https addresses only) and
 * the client draws it in the app's theme; nothing in a part is ever an instruction to Neural.
 * An MCP image content part (base64 data and a mime type) becomes an image part with blob set.
 *
 * @generated from message tank.apps.v1.Part
 */
export type Part = Message<"tank.apps.v1.Part"> & {
    /**
     * "image", "video", "audio", "file", "chart", "svg", "html", "actions" or "map".
     *
     * @generated from field: string type = 1;
     */
    type: string;
    /**
     * @generated from field: string title = 2;
     */
    title: string;
    /**
     * What the part shows, in words: given to the model and shown as the alternative text.
     *
     * @generated from field: string summary = 3;
     */
    summary: string;
    /**
     * image, video, audio, file: an https address the client loads.
     *
     * @generated from field: string url = 4;
     */
    url: string;
    /**
     * @generated from field: string mime_type = 5;
     */
    mimeType: string;
    /**
     * image: the bytes, when the app sends them inline (at most 512 KiB).
     *
     * @generated from field: bytes blob = 6;
     */
    blob: Uint8Array;
    /**
     * svg: the markup (sanitised by the client). html: one HTML document, run in a sandbox with
     * no network. chart: a JSON spec {"kind":"line|bar|pie","x":[..],"series":[{"name","values"}]}.
     * map: a JSON list {"pins":[{"lat","lon","label"}]}.
     *
     * @generated from field: string data = 7;
     */
    data: string;
    /**
     * actions: buttons that call one of the app's tools when tapped. html and actions parts may
     * also call the tools named in tools through CallAppPartTool.
     *
     * @generated from field: repeated tank.apps.v1.PartAction actions = 8;
     */
    actions: PartAction[];
    /**
     * @generated from field: repeated string tools = 9;
     */
    tools: string[];
    /**
     * html and svg: the height the part asks for, in pixels (clamped by the client).
     *
     * @generated from field: int32 height = 10;
     */
    height: number;
};
/**
 * Describes the message tank.apps.v1.Part.
 * Use `create(PartSchema)` to create a new message.
 */
export declare const PartSchema: GenMessage<Part>;
/**
 * @generated from message tank.apps.v1.PartAction
 */
export type PartAction = Message<"tank.apps.v1.PartAction"> & {
    /**
     * @generated from field: string label = 1;
     */
    label: string;
    /**
     * The app's tool this button calls, and its arguments as JSON.
     *
     * @generated from field: string tool = 2;
     */
    tool: string;
    /**
     * @generated from field: string arguments_json = 3;
     */
    argumentsJson: string;
    /**
     * Ask the person to confirm before it runs.
     *
     * @generated from field: bool confirm = 4;
     */
    confirm: boolean;
};
/**
 * Describes the message tank.apps.v1.PartAction.
 * Use `create(PartActionSchema)` to create a new message.
 */
export declare const PartActionSchema: GenMessage<PartAction>;

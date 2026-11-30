import type { GenFile, GenMessage, GenService } from "@bufbuild/protobuf/codegenv1";
import type { Timestamp } from "@bufbuild/protobuf/wkt";
import type { Mark } from "../../apps/v1/apps_pb.js";
import type { Message } from "@bufbuild/protobuf";
/**
 * Describes the file tank/browse/v1/browse.proto.
 */
export declare const file_tank_browse_v1_browse: GenFile;
/**
 * @generated from message tank.browse.v1.SearchWebRequest
 */
export type SearchWebRequest = Message<"tank.browse.v1.SearchWebRequest"> & {
    /**
     * @generated from field: string conversation_id = 1;
     */
    conversationId: string;
    /**
     * @generated from field: string query = 2;
     */
    query: string;
    /**
     * At most this many results; 0 takes the server's default.
     *
     * @generated from field: int32 limit = 3;
     */
    limit: number;
};
/**
 * Describes the message tank.browse.v1.SearchWebRequest.
 * Use `create(SearchWebRequestSchema)` to create a new message.
 */
export declare const SearchWebRequestSchema: GenMessage<SearchWebRequest>;
/**
 * @generated from message tank.browse.v1.SearchWebResponse
 */
export type SearchWebResponse = Message<"tank.browse.v1.SearchWebResponse"> & {
    /**
     * @generated from field: repeated tank.browse.v1.SearchResult results = 1;
     */
    results: SearchResult[];
};
/**
 * Describes the message tank.browse.v1.SearchWebResponse.
 * Use `create(SearchWebResponseSchema)` to create a new message.
 */
export declare const SearchWebResponseSchema: GenMessage<SearchWebResponse>;
/**
 * SearchResult is one hit: a public http(s) address the person can open.
 *
 * @generated from message tank.browse.v1.SearchResult
 */
export type SearchResult = Message<"tank.browse.v1.SearchResult"> & {
    /**
     * @generated from field: string title = 1;
     */
    title: string;
    /**
     * @generated from field: string url = 2;
     */
    url: string;
    /**
     * The site as a person reads it ("example.com").
     *
     * @generated from field: string display_url = 3;
     */
    displayUrl: string;
    /**
     * @generated from field: string snippet = 4;
     */
    snippet: string;
};
/**
 * Describes the message tank.browse.v1.SearchResult.
 * Use `create(SearchResultSchema)` to create a new message.
 */
export declare const SearchResultSchema: GenMessage<SearchResult>;
/**
 * @generated from message tank.browse.v1.Page
 */
export type Page = Message<"tank.browse.v1.Page"> & {
    /**
     * @generated from field: string id = 1;
     */
    id: string;
    /**
     * @generated from field: string conversation_id = 2;
     */
    conversationId: string;
    /**
     * @generated from field: string url = 3;
     */
    url: string;
    /**
     * @generated from field: string title = 4;
     */
    title: string;
    /**
     * @generated from field: string owner_id = 5;
     */
    ownerId: string;
    /**
     * @generated from field: string owner_name = 6;
     */
    ownerName: string;
    /**
     * @generated from field: google.protobuf.Timestamp opened_at = 7;
     */
    openedAt?: Timestamp;
    /**
     * "loading", "ready", "closed", or "failed" (with reason).
     *
     * @generated from field: string state = 8;
     */
    state: string;
    /**
     * @generated from field: string reason = 9;
     */
    reason: string;
    /**
     * Who is driving now: the owner unless they gave control to someone else.
     *
     * @generated from field: string driver_id = 10;
     */
    driverId: string;
    /**
     * @generated from field: string driver_name = 11;
     */
    driverName: string;
    /**
     * The site behind the page, read in the background since it was connected (Robby,
     * 2026-11-24: so Neural can answer about the site and go straight to a page it names):
     * whether it is still reading, and how many of the site's pages have been read.
     *
     * @generated from field: bool site_reading = 12;
     */
    siteReading: boolean;
    /**
     * @generated from field: int32 site_pages = 13;
     */
    sitePages: number;
};
/**
 * Describes the message tank.browse.v1.Page.
 * Use `create(PageSchema)` to create a new message.
 */
export declare const PageSchema: GenMessage<Page>;
/**
 * @generated from message tank.browse.v1.SetDriverRequest
 */
export type SetDriverRequest = Message<"tank.browse.v1.SetDriverRequest"> & {
    /**
     * @generated from field: string page_id = 1;
     */
    pageId: string;
    /**
     * @generated from field: string user_id = 2;
     */
    userId: string;
};
/**
 * Describes the message tank.browse.v1.SetDriverRequest.
 * Use `create(SetDriverRequestSchema)` to create a new message.
 */
export declare const SetDriverRequestSchema: GenMessage<SetDriverRequest>;
/**
 * @generated from message tank.browse.v1.SetDriverResponse
 */
export type SetDriverResponse = Message<"tank.browse.v1.SetDriverResponse"> & {
    /**
     * @generated from field: tank.browse.v1.Page page = 1;
     */
    page?: Page;
};
/**
 * Describes the message tank.browse.v1.SetDriverResponse.
 * Use `create(SetDriverResponseSchema)` to create a new message.
 */
export declare const SetDriverResponseSchema: GenMessage<SetDriverResponse>;
/**
 * @generated from message tank.browse.v1.OpenPageRequest
 */
export type OpenPageRequest = Message<"tank.browse.v1.OpenPageRequest"> & {
    /**
     * @generated from field: string conversation_id = 1;
     */
    conversationId: string;
    /**
     * An http(s) address on the public internet.
     *
     * @generated from field: string url = 2;
     */
    url: string;
    /**
     * The person's screen, so the page is laid out for it: a phone gets the phone site.
     *
     * @generated from field: int32 viewport_width = 3;
     */
    viewportWidth: number;
    /**
     * @generated from field: int32 viewport_height = 4;
     */
    viewportHeight: number;
};
/**
 * Describes the message tank.browse.v1.OpenPageRequest.
 * Use `create(OpenPageRequestSchema)` to create a new message.
 */
export declare const OpenPageRequestSchema: GenMessage<OpenPageRequest>;
/**
 * @generated from message tank.browse.v1.OpenPageResponse
 */
export type OpenPageResponse = Message<"tank.browse.v1.OpenPageResponse"> & {
    /**
     * @generated from field: tank.browse.v1.Page page = 1;
     */
    page?: Page;
};
/**
 * Describes the message tank.browse.v1.OpenPageResponse.
 * Use `create(OpenPageResponseSchema)` to create a new message.
 */
export declare const OpenPageResponseSchema: GenMessage<OpenPageResponse>;
/**
 * @generated from message tank.browse.v1.ClosePageRequest
 */
export type ClosePageRequest = Message<"tank.browse.v1.ClosePageRequest"> & {
    /**
     * @generated from field: string page_id = 1;
     */
    pageId: string;
};
/**
 * Describes the message tank.browse.v1.ClosePageRequest.
 * Use `create(ClosePageRequestSchema)` to create a new message.
 */
export declare const ClosePageRequestSchema: GenMessage<ClosePageRequest>;
/**
 * @generated from message tank.browse.v1.ClosePageResponse
 */
export type ClosePageResponse = Message<"tank.browse.v1.ClosePageResponse"> & {};
/**
 * Describes the message tank.browse.v1.ClosePageResponse.
 * Use `create(ClosePageResponseSchema)` to create a new message.
 */
export declare const ClosePageResponseSchema: GenMessage<ClosePageResponse>;
/**
 * @generated from message tank.browse.v1.ListPagesRequest
 */
export type ListPagesRequest = Message<"tank.browse.v1.ListPagesRequest"> & {
    /**
     * @generated from field: string conversation_id = 1;
     */
    conversationId: string;
};
/**
 * Describes the message tank.browse.v1.ListPagesRequest.
 * Use `create(ListPagesRequestSchema)` to create a new message.
 */
export declare const ListPagesRequestSchema: GenMessage<ListPagesRequest>;
/**
 * @generated from message tank.browse.v1.ListPagesResponse
 */
export type ListPagesResponse = Message<"tank.browse.v1.ListPagesResponse"> & {
    /**
     * @generated from field: repeated tank.browse.v1.Page pages = 1;
     */
    pages: Page[];
};
/**
 * Describes the message tank.browse.v1.ListPagesResponse.
 * Use `create(ListPagesResponseSchema)` to create a new message.
 */
export declare const ListPagesResponseSchema: GenMessage<ListPagesResponse>;
/**
 * @generated from message tank.browse.v1.ActRequest
 */
export type ActRequest = Message<"tank.browse.v1.ActRequest"> & {
    /**
     * @generated from field: string page_id = 1;
     */
    pageId: string;
    /**
     * @generated from oneof tank.browse.v1.ActRequest.action
     */
    action: {
        /**
         * Where on the frame, as fractions of its width and height (0..1).
         *
         * @generated from field: tank.browse.v1.Point tap = 2;
         */
        value: Point;
        case: "tap";
    } | {
        /**
         * Text typed into whatever has focus.
         *
         * @generated from field: string type = 3;
         */
        value: string;
        case: "type";
    } | {
        /**
         * "Enter", "Tab", "Escape", "Backspace".
         *
         * @generated from field: string key = 4;
         */
        value: string;
        case: "key";
    } | {
        /**
         * Pixels down (negative is up), in the page's own pixels.
         *
         * @generated from field: int32 scroll = 5;
         */
        value: number;
        case: "scroll";
    } | {
        /**
         * @generated from field: bool back = 6;
         */
        value: boolean;
        case: "back";
    } | {
        /**
         * @generated from field: bool forward = 7;
         */
        value: boolean;
        case: "forward";
    } | {
        /**
         * @generated from field: string navigate = 8;
         */
        value: string;
        case: "navigate";
    } | {
        /**
         * @generated from field: bool reload = 9;
         */
        value: boolean;
        case: "reload";
    } | {
        /**
         * A tap at a point of the whole page (Capture), in the page's own CSS pixels from its
         * top left: the client resolved it on the tiles it shows, and the browser scrolls there
         * and presses it behind (Robby, 2026-11-28).
         *
         * @generated from field: tank.browse.v1.Point tap_page = 10;
         */
        value: Point;
        case: "tapPage";
    } | {
        /**
         * Scroll the browser so the top of its screen is this far down the page, in CSS pixels:
         * the client scrolled the tiles itself and the browser catches up behind.
         *
         * @generated from field: int32 scroll_to = 11;
         */
        value: number;
        case: "scrollTo";
    } | {
        case: undefined;
        value?: undefined;
    };
};
/**
 * Describes the message tank.browse.v1.ActRequest.
 * Use `create(ActRequestSchema)` to create a new message.
 */
export declare const ActRequestSchema: GenMessage<ActRequest>;
/**
 * @generated from message tank.browse.v1.Point
 */
export type Point = Message<"tank.browse.v1.Point"> & {
    /**
     * @generated from field: double x = 1;
     */
    x: number;
    /**
     * @generated from field: double y = 2;
     */
    y: number;
};
/**
 * Describes the message tank.browse.v1.Point.
 * Use `create(PointSchema)` to create a new message.
 */
export declare const PointSchema: GenMessage<Point>;
/**
 * @generated from message tank.browse.v1.ActResponse
 */
export type ActResponse = Message<"tank.browse.v1.ActResponse"> & {
    /**
     * @generated from field: tank.browse.v1.Page page = 1;
     */
    page?: Page;
};
/**
 * Describes the message tank.browse.v1.ActResponse.
 * Use `create(ActResponseSchema)` to create a new message.
 */
export declare const ActResponseSchema: GenMessage<ActResponse>;
/**
 * @generated from message tank.browse.v1.WatchPageRequest
 */
export type WatchPageRequest = Message<"tank.browse.v1.WatchPageRequest"> & {
    /**
     * @generated from field: string page_id = 1;
     */
    pageId: string;
    /**
     * The client draws whole-page captures (WatchPageResponse.capture and tile); a client that
     * does not ask gets frames only, so it is not sent tiles it cannot use.
     *
     * @generated from field: bool tiles = 2;
     */
    tiles: boolean;
};
/**
 * Describes the message tank.browse.v1.WatchPageRequest.
 * Use `create(WatchPageRequestSchema)` to create a new message.
 */
export declare const WatchPageRequestSchema: GenMessage<WatchPageRequest>;
/**
 * @generated from message tank.browse.v1.WatchPageResponse
 */
export type WatchPageResponse = Message<"tank.browse.v1.WatchPageResponse"> & {
    /**
     * @generated from oneof tank.browse.v1.WatchPageResponse.event
     */
    event: {
        /**
         * @generated from field: tank.browse.v1.Frame frame = 1;
         */
        value: Frame;
        case: "frame";
    } | {
        /**
         * The page itself changed (address, title, state).
         *
         * @generated from field: tank.browse.v1.Page page = 2;
         */
        value: Page;
        case: "page";
    } | {
        /**
         * The whole page, captured to be scrolled and zoomed on the client with no round trip
         * (Robby, 2026-11-28). Its tiles follow as tile events; a client that does not know this
         * event keeps showing frames, which never stop.
         *
         * @generated from field: tank.browse.v1.Capture capture = 3;
         */
        value: Capture;
        case: "capture";
    } | {
        /**
         * @generated from field: tank.browse.v1.Tile tile = 4;
         */
        value: Tile;
        case: "tile";
    } | {
        case: undefined;
        value?: undefined;
    };
};
/**
 * Describes the message tank.browse.v1.WatchPageResponse.
 * Use `create(WatchPageResponseSchema)` to create a new message.
 */
export declare const WatchPageResponseSchema: GenMessage<WatchPageResponse>;
/**
 * Capture is the whole page at one moment, as tiles of its full height (capped), with the
 * boxes of what can be used on it, so a client scrolls, zooms and resolves a tap itself. All
 * sizes are the page's CSS pixels; y grows down the page from its top.
 *
 * @generated from message tank.browse.v1.Capture
 */
export type Capture = Message<"tank.browse.v1.Capture"> & {
    /**
     * Grows with each capture of the page; tiles name the capture they belong to.
     *
     * @generated from field: int64 id = 1;
     */
    id: bigint;
    /**
     * @generated from field: string url = 2;
     */
    url: string;
    /**
     * @generated from field: string title = 3;
     */
    title: string;
    /**
     * @generated from field: google.protobuf.Timestamp at = 4;
     */
    at?: Timestamp;
    /**
     * The page's width and the browser's screen height.
     *
     * @generated from field: int32 width = 5;
     */
    width: number;
    /**
     * @generated from field: int32 viewport_height = 6;
     */
    viewportHeight: number;
    /**
     * How tall the page is, and how much of it the tiles cover (from the top).
     *
     * @generated from field: int32 scroll_height = 7;
     */
    scrollHeight: number;
    /**
     * @generated from field: int32 captured_height = 8;
     */
    capturedHeight: number;
    /**
     * Where the browser's screen is now.
     *
     * @generated from field: int32 scroll_y = 9;
     */
    scrollY: number;
    /**
     * How many tiles this capture has; they arrive the screen's first.
     *
     * @generated from field: int32 tiles = 10;
     */
    tiles: number;
    /**
     * @generated from field: repeated tank.browse.v1.Target targets = 11;
     */
    targets: Target[];
    /**
     * The page's sections, top to bottom: headings and named anchors with where they start.
     *
     * @generated from field: repeated tank.browse.v1.Section sections = 12;
     */
    sections: Section[];
    /**
     * Kept from before (the page being gone back to) or read ahead in the background (a
     * link likely to be opened next): shown at once while the browser gets there, and replaced
     * by a fresh capture when it has.
     *
     * @generated from field: bool ahead = 13;
     */
    ahead: boolean;
};
/**
 * Describes the message tank.browse.v1.Capture.
 * Use `create(CaptureSchema)` to create a new message.
 */
export declare const CaptureSchema: GenMessage<Capture>;
/**
 * Tile is one horizontal band of a capture.
 *
 * @generated from message tank.browse.v1.Tile
 */
export type Tile = Message<"tank.browse.v1.Tile"> & {
    /**
     * @generated from field: int64 capture_id = 1;
     */
    captureId: bigint;
    /**
     * @generated from field: int32 index = 2;
     */
    index: number;
    /**
     * Where the band starts and how tall it is, in CSS pixels.
     *
     * @generated from field: int32 y = 3;
     */
    y: number;
    /**
     * @generated from field: int32 height = 4;
     */
    height: number;
    /**
     * @generated from field: bytes jpeg = 5;
     */
    jpeg: Uint8Array;
    /**
     * Image pixels per CSS pixel: sharper (2) where the screen is, plainer (1) elsewhere.
     *
     * @generated from field: double scale = 6;
     */
    scale: number;
};
/**
 * Describes the message tank.browse.v1.Tile.
 * Use `create(TileSchema)` to create a new message.
 */
export declare const TileSchema: GenMessage<Tile>;
/**
 * Target is something on the page a tap would use.
 *
 * @generated from message tank.browse.v1.Target
 */
export type Target = Message<"tank.browse.v1.Target"> & {
    /**
     * "link", "button", "input" (somewhere to type) or "search" (a search box).
     *
     * @generated from field: string kind = 1;
     */
    kind: string;
    /**
     * @generated from field: string name = 2;
     */
    name: string;
    /**
     * A link's address.
     *
     * @generated from field: string href = 3;
     */
    href: string;
    /**
     * @generated from field: double x = 4;
     */
    x: number;
    /**
     * @generated from field: double y = 5;
     */
    y: number;
    /**
     * @generated from field: double w = 6;
     */
    w: number;
    /**
     * @generated from field: double h = 7;
     */
    h: number;
    /**
     * A tap on it opens another page of the same site by plain GET: the client may show it
     * opening before the browser has.
     *
     * @generated from field: bool navigates = 8;
     */
    navigates: boolean;
};
/**
 * Describes the message tank.browse.v1.Target.
 * Use `create(TargetSchema)` to create a new message.
 */
export declare const TargetSchema: GenMessage<Target>;
/**
 * Section is where one part of the page starts.
 *
 * @generated from message tank.browse.v1.Section
 */
export type Section = Message<"tank.browse.v1.Section"> & {
    /**
     * @generated from field: string name = 1;
     */
    name: string;
    /**
     * @generated from field: int32 y = 2;
     */
    y: number;
    /**
     * A heading's level (1-6); 0 for an anchor.
     *
     * @generated from field: int32 level = 3;
     */
    level: number;
};
/**
 * Describes the message tank.browse.v1.Section.
 * Use `create(SectionSchema)` to create a new message.
 */
export declare const SectionSchema: GenMessage<Section>;
/**
 * Frame is the page's screen at one moment.
 *
 * @generated from message tank.browse.v1.Frame
 */
export type Frame = Message<"tank.browse.v1.Frame"> & {
    /**
     * @generated from field: bytes jpeg = 1;
     */
    jpeg: Uint8Array;
    /**
     * @generated from field: int32 width = 2;
     */
    width: number;
    /**
     * @generated from field: int32 height = 3;
     */
    height: number;
    /**
     * @generated from field: string url = 4;
     */
    url: string;
    /**
     * @generated from field: string title = 5;
     */
    title: string;
    /**
     * @generated from field: google.protobuf.Timestamp at = 6;
     */
    at?: Timestamp;
    /**
     * Neural's marks on this frame: kind "box" (x, y, w, h set) rings what to look at or tap.
     *
     * @generated from field: repeated tank.apps.v1.Mark marks = 7;
     */
    marks: Mark[];
    /**
     * Neural is waiting for the person to tap the marked box (it would submit or change
     * something), with the sentence to show.
     *
     * @generated from field: string waiting_for_tap = 8;
     */
    waitingForTap: string;
    /**
     * Where on the whole page this screen is, in CSS pixels from the top, and the capture it
     * goes with: a client showing the capture lays the live screen over it there.
     *
     * @generated from field: int32 scroll_y = 9;
     */
    scrollY: number;
    /**
     * @generated from field: int64 capture_id = 10;
     */
    captureId: bigint;
};
/**
 * Describes the message tank.browse.v1.Frame.
 * Use `create(FrameSchema)` to create a new message.
 */
export declare const FrameSchema: GenMessage<Frame>;
/**
 * Connect a webpage (Robby, 2026-11-11): a page opened in a Neural conversation, run by TANK in
 * an isolated browser that reaches only the public internet, and shown in the chat the way a
 * phone camera is. Neural reads it, points at things on it ("show me how to find these
 * settings") and navigates it: links, scrolling, back, typing into a search box. Anything
 * that submits or changes something (signing in, saving, buying, deleting, sending) Neural
 * marks and waits for the person to tap. Nothing a person types is stored; the browser and
 * its cookies are gone when the page is closed. In a shared conversation everyone sees the
 * page and only the person who opened it drives it.
 *
 * @generated from service tank.browse.v1.BrowseService
 */
export declare const BrowseService: GenService<{
    /**
     * @generated from rpc tank.browse.v1.BrowseService.OpenPage
     */
    openPage: {
        methodKind: "unary";
        input: typeof OpenPageRequestSchema;
        output: typeof OpenPageResponseSchema;
    };
    /**
     * @generated from rpc tank.browse.v1.BrowseService.ClosePage
     */
    closePage: {
        methodKind: "unary";
        input: typeof ClosePageRequestSchema;
        output: typeof ClosePageResponseSchema;
    };
    /**
     * The conversation's open pages.
     *
     * @generated from rpc tank.browse.v1.BrowseService.ListPages
     */
    listPages: {
        methodKind: "unary";
        input: typeof ListPagesRequestSchema;
        output: typeof ListPagesResponseSchema;
    };
    /**
     * What the person does on the page: tap, type, scroll, back, go to an address. Only the
     * page's current driver may act.
     *
     * @generated from rpc tank.browse.v1.BrowseService.Act
     */
    act: {
        methodKind: "unary";
        input: typeof ActRequestSchema;
        output: typeof ActResponseSchema;
    };
    /**
     * Hands control of the page to someone else in the conversation (Robby, 2026-11-11: "allow
     * them to give control to the other people in the conversation"). The owner may give it to
     * anyone in the conversation and take it back at any time; the current driver may hand it
     * back to the owner. An empty user_id gives it back to the owner.
     *
     * @generated from rpc tank.browse.v1.BrowseService.SetDriver
     */
    setDriver: {
        methodKind: "unary";
        input: typeof SetDriverRequestSchema;
        output: typeof SetDriverResponseSchema;
    };
    /**
     * The page's screen as it changes (pushed when it changes, a few times a second at most), with
     * Neural's marks on it, and the whole page as tiles when it loads or changes (Capture). Any
     * member of the conversation may watch.
     *
     * @generated from rpc tank.browse.v1.BrowseService.WatchPage
     */
    watchPage: {
        methodKind: "server_streaming";
        input: typeof WatchPageRequestSchema;
        output: typeof WatchPageResponseSchema;
    };
    /**
     * Search the web from the connect-a-webpage sheet (Robby, 2026-11-30): a list of results to
     * pick from. Picking one is OpenPage on its url; nothing about the search is stored.
     *
     * @generated from rpc tank.browse.v1.BrowseService.SearchWeb
     */
    searchWeb: {
        methodKind: "unary";
        input: typeof SearchWebRequestSchema;
        output: typeof SearchWebResponseSchema;
    };
}>;

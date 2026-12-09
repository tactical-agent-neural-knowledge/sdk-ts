import type { GenFile, GenMessage, GenService } from "@bufbuild/protobuf/codegenv1";
import type { Timestamp } from "@bufbuild/protobuf/wkt";
import type { Message } from "@bufbuild/protobuf";
/**
 * Describes the file tank/gallery/v1/gallery.proto.
 */
export declare const file_tank_gallery_v1_gallery: GenFile;
/**
 * Where a passage, image or rule came from. Attribution is the exact credit line the
 * work's license asks for (CC BY), shown with the answer.
 *
 * @generated from message tank.gallery.v1.Citation
 */
export type Citation = Message<"tank.gallery.v1.Citation"> & {
    /**
     * stable key, e.g. "bccampus-gdppf"
     *
     * @generated from field: string source_key = 1;
     */
    sourceKey: string;
    /**
     * the work
     *
     * @generated from field: string title = 2;
     */
    title: string;
    /**
     * @generated from field: string author = 3;
     */
    author: string;
    /**
     * "CC BY 3.0", "Public domain", "CC BY-SA 4.0", "CC0 1.0"
     *
     * @generated from field: string license = 4;
     */
    license: string;
    /**
     * the source page or the copy of record
     *
     * @generated from field: string url = 5;
     */
    url: string;
    /**
     * chapter, section or page inside the work
     *
     * @generated from field: string locator = 6;
     */
    locator: string;
    /**
     * @generated from field: string attribution = 7;
     */
    attribution: string;
};
/**
 * Describes the message tank.gallery.v1.Citation.
 * Use `create(CitationSchema)` to create a new message.
 */
export declare const CitationSchema: GenMessage<Citation>;
/**
 * @generated from message tank.gallery.v1.Image
 */
export type Image = Message<"tank.gallery.v1.Image"> & {
    /**
     * @generated from field: string id = 1;
     */
    id: string;
    /**
     * @generated from field: string caption = 2;
     */
    caption: string;
    /**
     * short-lived signed link
     *
     * @generated from field: string url = 3;
     */
    url: string;
    /**
     * the paragraph around the image
     *
     * @generated from field: string context = 4;
     */
    context: string;
    /**
     * @generated from field: tank.gallery.v1.Citation citation = 5;
     */
    citation?: Citation;
};
/**
 * Describes the message tank.gallery.v1.Image.
 * Use `create(ImageSchema)` to create a new message.
 */
export declare const ImageSchema: GenMessage<Image>;
/**
 * @generated from message tank.gallery.v1.Passage
 */
export type Passage = Message<"tank.gallery.v1.Passage"> & {
    /**
     * @generated from field: string id = 1;
     */
    id: string;
    /**
     * @generated from field: string heading = 2;
     */
    heading: string;
    /**
     * @generated from field: string text = 3;
     */
    text: string;
    /**
     * @generated from field: tank.gallery.v1.Citation citation = 4;
     */
    citation?: Citation;
    /**
     * @generated from field: double score = 5;
     */
    score: number;
    /**
     * @generated from field: repeated tank.gallery.v1.Image images = 6;
     */
    images: Image[];
};
/**
 * Describes the message tank.gallery.v1.Passage.
 * Use `create(PassageSchema)` to create a new message.
 */
export declare const PassageSchema: GenMessage<Passage>;
/**
 * A design rule as data. `check` names the deterministic check the server runs
 * (contrast, min_font_size, type_scale, spacing_grid, line_length, color_count,
 * alignment) and `params_json` its thresholds. Only rules a person approved are used
 * by Critique.
 *
 * @generated from message tank.gallery.v1.Rule
 */
export type Rule = Message<"tank.gallery.v1.Rule"> & {
    /**
     * @generated from field: string id = 1;
     */
    id: string;
    /**
     * @generated from field: string key = 2;
     */
    key: string;
    /**
     * @generated from field: string title = 3;
     */
    title: string;
    /**
     * @generated from field: string statement = 4;
     */
    statement: string;
    /**
     * color, typography, spacing, layout, accessibility
     *
     * @generated from field: string category = 5;
     */
    category: string;
    /**
     * empty when the rule is guidance only
     *
     * @generated from field: string check = 6;
     */
    check: string;
    /**
     * @generated from field: string params_json = 7;
     */
    paramsJson: string;
    /**
     * must, should
     *
     * @generated from field: string severity = 8;
     */
    severity: string;
    /**
     * proposed, approved, rejected
     *
     * @generated from field: string status = 9;
     */
    status: string;
    /**
     * the source sentence the rule is taken from, verbatim
     *
     * @generated from field: string quote = 10;
     */
    quote: string;
    /**
     * @generated from field: tank.gallery.v1.Citation citation = 11;
     */
    citation?: Citation;
    /**
     * @generated from field: string reviewed_by = 12;
     */
    reviewedBy: string;
    /**
     * @generated from field: google.protobuf.Timestamp reviewed_at = 13;
     */
    reviewedAt?: Timestamp;
    /**
     * @generated from field: repeated string concepts = 14;
     */
    concepts: string[];
};
/**
 * Describes the message tank.gallery.v1.Rule.
 * Use `create(RuleSchema)` to create a new message.
 */
export declare const RuleSchema: GenMessage<Rule>;
/**
 * One problem found on a board, with the rule it breaks and where the rule comes from.
 *
 * @generated from message tank.gallery.v1.Finding
 */
export type Finding = Message<"tank.gallery.v1.Finding"> & {
    /**
     * @generated from field: string rule_key = 1;
     */
    ruleKey: string;
    /**
     * @generated from field: string rule_title = 2;
     */
    ruleTitle: string;
    /**
     * @generated from field: string severity = 3;
     */
    severity: string;
    /**
     * @generated from field: string object_id = 4;
     */
    objectId: string;
    /**
     * @generated from field: string message = 5;
     */
    message: string;
    /**
     * @generated from field: string measured = 6;
     */
    measured: string;
    /**
     * @generated from field: string expected = 7;
     */
    expected: string;
    /**
     * @generated from field: tank.gallery.v1.Citation citation = 8;
     */
    citation?: Citation;
};
/**
 * Describes the message tank.gallery.v1.Finding.
 * Use `create(FindingSchema)` to create a new message.
 */
export declare const FindingSchema: GenMessage<Finding>;
/**
 * @generated from message tank.gallery.v1.SearchRequest
 */
export type SearchRequest = Message<"tank.gallery.v1.SearchRequest"> & {
    /**
     * @generated from field: string query = 1;
     */
    query: string;
    /**
     * passages, default 5, at most 12
     *
     * @generated from field: int32 limit = 2;
     */
    limit: number;
    /**
     * also return matching images
     *
     * @generated from field: bool images = 3;
     */
    images: boolean;
    /**
     * @generated from field: repeated string categories = 4;
     */
    categories: string[];
};
/**
 * Describes the message tank.gallery.v1.SearchRequest.
 * Use `create(SearchRequestSchema)` to create a new message.
 */
export declare const SearchRequestSchema: GenMessage<SearchRequest>;
/**
 * @generated from message tank.gallery.v1.SearchResponse
 */
export type SearchResponse = Message<"tank.gallery.v1.SearchResponse"> & {
    /**
     * @generated from field: repeated tank.gallery.v1.Passage passages = 1;
     */
    passages: Passage[];
    /**
     * @generated from field: repeated tank.gallery.v1.Image images = 2;
     */
    images: Image[];
    /**
     * approved rules that match the query
     *
     * @generated from field: repeated tank.gallery.v1.Rule rules = 3;
     */
    rules: Rule[];
};
/**
 * Describes the message tank.gallery.v1.SearchResponse.
 * Use `create(SearchResponseSchema)` to create a new message.
 */
export declare const SearchResponseSchema: GenMessage<SearchResponse>;
/**
 * @generated from message tank.gallery.v1.ListRulesRequest
 */
export type ListRulesRequest = Message<"tank.gallery.v1.ListRulesRequest"> & {
    /**
     * @generated from field: string category = 1;
     */
    category: string;
    /**
     * @generated from field: string query = 2;
     */
    query: string;
};
/**
 * Describes the message tank.gallery.v1.ListRulesRequest.
 * Use `create(ListRulesRequestSchema)` to create a new message.
 */
export declare const ListRulesRequestSchema: GenMessage<ListRulesRequest>;
/**
 * @generated from message tank.gallery.v1.ListRulesResponse
 */
export type ListRulesResponse = Message<"tank.gallery.v1.ListRulesResponse"> & {
    /**
     * @generated from field: repeated tank.gallery.v1.Rule rules = 1;
     */
    rules: Rule[];
};
/**
 * Describes the message tank.gallery.v1.ListRulesResponse.
 * Use `create(ListRulesResponseSchema)` to create a new message.
 */
export declare const ListRulesResponseSchema: GenMessage<ListRulesResponse>;
/**
 * @generated from message tank.gallery.v1.CritiqueRequest
 */
export type CritiqueRequest = Message<"tank.gallery.v1.CritiqueRequest"> & {
    /**
     * a board in a workspace the caller belongs to
     *
     * @generated from field: string board_id = 1;
     */
    boardId: string;
    /**
     * optional: only objects inside this frame
     *
     * @generated from field: string frame_id = 2;
     */
    frameId: string;
};
/**
 * Describes the message tank.gallery.v1.CritiqueRequest.
 * Use `create(CritiqueRequestSchema)` to create a new message.
 */
export declare const CritiqueRequestSchema: GenMessage<CritiqueRequest>;
/**
 * @generated from message tank.gallery.v1.CritiqueResponse
 */
export type CritiqueResponse = Message<"tank.gallery.v1.CritiqueResponse"> & {
    /**
     * @generated from field: repeated tank.gallery.v1.Finding findings = 1;
     */
    findings: Finding[];
    /**
     * @generated from field: int32 objects_checked = 2;
     */
    objectsChecked: number;
    /**
     * @generated from field: int32 rules_applied = 3;
     */
    rulesApplied: number;
};
/**
 * Describes the message tank.gallery.v1.CritiqueResponse.
 * Use `create(CritiqueResponseSchema)` to create a new message.
 */
export declare const CritiqueResponseSchema: GenMessage<CritiqueResponse>;
/**
 * @generated from service tank.gallery.v1.GalleryService
 */
export declare const GalleryService: GenService<{
    /**
     * @generated from rpc tank.gallery.v1.GalleryService.Search
     */
    search: {
        methodKind: "unary";
        input: typeof SearchRequestSchema;
        output: typeof SearchResponseSchema;
    };
    /**
     * @generated from rpc tank.gallery.v1.GalleryService.ListRules
     */
    listRules: {
        methodKind: "unary";
        input: typeof ListRulesRequestSchema;
        output: typeof ListRulesResponseSchema;
    };
    /**
     * @generated from rpc tank.gallery.v1.GalleryService.Critique
     */
    critique: {
        methodKind: "unary";
        input: typeof CritiqueRequestSchema;
        output: typeof CritiqueResponseSchema;
    };
}>;

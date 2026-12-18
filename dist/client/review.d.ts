import { type Client } from "@connectrpc/connect";
import { PublicCollabService } from "../contracts/tank/review/v1/collab_pb.js";
import { PublicNeuralReviewService } from "../contracts/tank/review/v1/neural_pb.js";
import { PublicReviewService } from "../contracts/tank/review/v1/review_pb.js";
/**
 * A client for a reviewer on a review link (2026-12-17). Reviewers have no account: the
 * link's token, then the session OpenReview hands back, is the credential, so this
 * transport sends no cookie and no Authorization header.
 */
export declare function createPublicReviewClient(opts: {
    baseUrl: string;
    fetch?: typeof globalThis.fetch;
}): Client<typeof PublicReviewService>;
/** Neural's answers for a reviewer on a review link (ask the video), with the same cookieless transport. */
export declare function createPublicNeuralReviewClient(opts: {
    baseUrl: string;
    fetch?: typeof globalThis.fetch;
}): Client<typeof PublicNeuralReviewService>;
/** Upload links and presentations for outsiders, with the same cookieless transport. */
export declare function createPublicCollabClient(opts: {
    baseUrl: string;
    fetch?: typeof globalThis.fetch;
}): Client<typeof PublicCollabService>;
/** The token in a review link, https://app.tank.chat/r/<token>; "" when the path is not one. */
export declare function reviewTokenFromPath(path: string): string;
/** The approval statuses an asset can carry, in the order a picker lists them. */
export declare const APPROVAL_STATUSES: readonly ["none", "in_progress", "needs_review", "changes_requested", "approved"];
export type ApprovalStatus = (typeof APPROVAL_STATUSES)[number];
/** How an approval status reads on a badge or in a picker. */
export declare function approvalLabel(status: string): string;
/** The roles a guest on a project can hold, least to most. */
export declare const GUEST_ROLES: readonly ["viewer", "commenter", "reviewer", "editor"];
export type GuestRole = (typeof GUEST_ROLES)[number];
/** What a guest role lets them do, in a sentence for the invite form. */
export declare function guestRoleText(role: string): string;
/**
 * A timecode as an editor reads it: m:ss for under an hour, h:mm:ss beyond, and with fps
 * the frame after a colon (00:01:02:12). Negative is a comment on the whole asset: "".
 */
export declare function formatTimecode(ms: number, fps?: number): string;

import { type Client, createClient } from "@connectrpc/connect";
import { createConnectTransport } from "@connectrpc/connect-web";
import { PublicCollabService } from "../contracts/tank/review/v1/collab_pb.js";
import { PublicNeuralReviewService } from "../contracts/tank/review/v1/neural_pb.js";
import { PublicReviewService } from "../contracts/tank/review/v1/review_pb.js";

/**
 * A client for a reviewer on a review link (2026-12-17). Reviewers have no account: the
 * link's token, then the session OpenReview hands back, is the credential, so this
 * transport sends no cookie and no Authorization header.
 */
export function createPublicReviewClient(opts: {
  baseUrl: string;
  fetch?: typeof globalThis.fetch;
}): Client<typeof PublicReviewService> {
  const baseFetch = opts.fetch ?? globalThis.fetch;
  return createClient(
    PublicReviewService,
    createConnectTransport({
      baseUrl: opts.baseUrl.replace(/\/$/, ""),
      useBinaryFormat: true,
      fetch: (input, init) => baseFetch(input, { ...init, credentials: "omit" }),
    }),
  );
}

/** Neural's answers for a reviewer on a review link (ask the video), with the same cookieless transport. */
export function createPublicNeuralReviewClient(opts: {
  baseUrl: string;
  fetch?: typeof globalThis.fetch;
}): Client<typeof PublicNeuralReviewService> {
  const baseFetch = opts.fetch ?? globalThis.fetch;
  return createClient(
    PublicNeuralReviewService,
    createConnectTransport({
      baseUrl: opts.baseUrl.replace(/\/$/, ""),
      useBinaryFormat: true,
      fetch: (input, init) => baseFetch(input, { ...init, credentials: "omit" }),
    }),
  );
}

/** Upload links and presentations for outsiders, with the same cookieless transport. */
export function createPublicCollabClient(opts: {
  baseUrl: string;
  fetch?: typeof globalThis.fetch;
}): Client<typeof PublicCollabService> {
  const baseFetch = opts.fetch ?? globalThis.fetch;
  return createClient(
    PublicCollabService,
    createConnectTransport({
      baseUrl: opts.baseUrl.replace(/\/$/, ""),
      useBinaryFormat: true,
      fetch: (input, init) => baseFetch(input, { ...init, credentials: "omit" }),
    }),
  );
}

/** The token in a review link, https://app.tank.chat/r/<token>; "" when the path is not one. */
export function reviewTokenFromPath(path: string): string {
  const m = /^\/r\/([A-Za-z0-9_-]{16,})\/?$/.exec(path.split(/[?#]/)[0] ?? "");
  return m?.[1] ?? "";
}

/** The approval statuses an asset can carry, in the order a picker lists them. */
export const APPROVAL_STATUSES = [
  "none",
  "in_progress",
  "needs_review",
  "changes_requested",
  "approved",
] as const;
export type ApprovalStatus = (typeof APPROVAL_STATUSES)[number];

/** How an approval status reads on a badge or in a picker. */
export function approvalLabel(status: string): string {
  switch (status) {
    case "in_progress":
      return "In progress";
    case "needs_review":
      return "Needs review";
    case "changes_requested":
      return "Changes requested";
    case "approved":
      return "Approved";
    default:
      return "No status";
  }
}

/** The roles a guest on a project can hold, least to most. */
export const GUEST_ROLES = ["viewer", "commenter", "reviewer", "editor"] as const;
export type GuestRole = (typeof GUEST_ROLES)[number];

/** What a guest role lets them do, in a sentence for the invite form. */
export function guestRoleText(role: string): string {
  switch (role) {
    case "commenter":
      return "Can watch and comment";
    case "reviewer":
      return "Can comment and approve";
    case "editor":
      return "Can comment, approve and upload versions";
    default:
      return "Can watch";
  }
}

/**
 * A timecode as an editor reads it: m:ss for under an hour, h:mm:ss beyond, and with fps
 * the frame after a colon (00:01:02:12). Negative is a comment on the whole asset: "".
 */
export function formatTimecode(ms: number, fps = 0): string {
  if (ms < 0 || !Number.isFinite(ms)) return "";
  const total = Math.floor(ms / 1000);
  const h = Math.floor(total / 3600);
  const m = Math.floor((total % 3600) / 60);
  const s = total % 60;
  const pad = (n: number) => String(n).padStart(2, "0");
  if (fps > 0) {
    const f = Math.floor(((ms % 1000) / 1000) * fps);
    return `${pad(h)}:${pad(m)}:${pad(s)}:${pad(f)}`;
  }
  return h > 0 ? `${h}:${pad(m)}:${pad(s)}` : `${m}:${pad(s)}`;
}

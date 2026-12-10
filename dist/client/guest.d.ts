import { type Client } from "@connectrpc/connect";
import type { Guest, GuestInvite } from "../contracts/tank/calendar/v1/calendar_pb.js";
import { GuestService, GuestState } from "../contracts/tank/thinktank/v1/thinktank_pb.js";
/**
 * A client for a guest from outside the workspace (Robby, 2026-12-10). Guests have no
 * account and no session: every call carries the token from their emailed link, so this
 * transport sends no cookie and no Authorization header.
 */
export declare function createGuestClient(opts: {
    baseUrl: string;
    fetch?: typeof globalThis.fetch;
}): Client<typeof GuestService>;
/** The token in a guest link, https://app.tank.chat/g/<token>; "" when the path is not one. */
export declare function guestTokenFromPath(path: string): string;
/**
 * Reads what the organizer typed into an Add guests field: addresses split by commas,
 * semicolons, spaces or new lines, lowercased, each once. bad holds what is not an address.
 */
export declare function parseGuestEmails(text: string): {
    emails: string[];
    bad: string[];
};
/** The guests an event has, as an update request takes them back. */
export declare function guestInvites(guests: readonly Guest[]): Pick<GuestInvite, "email" | "name">[];
/** How a guest's place at the door reads, for the guest and for the host's lobby. */
export declare function guestStateText(state: GuestState): string;
/** How often a waiting guest asks whether they have been let in. */
export declare const GUEST_ADMISSION_POLL_MS = 2000;

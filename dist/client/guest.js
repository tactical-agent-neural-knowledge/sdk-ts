import { createClient } from "@connectrpc/connect";
import { createConnectTransport } from "@connectrpc/connect-web";
import { GuestService, GuestState } from "../contracts/tank/thinktank/v1/thinktank_pb.js";
/**
 * A client for a guest from outside the workspace (Robby, 2026-12-10). Guests have no
 * account and no session: every call carries the token from their emailed link, so this
 * transport sends no cookie and no Authorization header.
 */
export function createGuestClient(opts) {
    const baseFetch = opts.fetch ?? globalThis.fetch;
    return createClient(GuestService, createConnectTransport({
        baseUrl: opts.baseUrl.replace(/\/$/, ""),
        useBinaryFormat: true,
        fetch: (input, init) => baseFetch(input, { ...init, credentials: "omit" }),
    }));
}
/** The token in a guest link, https://app.tank.chat/g/<token>; "" when the path is not one. */
export function guestTokenFromPath(path) {
    const m = /^\/g\/([A-Za-z0-9_-]{16,})\/?$/.exec(path.split(/[?#]/)[0] ?? "");
    return m?.[1] ?? "";
}
const EMAIL = /^[^\s@<>(),;:"]+@[^\s@<>(),;:"]+\.[^\s@<>(),;:"]+$/;
/**
 * Reads what the organizer typed into an Add guests field: addresses split by commas,
 * semicolons, spaces or new lines, lowercased, each once. bad holds what is not an address.
 */
export function parseGuestEmails(text) {
    const emails = [];
    const bad = [];
    for (const raw of text.split(/[\s,;]+/)) {
        const v = raw.trim().toLowerCase();
        if (!v)
            continue;
        if (!EMAIL.test(v))
            bad.push(raw.trim());
        else if (!emails.includes(v))
            emails.push(v);
    }
    return { emails, bad };
}
/** The guests an event has, as an update request takes them back. */
export function guestInvites(guests) {
    return guests.map((g) => ({ email: g.email, name: g.name }));
}
/** How a guest's place at the door reads, for the guest and for the host's lobby. */
export function guestStateText(state) {
    switch (state) {
        case GuestState.WAITING:
            return "Waiting to be let in";
        case GuestState.ADMITTED:
            return "Let in";
        case GuestState.DENIED:
            return "Not let in";
        default:
            return "Invited";
    }
}
/** How often a waiting guest asks whether they have been let in. */
export const GUEST_ADMISSION_POLL_MS = 2000;

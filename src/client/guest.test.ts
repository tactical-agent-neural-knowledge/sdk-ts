import { describe, expect, it } from "vitest";
import { GuestService, GuestState } from "../contracts/tank/thinktank/v1/thinktank_pb.js";
import {
  createGuestClient,
  guestInvites,
  guestStateText,
  guestTokenFromPath,
  parseGuestEmails,
} from "./guest.js";

// Robby, 2026-12-10: a meeting can invite guests from outside the workspace, who join from a link with no account.
describe("guests from outside the workspace", () => {
  it("reads the Add guests field", () => {
    expect(parseGuestEmails("Ada@Example.com, bo@example.com;ada@example.com\nnope")).toEqual({
      emails: ["ada@example.com", "bo@example.com"],
      bad: ["nope"],
    });
    expect(parseGuestEmails("  ")).toEqual({ emails: [], bad: [] });
  });

  it("finds the token in a guest link", () => {
    expect(guestTokenFromPath("/g/abcdefghijklmnop_-12")).toBe("abcdefghijklmnop_-12");
    expect(guestTokenFromPath("/g/abcdefghijklmnop?x=1")).toBe("abcdefghijklmnop");
    expect(guestTokenFromPath("/g/short")).toBe("");
    expect(guestTokenFromPath("/w/acme")).toBe("");
  });

  it("says where a guest stands", () => {
    expect(guestStateText(GuestState.WAITING)).toBe("Waiting to be let in");
    expect(guestStateText(GuestState.DENIED)).toBe("Not let in");
    expect(guestInvites([{ id: "1", email: "a@b.co", name: "A" } as never])).toEqual([
      { email: "a@b.co", name: "A" },
    ]);
  });

  it("calls GuestService with no credential", async () => {
    let creds: RequestCredentials | undefined;
    let auth: string | null = "unset";
    const client = createGuestClient({
      baseUrl: "https://api.test/",
      fetch: async (_input, init) => {
        creds = init?.credentials;
        auth = new Headers(init?.headers).get("authorization");
        return new Response(new Uint8Array(), {
          status: 200,
          headers: { "content-type": "application/proto" },
        });
      },
    });
    expect(GuestService.method.askToJoin).toBeDefined();
    await client.getGuestInvite({ token: "t" });
    expect(creds).toBe("omit");
    expect(auth).toBeNull();
  });
});

import { create } from "@bufbuild/protobuf";
import { Code, ConnectError, createRouterTransport } from "@connectrpc/connect";
import { describe, expect, it } from "vitest";
import { AuthService } from "../contracts/tank/auth/v1/auth_pb.js";
import {
  PreferencesSchema,
  type SetSidebarLayoutRequest,
  SidebarLayoutSchema,
  WorkspaceService,
} from "../contracts/tank/workspace/v1/workspace_pb.js";
import { createTankClient } from "./client.js";
import {
  canAddGroup,
  cleanGroupName,
  createGroup,
  deleteGroup,
  EMPTY_SIDEBAR_LAYOUT,
  groupNameError,
  groupOf,
  MAX_CHANNEL_GROUPS,
  mergeGroups,
  moveChannel,
  personalGroupsBeside,
  pruneLayout,
  renameGroup,
  type SidebarLayoutData,
  toggleCollapsed,
} from "./sidebarLayout.js";

const base: SidebarLayoutData = {
  groups: [
    { id: "g1", name: "Work", channelIds: ["1", "2"] },
    { id: "g2", name: "Fun", channelIds: ["3"] },
  ],
  collapsed: ["dms", "g2"],
};

describe("sidebar layout helpers", () => {
  it("creates a group, taking its channels out of the groups they were in", () => {
    const next = createGroup(base, "g3", "  Ops  ", ["2", "9"]);
    expect(next.groups.map((g) => g.name)).toEqual(["Work", "Fun", "Ops"]);
    expect(next.groups[0]?.channelIds).toEqual(["1"]);
    expect(next.groups[2]?.channelIds).toEqual(["2", "9"]);
  });

  it("refuses an empty name, a repeated id and a thirty-first group", () => {
    expect(createGroup(base, "g3", "   ")).toBe(base);
    expect(createGroup(base, "g1", "Again")).toBe(base);
    let full = EMPTY_SIDEBAR_LAYOUT;
    for (let i = 0; i < MAX_CHANNEL_GROUPS; i++) full = createGroup(full, `g${i}`, `G${i}`);
    expect(canAddGroup(full)).toBe(false);
    expect(createGroup(full, "extra", "Extra")).toBe(full);
  });

  it("keeps a name to forty characters and says why a name is refused", () => {
    expect([...cleanGroupName("x".repeat(60))]).toHaveLength(40);
    expect(groupNameError("")).toMatch(/name/);
    expect(groupNameError("y".repeat(41))).toMatch(/40/);
    expect(groupNameError("Work")).toBeUndefined();
  });

  it("renames a group and leaves an unknown one alone", () => {
    expect(renameGroup(base, "g1", " Office ").groups[0]?.name).toBe("Office");
    expect(renameGroup(base, "nope", "X")).toBe(base);
    expect(renameGroup(base, "g1", " ")).toBe(base);
  });

  it("deletes a group: its channels are ungrouped and its fold state goes", () => {
    const next = deleteGroup(base, "g2");
    expect(next.groups.map((g) => g.id)).toEqual(["g1"]);
    expect(groupOf(next, "3")).toBeUndefined();
    expect(next.collapsed).toEqual(["dms"]);
  });

  it("merges one group into another without duplicates", () => {
    const withDup = moveChannel(base, "3", "g1");
    const crowded = createGroup(withDup, "g3", "Third", []);
    const next = mergeGroups(crowded, "g3", "g1");
    expect(next.groups.map((g) => g.id)).toEqual(["g1", "g2"]);
    const merged = mergeGroups(base, "g2", "g1");
    expect(merged.groups).toEqual([{ id: "g1", name: "Work", channelIds: ["1", "2", "3"] }]);
    expect(merged.collapsed).toEqual(["dms"]);
    expect(mergeGroups(base, "g1", "g1")).toBe(base);
    expect(mergeGroups(base, "g1", "nope")).toBe(base);
  });

  it("moves a channel between groups, out of all of them, and ignores an unknown group", () => {
    const moved = moveChannel(base, "1", "g2");
    expect(groupOf(moved, "1")?.id).toBe("g2");
    expect(moved.groups[0]?.channelIds).toEqual(["2"]);
    expect(groupOf(moveChannel(base, "1", null), "1")).toBeUndefined();
    expect(moveChannel(base, "1", "nope")).toBe(base);
  });

  it("folds, unfolds and flips a section", () => {
    expect(toggleCollapsed(base, "radar").collapsed).toContain("radar");
    expect(toggleCollapsed(base, "dms").collapsed).not.toContain("dms");
    expect(toggleCollapsed(base, "dms", true)).toBe(base);
    expect(toggleCollapsed(base, "radar", false)).toBe(base);
  });

  it("prunes deleted channels and folded keys that name nothing", () => {
    const next = pruneLayout({ ...base, collapsed: ["dms", "g2", "gone"] }, new Set(["1", "3"]));
    expect(next.groups[0]?.channelIds).toEqual(["1"]);
    expect(next.collapsed).toEqual(["dms", "g2"]);
    expect(pruneLayout(base, new Set(["1", "2", "3"]))).toBe(base);
  });
});

function clientWith(opts: { fail?: boolean; stored?: SidebarLayoutData } = {}) {
  const saves: SetSidebarLayoutRequest[] = [];
  const stored = opts.stored;
  const transport = createRouterTransport(({ service }) => {
    service(AuthService, { mintGatewayToken: () => ({ token: "tok" }) });
    service(WorkspaceService, {
      getPreferences: () => ({
        preferences: create(PreferencesSchema, {
          sidebar: stored ? create(SidebarLayoutSchema, stored) : undefined,
        }),
      }),
      setSidebarLayout: (req) => {
        saves.push(req);
        if (opts.fail) throw new ConnectError("no", Code.InvalidArgument);
        return { preferences: create(PreferencesSchema, { sidebar: req.sidebar }) };
      },
    });
  });
  const client = createTankClient({
    baseUrl: "http://unused",
    wsUrl: "ws://unused",
    auth: "cookie",
    transport,
  });
  return { client, saves };
}

describe("client sidebar layout", () => {
  it("loads the saved layout and tells listeners", async () => {
    const { client } = clientWith({ stored: base });
    let heard = 0;
    client.onSidebarLayout(() => heard++);
    expect(client.sidebarLayout("ws1")).toBeUndefined();
    await client.loadSidebarLayout("ws1");
    expect(client.sidebarLayout("ws1")).toEqual(base);
    expect(heard).toBe(1);
  });

  it("shows an edit before the server answers and saves only the sidebar", async () => {
    const { client, saves } = clientWith({ stored: base });
    await client.loadSidebarLayout("ws1");
    const done = client.editSidebarLayout("ws1", (l) => toggleCollapsed(l, "radar", true));
    expect(client.sidebarLayout("ws1")?.collapsed).toContain("radar");
    await done;
    expect(saves).toHaveLength(1);
    expect(saves[0]?.workspaceId).toBe("ws1");
    expect(saves[0]?.sidebar?.collapsed).toEqual(["dms", "g2", "radar"]);
  });

  it("goes back when the server refuses", async () => {
    const { client } = clientWith({ stored: base, fail: true });
    await client.loadSidebarLayout("ws1");
    await expect(client.editSidebarLayout("ws1", (l) => deleteGroup(l, "g1"))).rejects.toThrow();
    expect(client.sidebarLayout("ws1")).toEqual(base);
  });

  it("applies two quick edits in order, each on top of the one before", async () => {
    const { client, saves } = clientWith({ stored: base });
    await client.loadSidebarLayout("ws1");
    const a = client.editSidebarLayout("ws1", (l) => renameGroup(l, "g1", "Office"));
    const b = client.editSidebarLayout("ws1", (l) => moveChannel(l, "3", "g1"));
    await Promise.all([a, b]);
    expect(saves.map((s) => s.sidebar?.groups[0]?.name)).toEqual(["Office", "Office"]);
    expect(client.sidebarLayout("ws1")?.groups[0]).toEqual({
      id: "g1",
      name: "Office",
      channelIds: ["1", "2", "3"],
    });
  });

  it("does not save a change that changes nothing", async () => {
    const { client, saves } = clientWith({ stored: base });
    await client.loadSidebarLayout("ws1");
    await client.editSidebarLayout("ws1", (l) => toggleCollapsed(l, "dms", true));
    expect(saves).toHaveLength(0);
  });
});

describe("personalGroupsBeside", () => {
  it("leaves out channels the workspace already groups, keeping empty groups", () => {
    const personal = [
      { id: "p1", name: "Mine", channelIds: ["1", "2"] },
      { id: "p2", name: "Two", channelIds: ["2"] },
    ];
    const workspace = [{ id: "w1", name: "Company", channelIds: ["2"] }];
    expect(personalGroupsBeside(personal, workspace)).toEqual([
      { id: "p1", name: "Mine", channelIds: ["1"] },
      { id: "p2", name: "Two", channelIds: [] },
    ]);
    expect(personalGroupsBeside(personal, [])).toEqual(personal);
  });

  it("pruneLayout keeps folds of the workspace's groups", () => {
    const l = { groups: [], collapsed: ["w1", "gone", "dms"] };
    expect(pruneLayout(l, new Set(), ["w1"]).collapsed).toEqual(["w1", "dms"]);
  });
});

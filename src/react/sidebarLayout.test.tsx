// @vitest-environment jsdom
import { create } from "@bufbuild/protobuf";
import { Code, ConnectError, createRouterTransport } from "@connectrpc/connect";
import { act, cleanup, renderHook, waitFor } from "@testing-library/react";
import type { ReactNode } from "react";
import { afterEach, describe, expect, it } from "vitest";
import { createTankClient, type TankClient } from "../client/client.js";
import type { WebSocketCtor, WebSocketLike } from "../client/realtime.js";
import { AuthService } from "../contracts/tank/auth/v1/auth_pb.js";
import {
  PreferencesSchema,
  SidebarLayoutSchema,
  WorkspaceService,
} from "../contracts/tank/workspace/v1/workspace_pb.js";
import { TankProvider, useSidebarLayout } from "./index.js";

class NoopSocket implements WebSocketLike {
  binaryType = "arraybuffer";
  readyState = 3;
  onopen = null;
  onmessage = null;
  onclose = null;
  onerror = null;
  send(): void {}
  close(): void {}
}

function makeClient(over: { failSave?: boolean } = {}): TankClient {
  const transport = createRouterTransport(({ service }) => {
    service(AuthService, { mintGatewayToken: () => ({ token: "tok" }) });
    service(WorkspaceService, {
      getPreferences: () => ({
        preferences: create(PreferencesSchema, {
          sidebar: create(SidebarLayoutSchema, {
            groups: [{ id: "g1", name: "Work", channelIds: ["1"] }],
            collapsed: ["dms"],
          }),
        }),
      }),
      setSidebarLayout: (req) => {
        if (over.failSave) throw new ConnectError("no", Code.Unavailable);
        return { preferences: create(PreferencesSchema, { sidebar: req.sidebar }) };
      },
    });
  });
  return createTankClient({
    baseUrl: "http://unused",
    wsUrl: "ws://unused",
    auth: "cookie",
    transport,
    WebSocket: NoopSocket as unknown as WebSocketCtor,
    realtime: { listenOnline: false },
  });
}

const wrap =
  (client: TankClient) =>
  ({ children }: { children: ReactNode }) => (
    <TankProvider client={client} autoStart={false}>
      {children}
    </TankProvider>
  );

afterEach(cleanup);

describe("useSidebarLayout", () => {
  it("loads the saved layout and folds a section", async () => {
    const { result } = renderHook(() => useSidebarLayout("ws1"), { wrapper: wrap(makeClient()) });
    expect(result.current.layout.groups).toEqual([]);
    await waitFor(() => expect(result.current.layout.groups).toHaveLength(1));
    expect(result.current.isCollapsed("dms")).toBe(true);
    await act(() => result.current.toggle("radar"));
    expect(result.current.isCollapsed("radar")).toBe(true);
    await act(() => result.current.toggle("dms", false));
    expect(result.current.isCollapsed("dms")).toBe(false);
  });

  it("creates, moves, merges and deletes groups", async () => {
    const { result } = renderHook(() => useSidebarLayout("ws1"), { wrapper: wrap(makeClient()) });
    await waitFor(() => expect(result.current.layout.groups).toHaveLength(1));
    let id = "";
    await act(async () => {
      id = await result.current.createGroup("Fun", ["2"]);
    });
    expect(result.current.layout.groups.map((g) => g.name)).toEqual(["Work", "Fun"]);
    await act(() => result.current.moveChannel("1", id));
    expect(result.current.layout.groups[1]?.channelIds).toEqual(["2", "1"]);
    await act(() => result.current.renameGroup(id, "Play"));
    await act(() => result.current.mergeGroups(id, "g1"));
    expect(result.current.layout.groups).toEqual([{ id: "g1", name: "Work", channelIds: ["2", "1"] }]);
    await act(() => result.current.deleteGroup("g1"));
    expect(result.current.layout.groups).toEqual([]);
  });

  it("puts the layout back when a save is refused", async () => {
    const { result } = renderHook(() => useSidebarLayout("ws1"), {
      wrapper: wrap(makeClient({ failSave: true })),
    });
    await waitFor(() => expect(result.current.layout.groups).toHaveLength(1));
    await act(async () => {
      await result.current.deleteGroup("g1").catch(() => {});
    });
    expect(result.current.layout.groups).toHaveLength(1);
  });
});

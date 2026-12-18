import assert from "node:assert/strict";
import { test } from "node:test";
import { createPanel } from "./shared/panel.js";
import { createClient, memoryStorage } from "./shared/tank-client.js";
import { createPremiereHost, rateFromTimebase, TICKS_PER_SECOND } from "./host.js";

// A stand-in for require("premierepro") with one project and one 23.976 sequence.
function fakePremiere() {
  const log = [];
  const markerList = [];
  const tick = (seconds) => ({ seconds, ticks: String(Math.round(seconds * TICKS_PER_SECOND)) });
  const makeMarker = (name, type, start, duration, comments) => ({
    getName: () => name,
    getComments: () => comments,
    getStart: () => start,
    getDuration: () => duration,
    getType: () => type,
    createSetColorByIndexAction: (i) => ({ kind: "color", name, i }),
  });
  let position = tick(0);
  const sequence = {
    guid: "seq-1",
    name: "Edit v1",
    getTimebase: async () => String(TICKS_PER_SECOND / (24000 / 1001)),
    setPlayerPosition: async (t) => {
      position = t;
      log.push(["setPlayerPosition", t.seconds]);
    },
    getPlayerPosition: async () => position,
  };
  const markers = {
    getMarkers: () => markerList,
    createAddMarkerAction: (...args) => ({ kind: "add", args }),
  };
  const project = {
    getActiveSequence: async () => sequence,
    getRootItem: async () => ({ name: "root" }),
    importFiles: async (paths, suppress, bin) => log.push(["importFiles", paths, bin.name]),
    lockedAccess: async (fn) => fn(),
    executeTransaction: async (fn, label) => {
      const actions = [];
      fn({ addAction: (a) => actions.push(a) });
      for (const a of actions) {
        if (a.kind === "add") markerList.push(makeMarker(...a.args));
        log.push(["transaction", label, a]);
      }
    },
  };
  const ppro = {
    Project: { getActiveProject: async () => project },
    Markers: { getMarkers: async () => markers },
    Marker: { MARKER_TYPE_COMMENT: "Comment" },
    TickTime: { createWithSeconds: tick },
    Constants: { ExportType: { IMMEDIATELY: "IMMEDIATELY" } },
    EncoderManager: {
      getManager: async () => ({
        exportSequence: async (seq, type, out, preset) => {
          log.push(["exportSequence", seq.name, type, out, preset]);
          files[out] = new Uint8Array(12).fill(7);
          return true;
        },
      }),
    },
  };
  const files = {};
  const uxp = {
    storage: {
      formats: { binary: "binary" },
      localFileSystem: {
        getTemporaryFolder: async () => ({
          nativePath: "/tmp/",
          createFile: async (name) => ({
            nativePath: `/tmp/${name}`,
            write: async (buf) => {
              files[`/tmp/${name}`] = new Uint8Array(buf);
            },
          }),
        }),
        getFileForOpening: async () => ({ nativePath: "/presets/h264.epr" }),
        getEntryWithUrl: async (url) => ({ read: async () => files[url.replace(/^file:/, "")].buffer }),
      },
    },
  };
  return { ppro, uxp, log, markerList, files, makeMarker, tick };
}

function fakeTank(comments) {
  const calls = [];
  const fetch = async (url, init) => {
    if (url.startsWith("https://cdn.example/")) return new Response(new Uint8Array([1, 2, 3]), { status: 200 });
    if (url.startsWith("https://s3.example/")) return new Response(null, { status: 200, headers: { ETag: '"e"' } });
    const method = url.split("/").pop();
    const body = JSON.parse(init.body);
    calls.push([method, body]);
    const out = {
      ListComments: { comments },
      AddComment: { comment: { id: `new-${calls.length}`, ...body } },
      UpdateComment: { comment: { id: body.commentId, resolved: body.resolved } },
      GetPlayback: { url: "https://cdn.example/proxy.mp4" },
      GetAsset: { asset: { id: "a1", workspaceId: "w", channelId: "c" } },
      CreateMediaUpload: { file: { id: "f" }, uploadId: "u", partSize: "8", partCount: 2 },
      SignMediaParts: { partUrls: { 1: "https://s3.example/1", 2: "https://s3.example/2" } },
      RecordMediaPart: {},
      CompleteMediaUpload: {},
      CreateAsset: { asset: { id: "a2" } },
      AddVersion: { stack: { id: "s", versions: [{ number: 1 }, { number: 2 }] } },
      SetApproval: { approval: { status: body.status } },
    }[method];
    return new Response(JSON.stringify(out), { status: 200 });
  };
  return { fetch, calls };
}

function setup(comments = []) {
  const p = fakePremiere();
  const tank = fakeTank(comments);
  const storage = memoryStorage({ "tank.deviceToken": "t", "tank.device": "{}" });
  const client = createClient({ fetch: tank.fetch, storage });
  const host = createPremiereHost({ ppro: p.ppro, uxp: p.uxp, fetch: tank.fetch, storage });
  const panel = createPanel({ client, host, storage });
  return { ...p, tank, panel, host, storage };
}

const COMMENTS = [
  { id: "k1", assetId: "a1", body: "Hold longer", timecodeMs: "2002", authorName: "Ana" },
  { id: "k2", assetId: "a1", body: "Already fixed", timecodeMs: "5000", resolved: true },
  { id: "k3", assetId: "a1", parentId: "k1", body: "Agreed", timecodeMs: "2002", authorName: "Ben" },
];

test("the sequence's timebase gives its frame rate", () => {
  assert.equal(rateFromTimebase(String(TICKS_PER_SECOND / 25)).num, 25);
  assert.equal(rateFromTimebase(String(TICKS_PER_SECOND / (30000 / 1001))).den, 1001);
  assert.equal(rateFromTimebase("10594584000").num, 24000); // Premiere's 23.976 timebase
});

test("importing a proxy downloads it, imports it into the project and links the sequence", async () => {
  const s = setup();
  const name = await s.panel.importProxy({ id: "a1", fileId: "f1", title: "Interview A", proxyState: "ready" });
  assert.equal(name, "Interview_A.mp4");
  assert.deepEqual(s.log.at(-1), ["importFiles", ["/tmp/Interview_A.mp4"], "root"]);
  assert.deepEqual([...s.files["/tmp/Interview_A.mp4"]], [1, 2, 3]);
  assert.equal(await s.panel.linkedAssetId(), "a1");
  assert.deepEqual(s.tank.calls[0], ["GetPlayback", { fileId: "f1", rendition: "proxy" }]);
  await assert.rejects(s.panel.importProxy({ id: "a", fileId: "f", proxyState: "pending" }), /still being made/);
});

test("comments are written as sequence markers once, with replies in the marker's comment", async () => {
  const s = setup(COMMENTS);
  await assert.rejects(s.panel.pullMarkers(), /Link this timeline/);
  await s.panel.link("a1");
  assert.equal(await s.panel.pullMarkers(), 1); // resolved ones are left off by default
  const add = s.log.find((l) => l[0] === "transaction" && l[2].kind === "add")[2];
  const [name, type, start, duration, note] = add.args;
  assert.equal(name, "Ana");
  assert.equal(type, "Comment");
  assert.ok(Math.abs(start.seconds - 2.002) < 1e-9, `start ${start.seconds}`);
  assert.equal(duration.seconds, 0);
  assert.match(note, /^Hold longer\n— Ben: Agreed\ntank:k1$/);
  assert.ok(s.log.some((l) => l[2]?.kind === "color" && l[2].i === 1), "red colour index");
  assert.equal(await s.panel.pullMarkers(), 0, "a second pull adds nothing");
  assert.equal(await s.panel.pullMarkers({ includeResolved: true }), 1);
});

test("markers the editor added go back as comments; TANK's own markers do not", async () => {
  const s = setup(COMMENTS);
  await s.panel.link("a1");
  await s.panel.pullMarkers();
  s.markerList.push(s.makeMarker("Fix", "Comment", s.tick(10.01), s.tick(1001 / 24000), "colour shift"));
  const added = await s.panel.pushMarkers();
  assert.equal(added.length, 1);
  assert.deepEqual(s.tank.calls.at(-1), ["AddComment", { assetId: "a1", body: "Fix: colour shift", timecodeMs: "10010" }]);
});

test("clicking a comment moves the playhead; comment at playhead, reply and resolve", async () => {
  const s = setup(COMMENTS);
  await s.panel.link("a1");
  const list = await s.panel.comments();
  assert.deepEqual(
    list.map((c) => [c.id, c.replies.length]),
    [
      ["k1", 1],
      ["k2", 0],
    ],
  );
  assert.equal(await s.panel.jumpTo(list[0]), 48);
  const [, seconds] = s.log.at(-1);
  assert.ok(Math.abs(seconds - 2.002) < 1e-9);
  await s.panel.addComment("Here");
  assert.deepEqual(s.tank.calls.at(-1), ["AddComment", { assetId: "a1", body: "Here", timecodeMs: "2002" }]);
  await s.panel.reply(list[0], "Done");
  assert.deepEqual(s.tank.calls.at(-1)[1], { assetId: "a1", parentId: "k1", body: "Done", timecodeMs: "2002" });
  await s.panel.resolve(list[0]);
  assert.deepEqual(s.tank.calls.at(-1), ["UpdateComment", { commentId: "k1", resolved: true, update: ["resolved"] }]);
  await s.panel.setApproval("approved");
  assert.deepEqual(s.tank.calls.at(-1), ["SetApproval", { assetId: "a1", status: "approved" }]);
});

test("export renders through the EncoderManager and uploads a new version", async () => {
  const s = setup();
  await s.panel.link("a1");
  const phases = [];
  const res = await s.panel.exportAndUpload({ onProgress: (p) => phases.push(p.phase) });
  const exp = s.log.find((l) => l[0] === "exportSequence");
  assert.equal(exp[1], "Edit v1");
  assert.equal(exp[2], "IMMEDIATELY");
  assert.match(exp[3], /^\/tmp\/Edit_v1-\d+\.mp4$/);
  assert.equal(exp[4], "/presets/h264.epr");
  assert.equal(s.storage.getItem("tank.premiere.preset"), "/presets/h264.epr");
  assert.equal(res.assetId, "a2");
  assert.deepEqual(s.tank.calls.at(-1), ["AddVersion", { assetId: "a1", newAssetId: "a2" }]);
  assert.ok(phases.includes("render") && phases.includes("upload"));
  assert.equal(await s.panel.linkedAssetId(), "a2", "the sequence now follows the new version");
});

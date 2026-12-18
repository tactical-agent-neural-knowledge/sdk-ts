import assert from "node:assert/strict";
import { test } from "node:test";
import { commentsToMarkers, existingCommentIds, markersToComments } from "./markers.js";
import {
  base64ToBytes,
  createClient,
  framesToMs,
  framesToSmpte,
  memoryStorage,
  msToFrames,
  msToSmpte,
  rateFromFraction,
  smpteToFrames,
  smpteToMs,
  TankError,
} from "./tank-client.js";

// A fetch that answers Connect calls from a table of handlers and records every request.
function mockFetch(handlers) {
  const calls = [];
  const fn = async (url, init) => {
    const body = init.body && typeof init.body === "string" ? JSON.parse(init.body) : init.body;
    calls.push({ url, method: init.method, headers: init.headers, body });
    const path = new URL(url).pathname.slice(1);
    const h = handlers[path] || handlers[url];
    if (!h) return response(404, { code: "not_found", message: `no handler for ${path}` });
    const out = await h(body, calls.length);
    if (out instanceof Response) return out;
    return response(200, out);
  };
  fn.calls = calls;
  return fn;
}
const response = (status, json, headers = {}) =>
  new Response(JSON.stringify(json), { status, headers: { "Content-Type": "application/json", ...headers } });

const signedIn = () =>
  memoryStorage({
    "tank.deviceToken": "dev-token",
    "tank.device": JSON.stringify({ id: "d1", workspaceId: "w1", channelId: "c1" }),
  });

test("pairing starts as an editor, polls at the interval and stores the token", async () => {
  const storage = memoryStorage();
  const slept = [];
  let polls = 0;
  const fetch = mockFetch({
    "tank.capture.v1.CaptureDeviceService/StartPairing": () => ({
      pairingId: "p1",
      userCode: "WXYZ-1234",
      pollSecret: "s3",
      verificationUrl: "https://app.tank.chat/pair",
      pollIntervalSeconds: 3,
    }),
    "tank.capture.v1.CaptureDeviceService/PollPairing": () =>
      ++polls < 3
        ? { state: "PAIRING_STATE_PENDING" }
        : { state: "PAIRING_STATE_APPROVED", deviceToken: "tok", device: { id: "d1", workspaceId: "w1" } },
  });
  const client = createClient({ fetch, storage, sleep: async (ms) => slept.push(ms) });
  let shown;
  const device = await client.pair({ editor: "premiere", onCode: (c) => (shown = c) });
  assert.equal(shown.userCode, "WXYZ-1234");
  assert.equal(shown.verificationUrl, "https://app.tank.chat/pair");
  assert.deepEqual(slept, [3000, 3000, 3000]);
  assert.equal(device.id, "d1");
  assert.equal(storage.getItem("tank.deviceToken"), "tok");
  assert.equal(client.isSignedIn(), true);
  const start = fetch.calls[0];
  assert.equal(start.url, "https://api.tank.chat/tank.capture.v1.CaptureDeviceService/StartPairing");
  assert.deepEqual(start.body, { kind: "DEVICE_KIND_EDITOR", editor: "premiere", name: "premiere panel" });
  assert.equal(start.headers.Authorization, undefined);
  assert.deepEqual(fetch.calls[1].body, { pairingId: "p1", pollSecret: "s3" });
});

test("pairing that is denied or expires fails", async () => {
  for (const [state, code] of [
    ["PAIRING_STATE_DENIED", "permission_denied"],
    ["PAIRING_STATE_EXPIRED", "deadline_exceeded"],
  ]) {
    const fetch = mockFetch({
      "tank.capture.v1.CaptureDeviceService/StartPairing": () => ({ pairingId: "p", pollIntervalSeconds: 1 }),
      "tank.capture.v1.CaptureDeviceService/PollPairing": () => ({ state }),
    });
    const client = createClient({ fetch, sleep: async () => {} });
    await assert.rejects(client.pair({ editor: "resolve" }), (e) => e instanceof TankError && e.code === code);
  }
});

test("calls send the bearer token and Connect JSON; errors carry the Connect code", async () => {
  const fetch = mockFetch({
    "tank.assets.v1.AssetsService/SearchAssets": () => ({
      assets: [{ id: "a1", title: "Interview", durationMs: "61000", size: "1024" }],
      nextCursor: "n",
      total: 1,
    }),
    "tank.review.v1.ReviewService/SetApproval": () => response(403, { code: "permission_denied", message: "no" }),
  });
  const client = createClient({ fetch, storage: signedIn(), baseUrl: "https://api.example/" });
  const res = await client.searchAssets({ query: "interview", kind: "video" });
  assert.equal(res.assets[0].durationMs, 61000);
  const c = fetch.calls[0];
  assert.equal(c.url, "https://api.example/tank.assets.v1.AssetsService/SearchAssets");
  assert.equal(c.method, "POST");
  assert.equal(c.headers.Authorization, "Bearer dev-token");
  assert.equal(c.headers["Content-Type"], "application/json");
  assert.deepEqual(c.body, { workspaceId: "w1", filter: { query: "interview", kind: "video" }, cursor: "", limit: 50 });
  await assert.rejects(client.setApproval("a1", "approved"), (e) => e.code === "permission_denied" && e.status === 403);
  await assert.rejects(client.setApproval("a1", "great"), /unknown approval status/);
});

test("a call before pairing is refused without touching the network", async () => {
  const fetch = mockFetch({});
  const client = createClient({ fetch });
  await assert.rejects(client.listComments("a1"), (e) => e.code === "unauthenticated");
  assert.equal(fetch.calls.length, 0);
});

test("comments: list, add with timecode, reply and resolve", async () => {
  const fetch = mockFetch({
    "tank.review.v1.ReviewService/ListComments": () => ({
      comments: [{ id: "k1", assetId: "a1", body: "Cut here", timecodeMs: "4500" }],
    }),
    "tank.review.v1.ReviewService/AddComment": (b) => ({ comment: { id: "k2", ...b } }),
    "tank.review.v1.ReviewService/UpdateComment": (b) => ({ comment: { id: b.commentId, resolved: b.resolved } }),
  });
  const client = createClient({ fetch, storage: signedIn() });
  const [k1] = await client.listComments("a1", { stack: true });
  assert.equal(k1.timecodeMs, 4500);
  assert.equal(k1.parentId, "");
  assert.deepEqual(fetch.calls[0].body, { assetId: "a1", stack: true });
  const added = await client.addComment({ assetId: "a1", body: "Too loud", timecodeMs: 1234.4, endMs: 2000 });
  assert.deepEqual(fetch.calls[1].body, { assetId: "a1", body: "Too loud", timecodeMs: "1234", endMs: "2000" });
  assert.equal(added.timecodeMs, 1234);
  await client.reply(k1, "Done");
  assert.deepEqual(fetch.calls[2].body, { assetId: "a1", parentId: "k1", body: "Done", timecodeMs: "4500" });
  const r = await client.resolveComment("k1");
  assert.equal(r.resolved, true);
  assert.deepEqual(fetch.calls[3].body, { commentId: "k1", resolved: true, update: ["resolved"] });
});

test("exportMarkers sends the enum name and decodes the file", async () => {
  const fetch = mockFetch({
    "tank.review.v1.ReviewService/ExportMarkers": () => ({
      filename: "a.fcpxml",
      mime: "application/xml",
      content: Buffer.from("<fcpxml/>").toString("base64"),
      markerCount: 2,
    }),
    "tank.review.v1.ReviewService/ImportMarkers": (b) => ({ comments: [], skipped: 1, echo: b }),
  });
  const client = createClient({ fetch, storage: signedIn() });
  const out = await client.exportMarkers("a1", "fcpxml", { fpsNum: 24000, fpsDen: 1001 });
  assert.equal(new TextDecoder().decode(out.content), "<fcpxml/>");
  assert.equal(out.markerCount, 2);
  assert.equal(fetch.calls[0].body.format, "MARKER_FORMAT_FCPXML");
  assert.equal(fetch.calls[0].body.fpsNum, 24000);
  const imp = await client.importMarkers("a1", "resolve", "TITLE: x");
  assert.equal(imp.skipped, 1);
  assert.equal(fetch.calls[1].body.format, "MARKER_FORMAT_RESOLVE_EDL");
  assert.equal(new TextDecoder().decode(base64ToBytes(fetch.calls[1].body.content)), "TITLE: x");
});

test("uploadRender uploads every part, completes, makes an asset and adds it to the source's stack", async () => {
  const file = new Uint8Array(25).map((_, i) => i);
  const puts = [];
  const fetch = mockFetch({
    "tank.assets.v1.AssetsService/GetAsset": () => ({ asset: { id: "src", workspaceId: "w9", channelId: "c9" } }),
    "tank.files.v1.MediaService/CreateMediaUpload": () => ({
      file: { id: "f1" },
      uploadId: "u1",
      partSize: "10",
      partCount: 3,
    }),
    "tank.files.v1.MediaService/SignMediaParts": (b) => ({
      partUrls: Object.fromEntries(b.partNumbers.map((n) => [String(n), `https://s3.example/part/${n}`])),
    }),
    "tank.files.v1.MediaService/RecordMediaPart": () => ({ bytesReceived: "10" }),
    "tank.files.v1.MediaService/CompleteMediaUpload": () => ({ file: { id: "f1" } }),
    "tank.assets.v1.AssetsService/CreateAsset": () => ({ asset: { id: "a2" } }),
    "tank.review.v1.ReviewService/AddVersion": () => ({ stack: { id: "s1", versions: [{ number: 1 }, { number: 2 }] } }),
  });
  const wrapped = async (url, init) => {
    if (url.startsWith("https://s3.example/")) {
      puts.push({ url, size: init.body.length, first: init.body[0], auth: init.headers?.Authorization });
      return new Response(null, { status: 200, headers: { ETag: `"etag-${puts.length}"` } });
    }
    return fetch(url, init);
  };
  const client = createClient({ fetch: wrapped, storage: signedIn() });
  const progress = [];
  const out = await client.uploadRender({
    sourceAssetId: "src",
    name: "cut-v2.mp4",
    size: file.length,
    readPart: async (s, e) => file.slice(s, e),
    onProgress: (p) => progress.push(p),
    batch: 2,
  });
  assert.deepEqual(out, { fileId: "f1", assetId: "a2", stack: { id: "s1", versions: [{ number: 1 }, { number: 2 }] } });
  assert.deepEqual(
    puts.map((p) => [p.url, p.size, p.first, p.auth]),
    [
      ["https://s3.example/part/1", 10, 0, undefined],
      ["https://s3.example/part/2", 10, 10, undefined],
      ["https://s3.example/part/3", 5, 20, undefined],
    ],
  );
  assert.deepEqual(progress, [0.4, 0.8, 1]);
  const methods = fetch.calls.map((c) => c.url.split("/").pop());
  assert.deepEqual(methods, [
    "GetAsset",
    "CreateMediaUpload",
    "SignMediaParts",
    "RecordMediaPart",
    "RecordMediaPart",
    "SignMediaParts",
    "RecordMediaPart",
    "CompleteMediaUpload",
    "CreateAsset",
    "AddVersion",
  ]);
  const body = (m, i = 0) => fetch.calls.filter((c) => c.url.endsWith(`/${m}`))[i].body;
  assert.deepEqual(body("CreateMediaUpload"), {
    workspaceId: "w9",
    channelId: "c9",
    name: "cut-v2.mp4",
    mime: "video/mp4",
    size: "25",
  });
  assert.deepEqual(body("SignMediaParts", 1).partNumbers, [3]);
  assert.deepEqual(body("RecordMediaPart", 2), {
    fileId: "f1",
    uploadId: "u1",
    part: { partNumber: 3, etag: "etag-3", size: "5" },
  });
  assert.deepEqual(body("CreateAsset"), { fileId: "f1", channelId: "c9", title: "cut-v2.mp4" });
  assert.deepEqual(body("AddVersion"), { assetId: "src", newAssetId: "a2" });
});

test("ms to frames and back at every supported rate", () => {
  assert.equal(msToFrames(1000, 24), 24);
  assert.equal(msToFrames(1001, "23.976"), 24);
  assert.equal(msToFrames(1000, 25), 25);
  assert.equal(msToFrames(1001, "29.97"), 30);
  assert.equal(msToFrames(1000, 30), 30);
  assert.equal(msToFrames(1000, 50), 50);
  assert.equal(msToFrames(1001, "59.94"), 60);
  assert.equal(msToFrames(1000, 60), 60);
  for (const r of ["23.976", 24, 25, "29.97", 30, 50, "59.94", 60]) {
    for (const f of [0, 1, 17, 1799, 1800, 17982, 107892, 215784]) {
      assert.equal(msToFrames(framesToMs(f, r), r), f, `frame ${f} at ${r}`);
    }
  }
});

test("SMPTE non-drop and drop-frame", () => {
  assert.equal(framesToSmpte(0, 24), "00:00:00:00");
  assert.equal(framesToSmpte(24 * 3661 + 5, 24), "01:01:01:05");
  assert.equal(framesToSmpte(86400, "23.976"), "01:00:00:00");
  assert.equal(framesToSmpte(25 * 60 + 24, 25), "00:01:00:24");
  assert.equal(framesToSmpte(90000, 50), "00:30:00:00");
  assert.equal(framesToSmpte(216000, 60), "01:00:00:00");
  // 29.97 drop-frame: frame labels ;00 and ;01 are skipped each minute except every tenth.
  assert.equal(framesToSmpte(1799, "29.97"), "00:00:59;29");
  assert.equal(framesToSmpte(1800, "29.97"), "00:01:00;02");
  assert.equal(framesToSmpte(17982, "29.97"), "00:10:00;00");
  assert.equal(framesToSmpte(107892, "29.97"), "01:00:00;00");
  assert.equal(framesToSmpte(1800, "29.97ndf"), "00:01:00:00");
  // 59.94 drop-frame drops four labels.
  assert.equal(framesToSmpte(3599, "59.94"), "00:00:59;59");
  assert.equal(framesToSmpte(3600, "59.94"), "00:01:00;04");
  assert.equal(framesToSmpte(215784, "59.94"), "01:00:00;00");
  for (const r of ["23.976", 24, 25, "29.97", 30, 50, "59.94", 60]) {
    for (const f of [0, 1, 1799, 1800, 1801, 3599, 3600, 17982, 17983, 107891, 215784, 400000]) {
      assert.equal(smpteToFrames(framesToSmpte(f, r), r), f, `frame ${f} at ${r}`);
    }
  }
  assert.equal(smpteToFrames("00:01:00;02", "29.97"), 1800);
  assert.throws(() => smpteToFrames("00:00:00:30", 30), /out of range/);
  assert.throws(() => smpteToFrames("nope", 24), /not a timecode/);
  assert.equal(msToSmpte(3_600_000, 25), "01:00:00:00");
  assert.equal(smpteToMs("01:00:00:00", 25), 3_600_000);
  assert.equal(rateFromFraction(30000, 1001).drop, true);
  assert.equal(rateFromFraction(30000, 1001, false).drop, false);
  assert.equal(rateFromFraction(24000, 1001).base, 24);
});

test("comments become markers with replies folded in; plain markers become comments", () => {
  const comments = [
    { id: "b", body: "Later", timecodeMs: 2000, endMs: 0, resolved: true, parentId: "", authorName: "Ana" },
    { id: "a", body: "Colour", timecodeMs: 1000, endMs: 3000, resolved: false, parentId: "", authorName: "Ben" },
    { id: "r", body: "Fixed", timecodeMs: 1000, endMs: 0, resolved: false, parentId: "a", authorName: "Cy" },
  ];
  const ms = commentsToMarkers(comments, 25);
  assert.equal(ms.length, 2);
  assert.deepEqual(
    ms.map((m) => [m.commentId, m.frame, m.durationFrames, m.color, m.timecode]),
    [
      ["a", 25, 50, "Blue", "00:00:01:00"],
      ["b", 50, 1, "Green", "00:00:02:00"],
    ],
  );
  assert.match(ms[0].note, /Colour\n— Cy: Fixed/);
  assert.equal(ms[0].customData, "tank:a");
  assert.equal(commentsToMarkers(comments, 25, { includeResolved: false }).length, 1);
  const back = markersToComments(
    [...ms, { frame: 100, durationFrames: 1, name: "Edit", note: "tighten" }, { frame: 10, durationFrames: 5, name: "", note: "" }],
    25,
    "asset",
  );
  assert.deepEqual(back, [
    { assetId: "asset", body: "Edit: tighten", timecodeMs: 4000 },
    { assetId: "asset", body: "Marker", timecodeMs: 400, endMs: 600 },
  ]);
  assert.deepEqual([...existingCommentIds(ms)], ["a", "b"]);
});

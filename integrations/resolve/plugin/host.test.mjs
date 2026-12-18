import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { test } from "node:test";
import { createBackend } from "./backend.mjs";
import { memoryStorage } from "./shared/tank-client.js";
import { timelineRate } from "./host.mjs";

// A stand-in for the Resolve object WorkflowIntegration.GetResolve() returns: one project, one timeline.
function fakeResolve({ fps = "29.97", drop = "1", startFrame = 107892 } = {}) {
  const markers = {};
  const log = [];
  let tc = "01:00:00;00";
  let renderDir = "";
  let polls = 0;
  const timeline = {
    GetUniqueId: () => "tl-1",
    GetName: () => "Cut 3",
    GetSetting: (k) => ({ timelineFrameRate: fps, timelineDropFrameTimecode: drop })[k],
    GetStartFrame: () => startFrame,
    GetMarkers: () => markers,
    AddMarker: (frame, color, name, note, duration, customData) => {
      if (markers[frame]) return false;
      markers[frame] = { color, name, note, duration, customData };
      return true;
    },
    SetCurrentTimecode: (v) => {
      tc = v;
      log.push(["SetCurrentTimecode", v]);
      return true;
    },
    GetCurrentTimecode: () => tc,
  };
  const project = {
    GetCurrentTimeline: () => timeline,
    GetMediaPool: () => ({
      ImportMedia: (paths) => {
        log.push(["ImportMedia", paths]);
        return [{}];
      },
    }),
    SetRenderSettings: (s) => {
      renderDir = s.TargetDir;
      log.push(["SetRenderSettings", s]);
      return true;
    },
    AddRenderJob: () => "job-1",
    StartRendering: (ids, interactive) => {
      log.push(["StartRendering", ids, interactive]);
      fs.writeFileSync(path.join(renderDir, "Cut_3.mov"), Buffer.alloc(30, 5));
      return true;
    },
    IsRenderingInProgress: () => ++polls < 2,
    GetRenderJobStatus: () => ({ JobStatus: polls < 2 ? "Rendering" : "Complete", CompletionPercentage: polls < 2 ? 50 : 100 }),
    GetRenderJobList: () => [{ JobId: "job-1", TargetDir: renderDir, OutputFilename: "Cut_3.mov" }],
    DeleteRenderJob: (id) => log.push(["DeleteRenderJob", id]),
  };
  return { resolve: { GetProjectManager: () => ({ GetCurrentProject: () => project }) }, markers, log };
}

function fakeTank(comments) {
  const calls = [];
  const puts = [];
  const fetch = async (url, init) => {
    if (url.startsWith("https://cdn.example/")) return new Response(new Uint8Array([9, 9]), { status: 200 });
    if (url.startsWith("https://s3.example/")) {
      puts.push(init.body.length);
      return new Response(null, { status: 200, headers: { ETag: `"e${puts.length}"` } });
    }
    const method = url.split("/").pop();
    const body = JSON.parse(init.body);
    calls.push([method, body]);
    const out = {
      ListComments: { comments },
      AddComment: { comment: { id: `n${calls.length}`, ...body } },
      GetPlayback: { url: "https://cdn.example/p.mp4" },
      GetAsset: { asset: { id: "a1", workspaceId: "w", channelId: "c" } },
      CreateMediaUpload: { file: { id: "f" }, uploadId: "u", partSize: "16", partCount: 2 },
      SignMediaParts: { partUrls: { 1: "https://s3.example/1", 2: "https://s3.example/2" } },
      RecordMediaPart: {},
      CompleteMediaUpload: {},
      CreateAsset: { asset: { id: "a2" } },
      AddVersion: { stack: { id: "s", versions: [{}, {}] } },
    }[method];
    return new Response(JSON.stringify(out), { status: 200 });
  };
  return { fetch, calls, puts };
}

function setup(comments = [], opts) {
  const r = fakeResolve(opts);
  const tank = fakeTank(comments);
  const events = [];
  const storage = memoryStorage({ "tank.deviceToken": "t", "tank.device": "{}" });
  const backend = createBackend({
    resolve: r.resolve,
    storage,
    fetch: tank.fetch,
    openUrl: () => {},
    emit: (e, p) => events.push([e, p]),
    sleep: async () => {},
  });
  return { ...r, tank, events, backend };
}

const COMMENTS = [
  { id: "k1", assetId: "a1", body: "Flash frame", timecodeMs: "60060", authorName: "Ana" },
  { id: "k2", assetId: "a1", body: "Music in", timecodeMs: "1001", endMs: "3003", authorName: "Ben" },
];

test("the timeline's rate setting, with and without drop-frame", () => {
  const t = (fps, drop) => ({ GetSetting: (k) => ({ timelineFrameRate: fps, timelineDropFrameTimecode: drop })[k] });
  assert.equal(timelineRate(t("29.97", "1")).drop, true);
  assert.equal(timelineRate(t("29.97", "0")).drop, false);
  assert.equal(timelineRate(t("23.976", "0")).num, 24000);
  assert.equal(timelineRate(t("25", "0")).num, 25);
  assert.equal(timelineRate(t("59.94 DF", "1")).base, 60);
});

test("comments become timeline markers with frame, colour and the comment id", async () => {
  const s = setup(COMMENTS);
  await s.backend.link("a1");
  assert.equal(await s.backend.pullMarkers(), 2);
  assert.deepEqual(s.markers[1800], { color: "Red", name: "Ana", note: "Flash frame", duration: 1, customData: "tank:k1" });
  assert.deepEqual(s.markers[30], { color: "Blue", name: "Ben", note: "Music in", duration: 60, customData: "tank:k2" });
  assert.equal(await s.backend.pullMarkers(), 0, "a second pull adds nothing");
});

test("an editor's marker goes back as a comment and the playhead follows a comment", async () => {
  const s = setup(COMMENTS);
  await s.backend.link("a1");
  await s.backend.pullMarkers();
  s.markers[300] = { color: "Cyan", name: "Grade", note: "warmer", duration: 1, customData: "" };
  const added = await s.backend.pushMarkers();
  assert.equal(added.length, 1);
  assert.deepEqual(s.tank.calls.at(-1), ["AddComment", { assetId: "a1", body: "Grade: warmer", timecodeMs: "10010" }]);
  await s.backend.jumpTo({ id: "k1", timecodeMs: 60060 });
  // The timeline starts at 01:00:00;00, which is frame 107892 at 29.97 drop-frame.
  assert.deepEqual(s.log.at(-1), ["SetCurrentTimecode", "01:01:00;02"]);
  await s.backend.addComment("At the playhead");
  assert.equal(s.tank.calls.at(-1)[1].timecodeMs, "60060");
});

test("importing a proxy goes through the media pool", async () => {
  const s = setup();
  await s.backend.importProxy({ id: "a1", fileId: "f1", title: "Day 2 A001", proxyState: "ready" });
  const [, paths] = s.log.find((l) => l[0] === "ImportMedia");
  assert.match(paths[0], /Day_2_A001\.mp4$/);
  assert.deepEqual([...fs.readFileSync(paths[0])], [9, 9]);
});

test("a render job renders the timeline and uploads as a new version", async () => {
  const s = setup();
  await s.backend.link("a1");
  const res = await s.backend.exportAndUpload();
  assert.equal(res.assetId, "a2");
  const [, settings] = s.log.find((l) => l[0] === "SetRenderSettings");
  assert.equal(settings.SelectAllFrames, true);
  assert.ok(settings.TargetDir.startsWith(os.tmpdir()));
  assert.deepEqual(s.log.find((l) => l[0] === "StartRendering"), ["StartRendering", ["job-1"], false]);
  assert.deepEqual(s.tank.puts, [16, 14]);
  const create = s.tank.calls.find((c) => c[0] === "CreateMediaUpload")[1];
  assert.equal(create.mime, "video/quicktime");
  assert.equal(create.size, "30");
  assert.deepEqual(s.tank.calls.at(-1), ["AddVersion", { assetId: "a1", newAssetId: "a2" }]);
  assert.ok(s.events.some(([e, p]) => e === "progress" && p.phase === "render"));
  assert.ok(s.events.some(([e, p]) => e === "progress" && p.phase === "upload" && p.progress === 1));
});

import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { test } from "node:test";
import { createClient, memoryStorage } from "../shared/tank-client.js";
import { buildFcpxml, main, parseFcpxml, parseTime, rationalTime } from "./fcpxml.js";

const COMMENTS = [
  { id: "k1", body: "Flash frame", timecodeMs: "1001", authorName: "Ana" },
  { id: "k2", body: "Chapter: Act two", timecodeMs: "60060" },
  { id: "k3", body: "Music swells", timecodeMs: "2002", endMs: "4004", resolved: true },
  { id: "r1", parentId: "k1", body: "Fixed in v2", authorName: "Ben" },
];

test("rational time is frame-accurate", () => {
  assert.equal(rationalTime(1, "23.976"), "1001/24000s");
  assert.equal(rationalTime(24, "23.976"), "24024/24000s");
  assert.equal(rationalTime(50, 25), "50/25s");
  assert.equal(rationalTime(0, 25), "0s");
  assert.equal(parseTime("1001/24000s"), 1001 / 24000);
  assert.equal(parseTime("3s"), 3);
  assert.throws(() => parseTime("3"));
});

test("comments become markers and chapter markers on the asset clip", () => {
  const xml = buildFcpxml(COMMENTS, { fps: "23.976", name: "Cut <3>" });
  assert.match(xml, /<fcpxml version="1\.11">/);
  assert.match(xml, /<format id="r1" name="FFVideoFormat1080p2398" frameDuration="1001\/24000s"/);
  assert.match(xml, /name="Cut &lt;3&gt;"/);
  // 1001 ms is frame 24 at 23.976.
  assert.match(xml, /<marker start="24024\/24000s" duration="1001\/24000s" value="Ana: Flash frame" note="Flash frame&#10;— Ben: Fixed in v2&#10;tank:k1"\/>/);
  assert.match(xml, /<chapter-marker start="1441440\/24000s" duration="1001\/24000s" value="Act two" posterOffset="0s"\/>/);
  assert.match(xml, /<marker start="48048\/24000s" duration="48048\/24000s" value="Music swells" completed="1"/);
  const clip = xml.slice(xml.indexOf("<asset-clip"), xml.indexOf("</asset-clip>"));
  assert.equal((clip.match(/<(chapter-)?marker /g) || []).length, 3, "the markers sit inside the asset clip");
  assert.match(buildFcpxml([], { fps: "29.97" }), /tcFormat="DF"/);
});

test("an FCPXML's markers come back as AddComment requests, skipping the ones TANK wrote", () => {
  const built = buildFcpxml(COMMENTS, { fps: "23.976" });
  assert.deepEqual(parseFcpxml(built, "a1"), [{ assetId: "a1", body: "Chapter: Act two", timecodeMs: "60060" }]);
  // A clip trimmed to start at 10s in source time, with two markers an editor added in Final Cut.
  const fromFcp = `<?xml version="1.0"?><fcpxml version="1.11"><resources>
    <format id="r1" frameDuration="1/25s"/></resources><library><event><project><sequence format="r1"><spine>
    <asset-clip ref="r2" offset="0s" start="10s" duration="100s" format="r1">
      <marker start="250/25s" duration="1/25s" value="Logo too small"/>
      <marker start="300/25s" duration="50/25s" value="Grade" note="warmer &amp; brighter"/>
    </asset-clip></spine></sequence></project></event></library></fcpxml>`;
  assert.deepEqual(parseFcpxml(fromFcp, "a1"), [
    { assetId: "a1", body: "Logo too small", timecodeMs: "0" },
    { assetId: "a1", body: "Grade: warmer & brighter", timecodeMs: "2000", endMs: "4000" },
  ]);
});

test("the command line builds, parses and pushes markers through the TANK client", async () => {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), "fcp-"));
  const json = path.join(dir, "c.json");
  fs.writeFileSync(json, JSON.stringify({ comments: COMMENTS }));
  let out = "";
  const stdout = { write: (s) => (out += s) };
  assert.equal(await main(["build", json, "--fps", "25", "--name", "Cut"], { stdout }), 0);
  const xmlFile = path.join(dir, "c.fcpxml");
  fs.writeFileSync(xmlFile, out.replace("</asset-clip>", '<marker start="50/25s" duration="1/25s" value="New note"/></asset-clip>'));

  const calls = [];
  const fetch = async (url, init) => {
    calls.push([url.split("/").pop(), JSON.parse(init.body), init.headers.Authorization]);
    return new Response(JSON.stringify({ comment: { id: "n" } }), { status: 200 });
  };
  const client = createClient({ fetch, storage: memoryStorage({ "tank.deviceToken": "tok", "tank.device": "{}" }) });
  out = "";
  assert.equal(await main(["push", xmlFile, "--asset", "a1"], { stdout, client }), 0);
  assert.match(out, /^2 markers sent/, "the chapter marker and the new marker");
  assert.deepEqual(calls.map((c) => [c[0], c[1].body, c[1].timecodeMs, c[2]]), [
    ["AddComment", "Chapter: Act two", "60080", "Bearer tok"], // snapped to frame 1502 at 25
    ["AddComment", "New note", "2000", "Bearer tok"],
  ]);
});

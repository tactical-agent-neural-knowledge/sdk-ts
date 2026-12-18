#!/usr/bin/env node
// FCPXML 1.11 for Final Cut Pro: comments become <marker> / <chapter-marker> elements on the asset clip, at
// frame-accurate rational times (1001/24000s), and an FCPXML's markers come back as AddComment requests.
//
//   node fcpxml.js build comments.json --fps 23.976 --name "Cut 3" [--duration-ms N] [--src file:///…] > review.fcpxml
//   node fcpxml.js parse review.fcpxml --asset <asset-id>          # AddComment requests as JSON
//   node fcpxml.js pair                                            # pair with TANK, token in ~/.tank/fcp.json
//   node fcpxml.js pull --asset <id> [--fps 29.97] > review.fcpxml # comments from TANK, as FCPXML
//   node fcpxml.js push review.fcpxml --asset <id>                 # markers the editor added, as comments
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { TAG } from "../shared/markers.js";
import { createClient, msToFrames, rate as toRate, rateFromFraction } from "../shared/tank-client.js";

// A comment whose body starts with this becomes a chapter marker, and a chapter marker comes back with it.
export const CHAPTER = "Chapter:";

const esc = (s) =>
  String(s ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/\n/g, "&#10;");
const unesc = (s) =>
  String(s ?? "")
    .replace(/&#10;|&#xA;/gi, "\n")
    .replace(/&#(\d+);/g, (_, n) => String.fromCodePoint(Number(n)))
    .replace(/&quot;/g, '"')
    .replace(/&apos;/g, "'")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&amp;/g, "&");

// Frames as an FCPXML rational time: 1 frame at 23.976 is 1001/24000s, 50 frames at 25 is 50/25s.
export function rationalTime(frames, r) {
  const { num, den } = toRate(r);
  if (!frames) return "0s";
  return `${frames * den}/${num}s`;
}

// "1001/24000s" or "3s" in seconds.
export function parseTime(t) {
  if (!t) return 0;
  const m = /^(-?\d+)(?:\/(\d+))?s$/.exec(String(t).trim());
  if (!m) throw new Error(`not an FCPXML time: ${t}`);
  return Number(m[1]) / (m[2] ? Number(m[2]) : 1);
}

const FORMAT_NAMES = { 24000: "2398", 24: "24", 25: "25", 30000: "2997", 30: "30", 50: "50", 60000: "5994", 60: "60" };

export function buildFcpxml(comments, { fps = 24, name = "TANK review", durationMs, src, width = 1920, height = 1080, includeResolved = true } = {}) {
  const r = toRate(fps);
  const tops = comments
    .filter((c) => !c.parentId && (includeResolved || !c.resolved))
    .sort((a, b) => Number(a.timecodeMs) - Number(b.timecodeMs));
  const replies = new Map();
  for (const c of comments) if (c.parentId) replies.set(c.parentId, [...(replies.get(c.parentId) || []), c]);
  const lastMs = Math.max(0, ...tops.map((c) => Number(c.endMs || c.timecodeMs || 0)));
  const durFrames = Math.max(1, msToFrames(Number(durationMs) || lastMs + 1000, r));
  const fmt = `FFVideoFormat${height}p${FORMAT_NAMES[r.num] || r.num}`;

  const markers = tops.map((c) => {
    const frame = msToFrames(Number(c.timecodeMs || 0), r);
    const end = Number(c.endMs) > Number(c.timecodeMs) ? msToFrames(Number(c.endMs), r) : frame + 1;
    const attrs = `start="${rationalTime(frame, r)}" duration="${rationalTime(Math.max(1, end - frame), r)}"`;
    const body = String(c.body || "");
    if (body.startsWith(CHAPTER)) {
      return `            <chapter-marker ${attrs} value="${esc(body.slice(CHAPTER.length).trim())}" posterOffset="0s"/>`;
    }
    const who = c.authorName ? `${c.authorName}: ` : "";
    const thread = (replies.get(c.id) || []).map((x) => `\n— ${x.authorName || "reply"}: ${x.body}`).join("");
    // Final Cut keeps no custom data on a marker, so the comment id rides at the end of its note.
    const note = `${body}${thread}\n${TAG}${c.id}`;
    const completed = c.resolved ? ' completed="1"' : "";
    return `            <marker ${attrs} value="${esc(who + body.split("\n")[0])}"${completed} note="${esc(note)}"/>`;
  });

  return `<?xml version="1.0" encoding="UTF-8"?>
<!DOCTYPE fcpxml>
<fcpxml version="1.11">
  <resources>
    <format id="r1" name="${fmt}" frameDuration="${rationalTime(1, r)}" width="${width}" height="${height}"/>
    <asset id="r2" name="${esc(name)}" start="0s" duration="${rationalTime(durFrames, r)}" hasVideo="1" hasAudio="1" format="r1">
      <media-rep kind="original-media" src="${esc(src || `${name}.mov`)}"/>
    </asset>
  </resources>
  <library>
    <event name="TANK Review">
      <project name="${esc(name)}">
        <sequence format="r1" duration="${rationalTime(durFrames, r)}" tcStart="0s" tcFormat="${r.drop ? "DF" : "NDF"}">
          <spine>
            <asset-clip ref="r2" offset="0s" name="${esc(name)}" start="0s" duration="${rationalTime(durFrames, r)}" format="r1">
${markers.join("\n")}
            </asset-clip>
          </spine>
        </sequence>
      </project>
    </event>
  </library>
</fcpxml>
`;
}

function attrs(tag) {
  const out = {};
  for (const m of tag.matchAll(/([\w:-]+)="([^"]*)"/g)) out[m[1]] = unesc(m[2]);
  return out;
}

// The markers on every asset-clip (or clip) of an FCPXML, as AddComment requests for TANK. Marker times are
// in the clip's source time, so the clip's start is taken off; markers TANK wrote are skipped.
export function parseFcpxml(xml, assetId) {
  const formats = {};
  for (const m of xml.matchAll(/<format\b[^>]*>/g)) {
    const a = attrs(m[0]);
    if (a.id) formats[a.id] = a.frameDuration;
  }
  const out = [];
  const clipRe = /<(asset-clip|clip|ref-clip|sync-clip)\b([^>]*?)(\/?)>([\s\S]*?)(?=<\/\1>|<(?:asset-clip|clip|ref-clip|sync-clip)\b)/g;
  for (const clip of xml.matchAll(clipRe)) {
    const a = attrs(clip[2]);
    const clipStart = parseTime(a.start);
    const fd = formats[a.format] || Object.values(formats)[0];
    const [fn, fdDen] = fd ? fd.replace(/s$/, "").split("/").map(Number) : [1, 24];
    let r;
    try {
      r = rateFromFraction(fdDen || 1, fn || 1);
    } catch {
      r = null;
    }
    const snap = (sec) => (r ? Math.round(Math.round((sec * r.num) / r.den) * (r.den * 1000) / r.num) : Math.round(sec * 1000));
    for (const m of clip[4].matchAll(/<(marker|chapter-marker)\b([^>]*?)\/?>/g)) {
      const ma = attrs(m[2]);
      const note = ma.note || "";
      if (note.split("\n").some((l) => l.startsWith(TAG))) continue;
      const at = parseTime(ma.start) - clipStart;
      const dur = parseTime(ma.duration);
      const body =
        m[1] === "chapter-marker"
          ? `${CHAPTER} ${ma.value || ""}`.trim()
          : [ma.value, note].map((s) => (s || "").trim()).filter(Boolean).join(": ") || "Marker";
      const req = { assetId, body, timecodeMs: String(snap(Math.max(0, at))) };
      const frameSec = r ? r.den / r.num : 0;
      if (dur > frameSec + 1e-9) req.endMs = String(snap(at + dur));
      out.push(req);
    }
  }
  return out;
}

// ---- command line ----

function fileStorage(file) {
  const read = () => {
    try {
      return JSON.parse(fs.readFileSync(file, "utf8"));
    } catch {
      return {};
    }
  };
  const write = (d) => {
    fs.mkdirSync(path.dirname(file), { recursive: true });
    fs.writeFileSync(file, JSON.stringify(d, null, 2), { mode: 0o600 });
  };
  return {
    getItem: (k) => read()[k] ?? null,
    setItem: (k, v) => write({ ...read(), [k]: String(v) }),
    removeItem: (k) => {
      const d = read();
      delete d[k];
      write(d);
    },
  };
}

function flags(argv) {
  const out = { _: [] };
  for (let i = 0; i < argv.length; i++) {
    if (argv[i].startsWith("--")) out[argv[i].slice(2)] = argv[i + 1]?.startsWith("--") ? true : argv[++i];
    else out._.push(argv[i]);
  }
  return out;
}

export async function main(argv, { stdout = process.stdout, client } = {}) {
  const f = flags(argv);
  const [cmd, file] = f._;
  const tank = () =>
    client || createClient({ baseUrl: process.env.TANK_API_URL, storage: fileStorage(path.join(os.homedir(), ".tank", "fcp.json")) });
  if (cmd === "build") {
    const comments = JSON.parse(fs.readFileSync(file, "utf8"));
    stdout.write(buildFcpxml(comments.comments || comments, { fps: f.fps || 24, name: f.name, durationMs: f["duration-ms"], src: f.src }));
  } else if (cmd === "parse") {
    stdout.write(`${JSON.stringify(parseFcpxml(fs.readFileSync(file, "utf8"), f.asset || ""), null, 2)}\n`);
  } else if (cmd === "pair") {
    await tank().pair({ editor: "fcp", name: "Final Cut Pro", onCode: (c) => stdout.write(`Open ${c.verificationUrl} and enter ${c.userCode}\n`) });
    stdout.write("Paired\n");
  } else if (cmd === "pull") {
    const c = tank();
    const asset = await c.getAsset(f.asset);
    const comments = await c.listComments(f.asset);
    stdout.write(buildFcpxml(comments, { fps: f.fps || 24, name: asset.title || f.asset, durationMs: asset.durationMs, src: f.src }));
  } else if (cmd === "push") {
    const c = tank();
    const reqs = parseFcpxml(fs.readFileSync(file, "utf8"), f.asset);
    for (const r of reqs) await c.addComment(r);
    stdout.write(`${reqs.length} markers sent as comments\n`);
  } else {
    stdout.write("usage: fcpxml.js build|parse|pair|pull|push (see the top of this file)\n");
    return 2;
  }
  return 0;
}

if (process.argv[1] && fileURLToPath(import.meta.url) === path.resolve(process.argv[1])) {
  main(process.argv.slice(2)).then(
    (code) => process.exit(code),
    (e) => {
      console.error(e.message);
      process.exit(1);
    },
  );
}
